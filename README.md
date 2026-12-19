<div align="center">

# Flora Elegante · Site de floricultura

**Site de uma floricultura premium fictícia com catálogo, página de produto, três temas de cor que o visitante escolhe e formulário de contato.**

[![Demo ao vivo](https://img.shields.io/badge/demo-ao%20vivo-2D5016?style=flat-square)](https://betobelch.github.io/Floricultura-Site/)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue?style=flat-square)](LICENSE)

🇧🇷 Português · [🇺🇸 English](README.en.md)

</div>

![Página inicial da Flora Elegante: título "Elegância natural em cada arranjo", botões Explorar Coleção e Nossa História, foto de flores e o seletor de temas na lateral](docs/inicio.png)

> Projeto de estudo (2025). A floricultura é fictícia.

## O problema

Floriculturas vendem um produto que entra pelos olhos, mas muitas ainda dependem só do Instagram ou de um catálogo em
PDF. Falta um site que passe o mesmo cuidado do arranjo: fotos grandes, informação clara sobre tamanhos e entrega, e
um caminho curto até o pedido ou o contato.

## A solução

Um site de duas páginas, em HTML, CSS e JavaScript puro:

- **Página inicial** com apresentação, sobre, coleção de produtos, serviços (eventos, assinatura mensal, consultoria floral, entrega expressa), contato e newsletter.
- **Página de produto** com galeria de fotos, escolha de tamanho (o preço muda junto), cor, quantidade, favorito e abas de descrição, cuidados, entrega e avaliações.
- **Três temas de cor** (clássico verde-floresta, elegante preto e bege, moderno cinza-azulado), trocados pelos botões na lateral e lembrados pelo navegador.
- **Layout responsivo** com menu mobile, tipografia Cormorant Garamond com Inter e animações suaves.

![Página de produto do Buquê Clássico de Rosas, com foto grande, avaliações, descrição e diferenciais](docs/produto.png)

## Tecnologias

HTML semântico, CSS com variáveis (cada tema redefine as cores em `[data-theme]`), JavaScript puro e `localStorage`
para lembrar o tema. Sem frameworks nem build.

## Resultado

- **Demo no ar** em [betobelch.github.io/Floricultura-Site](https://betobelch.github.io/Floricultura-Site/).
- **Sem erros e sem links quebrados:** as duas páginas foram conferidas no navegador. A página de produto tinha imagens de placeholder que não carregavam, um erro de JavaScript que travava o menu e links para a página inicial que não funcionavam; tudo foi corrigido.
- **Personalização sem recarregar:** o visitante troca o tema e a escolha continua na próxima visita.

## Como rodar

Abra `index.html` no navegador ou use um servidor local (por exemplo, Live Server no VS Code). Não há dependências.

### Criar um tema novo

Em `src/css/styles.css`, copie um bloco `[data-theme="..."]`, troque as cores e adicione um botão com o mesmo
`data-theme` no seletor de temas do `index.html`.

## Estrutura

```
index.html              página inicial
src/
  page/produto.html     página de produto
  css/styles.css        estilos gerais e temas
  css/produto.css       estilos da página de produto
  js/script.js          temas, menu mobile, rolagem e formulários
  js/produto.js         galeria, tamanho, cor, quantidade e abas
  assets/img/           fotos
docs/                   capturas de tela
```

## Licença

Código sob a [licença MIT](LICENSE). As fotos são de bancos de imagens e servem só para demonstração.

---

<div align="center">

Feito por **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)

</div>
