// ==UserScript==
// @name        unfold colours
// @description Follows the bar's colours while Zen is open
// @include     main
// ==/UserScript==

// The bar writes its six colours to unfold-colours.css in Zen's chrome folder. The theme reads that
// when Zen starts. This looks again every couple of seconds, so it changes along with your wallpaper.
// It only reads that one file, and only takes colours out of it.
(() => {
  const names = ["pink", "orange", "yellow", "green", "blue", "violet"];
  const path = PathUtils.join(Services.dirsvc.get("UChrm", Ci.nsIFile).path, "unfold-colours.css");
  let seen = 0;

  async function look() {
    let when;
    try {
      when = (await IOUtils.stat(path)).lastModified;
    } catch {
      return; // You don't use the bar
    }
    if (when === seen) return;
    seen = when;
    const text = await IOUtils.readUTF8(path);
    for (const name of names) {
      const found = text.match(new RegExp(`--unfold-${name}: (#[0-9A-Fa-f]{6});`));
      if (found) document.documentElement.style.setProperty(`--unfold-${name}`, found[1], "important");
    }
  }

  const timer = setInterval(() => look().catch(console.error), 2000);
  window.addEventListener("unload", () => clearInterval(timer), { once: true });
  look().catch(console.error);
})();
