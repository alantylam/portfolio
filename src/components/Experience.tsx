import { EXPERIENCES } from '../data/portfolio';
import { handleCardPointerMove, useInView } from '../hooks/useInView';
import './Experience.css';

export function Experience() {
  const { ref, isVisible } = useInView<HTMLElement>(0.08);

  return (
    <section id="experience" className="section section-subtle" ref={ref}>
      <div className="container experience-layout">
        <aside className={`experience-rail reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">Built where accuracy matters most.</h2>
          <p className="section-subtitle">
            Over five and a half years scaling distributed financial workflows, equity migration
            pipelines, and enterprise web platforms at Morgan Stanley.
          </p>

          <div className="experience-index" aria-label="Career timeline shortcuts">
            {EXPERIENCES.map((item, idx) => (
              <a key={item.id} href={`#role-${item.id}`} className="experience-index-item">
                <span className="experience-index-num">0{idx + 1}</span>
                <span className="experience-index-meta">
                  <span className="experience-index-role">{item.role}</span>
                  <span className="experience-index-period">{item.period}</span>
                </span>
              </a>
            ))}
          </div>
        </aside>

        <div className="experience-cards">
          {EXPERIENCES.map((item, idx) => (
            <article
              key={item.id}
              id={`role-${item.id}`}
              className={`surface-card experience-card reveal ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 90}ms` }}
              onMouseMove={handleCardPointerMove}
            >
              <div className="experience-card-top">
                <div>
                  <div className="experience-company">{item.company}</div>
                  <h3 className="experience-role">{item.role}</h3>
                </div>
                <div className="experience-period-wrap">
                  <span className="experience-period">{item.period}</span>
                  <span className="experience-location">{item.location}</span>
                </div>
              </div>

              <p className="experience-summary">{item.summary}</p>

              <ul className="experience-highlights">
                {item.highlights.map((bullet, bulletIdx) => (
                  <li key={bulletIdx} className="experience-highlight">
                    <span className="experience-dot" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="experience-tags">
                {item.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
