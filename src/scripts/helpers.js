function isEqualParagraphs(paragraphA, paragraphB) {
    if (paragraphA?.length !== paragraphB?.length) return false;
    // Ignora pontuação: os sites nem sempre escrevem a repetição igual ("Galileu!" e "Galileu")
    const words = verse => verse.replace(/[^\p{L}\p{N}]/gu, "");
    return paragraphA.every((val, i) => words(val) === words(paragraphB[i]));
}

function mergeDuplicatedParagraphs(paragraphs) {
    const merged = [];

    for (let i = 0; i < paragraphs.length; i++) {
        const current = paragraphs[i];
        const next = paragraphs[i + 1];

        if (!next) {
            merged.push(current);
            break;
        }

        if (isEqualParagraphs(current.verses, next.verses)) {
            let repetitions = 1;
            while (isEqualParagraphs(paragraphs[i].verses, paragraphs[i + repetitions]?.verses)) {
                repetitions++;
            }

            merged.push({ ...current, repetitions });

            i += repetitions - 1;
        } else {
            merged.push({
                ...current,
                repetitions: 1
            });
        }
    }

    return merged;
}

function createOverlay() {
    const overlay = document.createElement("div");
    overlay.id = 'l2s-overlay';

    document.body.appendChild(overlay);
}

function pauseMedia() {
    document.querySelectorAll("video, audio").forEach(media => media.pause());
}

function createContentDiv() {
    const contentDiv = document.createElement("div");
    contentDiv.id = 'l2s-content-div';

    document.getElementById('l2s-overlay').appendChild(contentDiv);
}

function createRepetitionsDiv() {
    const repetitionsDiv = document.createElement("div");
    repetitionsDiv.id = 'l2s-repetitions-div';

    document.getElementById('l2s-overlay').appendChild(repetitionsDiv);
}

// Primeiro verso do próximo slide, para quem está passando os slides
function createNextVerseDiv() {
    const nextVerseDiv = document.createElement("div");
    nextVerseDiv.id = 'l2s-next-div';
    nextVerseDiv.style.fontSize = window.l2s.fontSizeIndex + 'px';

    document.getElementById('l2s-overlay').appendChild(nextVerseDiv);
}

function createIndexDiv() {
    const indexDiv = document.createElement("div");
    indexDiv.id = 'l2s-index-div';
    indexDiv.style.fontSize = window.l2s.fontSizeIndex + 'px';
    indexDiv.innerHTML = `${window.l2s.index + 1} / ${window.l2s.lyrics.length}`;

    document.getElementById('l2s-overlay').appendChild(indexDiv);
}

function insertParagraphOnScreen() {
    const { verses, repetitions } = window.l2s.lyrics[window.l2s.index];

    document.getElementById('l2s-content-div').textContent = verses.join('\n');

    const repetitionsDiv = document.getElementById('l2s-repetitions-div');
    if (repetitions === 1) {
        repetitionsDiv.style.display = 'none';
    } else {
        repetitionsDiv.style.display = 'block';
        repetitionsDiv.textContent = repetitions + 'x';
    }

    const next = window.l2s.lyrics[window.l2s.index + 1];
    let preview = next ? next.verses[0] : '';
    // Reticências indicam que o próximo slide tem mais versos (o CSS corta os versos muito longos)
    if (next?.verses.length > 1) preview = preview.replace(/[.,;:]+$/, '') + '...';
    document.getElementById('l2s-next-div').textContent = preview;

    // Na primeira vez os tamanhos ainda não foram calculados
    if (window.l2s.fontSizes) updateFontSize();
}

function updateIndex() {
    const indexDiv = document.getElementById('l2s-index-div');
    indexDiv.innerHTML = `${window.l2s.index + 1} / ${window.l2s.lyrics.length}`;
}

function nextSlide() {
    if (window.l2s.index < window.l2s.lyrics.length - 1) {
        window.l2s.index++;
        updateIndex();
        insertParagraphOnScreen();
    }
}

function previousSlide() {
    if (window.l2s.index > 0) {
        window.l2s.index--;
        updateIndex();
        insertParagraphOnScreen();
    }
}

// Tamanhos em vh (porcentagem da altura da tela)
const MAX_FONT_SIZE = 10;
// Um slide grande não encolhe os outros para menos que isto
const MIN_SHARED_FONT_SIZE = 6;
const MIN_FONT_SIZE_WITHOUT_WRAP = 5;

// Mede o espaço que um slide ocupa com a letra em um dado tamanho
function measureSlide({ verses, repetitions }, fontSize, wrap) {
    const probe = document.createElement('div');
    probe.id = 'l2s-content-div';
    probe.style.fontSize = fontSize + 'vh';
    probe.style.position = 'absolute';
    probe.style.visibility = 'hidden';
    probe.style.whiteSpace = wrap ? 'pre-line' : 'pre';
    probe.style.width = wrap ? '90vw' : 'max-content';
    probe.textContent = (repetitions > 1 ? [...verses, repetitions + 'x'] : verses).join('\n');
    document.getElementById('l2s-overlay').appendChild(probe);

    const size = { width: probe.scrollWidth, height: probe.offsetHeight };
    probe.remove();
    return size;
}

// Maior tamanho com que um slide cabe na tela
function largestFontSize(slide) {
    const maxWidth = window.innerWidth * 0.9;
    const maxHeight = window.innerHeight * 0.8;

    const { width, height } = measureSlide(slide, MAX_FONT_SIZE, false);
    const size = MAX_FONT_SIZE * Math.min(1, maxWidth / width, maxHeight / height) * 0.98;

    // Letra pequena demais com um verso por linha: tenta ganhar tamanho quebrando os versos.
    // Se o limite for a altura, quebrar não ajuda e o tamanho calculado acima é mantido.
    for (let wrapped = MIN_FONT_SIZE_WITHOUT_WRAP; wrapped > size; wrapped -= 0.25) {
        const measure = measureSlide(slide, wrapped, true);
        // +1 por causa do arredondamento de scrollWidth
        if (measure.width <= maxWidth + 1 && measure.height <= maxHeight) return wrapped;
    }

    return size;
}

// Todos os slides usam o tamanho do maior deles. Se isso deixar a letra pequena demais,
// os outros param em MIN_SHARED_FONT_SIZE e só os que não cabem ficam menores.
function fitFontSize() {
    const largest = window.l2s.lyrics.map(largestFontSize);
    const shared = Math.max(Math.min(...largest), MIN_SHARED_FONT_SIZE);

    window.l2s.fontSizes = largest.map(size => Math.min(size, shared));
    updateFontSize();
}

function updateFontSize() {
    const size = Math.max(1, window.l2s.fontSizes[window.l2s.index] + window.l2s.fontSizeAdjust);

    document.getElementById('l2s-content-div').style.fontSize = size + 'vh';
    document.getElementById('l2s-repetitions-div').style.fontSize = size + 'vh';
}

function increaseFontSize() {
    window.l2s.fontSizeAdjust++;
    updateFontSize();
}

function decreaseFontSize() {
    window.l2s.fontSizeAdjust--;
    updateFontSize();
}
