import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  MapPin,
  CalendarDays,
  Network,
  BrainCircuit,
  ChartNoAxesCombined,
  ScanEye,
  Cpu,
  ShieldCheck,
  MoveUpRight,
  Mail,
  GraduationCap,
  Plus,
  Minus,
} from "lucide-react";
import { event } from "./config";

const details = [
  [
    "Comité organizador",
    "Investigación que nos reúne",
    "La organización del Congreso ICDIA está a cargo de investigadores de la Facultad de Ingeniería Tampico de la Universidad Autónoma de Tamaulipas. La integración nominal del comité organizador y científico se publicará una vez confirmada.",
  ],
  [
    "Convocatoria",
    "Comparte tu investigación",
    "El congreso contempla un espacio para trabajos de ciencia de datos e inteligencia artificial. Las bases, modalidades de participación, criterios de revisión y fechas de envío se anunciarán en la convocatoria oficial. La recepción de trabajos aún no está abierta.",
  ],
  [
    "Trabajos aceptados",
    "Conocimiento para compartir",
    "El listado se publicará después del proceso de evaluación establecido en la convocatoria. Por el momento no hay trabajos anunciados.",
  ],
  [
    "Fechas importantes",
    "Planea tu participación",
    "Las fechas de convocatoria, envío de trabajos, notificación de resultados, registro y celebración del congreso están por confirmar. Consulta esta sección cuando se publique el calendario oficial.",
  ],
  [
    "Conferencistas",
    "Voces que amplían perspectivas",
    "La lista de conferencistas y sus semblanzas se anunciará al confirmar su participación. Los ejes propuestos abarcan ciencia de datos, aprendizaje automático e inteligencia artificial responsable.",
  ],
  [
    "Talleres",
    "Aprender haciendo",
    "Se proponen talleres prácticos de análisis de datos, aprendizaje automático y herramientas de inteligencia artificial. Temas definitivos, requisitos, cupos y horarios por confirmar.",
  ],
  [
    "Pósteres y demostraciones",
    "Ideas que se pueden ver",
    "Un espacio propuesto para presentar avances de investigación, prototipos y aplicaciones. Los formatos y requisitos de participación se publicarán en la convocatoria.",
  ],
  [
    "Sede",
    "Un punto de encuentro",
    "La comunidad organizadora pertenece a la Facultad de Ingeniería Tampico, UAT. La sede, modalidad y los espacios específicos del evento serán anunciados por el comité.",
  ],
];
const topics = [
  {
    icon: ChartNoAxesCombined,
    title: "Ciencia de datos",
    text: "De los datos al conocimiento: análisis, visualización y descubrimiento de patrones.",
    tag: "ANÁLISIS · VISUALIZACIÓN",
  },
  {
    icon: BrainCircuit,
    title: "Inteligencia artificial",
    text: "Modelos que aprenden y nuevas formas de resolver problemas complejos.",
    tag: "MACHINE LEARNING · IA GENERATIVA",
  },
  {
    icon: ScanEye,
    title: "Visión por computadora",
    text: "Interpretar el mundo visual y transformar imágenes en información útil.",
    tag: "IMÁGENES · RECONOCIMIENTO",
  },
  {
    icon: Cpu,
    title: "Innovación aplicada",
    text: "Conectar la investigación con desafíos de la industria y de nuestra comunidad.",
    tag: "TECNOLOGÍA · TRANSFERENCIA",
  },
  {
    icon: ShieldCheck,
    title: "IA responsable",
    text: "Ética, explicabilidad y uso consciente de los datos al servicio de las personas.",
    tag: "ÉTICA · IMPACTO SOCIAL",
  },
  {
    icon: GraduationCap,
    title: "Educación e investigación",
    text: "Compartir experiencias que fortalezcan la formación de nuevos investigadores.",
    tag: "APRENDIZAJE · COLABORACIÓN",
  },
];
function DataGlobe() {
  const points = Array.from({ length: 170 }, (_, i) => {
    const y = 1 - (i / 169) * 2,
      r = Math.sqrt(1 - y * y),
      a = i * 2.399963;
    return {
      x: 260 + Math.cos(a) * r * 204,
      y: 260 + y * 204,
      z: Math.sin(a) * r,
    };
  });
  return (
    <div className="globe" aria-hidden="true">
      <svg viewBox="0 0 520 520">
        <defs>
          <radialGradient id="halo">
            <stop stopColor="#5ea7ab" stopOpacity=".12" />
            <stop offset="1" stopColor="#5ea7ab" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="260" r="250" fill="url(#halo)" />
        <g className="globe-grid">
          {points.flatMap((a, i) =>
            points
              .slice(i + 1)
              .map((b, j) =>
                Math.hypot(a.x - b.x, a.y - b.y) < 58 &&
                Math.abs(a.z - b.z) < 0.4 ? (
                  <line
                    key={`${i}-${j}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    opacity={a.z > 0 ? 0.36 : 0.1}
                  />
                ) : null,
              ),
          )}
        </g>
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.z > 0.4 ? 2.8 : 1.6}
            fill={i % 9 === 0 ? "#e7a273" : "#9cc5ca"}
            opacity={p.z > 0 ? 0.9 : 0.25}
          />
        ))}
        <ellipse
          cx="260"
          cy="260"
          rx="244"
          ry="84"
          fill="none"
          stroke="#d78450"
          strokeOpacity=".4"
          transform="rotate(-26 260 260)"
        />
        <circle cx="471" cy="146" r="6" fill="#e49965" />
      </svg>
      <div className="globe-label top">CONOCIMIENTO SIN FRONTERAS</div>
      <div className="globe-label bottom">
        <span /> DATOS + INTELIGENCIA + IMPACTO
      </div>
    </div>
  );
}
function App() {
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [tab, setTab] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const [active, setActive] = useState("inicio");
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setDropdown(null);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdown(null);
        setMobile(false);
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", key);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((x) => observer.observe(x));
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", key);
      observer.disconnect();
    };
  }, []);
  function go(id: string) {
    setMobile(false);
    setDropdown(null);
    setActive(id);
  }
  const navLink = (id: string, label: string) => (
    <a
      className={active === id ? "active" : ""}
      href={`#${id}`}
      onClick={() => go(id)}
      aria-current={active === id ? "location" : undefined}
    >
      {label}
    </a>
  );
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <div className="institutional">
        <div className="wrap">
          <span>UNIVERSIDAD AUTÓNOMA DE TAMAULIPAS</span>
          <a href="https://www.uat.edu.mx/" target="_blank" rel="noreferrer">
            Portal UAT <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
      <header ref={header}>
        <div className="nav-wrap">
          <a
            className="brand"
            href="#inicio"
            onClick={() => go("inicio")}
            aria-label="ICDIA, inicio"
          >
            <span className="brand-icon">
              <Network size={28} />
            </span>
            <span>
              ICDIA<span className="brand-sub">CONGRESO ACADÉMICO</span>
            </span>
          </a>
          <button
            className="mobile-toggle"
            aria-expanded={mobile}
            aria-controls="navigation"
            aria-label={mobile ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
          <nav
            id="navigation"
            className={mobile ? "is-open" : ""}
            aria-label="Navegación principal"
          >
            {navLink("inicio", "Inicio")}
            {navLink("nosotros", "Nosotros")}
            <div className="dropdown">
              <button
                aria-expanded={dropdown === "details"}
                aria-controls="details-menu"
                onClick={() =>
                  setDropdown(dropdown === "details" ? null : "details")
                }
              >
                Detalles del congreso <ChevronDown size={13} />
              </button>
              {dropdown === "details" && (
                <div className="drop-panel" id="details-menu">
                  {details.map((d, i) => (
                    <a
                      key={d[0]}
                      href="#detalles"
                      onClick={() => {
                        setTab(i);
                        go("detalles");
                      }}
                    >
                      {d[0]}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="dropdown">
              <button
                aria-expanded={dropdown === "sponsors"}
                aria-controls="sponsors-menu"
                onClick={() =>
                  setDropdown(dropdown === "sponsors" ? null : "sponsors")
                }
              >
                Patrocinadores <ChevronDown size={13} />
              </button>
              {dropdown === "sponsors" && (
                <div className="drop-panel" id="sponsors-menu">
                  <a
                    href="#patrocinadores"
                    onClick={() => go("patrocinadores")}
                  >
                    Colaboración institucional
                  </a>
                  <a href="#contacto" onClick={() => go("contacto")}>
                    Ser patrocinador
                  </a>
                </div>
              )}
            </div>
            <div className="dropdown">
              <button
                aria-expanded={dropdown === "events"}
                aria-controls="events-menu"
                onClick={() =>
                  setDropdown(dropdown === "events" ? null : "events")
                }
              >
                Eventos anteriores <ChevronDown size={13} />
              </button>
              {dropdown === "events" && (
                <div className="drop-panel" id="events-menu">
                  <a href="#eventos" onClick={() => go("eventos")}>
                    Memoria del congreso
                  </a>
                </div>
              )}
            </div>
            {navLink("registro", "Registro")}
            {navLink("contacto", "Contacto")}
          </nav>
          <a
            className="uat-header"
            href="https://www.uat.edu.mx/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/uat-blanco.svg"
              alt="Universidad Autónoma de Tamaulipas"
            />
          </a>
        </div>
      </header>
      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <div className="eyebrow light">
                <span /> FACULTAD DE INGENIERÍA TAMPICO · UAT
              </div>
              <p className="hero-kicker">CONGRESO ICDIA</p>
              <h1>
                Los datos nos conectan.
                <br />
                <em>
                  Las ideas nos
                  <br className="desktop-br" /> transforman.
                </em>
              </h1>
              <p className="hero-description">
                Un encuentro para explorar la ciencia de datos y la inteligencia
                artificial. Investigación, aprendizaje y nuevas perspectivas
                para construir el futuro.
              </p>
              <div className="hero-actions">
                <a
                  className="button primary"
                  href="#detalles"
                  onClick={() => setTab(1)}
                >
                  Explora el congreso <ArrowUpRight size={19} />
                </a>
                <a className="text-link" href="#nosotros">
                  Conoce nuestra comunidad <ArrowRight size={17} />
                </a>
              </div>
              <div className="hero-meta">
                <span>
                  <CalendarDays size={17} />
                  {event.date}
                </span>
                <span>
                  <MapPin size={17} />
                  {event.venue}
                </span>
              </div>
            </div>
            <DataGlobe />
          </div>
          <div className="hero-bottom wrap">
            <span>CIENCIA DE DATOS E INTELIGENCIA ARTIFICIAL</span>
            <a href="#ejes">
              DESCUBRE LOS EJES TEMÁTICOS <span>↓</span>
            </a>
          </div>
        </section>
        <div className="identity-strip">
          <div className="wrap">
            <span className="small-label">
              UNA COMUNIDAD.
              <br />
              NUEVAS POSIBILIDADES.
            </span>
            <strong>Investigar.</strong>
            <span className="sep">/</span>
            <strong>Compartir.</strong>
            <span className="sep">/</span>
            <strong>Transformar.</strong>
            <Network size={30} />
          </div>
        </div>
        <section className="section wrap about" id="nosotros">
          <div>
            <p className="eyebrow">01 / NOSOTROS</p>
            <h2>
              El conocimiento crece
              <br />
              cuando se comparte.
            </h2>
            <p className="lead">
              Somos una comunidad de investigadores de la Facultad de Ingeniería
              Tampico de la Universidad Autónoma de Tamaulipas.
            </p>
            <p>
              Impulsamos un espacio de encuentro alrededor de la carrera de
              Ciencia de Datos e Inteligencia Artificial (ICDIA), donde
              estudiantes, docentes, investigadores y profesionales puedan
              dialogar, compartir avances y conectar ideas con necesidades
              reales.
            </p>
            <a
              className="inline-link"
              href="#detalles"
              onClick={() => setTab(0)}
            >
              Conoce la organización <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="purpose">
            <article>
              <span className="number">01</span>
              <div>
                <h3>Nuestra misión</h3>
                <p>
                  Promover el intercambio de conocimiento científico y
                  tecnológico en ciencia de datos e inteligencia artificial,
                  fortaleciendo la formación, la colaboración interdisciplinaria
                  y el desarrollo de soluciones responsables con impacto en la
                  sociedad.
                </p>
              </div>
            </article>
            <article>
              <span className="number">02</span>
              <div>
                <h3>Nuestra visión</h3>
                <p>
                  Consolidar al Congreso ICDIA como un referente académico de
                  encuentro y colaboración, que vincule el talento universitario
                  con los desafíos de la región y contribuya a una comunidad
                  científica innovadora, ética e incluyente.
                </p>
              </div>
            </article>
            <span className="purpose-note">
              Ciencia con propósito. Innovación con sentido humano.
            </span>
          </div>
        </section>
        <section className="topics section" id="ejes">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / EJES TEMÁTICOS</p>
                <h2>
                  Distintas miradas.
                  <br />
                  Un futuro compartido.
                </h2>
              </div>
              <p>
                Seis líneas de encuentro propuestas para conectar el
                conocimiento con las preguntas de nuestro tiempo.
              </p>
            </div>
            <div className="topic-grid">
              {topics.map((t, i) => (
                <article className="topic-card" key={t.title}>
                  <div className="topic-top">
                    <t.icon size={29} strokeWidth={1.3} />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <span className="topic-tag">{t.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section wrap" id="detalles">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / EL CONGRESO</p>
              <h2>
                Tu próximo punto
                <br />
                de encuentro.
              </h2>
            </div>
            <p>
              Conoce la organización y las oportunidades de participación. Aquí
              encontrarás las actualizaciones del congreso.
            </p>
          </div>
          <div className="detail-layout">
            <div className="detail-tabs" aria-label="Información del congreso">
              {details.map((d, i) => (
                <button
                  key={d[0]}
                  onClick={() => setTab(i)}
                  aria-pressed={tab === i}
                  className={tab === i ? "selected" : ""}
                >
                  <span>{d[0]}</span>
                  <ArrowUpRight size={17} />
                </button>
              ))}
            </div>
            <article className="detail-panel" aria-live="polite">
              <span className="status">
                <span /> INFORMACIÓN EN PREPARACIÓN
              </span>
              <Network
                className="detail-watermark"
                size={150}
                strokeWidth={0.6}
              />
              <p className="small-label">{details[tab][0]}</p>
              <h3>{details[tab][1]}</h3>
              <p>{details[tab][2]}</p>
              <div className="detail-foot">
                <span>Comité organizador · Congreso ICDIA</span>
                <a href="#contacto" aria-label="Ir a contacto">
                  <ArrowUpRight size={22} />
                </a>
              </div>
            </article>
          </div>
          <div className="program-bar">
            <div>
              <CalendarDays size={24} />
              <div>
                <strong>Una agenda para aprender y conectar</strong>
                <p>
                  Conferencias, talleres y presentación de investigaciones.
                  Programa por confirmar.
                </p>
              </div>
            </div>
            {event.programUrl ? (
              <a
                className="inline-link"
                href={event.programUrl}
                target="_blank"
                rel="noreferrer"
              >
                Consultar programa <ArrowUpRight size={18} />
              </a>
            ) : (
              <span className="pill">PRÓXIMAMENTE</span>
            )}
          </div>
        </section>
        <section className="collaboration section" id="patrocinadores">
          <div className="wrap">
            <p className="eyebrow">04 / VINCULACIÓN Y PATROCINADORES</p>
            <div className="section-heading">
              <h2>
                El futuro se construye
                <br />
                en colaboración.
              </h2>
              <p>
                La colaboración entre academia, organizaciones e industria abre
                nuevas oportunidades para el conocimiento.
              </p>
            </div>
            <div className="partner-row">
              <div className="institution-card">
                <img
                  src="/uat-blanco.svg"
                  alt="Universidad Autónoma de Tamaulipas"
                />
                <span>COMUNIDAD ORGANIZADORA</span>
              </div>
              <div className="faculty-card">
                <GraduationCap size={32} />
                <h3>
                  Facultad de Ingeniería
                  <br />
                  Tampico
                </h3>
                <span>UNIVERSIDAD AUTÓNOMA DE TAMAULIPAS</span>
              </div>
              <div className="partner-invite">
                <h3>Conecta con el talento.</h3>
                <p>
                  Patrocinadores por anunciar. Las propuestas de colaboración
                  serán atendidas por el comité al habilitarse el contacto
                  oficial.
                </p>
                <a className="inline-link" href="#contacto">
                  Colabora con el congreso <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="section wrap past" id="eventos">
          <div>
            <p className="eyebrow">05 / EVENTOS ANTERIORES</p>
            <h2>
              Conocimiento que
              <br />
              deja huella.
            </h2>
          </div>
          <div className="archive">
            <span className="archive-icon">
              <Network size={30} />
            </span>
            <div>
              <h3>Memoria académica</h3>
              <p>
                Este espacio reunirá las memorias, programas y experiencias de
                las ediciones del congreso. Aún no hay un archivo de eventos
                publicado.
              </p>
              <span className="small-label">ARCHIVO POR PUBLICAR</span>
            </div>
          </div>
        </section>
        <section className="registration" id="registro">
          <div className="wrap registration-inner">
            <div>
              <p className="eyebrow light">06 / REGISTRO</p>
              <h2>
                Tu próxima gran idea
                <br />
                puede empezar aquí.
              </h2>
              <p>
                Forma parte del encuentro entre datos, inteligencia artificial y
                comunidad.
              </p>
            </div>
            <div className="registration-card">
              <span className="status">
                <span />{" "}
                {event.registrationUrl
                  ? "REGISTRO DISPONIBLE"
                  : "REGISTRO PRÓXIMAMENTE"}
              </span>
              <h3>Nos dará gusto encontrarte.</h3>
              <p>
                {event.registrationUrl
                  ? "Consulta las modalidades y completa tu inscripción en el formulario oficial."
                  : "Las fechas, modalidades, cupos y posibles cuotas se publicarán junto con la convocatoria oficial."}
              </p>
              {event.registrationUrl ? (
                <a
                  className="button primary"
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ir al registro oficial <ArrowUpRight size={18} />
                </a>
              ) : (
                <a
                  className="button primary"
                  href="#detalles"
                  onClick={() => setTab(3)}
                >
                  Consultar fechas <ArrowUpRight size={18} />
                </a>
              )}
            </div>
          </div>
        </section>
        <section className="section wrap faq">
          <div>
            <p className="eyebrow">ANTES DE PARTICIPAR</p>
            <h2>
              Resolvemos
              <br />
              tus primeras dudas.
            </h2>
          </div>
          <div>
            {[
              [
                "¿A quién está dirigido el congreso?",
                "A estudiantes, docentes, investigadores y profesionales interesados en la ciencia de datos, la inteligencia artificial y sus aplicaciones. Los requisitos de cada modalidad se indicarán en la convocatoria.",
              ],
              [
                "¿El evento será presencial o en línea?",
                "La modalidad y sede aún están por confirmar. Se anunciarán en la sección Detalles del congreso.",
              ],
              [
                "¿Cómo puedo presentar un trabajo?",
                "Espera la convocatoria oficial: ahí se publicarán las líneas temáticas, los formatos de envío, los criterios de evaluación y las fechas límite.",
              ],
              [
                "¿El registro tiene costo?",
                "Las posibles cuotas y condiciones de participación no se han definido. Se publicarán antes de abrir el registro.",
              ],
            ].map(([q, a], i) => (
              <article className="faq-item" key={q}>
                <h3>
                  <button
                    onClick={() => setFaq(faq === i ? null : i)}
                    aria-expanded={faq === i}
                    aria-controls={`faq-${i}`}
                  >
                    {q}
                    {faq === i ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                </h3>
                <div id={`faq-${i}`} hidden={faq !== i}>
                  <p>{a}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="contact section" id="contacto">
          <div className="wrap">
            <div>
              <p className="eyebrow">07 / CONTACTO</p>
              <h2>
                Las buenas conversaciones
                <br />
                abren nuevas posibilidades.
              </h2>
              <p>Acércate a la comunidad organizadora del Congreso ICDIA.</p>
            </div>
            <div className="contact-grid">
              <article>
                <MapPin size={23} />
                <h3>Comunidad organizadora</h3>
                <p>
                  Investigadores de la Facultad de Ingeniería Tampico
                  <br />
                  Universidad Autónoma de Tamaulipas
                </p>
                <span>La sede del evento se anunciará por separado.</span>
              </article>
              <article>
                <Mail size={23} />
                <h3>Contacto del congreso</h3>
                {event.contactEmail ? (
                  <a
                    className="inline-link"
                    href={`mailto:${event.contactEmail}`}
                  >
                    {event.contactEmail} <ArrowUpRight size={17} />
                  </a>
                ) : (
                  <p>
                    El correo del comité organizador se publicará próximamente.
                  </p>
                )}
                <span>Información para participantes y colaboradores.</span>
              </article>
              <a
                className="portal-card"
                href="https://www.uat.edu.mx/"
                target="_blank"
                rel="noreferrer"
              >
                <span>CONOCE NUESTRA UNIVERSIDAD</span>
                <strong>
                  Universidad Autónoma
                  <br />
                  de Tamaulipas
                </strong>
                <span>
                  Visitar portal institucional <MoveUpRight size={20} />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footer-main">
          <a className="brand" href="#inicio">
            <Network size={30} />
            <span>
              ICDIA
              <span className="brand-sub">
                CIENCIA DE DATOS E INTELIGENCIA ARTIFICIAL
              </span>
            </span>
          </a>
          <p>
            Investigación que conecta.
            <br />
            Conocimiento que transforma.
          </p>
          <a href="#inicio" className="back-top">
            Volver al inicio ↑
          </a>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} Congreso ICDIA · Facultad de Ingeniería
            Tampico, UAT
          </span>
          <span>Información del evento sujeta a confirmación.</span>
        </div>
      </footer>
    </>
  );
}
export default App;
