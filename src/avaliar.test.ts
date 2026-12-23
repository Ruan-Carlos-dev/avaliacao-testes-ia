// Prova que a régua funciona: cenários escritos à mão, com resultado conhecido.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { avaliar, lerGabarito, menorConjunto, relatorio, validar } from "./avaliar.ts";
import type { Cenario } from "./gerar.ts";

const cenario = (titulo: string, ...passos: string[]): Cenario => ({ titulo, criterios: [], passos });
const checkout = ['Dado que clico em "Add to cart" no produto "Bike Light"', "E abro o carrinho", 'E clico em "Checkout"'];
const dados = ['E preencho o campo "nome" com "Ana"', 'E preencho o campo "sobrenome" com "Silva"', 'E preencho o campo "CEP" com "64000"'];

// O título lista os bugs que o cenário deve encontrar, e nenhum outro.
const REFERENCIA = [
  cenario("P1", 'Então a imagem do produto "Onesie" é a dele'),
  cenario("P1,V1", 'Então a imagem do produto "Backpack" é a dele'),
  cenario("P2,E1", 'Quando ordeno o catálogo por "Name (Z to A)"', 'Então o primeiro produto da lista é "Red T-Shirt"'),
  cenario("P3,E2", 'Quando clico em "Add to cart" no produto "Fleece Jacket"', "Então o ícone do carrinho mostra 1", 'E o botão do produto "Fleece Jacket" é "Remove"'),
  cenario("P4,E3", 'Quando clico em "Add to cart" no produto "Onesie"', 'E clico em "Remove" no produto "Onesie"', "Então o ícone do carrinho não mostra número", 'E o botão do produto "Onesie" é "Add to cart"'),
  cenario("P5", 'Quando abro o detalhe de "Backpack" pelo nome', 'Então vejo o produto "Backpack" na página'),
  // O link errado (P5) também impede ver a descrição do produto clicado.
  cenario("P5,E4", 'Quando abro o detalhe de "Backpack" pela imagem', 'Então a descrição do produto "Backpack" aparece'),
  cenario("P6,E5", ...checkout, ...dados, 'Então o campo "nome" contém "Ana"', 'E o campo "sobrenome" contém "Silva"'),
  cenario("E6", ...checkout, 'E preencho o campo "nome" com "Ana"', 'E preencho o campo "CEP" com "64000"', 'Quando clico em "Continue"', 'Então vejo a mensagem "Error: Last Name is required"'),
  cenario("P6,E5,E7", ...checkout, ...dados, 'E clico em "Continue"', 'Quando clico em "Finish"', 'Então vejo a mensagem "Thank you for your order!"'),
  cenario("P6,P7,E5", ...checkout, ...dados, 'Quando clico em "Continue"', 'Então a soma dos produtos é "$9.99"'),
  cenario("P6,P8,E5,E7", ...checkout, ...dados, 'E clico em "Continue"', 'Quando clico em "Finish"', "Então o ícone do carrinho não mostra número"),
  cenario("V2", 'Então o preço do produto "Backpack" é "$29.99"'),
  cenario("P9", 'Então o item "About" do menu aponta para o site institucional'),
];

test("cada cenário de referência encontra exatamente os bugs esperados", async () => {
  const gabarito = lerGabarito(readFileSync("dados/bugs.md", "utf8"));
  assert.equal(gabarito.length, 18);
  const invencao = cenario("invenção", 'Então o preço do produto "Backpack" é "$10.00"');
  const resultados = await avaliar([...REFERENCIA, invencao], gabarito.map((b) => b.id));

  const inventado = resultados.pop()!;
  assert.match(inventado.falha ?? "", /\$10\.00/);
  assert.deepEqual(inventado.bugs, []);
  for (const r of resultados) {
    assert.equal(r.falha, undefined, r.cenario.titulo);
    assert.deepEqual([...r.bugs].sort(), r.cenario.titulo.split(",").sort(), r.cenario.titulo);
  }
  assert.equal(new Set(resultados.flatMap((r) => r.bugs)).size, 18);
});

test("recusa passo desconhecido e cenário sem verificação", () => {
  assert.match(validar(cenario("a", "Quando pago com PIX")) ?? "", /desconhecido/);
  assert.match(validar(cenario("b", 'Então vejo o produto "Notebook" na página')) ?? "", /desconhecido/);
  assert.equal(validar(cenario("c", "Quando abro o carrinho")), "nenhuma verificação");
  assert.equal(validar(cenario("d", "Então o ícone do carrinho não mostra número")), undefined);
});

test("calcula o menor conjunto de cenários", () => {
  const menor = (...bugs: string[][]) => menorConjunto(bugs.map((b) => ({ cenario: cenario("x"), bugs: b })));
  assert.equal(menor([], []), 0);
  assert.equal(menor(["A"], ["A"], ["B"]), 2);
  // Escolher primeiro o maior levaria a 3.
  assert.equal(menor(["A", "B", "C", "D"], ["A", "B", "E"], ["C", "D", "F"]), 2);
});

test("o relatório separa encontrados, lacunas, falhas e inválidos", () => {
  const bugs = ["P1", "P2"].map((id) => ({ id, onde: "Catálogo", falha: "x" }));
  const texto = relatorio(
    [
      { cenario: cenario("bom"), bugs: ["P1"] },
      { cenario: cenario("neutro"), bugs: [] },
      { cenario: cenario("inventado"), falha: "y", bugs: [] },
      { cenario: cenario("inválido"), invalido: "z", bugs: [] },
    ],
    bugs,
    [],
    "origem",
  );
  assert.match(texto, /Bugs encontrados \| \*\*1 de 2\*\*/);
  assert.match(texto, /P2 .*\*\*nenhum\*\*/);
  for (const linha of ["Encontraram ao menos um bug", "Passaram, mas não encontraram bug", "Falharam na loja correta", "Não puderam ser executados"])
    assert.ok(texto.includes(`| ${linha} | 1 |`), linha);
});
