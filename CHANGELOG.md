# Registro de mudanças:

## [1.0.0] - 16/01/2025
### Primeira versão do projeto:
- Foi criado o projeto somente com o nessesário para a ideia, que é a criação de uma apresentação de slides com as letras do site letras.mus.br.


## [1.1.0] - 17/02/2025
### Adicionado:
- Adicionada transição (de 200ms) entre os slides.
- Adicionado um índice abaixo dos slides, com "Slide atual / Total de slides".
- A pessoa pode aumentar a letra do slide usando a tecla "+" ou diminuir a letra usando a tecla "-".
- Para fechar os slides (e a extensão), é só clicar 2 vezes na tecla "Esc".
- Além de passar os slides para frente com as setas de direita ou para baixo, também poderá usar a tecla espaço.
- Todas as letras em maiúsculo.


## [1.1.1] - 24/02/2025
### Adicionado:
- Agora quando você for aumentar o tamanho da letra, o índice também aumentará de 3 em 3px;

### Alterado:
- Tamanho inicial da letra do índice: 20px;
- Fechar a extensão foi mudado de 2x"Esc" para "e";

### Removido:
- Transição de 200ms entre slides retirada;
- Tecla de espaço não poderá mais ser utilizada para passar os slides;


## [1.2.0] - 14/10/2025
### Adicionado:
- Quando dois ou mais parágrafos consecutivos são iguais, é mostrada uma marcação de repetição para que só seja apresentado uma vez.

### Alterado:
- Agora o índice da apresentação de slides ficará à direita e em baixo, na cor cinza.
- O código-fonte conta com uma nova estrutura/organização mais limpa!

### Removido:
- O atalho de sair da apresentação de slides (tecla "e") foi removido.


## [1.2.1] - 05/01/2026
### Adicionado:
- Se o mouse ficar parado por 2s, ele e o índice somem da tela. Porém caso seja movimentado voltarão normalmente.

### Alterado:
- Manifesto da extensão foi movido para a raiz do projeto. Assim poderá ser carregado compactado.
- Correção no erro de tela cheia que acontecia em algumas letras.

## [1.3.0] - 29/12/2026
### Adicionado:
- Suporte aos sites Cifra Club, Vagalume e LyricFind.
- O tamanho da letra é calculado automaticamente a partir do maior slide, com limite máximo, e vale para todos os slides. Se um slide muito grande deixasse a letra pequena demais, só ele encolhe.
- O primeiro verso do próximo slide aparece em cinza, embaixo, no centro.
- Vídeos e áudios da página são pausados ao abrir a apresentação.

### Alterado:
- A apresentação fica acima de qualquer anúncio da página.
- O índice não muda mais de tamanho com `+` e `-`.
- Novo ícone da extensão.

### Corrigido:
- Barra de rolagem vertical que aparecia em alguns sites.
