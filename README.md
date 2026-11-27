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
js/capas.js            seções que se cobrem escurecendo, rodapé por baixo e fitas que inclinam
js/encaixe.js          encaixe suave entre as seções ao rolar (nas trocas, só quem rola mexe)
js/numeros.js          contador ao vivo e plaquinhas de aeroporto da seção de números
js/fita.js             fitas de alerta: param no toque e levam à parte do site de cada frase
js/aparecer.js         títulos que sobem atrás do fio, carimbo nos prints e notificações chegando
js/cartoes.js          cartões dos golpes comuns que viram (mensagem na frente, explicação atrás)
js/detector.js         detector de golpe em "Desconfie quando"
img/favicon.svg        ícone do site
img/og-image.png       imagem de prévia ao compartilhar o link (1200x630)
img/fasipe.png         logo da FASIPE Cuiabá (rodapé)
img/pexels-*.jpg       fotos ilustrativas da Pexels (licença livre)
```

## Como executar

Abra o arquivo `index.html` no navegador. Não é preciso instalar nada.

## Publicação

O site é publicado com o GitHub Pages a partir da branch `main`.

## Aviso

Conteúdo educativo. Não substitui orientação jurídica.
