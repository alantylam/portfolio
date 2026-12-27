import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { handleCardPointerMove, useInView } from '../hooks/useInView';
import './Skills.css';

export function Skills() {
  const { ref, isVisible } = useInView<HTMLElement>(0.08);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">A focused stack across backend, web, and AI.</h2>
          <p className="section-subtitle">
            Technologies and practices I rely on to ship dependable, maintainable software.
          </p>
        </div>

        <div
          className={`skills-filter reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            id="skill-filter-all"
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`skill-filter-btn ${activeCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              id={`skill-filter-${category.id}`}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`skill-filter-btn ${activeCategory === category.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className={`skills-grid ${activeCategory !== 'all' ? 'is-single' : ''}`}>
          {visibleCategories.map((category, idx) => (
            <article
              key={category.id}
              className={`surface-card skill-card reveal ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 60}ms` }}
              onMouseMove={handleCardPointerMove}
            >
              <h3 className="skill-card-title">{category.title}</h3>
              <p className="skill-card-desc">{category.description}</p>
              <div className="skill-items">
                {category.items.map((item) => (
                  <span key={item} className="skill-item">
                    {item}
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
