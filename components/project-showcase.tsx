"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Maximize2, Pause, Play, X } from "lucide-react";
import { portfolioProjects, type PortfolioProject } from "@/lib/portfolio-projects";
import { ProjectReel } from "./project-reel";
import { QuoteLink } from "./quote-link";
import styles from "./project-showcase.module.css";

const filters = [
  { value: "all", label: "Todos" },
  { value: "gestion", label: "Ventas" },
  { value: "web", label: "Web y reservas" },
  { value: "herramientas", label: "TikTok" },
] as const;

const coverSizes = "(max-width: 760px) 76vw, (max-width: 1440px) 38vw, 500px";
const advanceDelay = 6500;

export function ProjectShowcase() {
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [range, setRange] = useState({ first: 0, last: 0 });
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const thumbnailStrip = useRef<HTMLDivElement>(null);
  const thumbnails = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const carouselId = useId();
  const activeImage = selected?.images[imageIndex];
  const visibleProjects = filter === "all" ? portfolioProjects : portfolioProjects.filter((project) => project.kind === filter);
  const canGoBack = range.first > 0;
  const canGoForward = range.last < visibleProjects.length - 1;
  const canNavigate = canGoBack || canGoForward;
  const autoAdvance = canNavigate && !paused && !reducedMotion;

  useEffect(() => {
    // A campaign can link to a specific case, even when the carousel is filtered.
    function showLinkedProject() {
      const id = window.location.hash.slice(1);
      if (!portfolioProjects.some(project => project.id === id)) return;
      setPaused(true);
      setFilter("all");
      requestAnimationFrame(() => {
        if (window.location.hash !== "#" + id) return;
        document.getElementById(id)?.scrollIntoView({ block: "start", inline: "start", behavior: "instant" });
      });
    }
    showLinkedProject();
    window.addEventListener("hashchange", showLinkedProject);
    return () => window.removeEventListener("hashchange", showLinkedProject);
  }, []);

  function updateRange(viewport: HTMLDivElement) {
    const projects = Array.from(viewport.children) as HTMLElement[];
    const left = viewport.scrollLeft;
    const right = left + viewport.clientWidth;
    // Count cards whose midpoint is in view, excluding the next card's peek.
    const shown = projects.flatMap((project, index) => {
      const middle = project.offsetLeft + project.offsetWidth / 2;
      return middle >= left && middle < right ? [index] : [];
    });
    const first = shown[0] ?? 0;
    const last = shown[shown.length - 1] ?? first;
    setRange((current) => current.first === first && current.last === last ? current : { first, last });
  }

  useEffect(() => {
    const viewport = track.current;
    if (!viewport) return;
    let visibilityObserver: IntersectionObserver | undefined;
    let previousInset = -1;
    function measure() {
      if (!viewport) return;
      updateRange(viewport);
      const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (inset === previousInset) return;
      previousInset = inset;
      visibilityObserver?.disconnect();
      visibilityObserver = new IntersectionObserver(([entry]) => {
        setInView(entry.isIntersecting && entry.intersectionRatio >= 0.4);
      }, { threshold: 0.4, rootMargin: `-${inset}px 0px 0px` });
      visibilityObserver.observe(viewport);
    }
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    measure();
    return () => {
      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
    };
  }, [filter]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const goToProject = useCallback((index: number, jump = false) => {
    const viewport = track.current;
    if (!viewport) return;
    const project = viewport.children[index] as HTMLElement | undefined;
    const first = viewport.firstElementChild as HTMLElement;
    if (!project) return;
    viewport.scrollTo({ left: project.offsetLeft - first.offsetLeft, behavior: reducedMotion || jump ? "auto" : "smooth" });
  }, [reducedMotion]);

  useEffect(() => {
    if (!autoAdvance || !inView || hovered || selected) return;
    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!document.hidden) {
        timer = window.setTimeout(() => goToProject(canGoForward ? range.first + 1 : 0, !canGoForward), advanceDelay);
      }
    };
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [autoAdvance, canGoForward, goToProject, hovered, inView, range.first, selected]);

  useEffect(() => {
    if (!selected) return;
    const element = dialog.current;
    if (!element) return;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      returnFocus.current?.focus({ preventScroll: true });
    };
  }, [selected]);

  useEffect(() => {
    const strip = thumbnailStrip.current;
    const thumbnail = thumbnails.current[imageIndex];
    if (!selected || !strip || !thumbnail) return;
    const left = thumbnail.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft - (strip.clientWidth - thumbnail.offsetWidth) / 2;
    strip.scrollTo({ left, behavior: "auto" });
  }, [imageIndex, selected]);

  function filterProjects(value: typeof filter) {
    setPaused(true);
    if (value === filter) return;
    setRange({ first: 0, last: 0 });
    setFilter(value);
  }

  function closeProject() {
    swipeStart.current = null;
    dialog.current?.close();
    setSelected(null);
  }

  function changeImage(direction: number) {
    if (selected) setImageIndex((current) => (current + direction + selected.images.length) % selected.images.length);
  }

  return (
    <>
      <ProjectReel />
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filtrar proyectos">
          {filters.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={filter === value} onFocus={() => setPaused(true)} onClick={() => filterProjects(value)}>
              {label}
            </button>
          ))}
        </div>
        <div className={styles.mobileFilter}>
          <select aria-label="Filtrar proyectos" value={filter} onChange={event => filterProjects(event.target.value as typeof filter)}>
            {filters.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
          <ChevronDown size={15} aria-hidden="true" />
        </div>
        <div className={styles.carouselNavigation}>
          <span className={styles.projectCount} role="status" aria-live={autoAdvance ? "off" : "polite"}>
            {canNavigate
              ? `${range.first + 1}${range.last > range.first ? `–${range.last + 1}` : ""} de ${visibleProjects.length}`
              : `${visibleProjects.length} ${visibleProjects.length === 1 ? "proyecto" : "proyectos"}`}
          </span>
          {canNavigate && (
            <div className={styles.carouselArrows}>
              {!reducedMotion && (
                <button
                  type="button"
                  className={styles.playbackButton}
                  aria-label={paused ? "Reanudar avance automático" : "Pausar avance automático"}
                  title={paused ? "Reanudar avance automático" : "Pausar avance automático"}
                  aria-controls={carouselId}
                  onClick={() => setPaused((current) => !current)}
                >
                  {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                </button>
              )}
              <button type="button" aria-label="Proyecto anterior" aria-controls={carouselId} aria-disabled={!canGoBack} onFocus={() => setPaused(true)} onClick={() => { setPaused(true); if (canGoBack) goToProject(range.first - 1); }}><ArrowLeft size={19} /></button>
              <button type="button" aria-label="Siguiente proyecto" aria-controls={carouselId} aria-disabled={!canGoForward} onFocus={() => setPaused(true)} onClick={() => { setPaused(true); if (canGoForward) goToProject(range.first + 1); }}><ArrowRight size={19} /></button>
            </div>
          )}
        </div>
      </div>
      <div
        className={styles.track}
        id={carouselId}
        ref={track}
        key={filter}
        role="region"
        aria-label="Proyectos de Orbit Labs"
        aria-roledescription="carrusel"
        tabIndex={canNavigate ? 0 : undefined}
        onPointerDown={() => setPaused(true)}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onFocusCapture={() => setPaused(true)}
        onWheel={(event) => { if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) setPaused(true); }}
        onScroll={(event) => updateRange(event.currentTarget)}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
          switch (event.key) {
            case "ArrowLeft":
              event.preventDefault();
              if (canGoBack) goToProject(range.first - 1);
              break;
            case "ArrowRight":
              event.preventDefault();
              if (canGoForward) goToProject(range.first + 1);
              break;
            case "Home":
              event.preventDefault();
              goToProject(0);
              break;
            case "End":
              event.preventDefault();
              goToProject(visibleProjects.length - 1);
              break;
          }
        }}
      >
        {visibleProjects.map(project => (
          <article className={styles.card} id={project.id} key={project.id}>
            <button
              type="button"
              className={`${styles.visual} ${styles[project.tone]}`}
              aria-label={`Ver galería de ${project.name}`}
              aria-haspopup="dialog"
              onClick={(event) => {
                returnFocus.current = event.currentTarget;
                setImageIndex(0);
                setSelected(project);
              }}
            >
              <span className={styles.coverCanvas} aria-hidden="true">
                <span className={styles.coverPlatform}>
                  {project.name}{project.demo && " · Demo"}
                </span>
                <span className={styles.explore}>Galería <ArrowUpRight size={15} /></span>
                <span className={styles.screen}>
                  <Image src={project.images[0].image} alt="" fill placeholder="blur" sizes={coverSizes} quality={85} className={styles.coverImage} />
                </span>
                <span className={`${styles.coverDetail} ${styles[project.cover.layout]}`}>
                  <Image
                    src={project.cover.image}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes="(max-width: 760px) 32vw, (max-width: 1440px) 16vw, 200px"
                    quality={85}
                    className={styles.coverImage}
                  />
                </span>
              </span>
            </button>
            <div className={styles.cardBody}>
              <h3 className={styles.headline}>{project.headline}</h3>
              <p className={styles.description}>{project.description}</p>
              <QuoteLink className={styles.cardQuote} idea={project.quote} aria-label={`Quiero algo como ${project.name}`}>
                Quiero algo así <ArrowUpRight size={17} aria-hidden="true" />
              </QuoteLink>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClose={() => setSelected(null)}
        onCancel={(event) => { event.preventDefault(); closeProject(); }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
        }}
        onKeyDown={(event) => {
          if (!event.altKey && !event.metaKey && !event.ctrlKey && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            event.preventDefault();
            changeImage(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {selected && activeImage && (
          <div className={styles.dialogContent}>
            <div className={styles.dialogHeader}>
              <div>
                <span className={styles.category}>{selected.category}{selected.demo && <span className={styles.demo}>Capturas de demo</span>}</span>
                <h3 id={titleId}>{selected.name}{selected.location && <span>{selected.location}</span>}</h3>
              </div>
              <button type="button" className={styles.close} onClick={closeProject} aria-label="Cerrar proyecto" autoFocus><X size={22} /></button>
            </div>
            <div className={styles.dialogBody}>
              <p className={styles.dialogDescription} id={descriptionId}>{selected.description}</p>
              <div className={styles.previewOptions} role="group" aria-label={`Vistas rápidas de ${selected.name}`}>
                {selected.images.map((item, index) => item.previewLabel && (
                  <button key={item.previewLabel} type="button" aria-pressed={imageIndex === index} onClick={() => setImageIndex(index)}>
                    {item.previewLabel}
                  </button>
                ))}
              </div>
              <div
                className={styles.imageStage}
                style={{ aspectRatio: `${activeImage.image.width} / ${activeImage.image.height}` }}
                onPointerDown={(event) => {
                  if (event.isPrimary && event.pointerType === "touch") {
                    swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
                  }
                }}
                onPointerCancel={() => { swipeStart.current = null; }}
                onPointerUp={(event) => {
                  const start = swipeStart.current;
                  if (start?.id !== event.pointerId) return;
                  swipeStart.current = null;
                  const x = event.clientX - start.x;
                  const y = event.clientY - start.y;
                  if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.25) changeImage(x < 0 ? 1 : -1);
                }}
              >
                <Image key={activeImage.image.src} src={activeImage.image} alt={activeImage.alt} fill placeholder="blur" sizes="(max-width: 760px) 90vw, (max-width: 1128px) 92vw, 1030px" quality={85} className={styles.galleryImage} draggable={false} />
              </div>
              <div className={styles.imageNavigation}>
                <p aria-live="polite" aria-atomic="true"><span>{imageIndex + 1} de {selected.images.length}</span>{activeImage.label}</p>
                <div>
                  <a className={styles.fullSize} href={activeImage.image.src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar captura: ${activeImage.label}`}><Maximize2 size={16} /><span>Ampliar</span></a>
                  <button type="button" onClick={() => changeImage(-1)} aria-label="Captura anterior"><ArrowLeft size={18} /></button>
                  <button type="button" onClick={() => changeImage(1)} aria-label="Captura siguiente"><ArrowRight size={18} /></button>
                </div>
              </div>
              <div ref={thumbnailStrip} className={styles.thumbnails} role="group" aria-label={`Capturas de ${selected.name}`}>
                {selected.images.map((item, index) => (
                  <button
                    type="button"
                    key={item.image.src}
                    ref={(element) => { thumbnails.current[index] = element; }}
                    onClick={() => setImageIndex(index)}
                    aria-label={`Mostrar captura: ${item.label}`}
                    aria-pressed={imageIndex === index}
                    className={imageIndex === index ? styles.activeThumbnail : undefined}
                  ><Image src={item.image} alt="" fill sizes="100px" quality={85} className={styles.thumbnailImage} /></button>
                ))}
              </div>
            </div>
            <div className={styles.dialogFooter}>
              <ul className={styles.capabilities} aria-label={`Funciones de ${selected.name}`}>
                {selected.capabilities.map(item => <li key={item}>{item}</li>)}
              </ul>
              <QuoteLink className="button button-dark" idea={selected.quote} onClick={closeProject}>Quiero algo así <ArrowUpRight size={17} /></QuoteLink>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
