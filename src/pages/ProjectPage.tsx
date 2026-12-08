import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAdjacentProjects, getProjectBySlug } from "../data/projects";
import { useSystem } from "../state/SystemContext";
import { useTransition } from "../state/TransitionContext";
import { sfx } from "../lib/sound";
import "./ProjectPage.css";

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const { setSectionLabel, setCursorMode } = useSystem();
  const { runTransition } = useTransition();

  const project = getProjectBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setSectionLabel(project ? `PROJECT_${project.id}` : "FILE_NOT_FOUND");
    setCursorMode({ kind: "default" });
  }, [project, setSectionLabel, setCursorMode]);

  if (!project) {
    return (
      <div className="project-missing t-mono">
        <p>ERROR 404: FILE NOT FOUND</p>
        <button
          type="button"
          className="project-back"
          onClick={() => navigate("/work")}
        >
          [ BACK TO DATABASE ]
        </button>
      </div>
    );
  }

  const { prev, next } = getAdjacentProjects(slug);

  function goToBack() {
    sfx.click();
    runTransition("RETURNING TO DATABASE...", () => {
      navigate("/");
      window.setTimeout(() => document.getElementById("work")?.scrollIntoView(), 60);
    });
  }

  function goToProject(targetSlug: string, id: string) {
    sfx.click();
    runTransition(`LOADING PROJECT_${id}...`, () => navigate(`/work/${targetSlug}`));
  }

  return (
    <article className={`project-page${project.imageBackground === "white" ? " project-page--white-boards" : ""}`}>
      <div className="project-path t-mono">/SYSTEM/WORK/PROJECT_{project.id}</div>

      <button
        type="button"
        className="project-back-top t-mono"
        onClick={goToBack}
        onMouseEnter={() => sfx.hover()}
      >
        ← BACK TO DATABASE
      </button>

      <header className="project-head">
        <span className="project-tag t-mono">PROJECT FILE</span>
        <h1 className="project-title t-display">{project.title}</h1>
        <div className="project-meta t-mono">
          <span>{project.category}</span>
          <span>{project.yearLabel ?? project.year}</span>
        </div>
        <p className="project-subtitle t-mono">{project.subtitle}</p>
      </header>

      <div className="project-media" style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}>
        <img src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} fetchPriority="high" />
      </div>

      <div className="project-body">
        <section className="project-section">
          <h2 className="t-mono project-section-title">DESCRIPTION</h2>
          <p className="project-desc t-mono">{project.description}</p>
          {project.sourceUrl && (
            <a className="project-source t-mono" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
              {project.sourceLabel ?? "VER NO BEHANCE ↗"}
            </a>
          )}
        </section>

        <section className="project-section">
          <h2 className="t-mono project-section-title">TOOLS</h2>
          <ul className="project-tools">
            {project.tools.map((tool) => (
              <li key={tool} className="t-mono">
                {tool}
              </li>
            ))}
          </ul>
          {project.credits && (
            <div className="project-credits">
              <h2 className="t-mono project-section-title">CRÉDITOS</h2>
              <ul className="project-credit-list t-mono">
                {project.credits.map((credit) => (
                  <li key={credit.name}>
                    <span>{credit.role}</span>
                    {credit.url ? (
                      <a href={credit.url} target="_blank" rel="noopener noreferrer">{credit.name} ↗</a>
                    ) : (
                      <strong>{credit.name}</strong>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      {project.sections.length > 1 && (
        <nav className="project-index t-mono" aria-label="Trabalhos da coleção">
          <span className="project-section-title">NESTA COLEÇÃO</span>
          {project.sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>{section.title} <span>↘</span></a>
          ))}
        </nav>
      )}

      <div className="project-gallery">
        {project.sections.map((section, sectionIndex) => (
          <section key={section.id} id={section.id} className="project-gallery-section" aria-labelledby={`${section.id}-title`}>
            <header className="project-gallery-header">
              <span className="project-tag t-mono">
                {String(sectionIndex + 1).padStart(2, "0")} / {section.kind} / {section.year}
              </span>
              <h2 id={`${section.id}-title`} className="t-display">{section.title}</h2>
              <p className="project-desc t-mono">{section.description}</p>
            </header>
            <div className="project-gallery-images">
              {section.images.map((image, index) => (
                <figure key={image.src} className="project-figure">
                  <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar: ${image.alt}`}>
                    <img src={image.src} alt={image.alt} width={image.width} height={image.height} style={{ maxWidth: image.width }} loading="lazy" decoding="async" />
                  </a>
                  <figcaption className="t-mono">
                    {section.title} / {String(index + 1).padStart(2, "0")}
                  </figcaption>
                </figure>
              ))}
            </div>
            {section.videos.map((src, index) => (
              <figure key={src} className="project-figure">
                <div className="project-video">
                  <iframe
                    src={src}
                    title={`${section.title} — vídeo ${index + 1}`}
                    loading="lazy"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <figcaption className="t-mono">{section.title} / VÍDEO {String(index + 1).padStart(2, "0")}</figcaption>
              </figure>
            ))}
            {section.sourceUrl && (
              <a className="project-source t-mono" href={section.sourceUrl} target="_blank" rel="noopener noreferrer">
                {section.sourceLabel ?? "PROJETO ORIGINAL NO BEHANCE ↗"}
              </a>
            )}
          </section>
        ))}
      </div>

      <nav className="project-nav t-mono">
        <button
          type="button"
          className="project-nav-btn"
          onClick={() => goToProject(prev.slug, prev.id)}
          onMouseEnter={() => sfx.hover()}
        >
          <span className="project-nav-dir">← PREV</span>
          <span className="project-nav-name">PROJECT_{prev.id} / {prev.title}</span>
        </button>
        <button
          type="button"
          className="project-nav-btn project-nav-btn--next"
          onClick={() => goToProject(next.slug, next.id)}
          onMouseEnter={() => sfx.hover()}
        >
          <span className="project-nav-dir">NEXT →</span>
          <span className="project-nav-name">PROJECT_{next.id} / {next.title}</span>
        </button>
      </nav>
    </article>
  );
}
