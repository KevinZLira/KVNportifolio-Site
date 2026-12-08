import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Project, ProjectImage, ProjectSection } from "../../data/projects";
import "./ProjectGallery.css";

type Slide = { section: ProjectSection; image?: ProjectImage; video?: string; label: string };

export default function ProjectGallery({ project }: { project: Project }) {
  const slides: Slide[] = project.sections.flatMap((section) => [
    ...section.images.map((image) => ({ section, image, label: image.alt })),
    ...section.videos.map((video, index) => ({ section, video, label: `${section.title} — vídeo ${index + 1}` })),
  ]);
  const [index, setIndex] = useState(() => Math.max(0, slides.findIndex((item) => item.section.id === window.location.hash.slice(1))));
  const [playing, setPlaying] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState("");
  const [failedSrc, setFailedSrc] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const slide = slides[index];

  function select(next: number) {
    setPlaying(false);
    setIndex((next + slides.length) % slides.length);
  }

  useEffect(() => {
    if (!playing || !slides.length) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % slides.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [playing, slides.length]);

  useEffect(() => {
    const container = strip.current;
    const active = container?.querySelector<HTMLElement>(`[data-slide="${index}"]`);
    if (container && active) {
      container.scrollTo({ left: active.offsetLeft - container.offsetLeft - (container.clientWidth - active.offsetWidth) / 2 });
    }
  }, [index]);

  if (!slide) return null;

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") { event.preventDefault(); select(index - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); select(index + 1); }
    if (event.key === "Home") { event.preventDefault(); select(0); }
    if (event.key === "End") { event.preventDefault(); select(slides.length - 1); }
  }

  return (
    <section className={`project-carousel${project.artOnly ? " project-carousel--art" : ""}`} aria-label={`Galeria de ${project.title}`} aria-roledescription="carrossel" onKeyDown={handleKeys}>
      {project.sections.length > 1 && (
        <div className="gallery-sections t-mono" role="group" aria-label="Seções do projeto">
          {project.sections.map((section) => (
            <button type="button" key={section.id} aria-pressed={slide.section.id === section.id}
              onClick={() => select(slides.findIndex((item) => item.section.id === section.id))}>
              {section.title}
            </button>
          ))}
        </div>
      )}

      <div className="gallery-toolbar t-mono">
        <span className="gallery-section-name">{slide.section.title}</span>
        <div className="gallery-controls">
          <button type="button" aria-label="Prancha anterior" onClick={() => select(index - 1)}>←</button>
          <span className="gallery-counter" aria-live={playing ? "off" : "polite"} aria-atomic="true">{String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          <button type="button" aria-label="Próxima prancha" onClick={() => select(index + 1)}>→</button>
          <button type="button" className="gallery-play" aria-label={playing ? "Pausar apresentação" : "Reproduzir apresentação"} aria-pressed={playing}
            onClick={() => setPlaying(!playing)}>{playing ? "Ⅱ" : "▶"}</button>
        </div>
      </div>

      <div className={`gallery-stage${project.imageBackground === "white" ? " gallery-stage--white" : ""}`}>
        {slide.image ? (
          <button type="button" className="gallery-image-button" aria-label={`Ampliar: ${slide.label}`}
            onPointerDown={(event) => {
              swiped.current = false;
              if (event.pointerType === "touch") touch.current = { x: event.clientX, y: event.clientY };
            }}
            onPointerUp={(event) => {
              if (!touch.current) return;
              const dx = event.clientX - touch.current.x;
              const dy = event.clientY - touch.current.y;
              touch.current = null;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                swiped.current = true;
                select(index + (dx < 0 ? 1 : -1));
              }
            }}
            onPointerCancel={() => { touch.current = null; }}
            onClick={() => {
              if (swiped.current) { swiped.current = false; return; }
              setPlaying(false);
              dialog.current?.showModal();
            }}>
            <img key={slide.image.src} src={slide.image.src} alt={slide.image.alt} width={slide.image.width} height={slide.image.height} decoding="async"
              onLoad={() => setLoadedSrc(slide.image!.src)} onError={() => setFailedSrc(slide.image!.src)} />
            {loadedSrc !== slide.image.src && failedSrc !== slide.image.src && <span className="gallery-load-message t-mono" role="status">CARREGANDO PRANCHA…</span>}
            {failedSrc === slide.image.src && <span className="gallery-load-message t-mono" role="status">Não foi possível carregar a imagem.</span>}
            <span className="gallery-expand t-mono">AMPLIAR ↗</span>
          </button>
        ) : (
          <iframe key={slide.video} src={slide.video} title={slide.label} onFocus={() => setPlaying(false)} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        )}
      </div>

      {!project.artOnly && <div className="gallery-caption t-mono">
        <span>{slide.image ? slide.image.alt : slide.label}</span>
        <span className="gallery-hint">← → para navegar</span>
      </div>}

      <div className="gallery-thumbnails" ref={strip} role="group" aria-label="Escolher prancha">
        {slides.map((item, slideIndex) => (
          <button type="button" key={`${item.image?.src ?? item.video}-${slideIndex}`} data-slide={slideIndex}
            aria-label={`Prancha ${slideIndex + 1}: ${item.label}`} aria-pressed={index === slideIndex} onClick={() => select(slideIndex)}>
            {item.image ? <img src={item.image.src} alt="" loading="lazy" decoding="async" /> : <span className="gallery-video-thumb">▶</span>}
            <span className="t-mono">{String(slideIndex + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      {slide.section.sourceUrl && <a className="project-source t-mono" href={slide.section.sourceUrl} target="_blank" rel="noopener noreferrer">{slide.section.sourceLabel ?? "PROJETO ORIGINAL NO BEHANCE ↗"}</a>}

      <dialog className="gallery-dialog" ref={dialog} aria-label="Prancha ampliada">
        <div className="gallery-dialog-bar t-mono">
          <span>{index + 1} / {slides.length}</span>
          <div className="gallery-controls">
            <button type="button" aria-label="Prancha anterior ampliada" onClick={() => select(index - 1)}>←</button>
            <button type="button" aria-label="Próxima prancha ampliada" onClick={() => select(index + 1)}>→</button>
            <button type="button" onClick={() => dialog.current?.close()} autoFocus>FECHAR ×</button>
          </div>
        </div>
        {slide.image ? <img className={project.imageBackground === "white" ? "gallery-dialog-white" : undefined} src={slide.image.src} alt={slide.image.alt} width={slide.image.width} height={slide.image.height} /> : <p className="t-mono">Vídeo selecionado. Feche a ampliação para reproduzir.</p>}
      </dialog>
    </section>
  );
}
