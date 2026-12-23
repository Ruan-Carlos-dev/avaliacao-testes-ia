# Bugs do SauceDemo

Levantamento de 23/12/2026, comparando cada usuário com o `standard_user`.

**Como foi feito:** as falhas foram localizadas no [código aberto do site](https://github.com/saucelabs/sample-app-web) (commit `443de3b`) e reproduzidas com Playwright no Chrome, em uma cópia local. O site no ar contém os mesmos trechos de código das principais falhas, mas os testes não foram repetidos nele.

**No gabarito:** "sim" indica os bugs que a IA deve encontrar.

## `problem_user`

| ID | Onde | Resultado atual | Resultado esperado | No gabarito |
|---|---|---|---|---|
| P1 | Catálogo | Todos os produtos mostram a mesma imagem errada (um cachorro) | Cada produto mostra a própria imagem | sim |
| P2 | Catálogo | Ordenar não muda nada | A lista segue a opção escolhida | sim |
| P3 | Catálogo e detalhe | "Add to cart" não funciona em Bolt T-Shirt, T-Shirt (Red) e Fleece Jacket | O produto entra no carrinho | sim |
| P4 | Catálogo e detalhe | "Remove" não funciona em Bike Light, Onesie e Backpack. Na tela do carrinho funciona | O produto sai do carrinho | sim |
| P5 | Catálogo e carrinho | O link abre outro produto. O do Fleece Jacket abre "ITEM NOT FOUND" | Abre o produto clicado | sim |
| P6 | Checkout, dados | Digitar o sobrenome altera o campo do nome, e o sobrenome fica vazio. Impede concluir a compra | Cada campo guarda o próprio valor | sim |
| P7 | Checkout, resumo | O total dos itens sai dobrado: US$ 51,96 em vez de US$ 25,98. O imposto acompanha | Total igual à soma dos itens | sim |
| P8 | Checkout, fim | O carrinho continua com os itens depois da compra | Carrinho vazio | sim |
| P9 | Menu | "About" aponta para uma página de erro 404 | Aponta para o site da Sauce Labs | sim |

P7 e P8 foram reproduzidos abrindo o resumo direto pelo endereço `/checkout-step-two.html`, porque no site o P6 trava o checkout antes. Por isso ficaram fora do gabarito na primeira avaliação. Entraram depois, porque o `bugs.patch` liga cada bug isoladamente, e foram avaliados com os mesmos cenários.

## `error_user`

| ID | Onde | Resultado atual | Resultado esperado | No gabarito |
|---|---|---|---|---|
| E1 | Catálogo | Ordenar mostra o alerta "Sorting is broken!" e não muda a lista | A lista segue a opção escolhida | sim |
| E2 | Catálogo e detalhe | "Add to cart" dá erro em Bolt T-Shirt, T-Shirt (Red) e Fleece Jacket | O produto entra no carrinho | sim |
| E3 | Catálogo e detalhe | "Remove" dá erro em Bike Light, Onesie e Backpack | O produto sai do carrinho | sim |
| E4 | Detalhe | A descrição do produto não aparece | A descrição aparece | sim |
| E5 | Checkout, dados | O sobrenome não pode ser preenchido | O campo aceita o texto | sim |
| E6 | Checkout, dados | Avança sem sobrenome | Mostra "Last Name is required" | sim |
| E7 | Checkout, fim | "Finish" não conclui a compra | Mostra a confirmação e esvazia o carrinho | sim |

## `visual_user`

| ID | Onde | Resultado atual | Resultado esperado | No gabarito |
|---|---|---|---|---|
| V1 | Catálogo | O primeiro produto mostra a imagem errada | Mostra a própria imagem | sim |
| V2 | Catálogo | Os preços são aleatórios, mudam ao recarregar e diferem do carrinho | Preço fixo e igual em todas as telas | sim |
| V3 | Catálogo | Dois títulos ficam alinhados à direita | Todos à esquerda | não: visual |
| V4 | Catálogo | O botão do último produto sai do cartão | Botão dentro do cartão | não: visual |
| V5 | Cabeçalho | O ícone do carrinho fica fora do lugar | Canto superior direito | não: visual |
| V6 | Carrinho | O botão "Checkout" fica no topo da página | Abaixo da lista | não: visual |
| V7 | Cabeçalho | O ícone do menu fica inclinado | Ícone reto | não: visual |

## `performance_glitch_user`

| ID | Onde | Resultado atual | Resultado esperado | No gabarito |
|---|---|---|---|---|
| D1 | Catálogo | Demora mais de 3 s para abrir (o código força 5 s) | Abre sem demora perceptível | não: desempenho |

`locked_out_user` não é bug: o bloqueio com mensagem é o comportamento esperado.

## Problemas também no `standard_user`

Não entram no gabarito, porque o usuário de referência também falha. Um cenário da IA que falhe por um destes motivos **não é invenção**.

| ID | Onde | Resultado atual |
|---|---|---|
| S1 | Carrinho | Permite fazer checkout com o carrinho vazio |
| S2 | Checkout, dados | Aceita campos preenchidos só com espaço |
| S3 | Menu | "Reset App State" esvazia o carrinho, mas o botão do produto continua em "Remove" |

## Critério que cobre cada bug do gabarito

Esta tabela não vai para a IA. Os critérios estão em [criterios.md](criterios.md).

| Critério | Bugs |
|---|---|
| CA01 | P1, V1 |
| CA03 | P2, E1 |
| CA04 | P5 |
| CA05 | E4 |
| CA07 | P3, E2 |
| CA08 | P4, E3 |
| CA10 | P5 |
| CA11 | V2 |
| CA13 | P6, E5 |
| CA14 | E6 |
| CA16 | P7 |
| CA18 | E7, P8 |
| CA19 | P9 |
