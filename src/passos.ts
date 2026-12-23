import { expect as base, type Page } from "@playwright/test";

export const ESPERA = 2000;
const expect = base.configure({ timeout: ESPERA });

// Nome que a IA conhece -> nome real na loja e arquivo da imagem.
const PRODUTOS: Record<string, { nome: string; imagem: string }> = {
  Backpack: { nome: "Sauce Labs Backpack", imagem: "sauce-backpack" },
  "Bike Light": { nome: "Sauce Labs Bike Light", imagem: "bike-light" },
  "Bolt T-Shirt": { nome: "Sauce Labs Bolt T-Shirt", imagem: "bolt-shirt" },
  "Fleece Jacket": { nome: "Sauce Labs Fleece Jacket", imagem: "sauce-pullover" },
  Onesie: { nome: "Sauce Labs Onesie", imagem: "red-onesie" },
  "Red T-Shirt": { nome: "Test.allTheThings() T-Shirt (Red)", imagem: "red-tatt" },
};
const OPCOES: Record<string, string> = {
  "Name (A to Z)": "az",
  "Name (Z to A)": "za",
  "Price (low to high)": "lohi",
  "Price (high to low)": "hilo",
};
const CAMPOS: Record<string, string> = { nome: "firstName", sobrenome: "lastName", CEP: "postalCode" };
const BOTOES: Record<string, string> = {
  "Back to products": "back-to-products",
  "Continue Shopping": "continue-shopping",
  Checkout: "checkout",
  Continue: "continue",
  Cancel: "cancel",
  Finish: "finish",
};
// Elemento que só existe em cada página.
const PAGINAS: Record<string, string> = {
  catálogo: "product-sort-container",
  "detalhe do produto": "back-to-products",
  carrinho: "continue-shopping",
  "dados do checkout": "firstName",
  "resumo da compra": "finish",
  confirmação: "complete-header",
};

const t = (p: Page, id: string) => p.locator(`[data-test="${id}"]`);
const nomes = (p: Page) => t(p, "inventory-item-name");
const item = (p: Page, produto: string) =>
  t(p, "inventory-item").filter({ has: p.getByText(PRODUTOS[produto].nome, { exact: true }) });

// Espera a troca de tela, sem falhar: quem reprova o cenário é a verificação.
async function trocarTela(p: Page, acao: () => Promise<void>, destino: string) {
  await acao();
  await p.locator(destino).first().waitFor().catch(() => {});
}
const tela = (pagina: string) => `[data-test="${PAGINAS[pagina]}"]`;
const DESTINO_BOTAO: Record<string, string> = {
  "Back to products": tela("catálogo"),
  "Continue Shopping": tela("catálogo"),
  Checkout: tela("dados do checkout"),
  Continue: `${tela("resumo da compra")}, [data-test="error"]`,
  Cancel: `${tela("carrinho")}, ${tela("catálogo")}`,
  Finish: tela("confirmação"),
};

type Executar = (p: Page, ...args: string[]) => Promise<unknown>;

const ACOES: Record<string, Executar> = {
  'ordeno o catálogo por "{opcao}"': (p, o) => t(p, "product-sort-container").selectOption(OPCOES[o]),
  'abro o detalhe de "{produto}" pelo nome': (p, x) =>
    trocarTela(p, () => item(p, x).locator("a", { has: nomes(p) }).click(), tela("detalhe do produto")),
  'abro o detalhe de "{produto}" pela imagem': (p, x) =>
    trocarTela(p, () => item(p, x).locator("a", { has: p.locator("img") }).click(), tela("detalhe do produto")),
  'clico em "Add to cart" no produto "{produto}"': (p, x) => item(p, x).getByRole("button", { name: "Add to cart" }).click(),
  'clico em "Remove" no produto "{produto}"': (p, x) => item(p, x).getByRole("button", { name: "Remove" }).click(),
  "abro o carrinho": (p) => trocarTela(p, () => t(p, "shopping-cart-link").click(), tela("carrinho")),
  'clico em "{botao}"': (p, b) => trocarTela(p, () => t(p, BOTOES[b]).click(), DESTINO_BOTAO[b]),
  // Tecla a tecla, como uma pessoa: fill() esconderia falhas de digitação.
  'preencho o campo "{campo}" com "{texto}"': async (p, c, v) => {
    await t(p, CAMPOS[c]).fill("");
    await t(p, CAMPOS[c]).pressSequentially(v);
  },
  "recarrego a página": (p) => p.reload(),
};

const VERIFICACOES: Record<string, Executar> = {
  'estou na página "{pagina}"': (p, x) => expect(t(p, PAGINAS[x])).toBeVisible(),
  "vejo {n} produtos na página": (p, n) => expect(nomes(p)).toHaveCount(Number(n)),
  'vejo o produto "{produto}" na página': (p, x) => expect(item(p, x)).toBeVisible(),
  'não vejo o produto "{produto}" na página': (p, x) => expect(item(p, x)).toHaveCount(0),
  'o primeiro produto da lista é "{produto}"': (p, x) => expect(nomes(p).first()).toHaveText(PRODUTOS[x].nome),
  'o último produto da lista é "{produto}"': (p, x) => expect(nomes(p).last()).toHaveText(PRODUTOS[x].nome),
  'o produto "{produto}" aparece antes de "{produto}"': (p, a, b) =>
    expect(async () => {
      const lista = await nomes(p).allInnerTexts();
      const [i, j] = [lista.indexOf(PRODUTOS[a].nome), lista.indexOf(PRODUTOS[b].nome)];
      expect(i).toBeGreaterThanOrEqual(0);
      expect(i).toBeLessThan(j);
    }).toPass({ timeout: ESPERA }),
  'o preço do produto "{produto}" é "{preco}"': (p, x, v) =>
    expect(item(p, x).locator('[data-test="inventory-item-price"]')).toHaveText(v),
  'a descrição do produto "{produto}" aparece': (p, x) =>
    expect(item(p, x).locator('[data-test="inventory-item-desc"]')).toHaveText(/\S/),
  'a imagem do produto "{produto}" é a dele': (p, x) =>
    expect(item(p, x).locator("img")).toHaveAttribute("src", new RegExp(PRODUTOS[x].imagem)),
  'o botão do produto "{produto}" é "Add to cart"': (p, x) => expect(item(p, x).locator("button")).toHaveText("Add to cart"),
  'o botão do produto "{produto}" é "Remove"': (p, x) => expect(item(p, x).locator("button")).toHaveText("Remove"),
  "o ícone do carrinho mostra {n}": (p, n) => expect(t(p, "shopping-cart-badge")).toHaveText(n),
  "o ícone do carrinho não mostra número": (p) => expect(t(p, "shopping-cart-badge")).toHaveCount(0),
  'o campo "{campo}" contém "{texto}"': (p, c, v) => expect(t(p, CAMPOS[c])).toHaveValue(v),
  'vejo a mensagem "{texto}"': (p, m) => expect(p.locator('[data-test="error"], [data-test="complete-header"]')).toHaveText(m),
  "não vejo mensagem de erro": (p) => expect(t(p, "error")).toHaveCount(0),
  'a soma dos produtos é "{preco}"': (p, v) => expect(t(p, "subtotal-label")).toHaveText(`Item total: ${v}`),
  'o imposto é "{preco}"': (p, v) => expect(t(p, "tax-label")).toHaveText(`Tax: ${v}`),
  'o total é "{preco}"': (p, v) => expect(t(p, "total-label")).toHaveText(`Total: ${v}`),
  'o item "About" do menu aponta para o site institucional': (p) =>
    expect(t(p, "about-sidebar-link")).toHaveAttribute("href", "https://saucelabs.com/"),
};

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const umDe = (o: object) => `(${Object.keys(o).map(escapar).join("|")})`;
const TIPOS: Record<string, string> = {
  opcao: umDe(OPCOES),
  produto: umDe(PRODUTOS),
  botao: umDe(BOTOES),
  campo: umDe(CAMPOS),
  pagina: umDe(PAGINAS),
  preco: "(\\$\\d+\\.\\d\\d)",
  texto: '([^"]*)',
  n: "(\\d+)",
};
const compilar = (passos: Record<string, Executar>, verifica: boolean) =>
  Object.entries(passos).map(([modelo, executar]) => ({
    regex: new RegExp(`^${modelo.split(/\{(\w+)\}/).map((s, i) => (i % 2 ? TIPOS[s] : escapar(s))).join("")}$`),
    executar,
    verifica,
  }));
const PASSOS = [...compilar(ACOES, false), ...compilar(VERIFICACOES, true)];

/** Encontra o passo correspondente à linha de Gherkin, ou undefined se ele não existir. */
export function interpretar(linha: string) {
  const texto = linha.trim().replace(/^(Dado|Quando|Então|E|Mas) (que )?/, "");
  for (const { regex, executar, verifica } of PASSOS) {
    const m = regex.exec(texto);
    if (m) return { verifica, executar: (p: Page) => executar(p, ...m.slice(1)) };
  }
}

const lista = (o: object) => Object.keys(o).map((k) => `"${k}"`).join(", ");
const itens = (o: object) => Object.keys(o).map((k) => `- ${k}`).join("\n");
export const GUIA_DE_PASSOS = `Ações:
${itens(ACOES)}

Verificações:
${itens(VERIFICACOES)}

Valores aceitos:
- {produto}: ${lista(PRODUTOS)}
- {opcao}: ${lista(OPCOES)}
- {botao}: ${lista(BOTOES)}
- {campo}: ${lista(CAMPOS)}
- {pagina}: ${lista(PAGINAS)}
- {preco}: cifrão e duas casas, como $9.99
- {n}: número inteiro
- {texto}: qualquer texto sem aspas`;
