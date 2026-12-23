# Loja virtual: critérios de aceite

Como cliente autenticado, quero escolher produtos e concluir a compra. Todos os cenários começam com o cliente autenticado, no catálogo e com o carrinho vazio.

## Produtos

| Produto | Preço |
|---|---|
| Backpack | $29.99 |
| Bike Light | $9.99 |
| Bolt T-Shirt | $15.99 |
| Fleece Jacket | $49.99 |
| Onesie | $7.99 |
| Red T-Shirt | $15.99 |

## Catálogo

- **CA01:** O catálogo mostra os seis produtos, cada um com nome, descrição, preço e a sua própria imagem.
- **CA02:** O catálogo abre ordenado por nome, de A a Z.
- **CA03:** O cliente pode ordenar por nome (A a Z ou Z a A) e por preço (menor para maior ou maior para menor). Produtos com o mesmo preço podem aparecer em qualquer ordem entre si.
- **CA04:** Clicar no nome ou na imagem de um produto abre a página de detalhe dele.

## Detalhe do produto

- **CA05:** O detalhe mostra nome, descrição, preço e imagem do produto.
- **CA06:** "Back to products" volta ao catálogo.

## Carrinho

- **CA07:** O cliente pode adicionar qualquer produto pelo catálogo ou pelo detalhe, uma unidade de cada. Depois disso, o botão "Add to cart" passa a ser "Remove".
- **CA08:** O cliente pode remover qualquer produto pelo catálogo, pelo detalhe ou pelo carrinho.
- **CA09:** O ícone do carrinho mostra a quantidade de produtos adicionados e não mostra número quando o carrinho está vazio.
- **CA10:** O carrinho lista os produtos adicionados, com nome, descrição e preço. Clicar no nome abre o detalhe do produto.
- **CA11:** O preço de um produto é o mesmo no catálogo, no detalhe, no carrinho e no resumo da compra.
- **CA12:** "Continue Shopping" volta ao catálogo e mantém os produtos no carrinho.

## Checkout

- **CA13:** O checkout pede nome, sobrenome e CEP. Cada campo mantém o valor digitado.
- **CA14:** Os três campos são obrigatórios. Ao continuar sem um deles, o cliente permanece na página e vê a mensagem do primeiro campo vazio, nesta ordem: "Error: First Name is required", "Error: Last Name is required", "Error: Postal Code is required".
- **CA15:** Com os três campos preenchidos, "Continue" abre o resumo da compra.
- **CA16:** O resumo mostra os produtos, a soma dos preços, o imposto de 8% arredondado para duas casas e o total com imposto.
- **CA17:** "Cancel" na página de dados volta ao carrinho. "Cancel" no resumo volta ao catálogo. Nos dois casos, os produtos continuam no carrinho.
- **CA18:** "Finish" conclui a compra, mostra "Thank you for your order!" e esvazia o carrinho.

## Menu

- **CA19:** "About" abre o site institucional da empresa.
