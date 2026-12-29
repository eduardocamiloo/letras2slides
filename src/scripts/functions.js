function prepareScreen() {
    pauseMedia();
}

async function getText() {
    let paragraphs = await extractText();
    return mergeDuplicatedParagraphs(paragraphs);
}

function initFirstSlide(lyrics) {
    window.l2s = window.l2s || {};

    window.l2s.index = 0;
    window.l2s.lyrics = lyrics;
    window.l2s.fontSizeAdjust = 0;
    window.l2s.fontSizes = null;
    window.l2s.fontSizeIndex = 17;

    createOverlay();
    createContentDiv();
    createRepetitionsDiv();
    createIndexDiv();
    createNextVerseDiv();
    insertParagraphOnScreen();
    fitFontSize();
}

function monitorKeys(event) {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "+", "-"];
    if (!keys.includes(event.key) || event.ctrlKey || event.metaKey) return;

    // O site não deve reagir às teclas da apresentação
    event.preventDefault();
    event.stopPropagation();

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextSlide();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        previousSlide();
    } else if (event.key === "+") {
        increaseFontSize();
    } else if (event.key === "-") {
        decreaseFontSize();
    }
}