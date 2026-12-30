/* ==========================================================================
   [2] ESTRUCTURA HTML DEL HUB
   Los textos y enlaces vienen de las propiedades de la web part (content.ts da
   los iniciales). data-edit = elemento que se abre en el panel al hacer clic.
   ========================================================================== */
import { IHubProps, LANGS, LANG_CODE, UI } from './content';
import { videoOf } from './video';
import { HERO, PHOTO, WHEEL } from './assets';

export function esc(s: unknown): string {
  return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, (c: string) => "&#" + c.charCodeAt(0) + ";");
}

/** Dirección lista para usar. "" si está vacía; undefined si no se permite (bloquea javascript: y similares). */
export function cleanUrl(value: unknown): string | undefined {
  const u: string = String(value === undefined || value === null ? "" : value).trim();
  if (!u) return "";
  if (/\s/.test(u)) return undefined;
  if (/^(https?:\/\/[^/]|mailto:.+@|#|\/(?!\/))/i.test(u)) return u;
  if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.indexOf("//") === 0) return undefined;
  if (/^[^\s@/]+@[^\s@/]+\.[a-z]{2,}$/i.test(u)) return "mailto:" + u;
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#]|$)/i.test(u)) return "https://" + u;
  return undefined;
}

/** Enlace del botón en el idioma activo; si está vacío usa el de otro idioma. */
export function linkOf(p: IHubProps, id: string, lang: string): string {
  let found: string = cleanUrl(p[id + "_" + lang + "_url"]) || "";
  LANGS.forEach((l: string) => { if (!found) found = cleanUrl(p[id + "_" + l + "_url"]) || ""; });
  return found;
}

export function buildHub(p: IHubProps, lang: string): string {
  const u: { [key: string]: string } = UI[lang];
  const t = (id: string, field: string): string => esc(p[id + "_" + lang + "_" + field]);
  const icon = (n: string): string => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
  const link = (id: string): string => {
    const url: string = linkOf(p, id, lang);
    const target: string = p[id + "_tab"] ? ' target="_blank" rel="noopener noreferrer"' : "";
    return ` data-act="${id}" data-edit="${id}"` + (url ? ` href="${esc(url)}" data-interception="off"${target}` : ' role="button" tabindex="0"');
  };
  const heading = (id: string, i: string): string => `<h2 class="st" data-edit="${id}">${icon(i)}${t(id, "title")}</h2>`;
  const card = (id: string, color: string, tile: string, btn: string, kind: string = ""): string =>
    `<section class="card c ${color}"><span class="tile">${icon(tile)}</span><div class="b"><h3>${t(id, "title")}</h3><p>${t(id, "text")}</p>` +
    `<a class="btn ${kind}"${link(id)}>${icon(btn)}<span>${t(id, "label")}</span></a></div></section>`;
  const level = (id: string, color: string, i: string): string => `<a class="${color}"${link(id)}>${icon(i)}<span>${t(id, "label")}</span></a>`;
  const nav = (id: string, first: boolean): string => `<a${first ? ' class="on" aria-current="page"' : ""}${link(id)}>${t(id, "label")}</a>`;
  const langButton = (l: string): string => {
    const name: string = esc(p["lang_" + l + "_label"]);
    const url: string = cleanUrl(p["lang_" + l + "_url"]) || "";
    const on: boolean = l === lang;
    return `<a lang="${LANG_CODE[l]}" data-lang="${l}" data-edit="lang_${l}" class="${on ? "on" : ""}" aria-label="${name}"${on ? ' aria-current="true"' : ""}` +
      (url ? ` href="${esc(url)}" data-interception="off"` : ' role="button" tabindex="0"') + `><span>${name}</span><abbr>${l.toUpperCase()}</abbr></a>`;
  };
  /* Con un video que se puede insertar, la portada lo reproduce aquí mismo; con otro enlace, lo abre aparte. */
  const videoUrl: string = linkOf(p, "video", lang);
  const videoLink: string = ' data-act="video" data-edit="video"' + (videoOf(p, lang) || !videoUrl
    ? ' role="button" tabindex="0"'
    : ` href="${esc(videoUrl)}" data-interception="off" target="_blank" rel="noopener noreferrer"`);
  const cover: string = cleanUrl(p.video_img) || "";

  return `
<div class="bar">
  <div class="brand" data-edit="brand">${icon("brain")}<span>${t("brand", "title")}</span></div>
  <nav aria-label="${u.nav}">${nav("nav1", true)}${nav("nav2", false)}${nav("nav3", false)}</nav>
  <div class="lang" role="group" aria-label="${u.lang}">${icon("globe")}<div class="seg">${LANGS.map(langButton).join("")}</div></div>
</div>
<div class="hero" data-edit="hero">${HERO}<div class="hin">${WHEEL}<div class="copy"><h1>${t("hero", "title")}</h1><p>${t("hero", "text")}</p></div></div></div>
<div class="main">
  ${heading("s1", "flash")}
  <div class="g3">${card("q1", "blue", "videos", "playc", "solid")}${card("q2", "green", "cal", "cal")}${card("q3", "violet", "users", "users", "link")}</div>
  <div class="mid">
    <section class="card vid"><h2>${t("video", "title")}</h2><p>${t("video", "text")}</p>
      <a class="ph${cover ? " own" : ""}" aria-label="${u.play}: ${t("video", "title")}"${videoLink}><img alt="" src="${cover ? esc(cover) : PHOTO}"><span class="play">${icon("play")}</span></a></section>
    <section class="card flu">${heading("s2", "layers")}<div class="lv">${level("l1", "green", "brain")}${level("l2", "amber", "layers")}${level("l3", "blue", "laptop")}${level("l4", "violet", "users")}</div></section>
  </div>
  ${heading("s4", "layers")}
  <div class="g3">${card("r1", "green", "notebook", "notebook")}${card("r2", "blue", "docs", "doc", "link")}${card("r3", "violet", "list", "check")}</div>
  <div class="g2 end">${card("r4", "blue", "ext", "ext", "line")}${card("r5", "amber", "compass", "compass")}</div>
  ${heading("s3", "users")}
  <div class="g2">${card("c1", "green", "train", "cal")}${card("c2", "violet", "share", "share")}</div>
</div>
<div class="foot"><div>${icon("brain")}<b>${t("brand", "title")}</b>SharePoint</div></div>`;
}
