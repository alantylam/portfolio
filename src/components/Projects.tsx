import { ArrowUpRight, BatteryCharging, Receipt, Snowflake, Check } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { handleCardPointerMove, useInView } from '../hooks/useInView';
import './Projects.css';

function ProjectPreview({ visualType }: { visualType: ProjectItem['visualType'] }) {
  if (visualType === 'ev') {
    return (
      <div className="project-preview project-preview-ev" aria-hidden="true">
        <div className="preview-top-row">
          <span className="preview-chip">
            <Snowflake size={13} strokeWidth={2} />
            -20°C Forecast
          </span>
          <span className="preview-status">Tessie API · Synced</span>
        </div>
        <div className="preview-metric-row">
          <div>
            <div className="preview-big-num">88%</div>
            <div className="preview-big-label">Adaptive charge limit</div>
          </div>
          <BatteryCharging size={32} strokeWidth={1.6} className="preview-accent-icon" />
        </div>
        <div className="preview-bar-track">
          <div className="preview-bar-fill" style={{ width: '88%' }} />
        </div>
        <div className="preview-footer-row">
          <span>Target departure: 07:30</span>
          <span>Cron: every 30m</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview project-preview-chop" aria-hidden="true">
      <div className="preview-top-row">
        <span className="preview-chip">
          <Receipt size={13} strokeWidth={2} />
          Gemini Vision Scan
        </span>
        <span className="preview-status">Exact Cent Split</span>
      </div>
      <div className="chop-rows">
        <div className="chop-row">
          <span className="chop-item">Shared Plates</span>
          <span className="chop-val">$84.00</span>
        </div>
        <div className="chop-row">
          <span className="chop-item">Tax &amp; Tip (Proportional)</span>
          <span className="chop-val">$19.32</span>
        </div>
        <div className="chop-row chop-row-total">
          <span className="chop-item">
            <Check size={13} strokeWidth={2.4} className="preview-check" />
            Balanced Settle-Up
          </span>
          <span className="chop-val">$103.32</span>
        </div>
      </div>
      <div className="preview-footer-row">
        <span>Firebase Auth + Firestore</span>
        <span>Cloudflare Worker</span>
      </div>
    </div>
  );
}

export function Projects() {
  const { ref, isVisible } = useInView<HTMLElement>(0.08);

  return (
    <section id="projects" className="section section-subtle" ref={ref}>
      <div className="container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="section-eyebrow">Selected Projects</span>
          <h2 className="section-title">Practical engineering beyond the day job.</h2>
          <p className="section-subtitle">
            Personal builds focused on automation, telemetry, AI-assisted workflows, and clean
            full-stack product execution.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className={`surface-card project-card reveal ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
              onMouseMove={handleCardPointerMove}
            >
              <ProjectPreview visualType={project.visualType} />

              <div className="project-body">
                <div className="project-subtitle">{project.subtitle}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="project-highlight">
                      <span className="experience-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-footer">
                  <div className="project-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      View on GitHub
                      <ArrowUpRight size={15} strokeWidth={2} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
