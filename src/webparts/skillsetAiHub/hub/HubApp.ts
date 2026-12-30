/* ==========================================================================
   [4] FUNCIONALIDAD
   - Lectura: cada botón abre su enlace; sin enlace muestra un aviso.
   - Video: se reproduce dentro de la tarjeta, sin salir de la página.
   - ES / EN / PT: cambia todos los textos sin recargar y recuerda el idioma
     (compartido con la Biblioteca, el Home y el Centro de soporte).
   - Edición: un clic en cualquier elemento lo abre en el panel de la web part.
   El contenido vive en un shadow root: su CSS no afecta a SharePoint ni al revés.
   ========================================================================== */
import { IHubProps, LANGS, LANG_CODE, UI, findItem } from './content';
import { HUB_CSS } from './styles';
import { ICONS } from './assets';
import { buildHub } from './template';
import { IVideo, createPlayer, videoOf } from './video';

export interface IHubOptions {
  host: HTMLElement;
  defaultLang: string;
  remember: boolean;
  onPick: (id: string) => void;
}

const LANG_KEY: string = "tdsVideoLibLang";

function fromCode(code: string): string {
  const l: string = String(code || "").slice(0, 2).toLowerCase();
  return LANGS.indexOf(l) > -1 ? l : "";
}

export class HubApp {
  public lang: string;
  private o: IHubOptions;
  private hub: HTMLElement;
  private toastEl: HTMLElement;
  private toastTimer: number = 0;
  private props: IHubProps = {};
  private editing: boolean = false;

  constructor(options: IHubOptions) {
    this.o = options;
    this.lang = this.initialLang();
    const box: HTMLElement = document.createElement("div");
    options.host.innerHTML = "";
    options.host.appendChild(box);
    const root: ShadowRoot = box.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + HUB_CSS + "</style>" + ICONS + '<div class="hub"></div><div class="toast" role="status"></div>';
    this.hub = root.querySelector(".hub") as HTMLElement;
    this.toastEl = root.querySelector(".toast") as HTMLElement;
    this.hub.addEventListener("click", (e: MouseEvent) => this.onClick(e));
    this.hub.addEventListener("keydown", (e: KeyboardEvent) => {
      const el: HTMLElement = e.target as HTMLElement;
      if ((e.key === "Enter" || e.key === " ") && el.getAttribute("role") === "button") { e.preventDefault(); el.click(); }
    });
  }

  public render(props: IHubProps, editing: boolean): void {
    this.props = props;
    this.editing = editing;
    this.hub.className = "hub" + (editing ? " editing" : "");
    this.hub.setAttribute("lang", LANG_CODE[this.lang]);
    this.hub.innerHTML = buildHub(props, this.lang);
    if (editing) {
      const selected: Element | null = this.hub.querySelector('[data-edit="' + findItem(String(props.editItem)).id + '"]');
      if (selected) selected.classList.add("sel");
    }
  }

  public dispose(): void {
    window.clearTimeout(this.toastTimer);
  }

  /** Orden: ?lang= de la dirección, idioma recordado, idioma predeterminado. */
  private initialLang(): string {
    let lang: string = "";
    try {
      lang = fromCode(new URLSearchParams(window.location.search).get("lang") || "");
      if (!lang && this.o.remember) lang = fromCode(window.localStorage.getItem(LANG_KEY) || "");
    } catch { /* almacenamiento bloqueado */ }
    return lang || fromCode(this.o.defaultLang) || "es";
  }

  private setLang(lang: string): void {
    this.lang = lang;
    try {
      if (this.o.remember) window.localStorage.setItem(LANG_KEY, LANG_CODE[lang]);
    } catch { /* almacenamiento bloqueado */ }
    this.render(this.props, this.editing);
    const again: HTMLElement | null = this.hub.querySelector('[data-lang="' + lang + '"]');
    if (again) again.focus({ preventScroll: true });
  }

  private onClick(e: MouseEvent): void {
    const el: Element = e.target as Element;
    if (this.editing) {
      const area: Element | null = el.closest(".vid,.c");
      const item: Element | null = el.closest("[data-edit]") || (area ? area.querySelector("[data-act]") : null);
      if (!item) return;
      e.preventDefault();
      const id: string = item.getAttribute("data-edit") || "";
      if (id.indexOf("lang_") === 0) this.lang = id.slice(5);
      this.o.onPick(id);
      return;
    }
    const langButton: Element | null = el.closest("[data-lang]");
    if (langButton) {
      if (!langButton.hasAttribute("href")) this.setLang(langButton.getAttribute("data-lang") || "es");
      return;
    }
    const link: Element | null = el.closest("[data-act]");
    if (!link) return;
    const video: IVideo | undefined = link.getAttribute("data-act") === "video" ? videoOf(this.props, this.lang) : undefined;
    if (video) { this.play(link, video); return; }
    const url: string = link.getAttribute("href") || "";
    if (!url) this.toast(UI[this.lang].noLink);
    else if (url === "#inicio") { e.preventDefault(); this.o.host.scrollIntoView({ block: "start" }); }
  }

  private play(cover: Element, video: IVideo): void {
    const title: string = String(this.props["video_" + this.lang + "_title"] || "Video");
    const player: HTMLElement = createPlayer(video, title, () => {
      if (!player.parentNode) return;
      player.parentNode.replaceChild(cover, player);
      this.toast(UI[this.lang].videoError);
    });
    if (cover.parentNode) cover.parentNode.replaceChild(player, cover);
    (player.firstElementChild as HTMLElement).focus({ preventScroll: true });
  }

  private toast(message: string): void {
    window.clearTimeout(this.toastTimer);
    this.toastEl.textContent = message;
    this.toastTimer = window.setTimeout(() => { this.toastEl.textContent = ""; }, 4500);
  }
}
