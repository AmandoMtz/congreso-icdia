import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Atom, BookOpen, Bot, BrainCircuit, Building2,
  CalendarDays, ChevronDown, ChevronUp, CircuitBoard, ClipboardList,
  Cpu, Factory, Globe2, Handshake, HeartPulse, Leaf, Mail, MapPin, Menu,
  Microscope, MoveUpRight, Network, Orbit, Plus, Search, ShieldCheck,
  Sparkles, Waves, X,
} from "lucide-react";
import { conferences, type Language } from "./content";
import { siteConfig } from "./config";

const icons = [BrainCircuit, Cpu, Building2, Leaf, Bot, Atom, Sparkles, Handshake, HeartPulse, Network];
const details = {
  es: [
    { name: "Convocatoria", heading: "Investigación que merece compartirse", text: "Las modalidades de envío, requisitos de los manuscritos, lineamientos editoriales, criterios de evaluación y fechas límite se anunciarán en la convocatoria oficial. Por ahora no se ha habilitado la recepción de trabajos." },
    { name: "Fechas importantes", heading: "Tu calendario académico", text: "El calendario de envío de trabajos, revisión, notificación, registro y celebración de la conferencia está pendiente de confirmación. No se anuncian fechas no aprobadas." },
    { name: "Programa y actividades", heading: "Ideas, diálogo y nuevas conexiones", text: "Se contemplan espacios para conferencias, presentaciones de investigación, pósteres y actividades académicas. Las sesiones, horarios y participantes quedarán sujetos al programa oficial." },
    { name: "Comité científico", heading: "Calidad académica e integridad", text: "La integración del comité organizador y científico, así como los procedimientos de evaluación y dictamen, se publicarán una vez que sean aprobados." },
    { name: "Sede y modalidad", heading: "Un encuentro sin fronteras", text: "La ubicación, modalidad presencial, virtual o híbrida, las posibles cuotas y los requisitos de asistencia se comunicarán únicamente cuando exista información oficial." },
  ],
  en: [
    { name: "Call for papers", heading: "Research worth sharing", text: "Submission formats, manuscript requirements, editorial guidelines, review criteria, and deadlines will be announced in the official call for papers. Submissions have not yet opened." },
    { name: "Important dates", heading: "Your academic calendar", text: "Dates for submissions, peer review, decisions, registration, and the conference are yet to be confirmed. No unapproved dates are announced." },
    { name: "Program & activities", heading: "Ideas, dialogue and new connections", text: "The proposed program may include keynotes, research presentations, posters, and academic activities. Sessions, speakers, and schedules are subject to an official program." },
    { name: "Scientific committee", heading: "Academic quality and integrity", text: "Names of organizing and scientific committee members and the review process will be published once officially approved." },
    { name: "Venue & format", heading: "A meeting without boundaries", text: "Venue, on-site, virtual or hybrid format, potential fees, and attendance requirements will be published only after official confirmation." },
  ],
};
const ui = {
  es: {
    edition: "PROPUESTA ACADÉMICA INTERNACIONAL · 2027",
    identity: "Explorador de identidad", previewHint: "Compara las dos propuestas en vivo",
    conference: "Nombre del congreso", palette: "Paleta de colores", language: "Idioma",
    navHome: "Inicio", navAbout: "Nosotros", navTracks: "Líneas temáticas", navDetails: "El congreso", navContact: "Contacto", navJoin: "Participar",
    heroEyebrow: "CONFERENCIA INTERNACIONAL · EDICIÓN 2027", heroLabel: "INVESTIGACIÓN · INGENIERÍA · TECNOLOGÍA",
    heroDescription: "Un punto de encuentro para la ciencia, las ideas que transforman y las tecnologías que definen el futuro.",
    discover: "Explorar áreas de investigación", know: "Conoce el congreso", status: "PROGRAMA EN PREPARACIÓN",
    dateLabel: "Fecha", venueLabel: "Sede", identityLine: "INVESTIGACIÓN GLOBAL / IMPACTO REAL",
    aboutEyebrow: "01 / ACERCA DE LA CONFERENCIA", aboutTitle: "Ideas que trascienden. Conocimiento que conecta.",
    purpose: "Nuestro propósito", mission: "Misión", vision: "Visión", objective: "Objetivo general",
    themeLabel: "TEMA CENTRAL 2027", themeAside: "Una visión compartida para nuevas posibilidades.",
    valuesEyebrow: "02 / LO QUE NOS DEFINE", valuesTitle: "Los principios detrás del progreso.",
    tracksEyebrow: "03 / ÁREAS DE INVESTIGACIÓN", tracksTitle: "Un espacio para cada frontera del conocimiento.",
    tracksSub: "Explora las líneas temáticas propuestas y las áreas de especialidad. Los ejes definitivos estarán sujetos a la convocatoria oficial.",
    tracksWord: "líneas temáticas", areasWord: "áreas de especialidad", searchPlaceholder: "Buscar líneas o áreas (p. ej., robótica)",
    showMore: "Ver las 8 áreas", showLess: "Mostrar menos", allTracks: "Expandir todas", collapseTracks: "Contraer todas", noResults: "No hay resultados para esta búsqueda.",
    detailsEyebrow: "04 / INFORMACIÓN ACADÉMICA", detailsTitle: "Todo empieza con una gran pregunta.",
    detailsSub: "Consulta los apartados informativos. Los avisos oficiales aparecerán cuando el comité los confirme.",
    pending: "INFORMACIÓN POR CONFIRMAR", infoNote: "La información definitiva se publicará tras su aprobación.",
    program: "Programa preliminar", programText: "Las actividades y el programa científico se publicarán tras su confirmación.", programCTA: "Consultar programa",
    communityEyebrow: "05 / COLABORACIÓN", communityTitle: "La innovación sucede cuando trabajamos juntos.",
    communityText: "Una conferencia internacional cobra vida con la participación de la academia, los sectores productivos y las redes de investigación.",
    community1: "Academia e investigación", community2: "Industria y tecnología", community3: "Cooperación internacional",
    partners: "Instituciones y patrocinadores por anunciar. No se atribuyen alianzas ni respaldos no confirmados.",
    registerEyebrow: "06 / REGISTRO E INFORMACIÓN", registerTitle: "El siguiente avance comienza con una conversación.",
    registerText: "Entérate de las futuras modalidades de participación y prepara tu contribución científica.",
    registerCardTitle: "Sé parte de la próxima edición.", registerCardText: "Convocatoria, calendario, cuotas (si existieran) y registro oficial pendientes de publicación.",
    registerAvailable: "REGISTRO DISPONIBLE", registerPending: "REGISTRO PRÓXIMAMENTE", registerButton: "Ir al registro oficial", registerPendingButton: "Consultar convocatoria",
    faqEyebrow: "PREGUNTAS FRECUENTES", faqTitle: "Lo que necesitas saber.",
    faq: [
      ["¿Quiénes pueden participar?", "Investigadores, docentes, estudiantes de posgrado, profesionales y representantes de la industria interesados en ingeniería, innovación y tecnología. Los requisitos específicos serán anunciados en la convocatoria."],
      ["¿Se recibirán artículos y pósteres?", "Las modalidades de presentación, extensiones de trabajos, revisión por pares y políticas de publicación aún no están definidas oficialmente."],
      ["¿Será presencial, virtual o híbrido?", "La sede y la modalidad del evento aún están pendientes de confirmación."],
      ["¿La participación tiene costo?", "Por ahora no se ha anunciado ninguna cuota. Los importes, si aplican, se publicarán junto con las instrucciones oficiales."],
    ],
    contactEyebrow: "07 / CONTACTO", contactTitle: "Construyamos la siguiente conexión.",
    contactText: "El canal de contacto del comité organizador se anunciará aquí cuando esté disponible.",
    contactEmail: "Correo del comité", contactEmpty: "Pendiente de publicación", locationTitle: "Sede y formato", locationEmpty: "Por anunciar", resourcesTitle: "Recursos académicos", resourcesEmpty: "Convocatoria y programa por publicar",
    footerMessage: "Una propuesta de conferencia científica internacional para 2027.", footerDisclaimer: "Ejes temáticos propuestos · Sin fechas, patrocinios ni registro confirmados.",
    backTop: "Volver al inicio", titleVariant: "Conferencia internacional", copyHint: "Puedes compartir la combinación elegida desde la URL.",
  },
  en: {
    edition: "INTERNATIONAL ACADEMIC CONCEPT · 2027",
    identity: "Identity explorer", previewHint: "Compare both proposals live",
    conference: "Conference name", palette: "Color palette", language: "Language",
    navHome: "Home", navAbout: "About", navTracks: "Research tracks", navDetails: "Conference", navContact: "Contact", navJoin: "Participate",
    heroEyebrow: "INTERNATIONAL CONFERENCE · 2027 EDITION", heroLabel: "RESEARCH · ENGINEERING · TECHNOLOGY",
    heroDescription: "A meeting point for science, transformative ideas, and technologies shaping our future.",
    discover: "Explore research tracks", know: "Discover the conference", status: "PROGRAM IN DEVELOPMENT",
    dateLabel: "Date", venueLabel: "Venue", identityLine: "GLOBAL RESEARCH / REAL IMPACT",
    aboutEyebrow: "01 / ABOUT THE CONFERENCE", aboutTitle: "Ideas that transcend. Knowledge that connects.",
    purpose: "Our purpose", mission: "Mission", vision: "Vision", objective: "General objective",
    themeLabel: "2027 CONFERENCE THEME", themeAside: "A shared vision for new possibilities.",
    valuesEyebrow: "02 / OUR PRINCIPLES", valuesTitle: "The values behind progress.",
    tracksEyebrow: "03 / RESEARCH AREAS", tracksTitle: "A place for every frontier of knowledge.",
    tracksSub: "Explore the proposed conference tracks and research areas. The final tracks will be subject to the official call for papers.",
    tracksWord: "research tracks", areasWord: "research areas", searchPlaceholder: "Search tracks or areas (e.g., robotics)",
    showMore: "View all 8 areas", showLess: "Show less", allTracks: "Expand all", collapseTracks: "Collapse all", noResults: "No results match your search.",
    detailsEyebrow: "04 / CONFERENCE INFORMATION", detailsTitle: "Everything starts with a great question.",
    detailsSub: "Explore the information sections. Official updates will appear once confirmed by the committee.",
    pending: "INFORMATION TO BE CONFIRMED", infoNote: "This website is a visual identity proposal, not an open call for papers.",
    program: "Preliminary program", programText: "Activities and the scientific program will be published following official confirmation.", programCTA: "View program",
    communityEyebrow: "05 / COLLABORATION", communityTitle: "Innovation happens when we work together.",
    communityText: "An international conference comes alive through the participation of academia, industry, and research networks.",
    community1: "Academia & research", community2: "Industry & technology", community3: "International cooperation",
    partners: "Partner institutions and sponsors will be announced. No unconfirmed institutional endorsements are implied.",
    registerEyebrow: "06 / REGISTRATION & INFORMATION", registerTitle: "The next breakthrough begins with a conversation.",
    registerText: "Discover future participation formats and prepare your scientific contribution.",
    registerCardTitle: "Be part of the next edition.", registerCardText: "Call for papers, calendar, possible fees, and official registration have yet to be published.",
    registerAvailable: "REGISTRATION OPEN", registerPending: "REGISTRATION COMING SOON", registerButton: "Official registration", registerPendingButton: "Explore the call for papers",
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS", faqTitle: "Everything you need to know.",
    faq: [
      ["Who can participate?", "Researchers, faculty, graduate students, professionals, and industry representatives interested in engineering, innovation, and technology. Specific requirements will be provided in the call for papers."],
      ["Will papers and posters be accepted?", "Presentation formats, paper lengths, peer-review processes, and publication policies have not yet been officially established."],
      ["Will the event be on-site, online, or hybrid?", "The venue and event format are still to be confirmed."],
      ["Is there a registration fee?", "No fees have been announced. Applicable costs, if any, will be published with the official instructions."],
    ],
    contactEyebrow: "07 / CONTACT", contactTitle: "Let's build the next connection.",
    contactText: "The organizing committee's contact channel will be announced here when available.",
    contactEmail: "Committee email", contactEmpty: "Not yet available", locationTitle: "Venue & format", locationEmpty: "To be announced", resourcesTitle: "Academic resources", resourcesEmpty: "Call for papers and program forthcoming",
    footerMessage: "An international scientific conference proposal for 2027.", footerDisclaimer: "Proposed research tracks · Dates, sponsors, and registration not yet confirmed.",
    backTop: "Back to top", titleVariant: "International conference", copyHint: "Share your preferred combination using the page URL.",
  },
};

const pagePaths = {"inicio": "/", "nosotros": "/about/", "ejes": "/research-tracks/", "convocatoria": "/call-for-papers/", "detalles": "/conference/", "contacto": "/contact/", "registro": "/participate/"} as const;
type Page = keyof typeof pagePaths;
const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";
const currentPage = (): Page => {
  const legacy = window.location.hash.slice(1);
  if (window.location.pathname === "/" && Object.hasOwn(pagePaths, legacy)) return legacy as Page;
  return (Object.keys(pagePaths) as Page[]).find(key => normalizePath(pagePaths[key]) === normalizePath(window.location.pathname)) ?? "inicio";
};

function App() {
  const [page] = useState<Page>(currentPage);
  const conferenceId = "enginex";
  const palette = "vino";
  const [lang, setLang] = useState<Language>(() => new URLSearchParams(window.location.search).get("idioma") === "en" ? "en" : "es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<number[]>([0]);
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const conference = conferences[conferenceId];
  const t = ui[lang];
  const detailItems = details[lang];
  const pageUrl = (target: Page) => pagePaths[target] + (lang === "en" ? "?idioma=en" : "");
  const pageTitle = { inicio: t.navHome, nosotros: t.navAbout, ejes: t.navTracks, convocatoria: lang === "es" ? "Convocatoria" : "Call for Papers", detalles: t.navDetails, contacto: t.navContact, registro: t.navJoin }[page];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${pageTitle} | ${conference.short} ${siteConfig.eventYear} | ${conference.official}`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = `${conference.short} 2027. ${conference.official}. ${conference.theme[lang]}`;
    const color = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (color) color.content = "#330e17";
    const url = new URL(window.location.href);
    url.pathname = pagePaths[page];
    if (Object.hasOwn(pagePaths, url.hash.slice(1))) url.hash = "";
    url.searchParams.delete("marca");
    url.searchParams.delete("paleta");
    if (lang === "en") url.searchParams.set("idioma", "en"); else url.searchParams.delete("idioma");
    window.history.replaceState(null, "", url);
  }, [conferenceId, conference.short, conference.official, conference.theme, palette, lang, page, pageTitle]);

  useEffect(() => { setExpanded([0]); setSearch(""); setDetail(0); }, [conferenceId]);

  const filteredTracks = useMemo(() => conference.tracks.map((track, index) => ({ ...track, index })).filter((track) =>
    `${track.title} ${track.titleEs} ${track.areas.join(" ")}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()),
  ), [conference.tracks, search]);

  const toggleExpanded = (index: number) => setExpanded((old) => old.includes(index) ? old.filter((i) => i !== index) : [...old, index]);
  const allExpanded = expanded.length === conference.tracks.length;
  const navigate = () => setMenuOpen(false);

  return (
    <div className="site" data-palette={palette}>
      <a href="#principal" className="skip-link">{lang === "es" ? "Saltar al contenido" : "Skip to content"}</a>
      <div className="topline"><div className="container topline-inner"><span><span className="topline-dot" /> {t.edition}</span><span>RESEARCH <span className="topline-star">✳</span> CONNECTION <span className="topline-star">✳</span> IMPACT</span></div></div>
      <header className="header">
        <div className="container header-inner">
          <a href={pageUrl("inicio")} className="logo" aria-label={`${conference.short} 2027 - ${t.navHome}`} onClick={navigate}>
            <span className="logo-mark"><Network size={27} strokeWidth={1.9} /></span>
            <span className="logo-type">{conference.short}<b>2027</b><small>INTERNATIONAL CONFERENCE</small></span>
          </a>
          <nav className={menuOpen ? "nav nav-open" : "nav"} id="principal-nav" aria-label="Main navigation">
            <a onClick={navigate} aria-current={page === "inicio" ? "page" : undefined} href={pageUrl("inicio")}>{t.navHome}</a>
            <a onClick={navigate} aria-current={page === "nosotros" ? "page" : undefined} href={pageUrl("nosotros")}>{t.navAbout}</a>
            <a onClick={navigate} aria-current={page === "ejes" ? "page" : undefined} href={pageUrl("ejes")}>{t.navTracks}</a>
            <a onClick={navigate} aria-current={page === "convocatoria" ? "page" : undefined} href={pageUrl("convocatoria")}>{lang === "es" ? "Convocatoria" : "Call for Papers"}</a>
            <a onClick={navigate} aria-current={page === "detalles" ? "page" : undefined} href={pageUrl("detalles")}>{t.navDetails}</a>
            <a onClick={navigate} aria-current={page === "contacto" ? "page" : undefined} href={pageUrl("contacto")}>{t.navContact}</a>
            <a onClick={navigate} aria-current={page === "registro" ? "page" : undefined} href={pageUrl("registro")} className="nav-cta">{t.navJoin}<ArrowUpRight size={16}/></a>
          </nav>
          <button className="language-button" type="button" onClick={() => setLang(lang === "es" ? "en" : "es")} aria-label="Change language">{lang === "es" ? "EN" : "ES"}</button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="principal-nav" aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="principal">
        {page === "inicio" && <>
<section className="hero" id="inicio">
          <div className="hero-grain" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="hero-eyebrow"><span className="hero-indicator" /> {t.heroEyebrow}</span>
              <p className="hero-pretitle">{t.heroLabel}</p>
              <h1>{conference.short}<span className="year">2027<span className="year-dot">.</span></span></h1>
              <div className="hero-english">{conference.official}</div>
              <p className="hero-spanish">{conference.spanish}</p>
              <div className="hero-rule" />
              <p className="hero-tagline">{lang === "es" ? conference.taglineEs : conference.tagline}</p>
              <p className="hero-tagline-alt">{lang === "es" ? conference.tagline : conference.taglineEs}</p>
              <div className="hero-actions"><a className="btn btn-main" href={pageUrl("convocatoria")}>Call for Papers<ArrowUpRight size={20}/></a><a className="btn-text" href={pageUrl("registro")}>{lang === "es" ? "Registro" : "Registration"}<ArrowRight size={18}/></a></div>
              <div className="hero-meta"><span><CalendarDays size={17}/><strong>2027</strong> · {siteConfig.date}</span><span><MapPin size={17}/>{siteConfig.venue}</span></div>
            </div>
            <figure className="campus-photo"><img src="/facultad.webp" alt="Facultad de Ingeniería Arturo Narro Siller" width={750} height={500} fetchPriority="high"/><figcaption><strong>Universidad Autónoma de Tamaulipas</strong><span>Facultad de Ingeniería Arturo Narro Siller · Tampico, México</span><small>{lang === "es" ? "Sede propuesta · por confirmar" : "Proposed venue · pending confirmation"}</small></figcaption></figure>
          </div>
          <div className="container hero-footer"><span>{t.identityLine}</span><a href={pageUrl("nosotros")}>{t.navAbout} <span>↗</span></a></div>
        </section>
        <div className="statement-strip"><div className="container statement-inner"><span>RESEARCH</span><span className="asterisk">✳</span><span>INNOVATION</span><span className="asterisk">✳</span><span>ENGINEERING</span><span className="asterisk">✳</span><span>FUTURE</span></div></div>
        </>}
        {page === "nosotros" && <>
<section className="section about" id="nosotros"><div className="container">
          <div className="section-head about-head"><div><p className="eyebrow">{t.aboutEyebrow}</p><h2>{t.aboutTitle}</h2></div><div className="section-aside"><span className="monogram">{conference.short.slice(0, 1)}<span>✳</span></span><p>INTERNATIONAL / MULTIDISCIPLINARY / 2027</p></div></div>
          <div className="about-grid"><div className="about-description"><p className="eyebrow">{t.purpose}</p><p className="about-text">{conference.about[lang]}</p><a className="text-action" href={pageUrl("ejes")}>{t.discover}<MoveUpRight size={19}/></a></div><div className="purpose-stack">
            <article className="purpose-card"><div className="purpose-number">01</div><div><h3>{t.mission}</h3><p>{conference.mission[lang]}</p></div></article>
            <article className="purpose-card"><div className="purpose-number">02</div><div><h3>{t.vision}</h3><p>{conference.vision[lang]}</p></div></article>
            <article className="purpose-card"><div className="purpose-number">03</div><div><h3>{t.objective}</h3><p>{conference.objective[lang]}</p></div></article>
          </div></div>
        </div></section>

        <section className="theme-banner"><div className="container theme-inner"><div><span className="eyebrow light">{t.themeLabel}</span><h2>{conference.theme[lang]}</h2><p>{t.themeAside}</p></div><div className="theme-ornament" aria-hidden="true"><Orbit size={190} strokeWidth={.7}/><span>2027</span></div></div></section>

        <section className="section values"><div className="container values-layout"><div><p className="eyebrow">{t.valuesEyebrow}</p><h2>{t.valuesTitle}</h2></div><div className="values-list">{conference.values.map((value, i) => <div className="value-item" key={value.en}><span>{String(i + 1).padStart(2, "0")}</span><strong>{value[lang]}</strong><ArrowUpRight size={18}/></div>)}</div></div></section>
<section className="section community-section"><div className="container"><p className="eyebrow">{t.communityEyebrow}</p><div className="section-head"><h2>{t.communityTitle}</h2><p className="section-desc">{t.communityText}</p></div><div className="community-grid"><div><Microscope size={38}/><span>01 / ACADEMIA</span><h3>{t.community1}</h3></div><div><Factory size={38}/><span>02 / INDUSTRY</span><h3>{t.community2}</h3></div><div><Globe2 size={38}/><span>03 / GLOBAL</span><h3>{t.community3}</h3></div></div><p className="partners-note"><ShieldCheck size={17}/>{t.partners}</p></div></section>
        </>}
        {page === "ejes" && <>
<section className="section tracks-section" id="ejes"><div className="container">
          <div className="section-head"><div><p className="eyebrow">{t.tracksEyebrow}</p><h2>{t.tracksTitle}</h2></div><p className="section-desc">{t.tracksSub}</p></div>
          <div className="track-toolbar"><div className="track-count"><strong>{String(conference.tracks.length).padStart(2, "0")}</strong><span>{t.tracksWord}<small>{conference.tracks.length * 8} {t.areasWord}</small></span></div><label className="track-search"><Search size={19}/><input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t.searchPlaceholder} aria-label={t.searchPlaceholder}/>{search && <button type="button" aria-label="Clear search" onClick={() => setSearch("")}><X size={16}/></button>}</label><button className="expand-all" type="button" onClick={() => setExpanded(allExpanded ? [] : conference.tracks.map((_, i) => i))}>{allExpanded ? t.collapseTracks : t.allTracks} <ChevronDown size={17}/></button></div>
          <div className="track-grid">{filteredTracks.map((track) => { const Icon = icons[track.index % icons.length]; const isExpanded = expanded.includes(track.index); return <article className="track-card" key={`${conferenceId}-${track.index}`}><div className="track-card-top"><div className="track-icon"><Icon size={28} strokeWidth={1.55}/></div><span>TRACK {String(track.index + 1).padStart(2, "0")}</span></div><h3>{lang === "es" ? track.titleEs : track.title}</h3><p className="track-subtitle">{lang === "es" ? track.title : track.titleEs}</p><div className="track-areas"><ul>{(isExpanded ? track.areas : track.areas.slice(0, 4)).map((area) => <li key={area}>{area}</li>)}</ul></div><button className="track-expand" type="button" aria-expanded={isExpanded} onClick={() => toggleExpanded(track.index)}><span>{isExpanded ? t.showLess : t.showMore}</span>{isExpanded ? <ChevronUp size={17}/> : <Plus size={17}/>}</button></article>; })}</div>
          {filteredTracks.length === 0 && <div className="no-results"><Search size={32}/><p>{t.noResults}</p></div>}
        </div></section>
        </>}
        {page === "convocatoria" && <>
<section className="section call-section" id="convocatoria"><div className="container"><p className="eyebrow">CALL FOR PAPERS / 2027</p><div className="section-head"><h2>{lang === "es" ? "Convocatoria de trabajos científicos" : "Call for Papers"}</h2><p className="section-desc">{lang === "es" ? "Invitamos a investigadores, docentes, profesionales y estudiantes de posgrado a preparar contribuciones originales en las diez líneas temáticas de ENGINEX." : "Researchers, academics, professionals and graduate students are invited to prepare original contributions across the ten ENGINEX research tracks."}</p></div><div className="call-grid">{(lang === "es" ? [["01", "Prepara tu contribución", "Selecciona una línea temática. Prepara el título, resumen, palabras clave, autores, afiliaciones y manuscrito original."], ["02", "Consulta los lineamientos", "La plantilla, idioma, extensión, formatos de presentación y criterios de revisión se publicarán en la convocatoria definitiva."], ["03", "Envía tu trabajo", "Cuando se habilite la plataforma, registra tus datos y carga el documento según las instrucciones oficiales. Espera la notificación del comité."]] : [["01", "Prepare your contribution", "Choose a research track and prepare the title, abstract, keywords, authors, affiliations and original manuscript."], ["02", "Check author guidelines", "The template, language, length, presentation formats and review criteria will be published in the final call."], ["03", "Submit your work", "Once the submission platform opens, enter your details and upload your manuscript following the official instructions. Await the committee decision."]]).map(([n,h,d]) => <article key={n}><span>{n}</span><h3>{h}</h3><p>{d}</p></article>)}</div><p className="call-note">{lang === "es" ? "Guía preliminar. Recepción de trabajos, fechas y publicación de memorias aún por confirmar." : "Preliminary guidance. Submissions, deadlines and proceedings are pending confirmation."}</p><a className="text-action" href={pageUrl("registro")}>{lang === "es" ? "Cómo registrarse" : "How to register"}<ArrowUpRight size={18}/></a></div></section>
        </>}
        {page === "detalles" && <>
<section className="section details-section" id="detalles"><div className="container"><div className="section-head"><div><p className="eyebrow">{t.detailsEyebrow}</p><h2>{t.detailsTitle}</h2></div><p className="section-desc">{t.detailsSub}</p></div><div className="details-layout"><div className="details-tabs" role="tablist" aria-label={t.navDetails}>{detailItems.map((item, i) => <button key={i} type="button" role="tab" aria-selected={detail === i} aria-controls="detail-content" className={detail === i ? "active" : ""} onClick={() => setDetail(i)}><span>0{i + 1}</span>{item.name}<ArrowUpRight size={17}/></button>)}</div><div id="detail-content" className="details-panel" role="tabpanel"><div className="panel-top"><span className="detail-status"><span/> {t.pending}</span><ClipboardList size={45} strokeWidth={1.2}/></div><span className="panel-index">{String(detail + 1).padStart(2, "0")} / 05</span><h3>{detailItems[detail].heading}</h3><p>{detailItems[detail].text}</p><div className="panel-bottom"><span>{t.infoNote}</span><ArrowUpRight size={21}/></div></div></div><div className="program-row"><div><BookOpen size={26}/><div><h3>{t.program}</h3><p>{t.programText}</p></div></div>{siteConfig.programUrl ? <a href={siteConfig.programUrl} target="_blank" rel="noreferrer" className="text-action">{t.programCTA}<ArrowUpRight size={18}/></a> : <span className="forthcoming">{t.pending}</span>}</div></div></section>
        </>}
        {page === "contacto" && <>
<section className="section contact-section" id="contacto"><div className="container"><div className="section-head"><div><p className="eyebrow">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><p className="contact-intro">{t.contactText}</p></div><div className="contact-mark"><Waves size={82} strokeWidth={.9}/></div></div><div className="contact-grid"><article><Mail size={27}/><h3>{t.contactEmail}</h3>{siteConfig.contactEmail ? <a className="text-action" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}<ArrowUpRight size={16}/></a> : <p>{t.contactEmpty}</p>}</article><article><MapPin size={27}/><h3>{t.locationTitle}</h3><p>{t.locationEmpty}</p></article><article><CalendarDays size={27}/><h3>{t.resourcesTitle}</h3><p>{t.resourcesEmpty}</p></article></div></div></section>
        </>}
        {page === "registro" && <>
<section className="registration" id="registro"><div className="container registration-layout"><div><p className="eyebrow light">{t.registerEyebrow}</p><h2>{t.registerTitle}</h2><p>{t.registerText}</p><div className="registration-watermark" aria-hidden="true">2027</div></div><div className="registration-box"><span className="detail-status"><span/>{siteConfig.registrationUrl ? t.registerAvailable : t.registerPending}</span><h3>{t.registerCardTitle}</h3><p>{t.registerCardText}</p><ol className="registration-steps">{(lang === "es" ? ["Elige tu modalidad: autor o asistente, según la convocatoria.", "Completa tus datos personales, académicos y de contacto en el formulario oficial cuando se habilite.", "Si eres autor, vincula tu trabajo y sigue las instrucciones de aceptación.", "Realiza el pago únicamente si se anuncia una cuota oficial y conserva tu confirmación."] : ["Choose your participation type: author or attendee, according to the call.", "Enter your personal, academic and contact details in the official form once available.", "Authors should link their submission and follow acceptance instructions.", "Pay only if an official fee is announced and keep your confirmation."]).map(step => <li key={step}>{step}</li>)}</ol>{siteConfig.registrationUrl ? <a className="btn btn-main" href={siteConfig.registrationUrl} target="_blank" rel="noreferrer">{t.registerButton}<ArrowUpRight size={18}/></a> : <a className="btn btn-main" href={pageUrl("convocatoria")}>{t.registerPendingButton}<ArrowUpRight size={18}/></a>}</div></div></section>
<section className="section faq-section"><div className="container faq-layout"><div><p className="eyebrow">{t.faqEyebrow}</p><h2>{t.faqTitle}</h2><p className="faq-help">{conference.short} · 2027</p></div><div className="faq-list">{t.faq.map(([question, answer], i) => <article className="faq-item" key={question}><button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}><span>{question}</span>{faq === i ? <ChevronUp size={20}/> : <Plus size={20}/>}</button>{faq === i && <p>{answer}</p>}</article>)}</div></div></section>
        </>}
      </main>
      <footer><div className="container footer-top"><div><div className="footer-brand"><span className="footer-mark"><CircuitBoard size={27}/></span><strong>{conference.short}<span>2027</span></strong></div><p>{t.footerMessage}</p></div><div className="footer-links"><a href={pageUrl("nosotros")}>{t.navAbout}</a><a href={pageUrl("ejes")}>{t.navTracks}</a><a href={pageUrl("convocatoria")}>Call for Papers</a><a href={pageUrl("registro")}>{t.navJoin}</a></div><a href="#principal" className="to-top">{t.backTop}<ArrowUpRight size={18}/></a></div><div className="container footer-bottom"><span>© {siteConfig.eventYear} {conference.short} · {t.titleVariant}</span><span>{t.footerDisclaimer}</span></div></footer>
    </div>
  );
}
export default App;
