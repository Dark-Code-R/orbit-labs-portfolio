import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { BrandMark } from "@/components/brand";
import { whatsappUrl } from "@/lib/contact";
import styles from "./publicidad.module.css";

export default function Publicidad() {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <Link href="/" className={styles.logo} aria-label="Orbit Labs, volver al inicio"><BrandMark /><span>orbit<span>/</span><strong>labs</strong></span></Link>
          <Link href="/" className={styles.back}><ArrowLeft size={16} /> Volver al estudio</Link>
        </header>
        <section className={styles.layout} aria-labelledby="promo-heading">
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Video del estudio</p>
            <h1 id="promo-heading">Orbit Labs <em>en 25 segundos</em></h1>
            <p className={styles.lede}>Conoce qué podemos crear contigo, desde software a medida hasta automatizaciones y soluciones con IA.</p>
            <div className={styles.actions}>
              <a className={styles.download} href="/videos/orbit-labs-promo.mp4" download="Orbit-Labs-Presentacion.mp4"><Download size={18} /> Descargar MP4</a>
              <a className={styles.contact} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Escríbenos <ArrowUpRight size={18} /></a>
            </div>
          </div>
          <figure className={styles.figure}>
            <div className={styles.player}>
              <video controls playsInline preload="metadata" poster="/videos/orbit-labs-portada.jpg" width="1080" height="1920" aria-label="Presentación de Orbit Labs: software, automatización e inteligencia artificial" aria-describedby="promo-caption">
                <source src="/videos/orbit-labs-promo.mp4" type="video/mp4" />
                <track kind="captions" src="/videos/orbit-labs-promo.es.vtt" srcLang="es" label="Español" />
                Tu navegador no puede reproducir este video. <a href="/videos/orbit-labs-promo.mp4">Descargar MP4</a>.
              </video>
            </div>
            <figcaption id="promo-caption">Video vertical 9:16 con música original e interfaces ilustrativas.</figcaption>
          </figure>
        </section>
        <footer className={styles.footer}><span>© 2026 Orbit Labs</span><span>Bolivia</span></footer>
      </div>
    </main>
  );
}
