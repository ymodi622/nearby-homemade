/**
 * Shared asset injection utility.
 * Dynamically loads Google Fonts (Manrope) and Material Symbols into <head>.
 * Also injects common global CSS rules used across multiple screens.
 *
 * Safe to call multiple times — each asset is injected only once via id checks.
 */
export function injectAssets() {
  if (!document.getElementById("manrope-font")) {
    const l = document.createElement("link");
    l.id = "manrope-font";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap";
    document.head.appendChild(l);
  }

  if (!document.getElementById("material-icons")) {
    const l = document.createElement("link");
    l.id = "material-icons";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap";
    document.head.appendChild(l);
  }

  if (!document.getElementById("tiffin-styles")) {
    const style = document.createElement("style");
    style.id = "tiffin-styles";
    style.textContent = `
      body { font-family: 'Manrope', sans-serif; }
      .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      .glass-nav { backdrop-filter: blur(20px); background: rgba(255, 248, 241, 0.85); }
      .match-badge { background: linear-gradient(135deg, #8E4E14 0%, #F4A261 100%); }
      .premium-shadow { box-shadow: 0 20px 40px rgba(30, 27, 23, 0.04); }
      .editorial-shadow { box-shadow: 0 20px 40px rgba(30, 27, 23, 0.04); }
    `;
    document.head.appendChild(style);
  }
}
