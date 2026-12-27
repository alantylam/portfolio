import { useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import './Navbar.css';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  progress: number;
  scrolled: boolean;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, progress, scrolled, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div
        className="navbar-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="container navbar-inner">
        <a href="#top" className="navbar-brand" aria-label={`${PROFILE.displayName} home`}>
          <span className="navbar-brand-mark" aria-hidden="true">
            A
          </span>
          <span className="navbar-brand-name">{PROFILE.displayName}</span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar-link ${activeSection === link.id ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            id="theme-toggle"
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            <span className="theme-toggle-icon" data-active={theme === 'light'}>
              <Sun size={16} strokeWidth={1.9} />
            </span>
            <span className="theme-toggle-icon" data-active={theme === 'dark'}>
              <Moon size={16} strokeWidth={1.9} />
            </span>
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} strokeWidth={1.9} /> : <Menu size={18} strokeWidth={1.9} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          <div className="container mobile-drawer-inner">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`mobile-drawer-link ${activeSection === link.id ? 'is-active' : ''}`}
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
