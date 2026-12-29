# Letras2Slides

Extensão de navegador que transforma a letra de uma música em uma **apresentação de slides** em tela cheia, com um clique. Foi pensada para igrejas, mas serve em qualquer lugar.

## Sites suportados

| Site | Página para abrir |
| --- | --- |
| [Letras](https://www.letras.mus.br/) | a página da letra |
| [Cifra Club](https://www.cifraclub.com.br/) | a página da cifra ou da letra |
| [Vagalume](https://www.vagalume.com.br/) | a página da letra |
| [LyricFind](https://lyrics.lyricfind.com/) | a página da letra |

No Cifra Club, a letra vem da página "letra" da música. Se ela não existir, a extensão tira os acordes e as tablaturas da cifra, e a divisão dos slides pode ficar um pouco diferente.

## Instalação

A extensão usa o Manifest V3 e funciona em navegadores baseados no Chromium (Chrome, Edge, Brave).

### Pela Chrome Web Store

[Instale o Letras2Slides pela Chrome Web Store](https://chromewebstore.google.com/detail/letras2slides/pkbakmcdfjjakhfficaoecphgipjabdj?hl=pt-BR) e clique em **Usar no Chrome**.

### Manual

1. Baixe o projeto (`git clone` ou **Code > Download ZIP** e extraia).
2. Abra `chrome://extensions`.
3. Ative o **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** e selecione a pasta do projeto, onde está o `manifest.json`.

Depois de atualizar o projeto, recarregue a extensão nessa mesma tela e recarregue a página da música.

## Como usar

1. Abra a música em um dos sites suportados.
2. Clique no ícone da extensão.
3. Passe os slides com as setas.

Para sair da tela cheia, aperte `Esc`; clicar no ícone de novo volta para ela. Para fechar a apresentação, recarregue a página.

## Comandos do teclado

| Tecla | Ação |
| --- | --- |
| Seta para a direita ou para baixo | Próximo slide |
| Seta para a esquerda ou para cima | Slide anterior |
| `+` | Aumentar a letra |
| `-` | Diminuir a letra |

## Como os slides são montados

- Cada estrofe vira um slide, em letras maiúsculas.
- Estrofes iguais em sequência viram um slide só, com a marcação `2x`, `3x` etc.
- Embaixo, no centro, aparece em cinza o primeiro verso do próximo slide, com `...` se houver mais versos ou se ele for longo demais.
- O índice (slide atual / total) e o mouse somem após 2 segundos parados.
- `+` e `-` mudam só a letra; o índice e o próximo verso mantêm o tamanho.

### Tamanho da letra

Todos os slides usam o mesmo tamanho: o maior com que o maior slide cabe na tela, até o limite de 10% da altura. Se um slide muito grande fosse deixar a letra menor que 6% da altura, os outros ficam em 6% e só os que não cabem encolhem.

Os valores são `MAX_FONT_SIZE` e `MIN_SHARED_FONT_SIZE`, em [helpers.js](src/scripts/helpers.js).

## Estrutura

| Arquivo | Conteúdo |
| --- | --- |
| `manifest.json` | Configuração da extensão |
| `src/scripts/background.js` | Ação do clique no ícone |
| `src/scripts/extractors.js` | Leitura da letra em cada site |
| `src/scripts/helpers.js` | Slides, repetições e tamanho da letra |
| `src/scripts/functions.js` | Início da apresentação e teclado |
| `src/scripts/hide-cursor.js` | Esconde o mouse e o índice |
| `src/styles/style.css` | Aparência da apresentação |

As mudanças de cada versão estão no [CHANGELOG](CHANGELOG.md).
