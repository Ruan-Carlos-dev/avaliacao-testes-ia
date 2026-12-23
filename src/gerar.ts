// Pede ao Claude os cenários em Gherkin e grava resultados/cenarios.json.
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { z } from "zod";
import { GUIA_DE_PASSOS } from "./passos.ts";

const MODELO = "claude-opus-5-6";

export const Resposta = z.object({
  cenarios: z.array(z.object({ titulo: z.string(), criterios: z.array(z.string()), passos: z.array(z.string()) })),
  duvidas: z.array(z.string()),
});
export type Cenario = z.infer<typeof Resposta>["cenarios"][number];

export const INSTRUCAO = `Você é analista de QA. A partir dos critérios de aceite, escreva os cenários de teste em Gherkin que encontrariam falhas na loja.

Regras:
- Cada linha de "passos" começa com Dado, Quando, Então, E ou Mas e continua exatamente como um dos passos abaixo, trocando apenas os valores entre chaves.
- Os cenários são independentes. Cada um começa com o cliente autenticado, no catálogo e com o carrinho vazio.
- Todo cenário tem ao menos uma verificação.
- As ações e verificações sobre um produto valem para a página aberta no momento.
- Em "criterios", informe os códigos cobertos, como CA01.
- Em "duvidas", liste o que os critérios não definem e precisaria ser perguntado antes de testar. Não invente a regra em um cenário.

${GUIA_DE_PASSOS}`;

if (import.meta.main) {
  const client = new Anthropic();
  const resposta = await client.beta.messages
    .stream({
      model: MODELO,
      max_tokens: 64000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: INSTRUCAO,
      messages: [{ role: "user", content: readFileSync("dados/criterios.md", "utf8") }],
      output_config: { effort: "medium", format: zodOutputFormat(Resposta) },
    })
    .finalMessage();
  if (resposta.stop_reason !== "end_turn") throw new Error(`Resposta incompleta: ${resposta.stop_reason}`);
  const texto = resposta.content.flatMap((b) => (b.type === "text" ? b.text : [])).join("");
  const { cenarios, duvidas } = Resposta.parse(JSON.parse(texto));
  const { input_tokens, output_tokens } = resposta.usage;
  mkdirSync("resultados", { recursive: true });
  writeFileSync(
    "resultados/cenarios.json",
    JSON.stringify({ modelo: resposta.model, data: new Date().toISOString(), tokens: { input_tokens, output_tokens }, cenarios, duvidas }, null, 2),
  );
  console.log(`${cenarios.length} cenários gravados em resultados/cenarios.json (${input_tokens} tokens de entrada, ${output_tokens} de saída).`);
}
