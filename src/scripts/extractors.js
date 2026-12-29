// Cada site guarda a letra de um jeito. Todas as funções devolvem [{ verses, repetitions }].

function textToParagraphs(text) {
    return text
        .replace(/\u200B/g, "")
        .split(/\n\s*\n/)
        .map(block => block.split("\n").map(verse => verse.trim().toUpperCase()).filter(Boolean))
        .filter(verses => verses.length)
        .map(verses => ({ verses, repetitions: 1 }));
}

// Texto de um elemento, onde <br> vira quebra de linha. Blocos (anúncios, players) são ignorados.
function nodeToText(node) {
    const ignored = ["DIV", "SCRIPT", "STYLE", "IFRAME", "INS", "VIDEO"];

    return Array.from(node.childNodes).map(child => {
        if (child.nodeType === Node.TEXT_NODE) return child.textContent.replace(/\n/g, " ");
        if (child.nodeName === "BR") return "\n";
        if (child.nodeType !== Node.ELEMENT_NODE || ignored.includes(child.nodeName)) return "";
        return nodeToText(child);
    }).join("");
}

function elementsToParagraphs(elements) {
    return textToParagraphs(Array.from(elements).map(nodeToText).join("\n\n"));
}

async function fetchDocument(url) {
    const response = await fetch(url);
    if (!response.ok) return null;
    return new DOMParser().parseFromString(await response.text(), "text/html");
}

function extractLetras() {
    return elementsToParagraphs(document.querySelectorAll(".lyric-original p"));
}

function extractVagalume() {
    const lyrics = document.querySelector("#lyrics");
    return lyrics ? elementsToParagraphs([lyrics]) : [];
}

async function extractLyricFind() {
    // Busca a página de novo: os dados embutidos ficam velhos ao navegar dentro do site.
    const page = await fetchDocument(location.href);
    const data = page?.getElementById("__NEXT_DATA__")?.textContent;
    if (!data) return [];

    const lyrics = JSON.parse(data).props?.pageProps?.songData?.track?.lyrics;
    return lyrics ? textToParagraphs(lyrics.replace(/\r/g, "")) : [];
}

// Plano B do Cifra Club: tira acordes, tablaturas e marcações da cifra.
function chordSheetToParagraphs(sheet) {
    const copy = sheet.cloneNode(true);
    const CHORD = "\u0001";

    copy.querySelectorAll(".tabs").forEach(tab => tab.remove());
    copy.querySelectorAll("b").forEach(chord => chord.replaceWith(CHORD));

    const lines = [];
    copy.textContent.replace(/\u200B/g, "").split("\n").forEach(line => {
        // [Refrão], [Intro]... separam os slides
        if (/^\s*\[.*?\]/.test(line)) {
            lines.push("");
            return;
        }

        // Linha só de acordes
        if (line.includes(CHORD) && !/\p{L}/u.test(line.replaceAll(CHORD, ""))) return;

        // Anotações como (sem capotraste) ou (2x)
        if (/^\s*\(.*\)\s*$/.test(line)) return;

        lines.push(line.replaceAll(CHORD, "").replace(/\s+/g, " "));
    });

    return textToParagraphs(lines.join("\n"));
}

async function extractCifraClub() {
    const [artist, song] = location.pathname.split("/").filter(Boolean);
    const selector = "[data-chord-content] p";

    let paragraphs = [];
    if (artist && song) {
        const page = await fetchDocument(`/${artist}/${song}/letra/`).catch(() => null);
        if (page) paragraphs = elementsToParagraphs(page.querySelectorAll(selector));
    }

    if (paragraphs.length) return paragraphs;

    const sheet = document.querySelector("pre");
    return sheet ? chordSheetToParagraphs(sheet) : elementsToParagraphs(document.querySelectorAll(selector));
}

async function extractText() {
    const extractors = {
        "letras.mus.br": extractLetras,
        "cifraclub.com.br": extractCifraClub,
        "vagalume.com.br": extractVagalume,
        "lyricfind.com": extractLyricFind
    };

    const site = Object.keys(extractors).find(domain => location.hostname.endsWith(domain));
    return site ? extractors[site]() : [];
}
