import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { METRICS, PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-ambient" aria-hidden="true">
        <div className="hero-orb hero-orb-primary" />
        <div className="hero-orb hero-orb-secondary" />
      </div>

      <div className="container hero-inner">
        <div className="hero-meta">
          <span className="hero-role">{PROFILE.role}</span>
          <span className="hero-separator" aria-hidden="true">
            ·
          </span>
          <span className="hero-location">
            <MapPin size={14} strokeWidth={1.8} />
            {PROFILE.location}
          </span>
        </div>

        <h1 className="hero-title">{PROFILE.headline}</h1>

        <p className="hero-summary">{PROFILE.summary}</p>

        <div className="hero-actions">
          <a href="#experience" className="btn btn-primary" id="hero-cta-experience">
            Explore Experience
            <ArrowDownRight size={17} strokeWidth={2} />
          </a>
          <a href="#architecture" className="btn btn-secondary" id="hero-cta-architecture">
            View Architecture
            <ArrowUpRight size={16} strokeWidth={2} />
          </a>

          <div className="hero-socials" aria-label="Social links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hero-social-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero-social-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>
          </div>
        </div>

        <div className="hero-metrics" role="list" aria-label="Career highlights">
          {METRICS.map((metric) => (
            <div className="hero-metric" role="listitem" key={metric.label}>
              <div className="hero-metric-value">{metric.value}</div>
              <div className="hero-metric-label">{metric.label}</div>
              <div className="hero-metric-detail">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
