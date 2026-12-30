/* ==========================================================================
   [3] CONTENIDO Y TRADUCCIONES (ES, EN, PT-BR)
   - CONTENT: textos y enlaces iniciales de cada elemento, en los 3 idiomas.
     url vacía = el botón avisa «Este enlace estará disponible pronto.»
   - ITEMS: lista de elementos que se pueden editar desde el panel.
   - UI: textos fijos de accesibilidad y avisos.
   Lo que se edita en el panel de SharePoint tiene prioridad sobre este archivo.
   ========================================================================== */

export interface IHubProps { [key: string]: string | boolean | undefined; }
export interface IText { title?: string; text?: string; label?: string; url?: string; }
export interface IItem { id: string; name: string; fields: string[]; link: boolean; }

export const LANGS: string[] = ["es", "en", "pt"];
export const LANG_NAME: { [lang: string]: string } = { es: "Español", en: "English", pt: "Português (Brasil)" };
/* Código que se guarda en el navegador (el mismo que usan la Biblioteca, el Home y el Centro de soporte) */
export const LANG_CODE: { [lang: string]: string } = { es: "es", en: "en", pt: "pt-BR" };

export const UI: { [lang: string]: { [key: string]: string } } = {
  es: { play: "Reproducir video", noLink: "Este enlace estará disponible pronto.", videoError: "No se pudo reproducir el video. Revisa que tengas acceso al archivo.", lang: "Idioma", nav: "Principal" },
  en: { play: "Play video", noLink: "This link will be available soon.", videoError: "The video could not be played. Check that you have access to the file.", lang: "Language", nav: "Main" },
  pt: { play: "Reproduzir vídeo", noLink: "Este link estará disponível em breve.", videoError: "Não foi possível reproduzir o vídeo. Verifique se você tem acesso ao arquivo.", lang: "Idioma", nav: "Principal" }
};

export const CONTENT: { [id: string]: { [lang: string]: IText } } = {
  nav1: {
    es: { label: "Inicio", url: "#inicio" },
    en: { label: "Home", url: "" },
    pt: { label: "Início", url: "" }
  },
  nav2: {
    es: { label: "Skillset Play", url: "" },
    en: { label: "Skillset Play", url: "" },
    pt: { label: "Skillset Play", url: "" }
  },
  nav3: {
    es: { label: "Comunidad", url: "" },
    en: { label: "Community", url: "" },
    pt: { label: "Comunidade", url: "" }
  },
  brand: {
    es: { title: "Skillset AI Hub" },
    en: { title: "Skillset AI Hub" },
    pt: { title: "Skillset AI Hub" }
  },
  hero: {
    es: { title: "Bienvenido a Skillset AI Hub", text: "Aprende, experimenta y aplica la IA en tu trabajo diario." },
    en: { title: "Welcome to Skillset AI Hub", text: "Learn, experiment and apply AI in your daily work." },
    pt: { title: "Bem-vindo ao Skillset AI Hub", text: "Aprenda, experimente e aplique a IA no seu trabalho diário." }
  },
  s1: {
    es: { title: "Accesos rápidos" },
    en: { title: "Quick links" },
    pt: { title: "Acessos rápidos" }
  },
  q1: {
    es: { title: "Skillset Play", text: "Videos de Copilot, recursos por nivel y casos de uso.", label: "Explorar contenido", url: "" },
    en: { title: "Skillset Play", text: "Copilot videos, resources by level and use cases.", label: "Explore content", url: "" },
    pt: { title: "Skillset Play", text: "Vídeos do Copilot, recursos por nível e casos de uso.", label: "Explorar conteúdo", url: "" }
  },
  q2: {
    es: { title: "FluentWorks AI Office Hours", text: "Comparte y resuelve tus dudas.", label: "Ver sesiones", url: "" },
    en: { title: "FluentWorks AI Office Hours", text: "Share and get your questions answered.", label: "View sessions", url: "" },
    pt: { title: "FluentWorks AI Office Hours", text: "Compartilhe e tire suas dúvidas.", label: "Ver sessões", url: "" }
  },
  q3: {
    es: { title: "AI Champions LATAM", text: "Conéctate con la comunidad de IA en la región.", label: "Conoce al equipo", url: "" },
    en: { title: "AI Champions LATAM", text: "Connect with the AI community in the region.", label: "Meet the team", url: "" },
    pt: { title: "AI Champions LATAM", text: "Conecte-se com a comunidade de IA na região.", label: "Conheça a equipe", url: "" }
  },
  video: {
    es: { title: "Video de bienvenida", text: "Conoce Skillset AI Hub y descubre cómo empezar.", url: "" },
    en: { title: "Welcome video", text: "Get to know Skillset AI Hub and find out how to start.", url: "" },
    pt: { title: "Vídeo de boas-vindas", text: "Conheça o Skillset AI Hub e descubra como começar.", url: "" }
  },
  s2: {
    es: { title: "FluentWorks AI Levels" },
    en: { title: "FluentWorks AI Levels" },
    pt: { title: "FluentWorks AI Levels" }
  },
  l1: {
    es: { label: "Level 1", url: "" },
    en: { label: "Level 1", url: "" },
    pt: { label: "Level 1", url: "" }
  },
  l2: {
    es: { label: "Level 2", url: "" },
    en: { label: "Level 2", url: "" },
    pt: { label: "Level 2", url: "" }
  },
  l3: {
    es: { label: "Level 3", url: "" },
    en: { label: "Level 3", url: "" },
    pt: { label: "Level 3", url: "" }
  },
  l4: {
    es: { label: "Level 4", url: "" },
    en: { label: "Level 4", url: "" },
    pt: { label: "Level 4", url: "" }
  },
  s4: {
    es: { title: "Recursos complementarios · Level 1" },
    en: { title: "Additional resources · Level 1" },
    pt: { title: "Recursos complementares · Level 1" }
  },
  r1: {
    es: { title: "Workbook", text: "Refuerza lo aprendido en Level 1.", label: "Abrir workbook", url: "" },
    en: { title: "Workbook", text: "Reinforce what you learned in Level 1.", label: "Open workbook", url: "" },
    pt: { title: "Workbook", text: "Reforce o que você aprendeu no Level 1.", label: "Abrir workbook", url: "" }
  },
  r2: {
    es: { title: "Miniguías", text: "Consulta guías rápidas de Level 1.", label: "Ver miniguías", url: "" },
    en: { title: "Mini guides", text: "Check quick guides for Level 1.", label: "View mini guides", url: "" },
    pt: { title: "Miniguias", text: "Consulte guias rápidos do Level 1.", label: "Ver miniguias", url: "" }
  },
  r3: {
    es: { title: "Assessment", text: "Evalúa tu comprensión de Level 1.", label: "Ir al assessment", url: "" },
    en: { title: "Assessment", text: "Check your understanding of Level 1.", label: "Go to assessment", url: "" },
    pt: { title: "Assessment", text: "Avalie sua compreensão do Level 1.", label: "Ir para o assessment", url: "" }
  },
  r4: {
    es: { title: "Workday Learning", text: "Accede al contenido en Workday Learning.", label: "Abrir Workday", url: "" },
    en: { title: "Workday Learning", text: "Access the content in Workday Learning.", label: "Open Workday", url: "" },
    pt: { title: "Workday Learning", text: "Acesse o conteúdo no Workday Learning.", label: "Abrir o Workday", url: "" }
  },
  r5: {
    es: { title: "Precurso · Level 1", text: "Da el primer paso en tu aprendizaje.", label: "Ver precurso", url: "" },
    en: { title: "Pre-course · Level 1", text: "Take the first step in your learning.", label: "View pre-course", url: "" },
    pt: { title: "Pré-curso · Level 1", text: "Dê o primeiro passo no seu aprendizado.", label: "Ver pré-curso", url: "" }
  },
  s3: {
    es: { title: "Conecta con Skillset" },
    en: { title: "Connect with Skillset" },
    pt: { title: "Conecte-se com o Skillset" }
  },
  c1: {
    es: { title: "¿Quieres capacitación para tu equipo?", text: "Contáctanos para coordinar una sesión.", label: "Solicitar capacitación", url: "" },
    en: { title: "Want training for your team?", text: "Contact us to arrange a session.", label: "Request training", url: "" },
    pt: { title: "Quer uma capacitação para sua equipe?", text: "Fale conosco para agendar uma sessão.", label: "Solicitar capacitação", url: "" }
  },
  c2: {
    es: { title: "¿Quieres dar a conocer tu caso de uso?", text: "Contáctanos y cuéntanos cómo aplicaste la IA en tu trabajo.", label: "Compartir mi caso", url: "" },
    en: { title: "Want to showcase your use case?", text: "Contact us and tell us how you applied AI in your work.", label: "Share my case", url: "" },
    pt: { title: "Quer divulgar seu caso de uso?", text: "Fale conosco e conte como você aplicou a IA no seu trabalho.", label: "Compartilhar meu caso", url: "" }
  }
};

/* Elementos cuyo enlace se abre en una pestaña nueva de forma predeterminada */
export const NEW_TAB: string[] = [];

const card: string[] = ["title", "text", "label"];
export const ITEMS: IItem[] = [
  { id: "nav1", name: "Menú: botón 1", fields: ["label"], link: true },
  { id: "nav2", name: "Menú: botón 2", fields: ["label"], link: true },
  { id: "nav3", name: "Menú: botón 3", fields: ["label"], link: true },
  { id: "q1", name: "Accesos rápidos: tarjeta 1", fields: card, link: true },
  { id: "q2", name: "Accesos rápidos: tarjeta 2", fields: card, link: true },
  { id: "q3", name: "Accesos rápidos: tarjeta 3", fields: card, link: true },
  { id: "video", name: "Video de bienvenida", fields: ["title", "text"], link: true },
  { id: "l1", name: "Nivel 1", fields: ["label"], link: true },
  { id: "l2", name: "Nivel 2", fields: ["label"], link: true },
  { id: "l3", name: "Nivel 3", fields: ["label"], link: true },
  { id: "l4", name: "Nivel 4", fields: ["label"], link: true },
  { id: "r1", name: "Recursos: tarjeta 1", fields: card, link: true },
  { id: "r2", name: "Recursos: tarjeta 2", fields: card, link: true },
  { id: "r3", name: "Recursos: tarjeta 3", fields: card, link: true },
  { id: "r4", name: "Recursos: tarjeta 4", fields: card, link: true },
  { id: "r5", name: "Recursos: tarjeta 5", fields: card, link: true },
  { id: "c1", name: "Conecta: tarjeta 1", fields: card, link: true },
  { id: "c2", name: "Conecta: tarjeta 2", fields: card, link: true },
  { id: "lang_es", name: "Botón de idioma: Español", fields: [], link: false },
  { id: "lang_en", name: "Botón de idioma: English", fields: [], link: false },
  { id: "lang_pt", name: "Botón de idioma: Português", fields: [], link: false },
  { id: "brand", name: "Nombre del sitio", fields: ["title"], link: false },
  { id: "hero", name: "Banner principal", fields: ["title", "text"], link: false },
  { id: "s1", name: "Título: Accesos rápidos", fields: ["title"], link: false },
  { id: "s2", name: "Título: Levels", fields: ["title"], link: false },
  { id: "s4", name: "Título: Recursos", fields: ["title"], link: false },
  { id: "s3", name: "Título: Conecta", fields: ["title"], link: false }
];

export function findItem(id: string): IItem {
  return ITEMS.filter((i: IItem) => i.id === id)[0] || ITEMS[3];
}

/** Convierte CONTENT en las propiedades de la web part (por ejemplo q1_es_url). */
export function defaultProps(): IHubProps {
  const p: IHubProps = { video_img: "" };
  Object.keys(CONTENT).forEach((id: string) => {
    LANGS.forEach((l: string) => {
      const t: { [key: string]: string | undefined } = CONTENT[id][l] as { [key: string]: string | undefined };
      Object.keys(t).forEach((f: string) => { p[id + "_" + l + "_" + f] = t[f]; });
    });
    if (findItem(id).link) p[id + "_tab"] = NEW_TAB.indexOf(id) > -1;
  });
  LANGS.forEach((l: string) => {
    p["lang_" + l + "_label"] = LANG_NAME[l];
    p["lang_" + l + "_url"] = "";
  });
  return p;
}
