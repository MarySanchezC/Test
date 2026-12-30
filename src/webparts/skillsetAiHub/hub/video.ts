/* ==========================================================================
   [5] VIDEO DENTRO DE LA PÁGINA
   Reconoce lo que se pega en el panel y dice cómo reproducirlo sin salir del Hub:
   - Archivo de video en SharePoint (.mp4, .m4v, .webm, .mov), o la dirección que
     muestra el navegador al abrirlo (stream.aspx?id=...).
   - Código para insertar de SharePoint/Stream (<iframe ...>) o su dirección.
   - Enlaces de YouTube y Vimeo.
   ========================================================================== */
import { IHubProps, LANGS } from './content';

export interface IVideo { kind: "file" | "frame"; url: string; }

const FILE: RegExp = /\.(mp4|m4v|webm|mov|ogv)$/i;

function parse(value: string): URL | undefined {
  try {
    const u: URL = new URL(value, window.location.href);
    return u.protocol === "https:" || value.charAt(0) === "/" ? u : undefined;
  } catch {
    return undefined;
  }
}

/** Devuelve el video listo para reproducir, o undefined si no se puede insertar. */
export function readVideo(value: unknown): IVideo | undefined {
  let v: string = String(value === undefined || value === null ? "" : value).trim();
  const code: RegExpMatchArray | null = v.match(/<iframe[^>]*\ssrc\s*=\s*["']([^"']+)["']/i);
  if (code) v = code[1].replace(/&amp;/g, "&").trim();
  if (!/^(https:\/\/[^/]|\/(?!\/))/i.test(v)) return undefined;
  const u: URL | undefined = parse(v);
  if (!u) return undefined;
  const host: string = u.hostname.toLowerCase().replace(/^(www|m)\./, "");
  const sharePoint: boolean = v.charAt(0) === "/" || /\.sharepoint\.com$/.test(host);

  if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com") {
    const path: RegExpMatchArray | null = u.pathname.match(host === "youtu.be" ? /^\/([\w-]+)/ : /^\/(?:embed|shorts|live)\/([\w-]+)/);
    const id: string = path ? path[1] : (u.searchParams.get("v") || "");
    return /^[\w-]{6,}$/.test(id) ? { kind: "frame", url: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0" } : undefined;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id: RegExpMatchArray | null = u.pathname.match(/^\/(?:video\/)?(\d+)(?:\/(\w+))?/);
    const key: string = id ? (id[2] || u.searchParams.get("h") || "") : "";
    return id ? { kind: "frame", url: "https://player.vimeo.com/video/" + id[1] + "?autoplay=1" + (key ? "&h=" + encodeURIComponent(key) : "") } : undefined;
  }
  if (!sharePoint) return FILE.test(u.pathname) ? { kind: "file", url: u.href } : undefined;
  if (/\/_layouts\/15\/embed\.aspx$/i.test(u.pathname)) return { kind: "frame", url: u.href };
  if (/\/_layouts\/15\/stream\.aspx$/i.test(u.pathname)) {
    const file: string = u.searchParams.get("id") || "";
    return FILE.test(file) && file.charAt(0) === "/" ? { kind: "file", url: u.origin + file.split("/").map(encodeURIComponent).join("/") } : undefined;
  }
  // Enlace directo; quita el prefijo /:v:/r y los parámetros que abrirían la página de Stream
  const direct: string = u.pathname.replace(/^\/:v:\/r\//i, "/");
  return FILE.test(direct) ? { kind: "file", url: u.origin + direct } : undefined;
}

/** Video del idioma activo; si está vacío usa el de otro idioma. */
export function videoOf(p: IHubProps, lang: string): IVideo | undefined {
  const own: string = String(p["video_" + lang + "_url"] || "").trim();
  if (own) return readVideo(own);
  const other: string = LANGS.filter((l: string) => String(p["video_" + l + "_url"] || "").trim() !== "")[0];
  return other ? readVideo(p["video_" + other + "_url"]) : undefined;
}

/** Crea el reproductor que reemplaza a la portada. */
export function createPlayer(video: IVideo, title: string, onError: () => void): HTMLElement {
  const box: HTMLElement = document.createElement("div");
  box.className = "ph player";
  if (video.kind === "file") {
    const el: HTMLVideoElement = document.createElement("video");
    el.controls = true;
    el.autoplay = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("aria-label", title);
    el.addEventListener("error", onError);
    el.src = video.url;
    box.appendChild(el);
  } else {
    const frame: HTMLIFrameElement = document.createElement("iframe");
    frame.title = title;
    frame.setAttribute("allow", "autoplay; fullscreen; encrypted-media; picture-in-picture");
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    frame.src = video.url;
    box.appendChild(frame);
  }
  return box;
}
