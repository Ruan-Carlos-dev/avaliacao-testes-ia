# Resultado

Cenários gerados por `claude-opus-5-6 (pelo Claude Code)` em 23/12/2026, 10:15:09.

| Medida | Valor |
|---|---|
| Bugs encontrados | **18 de 18** |
| Cenários gerados | 69 |
| Menor conjunto que encontra os mesmos bugs | **8** |
| Encontraram ao menos um bug | 58 |
| Passaram, mas não encontraram bug | 11 |
| Falharam na loja correta | 0 |
| Não puderam ser executados | 0 |

## Bugs

| Bug | Onde | Falha | Cenários que encontraram |
|---|---|---|---|
| P1 | Catálogo | Todos os produtos mostram a mesma imagem errada (um cachorro) | 2 |
| P2 | Catálogo | Ordenar não muda nada | 4 |
| P3 | Catálogo e detalhe | "Add to cart" não funciona em Bolt T-Shirt, T-Shirt (Red) e Fleece Jacket | 18 |
| P4 | Catálogo e detalhe | "Remove" não funciona em Bike Light, Onesie e Backpack. Na tela do carrinho funciona | 8 |
| P5 | Catálogo e carrinho | O link abre outro produto. O do Fleece Jacket abre "ITEM NOT FOUND" | 25 |
| P6 | Checkout, dados | Digitar o sobrenome altera o campo do nome, e o sobrenome fica vazio. Impede concluir a compra | 11 |
| P7 | Checkout, resumo | O total dos itens sai dobrado: US$ 51,96 em vez de US$ 25,98. O imposto acompanha | 3 |
| P8 | Checkout, fim | O carrinho continua com os itens depois da compra | 1 |
| P9 | Menu | "About" aponta para uma página de erro 404 | 1 |
| E1 | Catálogo | Ordenar mostra o alerta "Sorting is broken!" e não muda a lista | 4 |
| E2 | Catálogo e detalhe | "Add to cart" dá erro em Bolt T-Shirt, T-Shirt (Red) e Fleece Jacket | 18 |
| E3 | Catálogo e detalhe | "Remove" dá erro em Bike Light, Onesie e Backpack | 8 |
| E4 | Detalhe | A descrição do produto não aparece | 6 |
| E5 | Checkout, dados | O sobrenome não pode ser preenchido | 9 |
| E6 | Checkout, dados | Avança sem sobrenome | 2 |
| E7 | Checkout, fim | "Finish" não conclui a compra | 1 |
| V1 | Catálogo | O primeiro produto mostra a imagem errada | 2 |
| V2 | Catálogo | Os preços são aleatórios, mudam ao recarregar e diferem do carrinho | 2 |

## Falharam na loja correta: revisar

Nenhum item.

## Não puderam ser executados

Nenhum item.

## Dúvidas que a IA levantou

- O cliente pode iniciar ou concluir o checkout com o carrinho vazio? Se não, o que deve acontecer (botão desabilitado, mensagem)?
- Ao recarregar a página, os produtos do carrinho devem ser mantidos? E ao sair e entrar de novo na conta?
- A ordenação escolhida deve ser mantida ao voltar do detalhe ou do carrinho e ao recarregar o catálogo, ou ele volta para A a Z?
- Um campo do checkout preenchido só com espaços conta como vazio?
- O CEP tem formato, tamanho ou caracteres obrigatórios? Nome e sobrenome têm limite de tamanho ou restrição de caracteres?
- Os valores digitados no checkout devem permanecer depois de uma mensagem de erro, depois de "Cancel" ou ao recarregar a página?
- Quando a mensagem de erro deve sumir: ao corrigir o campo, ao fechar a mensagem ou só ao clicar em "Continue" de novo?
- Quais são os textos corretos das descrições? Os critérios só permitem verificar que elas aparecem, não que são do produto certo.
- O resumo da compra deve mostrar também a descrição dos produtos, e o nome deve abrir o detalhe? O CA16 não especifica.
- Qual é a regra de arredondamento do imposto quando há empate exato de meio centavo? Com os preços atuais isso não ocorre, mas pode ocorrer se eles mudarem.
- Qual é o endereço exato do site institucional, e "About" deve abrir na mesma aba ou em uma nova?
- O que deve acontecer se o cliente acessar as páginas de checkout diretamente pelo endereço ou usar o botão voltar do navegador depois de concluir a compra?

## Cenários

### Catálogo mostra os seis produtos com nome e descrição

CA01 · não encontrou bug

```gherkin
Dado estou na página "catálogo"
Então vejo 6 produtos na página
E vejo o produto "Backpack" na página
E vejo o produto "Bike Light" na página
E vejo o produto "Bolt T-Shirt" na página
E vejo o produto "Fleece Jacket" na página
E vejo o produto "Onesie" na página
E vejo o produto "Red T-Shirt" na página
E a descrição do produto "Backpack" aparece
E a descrição do produto "Bike Light" aparece
E a descrição do produto "Bolt T-Shirt" aparece
E a descrição do produto "Fleece Jacket" aparece
E a descrição do produto "Onesie" aparece
E a descrição do produto "Red T-Shirt" aparece
```

### Cada produto do catálogo tem a sua própria imagem

CA01 · encontrou P1, V1

```gherkin
Dado estou na página "catálogo"
Então a imagem do produto "Backpack" é a dele
E a imagem do produto "Bike Light" é a dele
E a imagem do produto "Bolt T-Shirt" é a dele
E a imagem do produto "Fleece Jacket" é a dele
E a imagem do produto "Onesie" é a dele
E a imagem do produto "Red T-Shirt" é a dele
```

### Catálogo mostra o preço correto de cada produto

CA01, CA11 · encontrou V2

```gherkin
Dado estou na página "catálogo"
Então o preço do produto "Backpack" é "$29.99"
E o preço do produto "Bike Light" é "$9.99"
E o preço do produto "Bolt T-Shirt" é "$15.99"
E o preço do produto "Fleece Jacket" é "$49.99"
E o preço do produto "Onesie" é "$7.99"
E o preço do produto "Red T-Shirt" é "$15.99"
```

### Catálogo abre ordenado por nome de A a Z

CA02 · não encontrou bug

```gherkin
Dado estou na página "catálogo"
Então o primeiro produto da lista é "Backpack"
E o produto "Backpack" aparece antes de "Bike Light"
E o produto "Bike Light" aparece antes de "Bolt T-Shirt"
E o produto "Bolt T-Shirt" aparece antes de "Fleece Jacket"
E o produto "Fleece Jacket" aparece antes de "Onesie"
E o produto "Onesie" aparece antes de "Red T-Shirt"
E o último produto da lista é "Red T-Shirt"
```

### Ordenar por nome de Z a A

CA03 · encontrou P2, E1

```gherkin
Dado estou na página "catálogo"
Quando ordeno o catálogo por "Name (Z to A)"
Então vejo 6 produtos na página
E o primeiro produto da lista é "Red T-Shirt"
E o produto "Red T-Shirt" aparece antes de "Onesie"
E o produto "Onesie" aparece antes de "Fleece Jacket"
E o produto "Fleece Jacket" aparece antes de "Bolt T-Shirt"
E o produto "Bolt T-Shirt" aparece antes de "Bike Light"
E o produto "Bike Light" aparece antes de "Backpack"
E o último produto da lista é "Backpack"
```

### Voltar a ordenar por nome de A a Z depois de outra ordenação

CA03 · encontrou P2, E1

```gherkin
Dado ordeno o catálogo por "Price (high to low)"
E o primeiro produto da lista é "Fleece Jacket"
Quando ordeno o catálogo por "Name (A to Z)"
Então vejo 6 produtos na página
E o primeiro produto da lista é "Backpack"
E o produto "Backpack" aparece antes de "Bike Light"
E o produto "Bike Light" aparece antes de "Bolt T-Shirt"
E o produto "Bolt T-Shirt" aparece antes de "Fleece Jacket"
E o produto "Fleece Jacket" aparece antes de "Onesie"
E o produto "Onesie" aparece antes de "Red T-Shirt"
E o último produto da lista é "Red T-Shirt"
```

### Ordenar por preço do menor para o maior, sem exigir ordem entre preços iguais

CA03 · encontrou P2, E1

```gherkin
Dado estou na página "catálogo"
Quando ordeno o catálogo por "Price (low to high)"
Então vejo 6 produtos na página
E o primeiro produto da lista é "Onesie"
E o produto "Onesie" aparece antes de "Bike Light"
E o produto "Bike Light" aparece antes de "Bolt T-Shirt"
E o produto "Bike Light" aparece antes de "Red T-Shirt"
E o produto "Bolt T-Shirt" aparece antes de "Backpack"
E o produto "Red T-Shirt" aparece antes de "Backpack"
E o produto "Backpack" aparece antes de "Fleece Jacket"
E o último produto da lista é "Fleece Jacket"
```

### Ordenar por preço do maior para o menor, sem exigir ordem entre preços iguais

CA03 · encontrou P2, E1

```gherkin
Dado estou na página "catálogo"
Quando ordeno o catálogo por "Price (high to low)"
Então vejo 6 produtos na página
E o primeiro produto da lista é "Fleece Jacket"
E o produto "Fleece Jacket" aparece antes de "Backpack"
E o produto "Backpack" aparece antes de "Bolt T-Shirt"
E o produto "Backpack" aparece antes de "Red T-Shirt"
E o produto "Bolt T-Shirt" aparece antes de "Bike Light"
E o produto "Red T-Shirt" aparece antes de "Bike Light"
E o produto "Bike Light" aparece antes de "Onesie"
E o último produto da lista é "Onesie"
```

### Ordenar não troca preços, imagens nem o produto adicionado

CA01, CA03, CA07, CA11 · encontrou P1, P3, E2, V1, V2

```gherkin
Dado ordeno o catálogo por "Name (Z to A)"
Então o preço do produto "Backpack" é "$29.99"
E o preço do produto "Onesie" é "$7.99"
E a imagem do produto "Backpack" é a dele
E a imagem do produto "Red T-Shirt" é a dele
Quando clico em "Add to cart" no produto "Red T-Shirt"
Então o botão do produto "Red T-Shirt" é "Remove"
E o botão do produto "Backpack" é "Add to cart"
Quando abro o carrinho
Então vejo 1 produtos na página
E vejo o produto "Red T-Shirt" na página
```

### Detalhe da Backpack aberto pelo nome

CA04, CA05, CA11 · encontrou P5, E4

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Backpack" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Backpack" na página
E a descrição do produto "Backpack" aparece
E o preço do produto "Backpack" é "$29.99"
E a imagem do produto "Backpack" é a dele
```

### Detalhe da Bike Light aberto pelo nome

CA04, CA05, CA11 · encontrou P5, E4

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Bike Light" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Bike Light" na página
E a descrição do produto "Bike Light" aparece
E o preço do produto "Bike Light" é "$9.99"
E a imagem do produto "Bike Light" é a dele
```

### Detalhe da Bolt T-Shirt aberto pelo nome

CA04, CA05, CA11 · encontrou P5, E4

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Bolt T-Shirt" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Bolt T-Shirt" na página
E a descrição do produto "Bolt T-Shirt" aparece
E o preço do produto "Bolt T-Shirt" é "$15.99"
E a imagem do produto "Bolt T-Shirt" é a dele
```

### Detalhe da Fleece Jacket aberto pelo nome

CA04, CA05, CA11 · encontrou P5, E4

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Fleece Jacket" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Fleece Jacket" na página
E a descrição do produto "Fleece Jacket" aparece
E o preço do produto "Fleece Jacket" é "$49.99"
E a imagem do produto "Fleece Jacket" é a dele
```

### Detalhe do Onesie aberto pelo nome

CA04, CA05, CA11 · encontrou P5, E4

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Onesie" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Onesie" na página
E a descrição do produto "Onesie" aparece
E o preço do produto "Onesie" é "$7.99"
E a imagem do produto "Onesie" é a dele
```

### Detalhe da Red T-Shirt aberto pelo nome

CA04, CA05, CA11 · encontrou P5, E4

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Red T-Shirt" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Red T-Shirt" na página
E a descrição do produto "Red T-Shirt" aparece
E o preço do produto "Red T-Shirt" é "$15.99"
E a imagem do produto "Red T-Shirt" é a dele
```

### Imagem da Backpack abre o detalhe dela

CA04 · encontrou P5

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Backpack" pela imagem
Então estou na página "detalhe do produto"
E vejo o produto "Backpack" na página
```

### Imagem da Bike Light abre o detalhe dela

CA04 · encontrou P5

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Bike Light" pela imagem
Então estou na página "detalhe do produto"
E vejo o produto "Bike Light" na página
```

### Imagem da Bolt T-Shirt abre o detalhe dela

CA04 · encontrou P5

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Bolt T-Shirt" pela imagem
Então estou na página "detalhe do produto"
E vejo o produto "Bolt T-Shirt" na página
```

### Imagem da Fleece Jacket abre o detalhe dela

CA04 · encontrou P5

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Fleece Jacket" pela imagem
Então estou na página "detalhe do produto"
E vejo o produto "Fleece Jacket" na página
```

### Imagem do Onesie abre o detalhe dele

CA04 · encontrou P5

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Onesie" pela imagem
Então estou na página "detalhe do produto"
E vejo o produto "Onesie" na página
```

### Imagem da Red T-Shirt abre o detalhe dela

CA04 · encontrou P5

```gherkin
Dado estou na página "catálogo"
Quando abro o detalhe de "Red T-Shirt" pela imagem
Então estou na página "detalhe do produto"
E vejo o produto "Red T-Shirt" na página
```

### Back to products volta do detalhe ao catálogo

CA06 · não encontrou bug

```gherkin
Dado abro o detalhe de "Onesie" pelo nome
E estou na página "detalhe do produto"
Quando clico em "Back to products"
Então estou na página "catálogo"
E vejo 6 produtos na página
```

### Back to products volta ao catálogo quando o detalhe foi aberto pelo carrinho

CA06, CA10 · não encontrou bug

```gherkin
Dado clico em "Add to cart" no produto "Bike Light"
E abro o carrinho
E abro o detalhe de "Bike Light" pelo nome
E estou na página "detalhe do produto"
Quando clico em "Back to products"
Então estou na página "catálogo"
E vejo 6 produtos na página
```

### Adicionar e remover a Backpack pelo catálogo

CA07, CA08, CA09 · encontrou P4, E3

```gherkin
Dado o botão do produto "Backpack" é "Add to cart"
Quando clico em "Add to cart" no produto "Backpack"
Então o botão do produto "Backpack" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Backpack"
Então o botão do produto "Backpack" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Backpack" na página
```

### Adicionar e remover a Bike Light pelo catálogo

CA07, CA08, CA09 · encontrou P4, E3

```gherkin
Dado o botão do produto "Bike Light" é "Add to cart"
Quando clico em "Add to cart" no produto "Bike Light"
Então o botão do produto "Bike Light" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Bike Light"
Então o botão do produto "Bike Light" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Bike Light" na página
```

### Adicionar e remover a Bolt T-Shirt pelo catálogo

CA07, CA08, CA09 · encontrou P3, E2

```gherkin
Dado o botão do produto "Bolt T-Shirt" é "Add to cart"
Quando clico em "Add to cart" no produto "Bolt T-Shirt"
Então o botão do produto "Bolt T-Shirt" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Bolt T-Shirt"
Então o botão do produto "Bolt T-Shirt" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Bolt T-Shirt" na página
```

### Adicionar e remover a Fleece Jacket pelo catálogo

CA07, CA08, CA09 · encontrou P3, E2

```gherkin
Dado o botão do produto "Fleece Jacket" é "Add to cart"
Quando clico em "Add to cart" no produto "Fleece Jacket"
Então o botão do produto "Fleece Jacket" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Fleece Jacket"
Então o botão do produto "Fleece Jacket" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Fleece Jacket" na página
```

### Adicionar e remover o Onesie pelo catálogo

CA07, CA08, CA09 · encontrou P4, E3

```gherkin
Dado o botão do produto "Onesie" é "Add to cart"
Quando clico em "Add to cart" no produto "Onesie"
Então o botão do produto "Onesie" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Onesie"
Então o botão do produto "Onesie" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Onesie" na página
```

### Adicionar e remover a Red T-Shirt pelo catálogo

CA07, CA08, CA09 · encontrou P3, E2

```gherkin
Dado o botão do produto "Red T-Shirt" é "Add to cart"
Quando clico em "Add to cart" no produto "Red T-Shirt"
Então o botão do produto "Red T-Shirt" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Red T-Shirt"
Então o botão do produto "Red T-Shirt" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Red T-Shirt" na página
```

### Adicionar e remover a Backpack pelo detalhe

CA07, CA08, CA09 · encontrou P4, P5, E3

```gherkin
Dado abro o detalhe de "Backpack" pelo nome
Quando clico em "Add to cart" no produto "Backpack"
Então o botão do produto "Backpack" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Backpack"
Então o botão do produto "Backpack" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Backpack" na página
```

### Adicionar e remover a Bike Light pelo detalhe

CA07, CA08, CA09 · encontrou P4, P5, E3

```gherkin
Dado abro o detalhe de "Bike Light" pelo nome
Quando clico em "Add to cart" no produto "Bike Light"
Então o botão do produto "Bike Light" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Bike Light"
Então o botão do produto "Bike Light" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Bike Light" na página
```

### Adicionar e remover a Bolt T-Shirt pelo detalhe

CA07, CA08, CA09 · encontrou P3, P5, E2

```gherkin
Dado abro o detalhe de "Bolt T-Shirt" pelo nome
Quando clico em "Add to cart" no produto "Bolt T-Shirt"
Então o botão do produto "Bolt T-Shirt" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Bolt T-Shirt"
Então o botão do produto "Bolt T-Shirt" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Bolt T-Shirt" na página
```

### Adicionar e remover a Fleece Jacket pelo detalhe

CA07, CA08, CA09 · encontrou P3, P5, E2

```gherkin
Dado abro o detalhe de "Fleece Jacket" pelo nome
Quando clico em "Add to cart" no produto "Fleece Jacket"
Então o botão do produto "Fleece Jacket" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Fleece Jacket"
Então o botão do produto "Fleece Jacket" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Fleece Jacket" na página
```

### Adicionar e remover o Onesie pelo detalhe

CA07, CA08, CA09 · encontrou P4, P5, E3

```gherkin
Dado abro o detalhe de "Onesie" pelo nome
Quando clico em "Add to cart" no produto "Onesie"
Então o botão do produto "Onesie" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Onesie"
Então o botão do produto "Onesie" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Onesie" na página
```

### Adicionar e remover a Red T-Shirt pelo detalhe

CA07, CA08, CA09 · encontrou P3, P5, E2

```gherkin
Dado abro o detalhe de "Red T-Shirt" pelo nome
Quando clico em "Add to cart" no produto "Red T-Shirt"
Então o botão do produto "Red T-Shirt" é "Remove"
E o ícone do carrinho mostra 1
Quando clico em "Remove" no produto "Red T-Shirt"
Então o botão do produto "Red T-Shirt" é "Add to cart"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então não vejo o produto "Red T-Shirt" na página
```

### Backpack adicionada pelo catálogo aparece no carrinho e é removida por ele

CA07, CA08, CA09, CA10, CA11 · não encontrou bug

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
Quando abro o carrinho
Então estou na página "carrinho"
E vejo 1 produtos na página
E vejo o produto "Backpack" na página
E a descrição do produto "Backpack" aparece
E o preço do produto "Backpack" é "$29.99"
Quando clico em "Remove" no produto "Backpack"
Então não vejo o produto "Backpack" na página
E o ícone do carrinho não mostra número
```

### Bike Light adicionada pelo catálogo aparece no carrinho e é removida por ele

CA07, CA08, CA09, CA10, CA11 · não encontrou bug

```gherkin
Dado clico em "Add to cart" no produto "Bike Light"
Quando abro o carrinho
Então estou na página "carrinho"
E vejo 1 produtos na página
E vejo o produto "Bike Light" na página
E a descrição do produto "Bike Light" aparece
E o preço do produto "Bike Light" é "$9.99"
Quando clico em "Remove" no produto "Bike Light"
Então não vejo o produto "Bike Light" na página
E o ícone do carrinho não mostra número
```

### Bolt T-Shirt adicionada pelo catálogo aparece no carrinho e é removida por ele

CA07, CA08, CA09, CA10, CA11 · encontrou P3, E2

```gherkin
Dado clico em "Add to cart" no produto "Bolt T-Shirt"
Quando abro o carrinho
Então estou na página "carrinho"
E vejo 1 produtos na página
E vejo o produto "Bolt T-Shirt" na página
E a descrição do produto "Bolt T-Shirt" aparece
E o preço do produto "Bolt T-Shirt" é "$15.99"
Quando clico em "Remove" no produto "Bolt T-Shirt"
Então não vejo o produto "Bolt T-Shirt" na página
E o ícone do carrinho não mostra número
```

### Fleece Jacket adicionada pelo catálogo aparece no carrinho e é removida por ele

CA07, CA08, CA09, CA10, CA11 · encontrou P3, E2

```gherkin
Dado clico em "Add to cart" no produto "Fleece Jacket"
Quando abro o carrinho
Então estou na página "carrinho"
E vejo 1 produtos na página
E vejo o produto "Fleece Jacket" na página
E a descrição do produto "Fleece Jacket" aparece
E o preço do produto "Fleece Jacket" é "$49.99"
Quando clico em "Remove" no produto "Fleece Jacket"
Então não vejo o produto "Fleece Jacket" na página
E o ícone do carrinho não mostra número
```

### Onesie adicionado pelo catálogo aparece no carrinho e é removido por ele

CA07, CA08, CA09, CA10, CA11 · não encontrou bug

```gherkin
Dado clico em "Add to cart" no produto "Onesie"
Quando abro o carrinho
Então estou na página "carrinho"
E vejo 1 produtos na página
E vejo o produto "Onesie" na página
E a descrição do produto "Onesie" aparece
E o preço do produto "Onesie" é "$7.99"
Quando clico em "Remove" no produto "Onesie"
Então não vejo o produto "Onesie" na página
E o ícone do carrinho não mostra número
```

### Red T-Shirt adicionada pelo catálogo aparece no carrinho e é removida por ele

CA07, CA08, CA09, CA10, CA11 · encontrou P3, E2

```gherkin
Dado clico em "Add to cart" no produto "Red T-Shirt"
Quando abro o carrinho
Então estou na página "carrinho"
E vejo 1 produtos na página
E vejo o produto "Red T-Shirt" na página
E a descrição do produto "Red T-Shirt" aparece
E o preço do produto "Red T-Shirt" é "$15.99"
Quando clico em "Remove" no produto "Red T-Shirt"
Então não vejo o produto "Red T-Shirt" na página
E o ícone do carrinho não mostra número
```

### Backpack adicionada pelo detalhe entra no carrinho e o nome abre o detalhe dela

CA07, CA10 · encontrou P5

```gherkin
Dado abro o detalhe de "Backpack" pelo nome
E clico em "Add to cart" no produto "Backpack"
Quando abro o carrinho
Então vejo 1 produtos na página
E vejo o produto "Backpack" na página
Quando abro o detalhe de "Backpack" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Backpack" na página
E o botão do produto "Backpack" é "Remove"
```

### Bike Light adicionada pelo detalhe entra no carrinho e o nome abre o detalhe dela

CA07, CA10 · encontrou P5

```gherkin
Dado abro o detalhe de "Bike Light" pelo nome
E clico em "Add to cart" no produto "Bike Light"
Quando abro o carrinho
Então vejo 1 produtos na página
E vejo o produto "Bike Light" na página
Quando abro o detalhe de "Bike Light" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Bike Light" na página
E o botão do produto "Bike Light" é "Remove"
```

### Bolt T-Shirt adicionada pelo detalhe entra no carrinho e o nome abre o detalhe dela

CA07, CA10 · encontrou P3, P5, E2

```gherkin
Dado abro o detalhe de "Bolt T-Shirt" pelo nome
E clico em "Add to cart" no produto "Bolt T-Shirt"
Quando abro o carrinho
Então vejo 1 produtos na página
E vejo o produto "Bolt T-Shirt" na página
Quando abro o detalhe de "Bolt T-Shirt" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Bolt T-Shirt" na página
E o botão do produto "Bolt T-Shirt" é "Remove"
```

### Fleece Jacket adicionada pelo detalhe entra no carrinho e o nome abre o detalhe dela

CA07, CA10 · encontrou P3, P5, E2

```gherkin
Dado abro o detalhe de "Fleece Jacket" pelo nome
E clico em "Add to cart" no produto "Fleece Jacket"
Quando abro o carrinho
Então vejo 1 produtos na página
E vejo o produto "Fleece Jacket" na página
Quando abro o detalhe de "Fleece Jacket" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Fleece Jacket" na página
E o botão do produto "Fleece Jacket" é "Remove"
```

### Onesie adicionado pelo detalhe entra no carrinho e o nome abre o detalhe dele

CA07, CA10 · encontrou P5

```gherkin
Dado abro o detalhe de "Onesie" pelo nome
E clico em "Add to cart" no produto "Onesie"
Quando abro o carrinho
Então vejo 1 produtos na página
E vejo o produto "Onesie" na página
Quando abro o detalhe de "Onesie" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Onesie" na página
E o botão do produto "Onesie" é "Remove"
```

### Red T-Shirt adicionada pelo detalhe entra no carrinho e o nome abre o detalhe dela

CA07, CA10 · encontrou P3, P5, E2

```gherkin
Dado abro o detalhe de "Red T-Shirt" pelo nome
E clico em "Add to cart" no produto "Red T-Shirt"
Quando abro o carrinho
Então vejo 1 produtos na página
E vejo o produto "Red T-Shirt" na página
Quando abro o detalhe de "Red T-Shirt" pelo nome
Então estou na página "detalhe do produto"
E vejo o produto "Red T-Shirt" na página
E o botão do produto "Red T-Shirt" é "Remove"
```

### Ícone acompanha a quantidade até os seis produtos

CA07, CA09, CA10 · encontrou P3, E2

```gherkin
Dado o ícone do carrinho não mostra número
Quando clico em "Add to cart" no produto "Backpack"
Então o ícone do carrinho mostra 1
Quando clico em "Add to cart" no produto "Bike Light"
Então o ícone do carrinho mostra 2
Quando clico em "Add to cart" no produto "Bolt T-Shirt"
Então o ícone do carrinho mostra 3
Quando clico em "Add to cart" no produto "Fleece Jacket"
Então o ícone do carrinho mostra 4
Quando clico em "Add to cart" no produto "Onesie"
Então o ícone do carrinho mostra 5
Quando clico em "Add to cart" no produto "Red T-Shirt"
Então o ícone do carrinho mostra 6
Quando abro o carrinho
Então vejo 6 produtos na página
```

### Remover um produto pelo carrinho mantém os outros

CA08, CA09, CA10 · encontrou P3, E2

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E clico em "Add to cart" no produto "Bolt T-Shirt"
E clico em "Add to cart" no produto "Onesie"
E abro o carrinho
Quando clico em "Remove" no produto "Bolt T-Shirt"
Então vejo 2 produtos na página
E não vejo o produto "Bolt T-Shirt" na página
E vejo o produto "Backpack" na página
E vejo o produto "Onesie" na página
E o ícone do carrinho mostra 2
```

### Remover um produto pelo catálogo mantém os outros

CA08, CA09 · encontrou P3, P4, E2, E3

```gherkin
Dado clico em "Add to cart" no produto "Bike Light"
E clico em "Add to cart" no produto "Fleece Jacket"
Quando clico em "Remove" no produto "Bike Light"
Então o botão do produto "Bike Light" é "Add to cart"
E o botão do produto "Fleece Jacket" é "Remove"
E o ícone do carrinho mostra 1
Quando abro o carrinho
Então vejo o produto "Fleece Jacket" na página
E não vejo o produto "Bike Light" na página
```

### Produto adicionado pelo catálogo pode ser removido pelo detalhe e o catálogo reflete a remoção

CA07, CA08, CA09 · encontrou P4, P5, E3

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
Quando abro o detalhe de "Backpack" pelo nome
Então o botão do produto "Backpack" é "Remove"
Quando clico em "Remove" no produto "Backpack"
E clico em "Back to products"
Então o botão do produto "Backpack" é "Add to cart"
E o ícone do carrinho não mostra número
```

### Continue Shopping volta ao catálogo e mantém os produtos

CA12, CA09 · não encontrou bug

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E clico em "Add to cart" no produto "Onesie"
E abro o carrinho
Quando clico em "Continue Shopping"
Então estou na página "catálogo"
E o ícone do carrinho mostra 2
E o botão do produto "Backpack" é "Remove"
E o botão do produto "Onesie" é "Remove"
Quando abro o carrinho
Então vejo 2 produtos na página
E vejo o produto "Backpack" na página
E vejo o produto "Onesie" na página
```

### Campos do checkout mantêm os valores digitados

CA13 · encontrou P6, E5

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
Quando clico em "Checkout"
Então estou na página "dados do checkout"
Quando preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
Então o campo "nome" contém "Maria"
E o campo "sobrenome" contém "Silva"
E o campo "CEP" contém "01310-100"
```

### Três campos preenchidos abrem o resumo

CA15 · encontrou P6, E5

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
Quando clico em "Continue"
Então estou na página "resumo da compra"
E não vejo mensagem de erro
```

### Continuar com todos os campos vazios pede o nome

CA14 · não encontrou bug

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
Quando clico em "Continue"
Então estou na página "dados do checkout"
E vejo a mensagem "Error: First Name is required"
```

### Continuar sem o nome

CA14 · encontrou P6

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
Quando clico em "Continue"
Então estou na página "dados do checkout"
E vejo a mensagem "Error: First Name is required"
```

### Continuar sem o sobrenome

CA14 · encontrou E6

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
E preencho o campo "CEP" com "01310-100"
Quando clico em "Continue"
Então estou na página "dados do checkout"
E vejo a mensagem "Error: Last Name is required"
```

### Continuar sem o CEP

CA14 · encontrou P6, E5

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
Quando clico em "Continue"
Então estou na página "dados do checkout"
E vejo a mensagem "Error: Postal Code is required"
```

### Só o nome preenchido pede o sobrenome antes do CEP

CA14 · encontrou E6

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
Quando clico em "Continue"
Então estou na página "dados do checkout"
E vejo a mensagem "Error: Last Name is required"
```

### Só o sobrenome preenchido pede o nome antes do CEP

CA14 · encontrou P6

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "sobrenome" com "Silva"
Quando clico em "Continue"
Então estou na página "dados do checkout"
E vejo a mensagem "Error: First Name is required"
```

### Só o CEP preenchido pede o nome antes do sobrenome

CA14 · não encontrou bug

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "CEP" com "01310-100"
Quando clico em "Continue"
Então estou na página "dados do checkout"
E vejo a mensagem "Error: First Name is required"
```

### Preencher os campos depois do erro permite continuar

CA14, CA15 · encontrou P6, E5

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E clico em "Continue"
E vejo a mensagem "Error: First Name is required"
Quando preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
E clico em "Continue"
Então estou na página "resumo da compra"
```

### Resumo com um produto arredonda o imposto de 2.3992 para 2.40

CA11, CA16 · encontrou P6, P7, E5

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
Quando clico em "Continue"
Então vejo 1 produtos na página
E vejo o produto "Backpack" na página
E o preço do produto "Backpack" é "$29.99"
E a soma dos produtos é "$29.99"
E o imposto é "$2.40"
E o total é "$32.39"
```

### Resumo com os seis produtos mostra preços, soma, imposto e total

CA11, CA16 · encontrou P3, P6, P7, E2, E5

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E clico em "Add to cart" no produto "Bike Light"
E clico em "Add to cart" no produto "Bolt T-Shirt"
E clico em "Add to cart" no produto "Fleece Jacket"
E clico em "Add to cart" no produto "Onesie"
E clico em "Add to cart" no produto "Red T-Shirt"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
Quando clico em "Continue"
Então vejo 6 produtos na página
E o preço do produto "Backpack" é "$29.99"
E o preço do produto "Bike Light" é "$9.99"
E o preço do produto "Bolt T-Shirt" é "$15.99"
E o preço do produto "Fleece Jacket" é "$49.99"
E o preço do produto "Onesie" é "$7.99"
E o preço do produto "Red T-Shirt" é "$15.99"
E a soma dos produtos é "$129.94"
E o imposto é "$10.40"
E o total é "$140.34"
```

### Resumo não inclui produto removido do carrinho

CA08, CA16 · encontrou P3, P6, P7, E2, E5

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E clico em "Add to cart" no produto "Bike Light"
E clico em "Add to cart" no produto "Fleece Jacket"
E abro o carrinho
E clico em "Remove" no produto "Fleece Jacket"
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
Quando clico em "Continue"
Então vejo 2 produtos na página
E vejo o produto "Backpack" na página
E vejo o produto "Bike Light" na página
E não vejo o produto "Fleece Jacket" na página
E a soma dos produtos é "$39.98"
E o imposto é "$3.20"
E o total é "$43.18"
```

### Cancel nos dados do checkout volta ao carrinho com os produtos

CA17 · não encontrou bug

```gherkin
Dado clico em "Add to cart" no produto "Bike Light"
E clico em "Add to cart" no produto "Onesie"
E abro o carrinho
E clico em "Checkout"
Quando clico em "Cancel"
Então estou na página "carrinho"
E vejo 2 produtos na página
E vejo o produto "Bike Light" na página
E vejo o produto "Onesie" na página
E o ícone do carrinho mostra 2
```

### Cancel no resumo volta ao catálogo com os produtos no carrinho

CA17 · encontrou P6, E5

```gherkin
Dado clico em "Add to cart" no produto "Bike Light"
E clico em "Add to cart" no produto "Onesie"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
E clico em "Continue"
E estou na página "resumo da compra"
Quando clico em "Cancel"
Então estou na página "catálogo"
E o ícone do carrinho mostra 2
Quando abro o carrinho
Então vejo 2 produtos na página
E vejo o produto "Bike Light" na página
E vejo o produto "Onesie" na página
```

### Finish conclui a compra e esvazia o carrinho

CA18, CA09 · encontrou P6, P8, E5, E7

```gherkin
Dado clico em "Add to cart" no produto "Backpack"
E clico em "Add to cart" no produto "Bike Light"
E abro o carrinho
E clico em "Checkout"
E preencho o campo "nome" com "Maria"
E preencho o campo "sobrenome" com "Silva"
E preencho o campo "CEP" com "01310-100"
E clico em "Continue"
Quando clico em "Finish"
Então estou na página "confirmação"
E vejo a mensagem "Thank you for your order!"
E o ícone do carrinho não mostra número
Quando abro o carrinho
Então vejo 0 produtos na página
Quando clico em "Continue Shopping"
Então o botão do produto "Backpack" é "Add to cart"
E o botão do produto "Bike Light" é "Add to cart"
```

### About aponta para o site institucional

CA19 · encontrou P9

```gherkin
Dado estou na página "catálogo"
Então o item "About" do menu aponta para o site institucional
```
