import { Plugin, Platform, Notice } from "obsidian";

// Resolve short links locally: a network redirect from youtu.be could invoke YouTube.
function toSafariUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch (_) {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.username || url.password) return null;
  const host = url.hostname.toLowerCase();
  if (host === "youtu.be" || host === "www.youtu.be") {
    const id = url.pathname.slice(1).replace(/\/$/, "");
    if (!/^[a-zA-Z0-9_-]{11}$/.test(id)) return null;
    const target = new URL("https://www.youtube.com/watch");
    target.search = url.search;
    target.searchParams.set("v", id);
    target.hash = url.hash;
    url = target;
  } else if (host !== "youtube.com" && !host.endsWith(".youtube.com")) {
    return null;
  }
  // Replace only the leading scheme, leaving query parameters and fragments intact.
  return "x-safari-https:" + url.href.slice(url.protocol.length);
}

export = class YouTubeSafariPlugin extends Plugin {
  onload() {
    if (!Platform.isIosApp) return;

    this.registerDomEvent(window, "click", (event) => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const element = event.target instanceof Element ? event.target : (event.target as Node | null)?.parentElement;
      const link = element?.closest("a[href]");
      if (!link) return;
      const url = toSafariUrl(link.getAttribute("href"));
      if (!url) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      this.openSafari(url);
    }, true);

    this.addCommand({
      id: "open-current-video",
      name: "Open current note's video in Safari",
      callback: () => {
        const file = this.app.workspace.getActiveFile();
        const metadata = file && this.app.metadataCache.getFileCache(file)?.frontmatter;
        const url = toSafariUrl(metadata?.url);
        if (!url) {
          new Notice("В свойстве url текущей заметки нет YouTube-ссылки.");
          return;
        }
        const timecode = metadata.timecode;
        const target = new URL(url.replace(/^x-safari-https:/, "https:"));
        if (timecode !== undefined && timecode !== null && String(timecode).trim() !== "") {
          target.searchParams.set("t", String(timecode));
        }
        this.openSafari("x-safari-https:" + target.href.slice("https:".length));
      }
    });
  }

  openSafari(url: string) {
    try {
      // Let Obsidian Mobile hand the custom scheme to iOS. No native bridge required.
      window.open(url, "_blank");
    } catch (error) {
      console.error("YouTube in Safari: could not open URL", error);
      new Notice("Не удалось открыть Safari. Проверь версию iOS и инструкцию плагина.");
    }
  }
};
