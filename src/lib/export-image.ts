import { toPng } from "html-to-image";

export async function exportCardAsPng(
  element: HTMLElement,
  filename = "wishcard-greeting-card.png"
): Promise<void> {
  // Ensure web fonts are loaded before rasterizing
  if (typeof document !== "undefined" && "fonts" in document) {
    await document.fonts.ready;
  }

  const rect = element.getBoundingClientRect();

  const dataUrl = await toPng(element, {
    cacheBust: true,
    pixelRatio: 2.5,
    width: Math.round(rect.width),
    height: Math.round(rect.height),
    skipAutoScale: false,
    filter: (node) => {
      if (node instanceof HTMLElement && node.dataset.exportIgnore === "true") {
        return false;
      }
      return true;
    },
  });

  const safeFilename = filename
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const link = document.createElement("a");
  link.download = safeFilename.endsWith(".png")
    ? safeFilename
    : `${safeFilename || "greeting-card"}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
