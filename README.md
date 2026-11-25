# Golpe ou não?

Landing page educativa sobre golpes digitais, feita como atividade de extensão do curso de Análise e Desenvolvimento de Sistemas da FASIPE Cuiabá, dentro do tema Direito e Cidadania.

Desenvolvido para a comunidade.

## Conteúdo

- Teste interativo com seis mensagens para identificar o que é golpe e o que é seguro
- Números sobre golpes digitais no Brasil e em Mato Grosso, com fonte
- Os golpes mais comuns e o que fazer em cada caso
- Casos reais que viraram notícia (golpes, vazamentos e multas da ANPD) e o que cada um ensina
- Prints de golpes que apareceram em reportagens, recriados com nomes, números e links inventados
- Sinais de alerta
- Passo a passo para quem caiu em um golpe, incluindo o botão de contestação do Pix
- LGPD na prática: direitos do titular e como fazer o pedido, inclusive na ANPD
- Direitos do cidadão diante de fraudes digitais
- Quem fez: os nomes do grupo e a faculdade
- Fontes de todas as informações (revisadas em novembro de 2026)

## Acessibilidade

- Fonte Atkinson Hyperlegible, pensada para leitura fácil
- Navegação completa por teclado, com link para pular ao conteúdo
- Respostas do teste anunciadas para leitores de tela
- Animações desligadas para quem ativa a opção de reduzir movimento no sistema
- Layout adaptado para celular, tablet e computador

## Tecnologias

HTML, CSS e JavaScript, sem frameworks e sem etapa de build. As fontes são carregadas pelo Google Fonts.

## Estrutura

```
index.html             página principal
css/style.css          estilos, componentes e animações
js/quiz.js             lógica do teste interativo e do botão de compartilhar
js/encaixe.js          encaixe suave entre as seções ao rolar
img/favicon.svg        ícone do site
img/og-image.png       imagem de prévia ao compartilhar o link (1200x630)
img/fasipe.png         logo da FASIPE Cuiabá (rodapé e Quem fez)
```

## Como executar

Abra o arquivo `index.html` no navegador. Não é preciso instalar nada.

## Publicação

O site é publicado com o GitHub Pages a partir da branch `main`.

## Aviso

Conteúdo educativo. Não substitui orientação jurídica.
