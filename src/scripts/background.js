chrome.action.onClicked.addListener(async (tab) => {
    const [{ result: alreadyOpen }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            if (document.getElementById('l2s-overlay')) {
                document.documentElement.requestFullscreen();
                return true;
            }

            document.addEventListener('fullscreenchange', (e) => {
                e.stopPropagation();
            }, true);

            document.addEventListener('webkitfullscreenchange', (e) => {
                e.stopPropagation();
            }, true);

            document.addEventListener('mozfullscreenchange', (e) => {
                e.stopPropagation();
            }, true);

            document.documentElement.requestFullscreen();
            return false;
        }
    });

    if (alreadyOpen) return;

    await chrome.scripting.insertCSS({
        target: { tabId: tab.id },
        files: ["src/styles/style.css"]
    });

    await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["src/scripts/extractors.js", "src/scripts/helpers.js", "src/scripts/functions.js"]
    });

    const [{ result: started }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: async () => {
            const lyrics = await getText().catch(() => []);
            if (!lyrics.length) {
                await document.exitFullscreen().catch(() => {});
                alert("Letras2Slides: não encontrei a letra nesta página.");
                return false;
            }

            prepareScreen();
            initFirstSlide(lyrics);

            document.addEventListener("keydown", monitorKeys, true);
            window.addEventListener("resize", fitFontSize);
            return true;
        }
    });

    if (!started) return;

    await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["src/scripts/hide-cursor.js"]
    });
});