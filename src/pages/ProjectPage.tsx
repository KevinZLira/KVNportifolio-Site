import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAdjacentProjects, getProjectBySlug, projects } from "../data/projects";
import { useSystem } from "../state/SystemContext";
import { useTransition } from "../state/TransitionContext";
import { sfx } from "../lib/sound";
import ProjectGallery from "../components/ProjectGallery/ProjectGallery";
import "./ProjectPage.css";

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const { setSectionLabel, setCursorMode } = useSystem();
  const { runTransition } = useTransition();

  const project = getProjectBySlug(slug);

  useEffect(() => {
    const section = project?.category === "3D"
      ? document.getElementById(window.location.hash.slice(1))
      : null;
    if (section) section.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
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
      <div className="project-topbar">
      <button
        type="button"
        className="project-back-top t-mono"
        onClick={goToBack}
        onMouseEnter={() => sfx.hover()}
      >
        ← BACK TO DATABASE
      </button>
      <select className="project-picker t-mono" aria-label="Escolher projeto" value={project.slug}
        onChange={(event) => {
          const target = getProjectBySlug(event.target.value);
          if (target) goToProject(target.slug, target.id);
        }}>
        {projects.map((item) => <option key={item.id} value={item.slug}>{item.id} / {item.title}</option>)}
      </select>
      </div>

      <header className="project-head">
        <span className="project-tag t-mono">/SYSTEM/WORK/PROJECT_{project.id}</span>
        <h1 className="project-title t-display">{project.title}</h1>
        <div className="project-meta t-mono">
          <span>{project.category}</span>
          <span>{project.yearLabel ?? project.year}</span>
        </div>
        {project.subtitle && <p className="project-subtitle t-mono">{project.subtitle}</p>}
      </header>

      {project.category === "3D" ? (
        <>
          <nav className="project-banner-index t-mono" aria-label="Projetos da coleção 3D">
            {project.sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title} <span>↘</span></a>)}
          </nav>
          <div className="project-banners">
            {project.sections.map((section, index) => (
              <section className="project-banner" id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
                <header className="project-banner-head">
                  <span className="project-tag t-mono">{String(index + 1).padStart(2, "0")} / {String(project.sections.length).padStart(2, "0")}</span>
                  <h2 className="t-display" id={`${section.id}-heading`}>{section.title}</h2>
                  <p className="project-desc t-mono">{section.description}</p>
                </header>
                <ProjectGallery project={{ ...project, title: section.title, sections: [section] }} />
              </section>
            ))}
          </div>
        </>
      ) : <ProjectGallery key={project.id} project={project} />}

      {!project.artOnly && <details className="project-details">
        <summary className="t-mono">SOBRE O PROJETO, FERRAMENTAS E CRÉDITOS <span>+</span></summary>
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

      </details>}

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
