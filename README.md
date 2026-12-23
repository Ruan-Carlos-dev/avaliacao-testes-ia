# Dá para confiar na IA para escrever cenários de teste?

Este projeto responde com execução, não com opinião. A IA recebe só os critérios de aceite de uma loja virtual e escreve cenários em Gherkin. O programa executa cada cenário na loja correta e em 18 versões dela, cada uma com um único bug, e mostra quais bugs foram encontrados. A ideia é a mesma do teste de mutação: ligar um defeito por vez e ver se os testes percebem.

A loja é o [SauceDemo](https://www.saucedemo.com), da Sauce Labs, que já vem com esses bugs de propósito.

**Stack:** TypeScript, Playwright, Claude (Anthropic SDK) e Zod.

## Resultado

Rodada de 23/12/2026 com o Claude Opus 5.6:

| Medida | Valor |
|---|---|
| Bugs encontrados | **18 de 18** |
| Cenários gerados | 69 |
| Menor conjunto que encontra os mesmos bugs | **8** |
| Encontraram ao menos um bug | 58 |
| Passaram, mas não encontraram bug | 11 |
| Falharam na loja correta (possíveis invenções) | 0 |

- **O ponto forte:** cobriu todo o gabarito, e nenhum cenário falhou na loja correta. Também listou 12 dúvidas sobre os critérios, e duas apontam para problemas que existem até na loja correta: checkout com carrinho vazio e campos só com espaços.
- **O ponto fraco:** a repetição. Um mesmo bug (P5) foi encontrado por 25 cenários, muitos deles iguais, trocando só o produto. Cada cenário a mais precisa ser revisado, executado e mantido.

**Como ler o número 8:** ele só pode ser calculado depois, com o gabarito em mãos. Serve para medir a repetição, não como meta de suíte. Os cenários que não encontraram bug também têm valor, porque cobrem critérios que estavam funcionando.

Veja o [relatório completo](resultados/relatorio.md), com todos os cenários e os bugs que cada um encontrou.

## Exemplo

Este cenário da IA passa na loja correta e falha na versão em que o checkout avança sem sobrenome (bug E6):

```gherkin
Cenário: Continuar sem o sobrenome
  Dado clico em "Add to cart" no produto "Backpack"
  E abro o carrinho
  E clico em "Checkout"
  E preencho o campo "nome" com "Maria"
  E preencho o campo "CEP" com "01310-100"
  Quando clico em "Continue"
  Então estou na página "dados do checkout"
  E vejo a mensagem "Error: Last Name is required"
```

## Como funciona

1. **Gabarito:** os bugs foram localizados no código aberto do site e reproduzidos no navegador, comparando os usuários com falhas e o usuário correto. A IA não recebe essa lista.
2. **Critérios:** a IA recebe os critérios de aceite, sem o nome do site e sem menção aos bugs.
3. **Geração:** o Claude escreve os cenários usando apenas uma lista fixa de passos, que o programa sabe executar.
4. **Avaliação:** o Playwright executa os cenários, e cada um recebe uma classificação:

| Classificação | O que aconteceu |
|---|---|
| Encontrou bug | Passou na loja correta e falhou na versão com o bug |
| Não encontrou bug | Passou em todas as versões |
| Possível invenção | Falhou na loja correta. Uma pessoa revisa, porque o critério pode estar ambíguo |
| Não executado | Usou um passo que não existe ou não verificou nada |

Uma falha só conta se acontecer duas vezes seguidas, para lentidão não ser confundida com bug.

O site original liga vários bugs por usuário. Um patch na cópia local permite ligar **um bug por vez**, e assim dá para saber qual deles fez o cenário falhar.

O avaliador também é testado: `npm test` executa cenários escritos à mão e confere se cada um encontra exatamente os bugs esperados.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| [`dados/bugs.md`](dados/bugs.md) | Lista de bugs. As linhas com "sim" formam o gabarito |
| [`dados/criterios.md`](dados/criterios.md) | Critérios de aceite enviados à IA |
| [`dados/bugs.patch`](dados/bugs.patch) | Alteração que liga um bug por vez na loja |
| [`src/loja.ts`](src/loja.ts) | Baixa, altera e compila a loja |
| [`src/passos.ts`](src/passos.ts) | Passos de Gherkin e como executá-los |
| [`src/gerar.ts`](src/gerar.ts) | Pede os cenários ao Claude |
| [`src/avaliar.ts`](src/avaliar.ts) | Executa os cenários e escreve o relatório |
| [`src/avaliar.test.ts`](src/avaliar.test.ts) | Testes do avaliador |
| [`resultados/`](resultados) | Cenários gerados e relatório |

## Como rodar

Requer Node.js 24.9 ou superior e Git.

```sh
npm install
npx playwright install chromium
npm run loja      # baixa e compila a loja em loja/
npm test          # testa o avaliador, sem usar IA
npm run avaliar   # avalia os cenários de resultados/ (cerca de 3 minutos)
```

Para gerar cenários novos, é preciso ter uma conta na API do Claude, que é paga. O comando substitui `resultados/cenarios.json`:

```sh
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
npm run gerar
npm run avaliar
```

## Limitações

- Dois dos 18 bugs (P7 e P8) entraram no gabarito depois da primeira avaliação, que deu 16 de 16. Foram avaliados com os mesmos cenários, sem gerar novos. O motivo está em [`dados/bugs.md`](dados/bugs.md).
- É uma única rodada, com um modelo e uma loja pequena. Outra rodada pode dar outro resultado.
- Os critérios são detalhados e foram escritos depois do levantamento dos bugs. Critérios vagos, comuns no dia a dia, podem render menos.
- Alguns bugs têm o mesmo efeito para quem usa a loja e mudam só na causa: P2 e E1, P3 e E2, P4 e E3. O mesmo cenário encontra os dois.
- A lista de passos permitidos orienta a IA sobre o que verificar e reduz o espaço para inventar. Também deixa o Gherkin mais preso à tela ("clico em") do que o ideal para documentar regra de negócio.
- O SauceDemo é muito conhecido. Os nomes foram alterados, mas a IA pode ter reconhecido a loja.
- Bugs de aparência e de desempenho ficaram fora do gabarito.
- Os testes rodam em uma cópia local modificada, não no site no ar.
- Os cenários desta rodada foram gerados pelo Claude Code, com as mesmas instruções de `src/gerar.ts`. O comando `npm run gerar`, que usa a API, ainda não foi executado com uma conta real.

## Licença e créditos

Código sob [licença MIT](LICENSE).

A loja é o [sample-app-web](https://github.com/saucelabs/sample-app-web), da Sauce Labs, sob licença MIT. O código dela é baixado na preparação e não faz parte deste repositório, exceto os trechos citados em `dados/bugs.patch`.

Projeto desenvolvido com apoio do Claude Code, inclusive nos critérios, no gabarito e no avaliador. A classificação dos cenários vem da execução no Playwright, não da opinião de uma IA.
