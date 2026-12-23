// Executa os cenários na loja correta e em uma versão por bug, e grava resultados/relatorio.md.
import { chromium, type Browser } from "@playwright/test";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import type { Cenario } from "./gerar.ts";
import { ESPERA, interpretar } from "./passos.ts";

const BUILD = "loja/build";
const ORIGEM = "http://localhost";

export type Bug = { id: string; onde: string; falha: string };
export type Resultado = {
  cenario: Cenario;
  /** Motivo para não executar: passo desconhecido ou nenhuma verificação. */
  invalido?: string;
  /** Falha na loja correta. */
  falha?: string;
  bugs: string[];
};

/** Lê de dados/bugs.md as linhas marcadas com "sim" na última coluna. */
export function lerGabarito(markdown: string): Bug[] {
  return markdown
    .split("\n")
    .map((l) => l.split("|").map((c) => c.trim()))
    .filter((c) => /^[A-Z]\d+$/.test(c[1] ?? "") && c[5] === "sim")
    .map((c) => ({ id: c[1], onde: c[2], falha: c[3] }));
}

export function validar(c: Cenario): string | undefined {
  const passos = c.passos.map((texto) => ({ texto, passo: interpretar(texto) }));
  const desconhecido = passos.find((p) => !p.passo);
  if (desconhecido) return `passo desconhecido: ${desconhecido.texto}`;
  if (!passos.some((p) => p.passo!.verifica)) return "nenhuma verificação";
}

/** Executa um cenário e devolve a falha, ou undefined se passou. */
async function executar(browser: Browser, cenario: Cenario, bug: string): Promise<string | undefined> {
  const contexto = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  try {
    contexto.setDefaultTimeout(ESPERA);
    // Serve a loja direto do disco e bloqueia o resto. As imagens são conferidas só pelo endereço.
    await contexto.route("**/*", (rota) => {
      const url = new URL(rota.request().url());
      if (url.origin !== ORIGEM || rota.request().resourceType() === "image") return rota.abort();
      const arquivo = join(BUILD, url.pathname);
      return rota.fulfill({ path: existsSync(arquivo) && url.pathname !== "/" ? arquivo : join(BUILD, "index.html") });
    });
    await contexto.addCookies([{ name: "session-username", value: "standard_user", url: ORIGEM }]);
    await contexto.addInitScript((id) => localStorage.setItem("bug", id), bug);
    const pagina = await contexto.newPage();
    await pagina.goto(`${ORIGEM}/inventory.html`, { timeout: 15000 });
    await pagina.locator('[data-test="inventory-list"]').waitFor({ timeout: 15000 });
    for (const texto of cenario.passos) {
      try {
        await interpretar(texto)!.executar(pagina);
      } catch (erro) {
        // Localizador ambíguo é defeito deste programa, não falha da loja nem da IA.
        if (/strict mode violation/.test(String(erro))) throw erro;
        return `${texto} (${resumir(erro)})`;
      }
    }
  } finally {
    await contexto.close();
  }
}

function resumir(erro: unknown): string {
  const linhas = String((erro as Error).message).replace(/\x1b\[[0-9;]*m/g, "").split("\n");
  return linhas.find((l) => /^\s*Received/.test(l))?.trim() ?? linhas[0];
}

export async function avaliar(cenarios: Cenario[], bugs: string[]): Promise<Resultado[]> {
  const browser = await chromium.launch();
  try {
    const resultados: Resultado[] = cenarios.map((cenario) => ({ cenario, invalido: validar(cenario), bugs: [] }));
    // Uma falha só vale se repetir, para não contar lentidão como bug.
    const falhou = async (c: Cenario, bug: string) => (await executar(browser, c, bug)) && (await executar(browser, c, bug));

    await emParalelo(resultados.filter((r) => !r.invalido), async (r) => {
      r.falha = (await falhou(r.cenario, "")) || undefined;
    });
    const pares = resultados.filter((r) => !r.invalido && !r.falha).flatMap((r) => bugs.map((bug) => ({ r, bug })));
    await emParalelo(pares, async ({ r, bug }) => {
      if (await falhou(r.cenario, bug)) r.bugs.push(bug);
    });
    for (const r of resultados) r.bugs.sort((a, b) => bugs.indexOf(a) - bugs.indexOf(b));
    return resultados;
  } finally {
    await browser.close();
  }
}

async function emParalelo<T>(itens: T[], tarefa: (item: T) => Promise<void>) {
  const fila = itens.values();
  const trabalhar = async () => {
    for (let i = fila.next(); !i.done; i = fila.next()) await tarefa(i.value);
  };
  await Promise.all(Array.from({ length: Math.min(8, availableParallelism()) }, trabalhar));
}

/** Menor número de cenários que, juntos, encontram os mesmos bugs que todos. */
export function menorConjunto(resultados: Resultado[]): number {
  const ids = [...new Set(resultados.flatMap((r) => r.bugs))];
  const mascaras = new Set(resultados.map((r) => r.bugs.reduce((m, b) => m | (1 << ids.indexOf(b)), 0)));
  const todos = (1 << ids.length) - 1;
  let quantidade = 0;
  // shortcut: guarda até 2^bugs combinações, trocar o método se o gabarito passar de uns 20 bugs.
  for (let vistos = new Set([0]); !vistos.has(todos); quantidade++)
    vistos = new Set([...vistos].flatMap((v) => [...mascaras].map((m) => v | m)));
  return quantidade;
}

export function relatorio(resultados: Resultado[], gabarito: Bug[], duvidas: string[], origem: string): string {
  const invalidos = resultados.filter((r) => r.invalido);
  const falhas = resultados.filter((r) => r.falha);
  const uteis = resultados.filter((r) => r.bugs.length);
  const quemPegou = (id: string) => resultados.filter((r) => r.bugs.includes(id)).length;
  const pegos = gabarito.filter((b) => quemPegou(b.id));
  const cel = (s: string) => s.replaceAll("|", "\\|").replaceAll("\n", " ");
  const secao = (titulo: string, linhas: string[]) => `## ${titulo}\n\n${linhas.length ? linhas.join("\n") : "Nenhum item."}\n`;
  const situacao = (r: Resultado) =>
    r.invalido ? "não executado" : r.falha ? "falhou na loja correta" : r.bugs.length ? `encontrou ${r.bugs.join(", ")}` : "não encontrou bug";

  return `# Resultado

${origem}

| Medida | Valor |
|---|---|
| Bugs encontrados | **${pegos.length} de ${gabarito.length}** |
| Cenários gerados | ${resultados.length} |
| Menor conjunto que encontra os mesmos bugs | **${menorConjunto(resultados)}** |
| Encontraram ao menos um bug | ${uteis.length} |
| Passaram, mas não encontraram bug | ${resultados.length - uteis.length - falhas.length - invalidos.length} |
| Falharam na loja correta | ${falhas.length} |
| Não puderam ser executados | ${invalidos.length} |

## Bugs

| Bug | Onde | Falha | Cenários que encontraram |
|---|---|---|---|
${gabarito.map((b) => `| ${b.id} | ${b.onde} | ${b.falha} | ${quemPegou(b.id) || "**nenhum**"} |`).join("\n")}

${secao(
  "Falharam na loja correta: revisar",
  falhas.length
    ? [
        "Possíveis invenções da IA. Confira cada uma, porque o critério pode estar ambíguo ou a própria loja pode ter um problema (S1 a S3 em dados/bugs.md).",
        "",
        "| Cenário | Onde falhou | Sua conclusão |",
        "|---|---|---|",
        ...falhas.map((r) => `| ${cel(r.cenario.titulo)} | ${cel(r.falha!)} | |`),
      ]
    : [],
)}
${secao("Não puderam ser executados", invalidos.map((r) => `- ${r.cenario.titulo}: ${r.invalido}`))}
${secao("Dúvidas que a IA levantou", duvidas.map((d) => `- ${d}`))}
## Cenários

${resultados
  .map((r) => `### ${r.cenario.titulo}\n\n${r.cenario.criterios.join(", ")} · ${situacao(r)}\n\n\`\`\`gherkin\n${r.cenario.passos.join("\n")}\n\`\`\``)
  .join("\n\n")}
`;
}

if (import.meta.main) {
  if (!existsSync(`${BUILD}/index.html`)) throw new Error("Loja não encontrada. Rode antes: npm run loja");
  const { modelo, data, cenarios, duvidas } = JSON.parse(readFileSync("resultados/cenarios.json", "utf8"));
  const gabarito = lerGabarito(readFileSync("dados/bugs.md", "utf8"));
  const resultados = await avaliar(cenarios, gabarito.map((b) => b.id));
  const origem = `Cenários gerados por \`${modelo}\` em ${new Date(data).toLocaleString("pt-BR")}.`;
  writeFileSync("resultados/relatorio.md", relatorio(resultados, gabarito, duvidas, origem));
  const pegos = new Set(resultados.flatMap((r) => r.bugs));
  console.log(`${pegos.size} de ${gabarito.length} bugs encontrados. Relatório em resultados/relatorio.md`);
}
