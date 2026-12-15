import { ArrowDown, ArrowUpRight, Globe2, MessageCircle, Plus } from "lucide-react";
import { Brand } from "@/components/brand";
import { SiteHeader } from "@/components/site-header";
import { SolutionLab } from "@/components/solution-lab";
import { ContactForm } from "@/components/contact-form";
import { PageEffects } from "@/components/page-effects";
import { ProjectShowcase } from "@/components/project-showcase";
import { ServiceMarquee } from "@/components/service-marquee";
import { OrbitUniverse } from "@/components/orbit-universe";
import { Orbi } from "@/components/orbi";

const process = [
  { title: "Nos cuentas qué te quita tiempo", text: "Puede ser tan simple como «cada noche paso las ventas del cuaderno al Excel». En la primera consulta, sin costo, vemos qué conviene resolver primero." },
  { title: "Recibes una propuesta por escrito", text: "Te detallamos qué incluye la primera versión, cuándo estará lista y cuánto cuesta. Puedes ajustar el alcance a tu presupuesto antes de decidir." },
  { title: "Pruebas la solución con tu equipo", text: "Te mostramos los avances. Pruebas tareas reales, como registrar una venta o confirmar una reserva, y nos dices qué ajustar." },
  { title: "La ponemos en marcha contigo", text: "Te enseñamos a usarla y acordamos qué soporte necesitas después de la entrega. Si más adelante quieres sumar funciones, las cotizamos por separado." },
];

export default function Home() {
  return (
    <>
      <PageEffects />
      <a href="#contenido" className="skip-link">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="wrap hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Software a medida · Automatización · IA</p>
              <h1 id="hero-title">Si puedes imaginarlo, <em>nosotros lo realizamos.</em></h1>
              <p className="hero-lede">¿Qué tarea te gustaría dejar de hacer a mano? Creamos webs, apps y asistentes de IA para vender, cobrar y atender a tus clientes.</p>
              <div className="hero-actions">
                <a className="button button-accent" href="#contacto">Tengo una idea <ArrowUpRight size={18} /></a>
                <a className="text-link" href="#proyectos">Ver proyectos <ArrowDown size={16} /></a>
              </div>
              <p className="hero-bottom"><MessageCircle size={15} aria-hidden="true" /><span>Primera consulta gratis<span className="hero-note">, sin compromiso</span></span></p>
            </div>
            <Orbi />
            <OrbitUniverse />
          </div>
        </section>

        <ServiceMarquee />

        <section className="work-section wrap section-space" id="proyectos" aria-labelledby="work-title">
          <ProjectShowcase />
        </section>

        <SolutionLab />

        <section className="process-section wrap section-space" id="proceso" aria-labelledby="process-title">
          <div className="process-copy" id="idea" data-reveal>
            <span className="kicker"><span /> Cómo trabajamos</span>
            <h2 id="process-title">¿Y si mi idea <em>es pequeña?</em></h2>
            <p>Somos un equipo de diseño y desarrollo que convierte tareas cotidianas en soluciones digitales útiles. Escuchamos lo que necesitas y construimos contigo, desde una automatización puntual hasta un sistema completo.</p>
            <p>Nos ajustamos a tu presupuesto definiendo prioridades. Puedes empezar con lo esencial y sumar funciones por etapas, con el precio y el alcance claros desde el inicio.</p>
            <a className="text-link" href="#contacto">Cuéntanos tu idea <ArrowUpRight size={17} /></a>
          </div>
          <div className="process-list" data-reveal>{process.map(({ title, text }, index) => <details className="process-step" key={title} open={index === 0}><summary><span className="step-number">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><span className="step-toggle"><Plus size={18} /></span></summary><p>{text}</p></details>)}</div>
        </section>

        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
          <div className="wrap contact-layout">
            <div className="contact-copy" data-reveal>
              <span className="kicker kicker-light"><span /> Primera consulta gratis</span>
              <h2 id="contact-title">Cuéntanos <em>tu idea</em></h2>
              <p>Cuéntanos qué necesitas y, si ya tienes un presupuesto pensado, lo tomamos en cuenta. Recibes una propuesta clara con precio, plazo y alcance antes de decidir.</p>
            </div>
            <ContactForm />
          </div>
          <div className="wrap quote-faq" data-reveal aria-label="Dudas antes de cotizar">
            <details><summary>¿Y si mi presupuesto es limitado?<Plus size={16} /></summary><p>Priorizamos lo que más necesitas y proponemos una primera versión útil. Después puedes sumar funciones por etapas, con cada costo definido antes de avanzar.</p></details>
            <details><summary>¿Pueden mejorar algo que ya uso?<Plus size={16} /></summary><p>Sí. Cuéntanos qué llevas en Excel, en tu web o en otro sistema y qué te gustaría conservar. Revisamos qué se puede conectar o mejorar.</p></details>
            <details><summary>¿Qué pasa después de la entrega?<Plus size={16} /></summary><p>Te mostramos cómo usar la herramienta y dejamos claro qué soporte incluye la propuesta, por cuánto tiempo y cómo pedir ayuda.</p></details>
          </div>
          <div className="wrap contact-bottom"><a href="#inicio">Volver arriba <ArrowUpRight size={15} /></a></div>
        </section>
      </main>
      <footer className="site-footer"><div className="wrap footer-top"><Brand light /></div><div className="wrap footer-bottom"><span>© 2026 Orbit Labs</span><span>Bolivia <Globe2 size={14} /></span></div></footer>
    </>
  );
}
