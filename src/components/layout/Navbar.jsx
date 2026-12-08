import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { PROFILE } from '../../data/profile';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = NAV_ITEMS.map((item) =>
        document.querySelector(item.href)
      ).filter(Boolean);

      const scrollOffset = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const sec = sections[i];
        if (sec.offsetTop <= scrollOffset) {
          setActiveId(sec.id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => handleNavClick(e, '#home')}
          aria-label="Sathyapriya Prakash Home"
        >
          <span className="navbar__brand-orb" aria-hidden="true" />
          <span className="navbar__brand-text">
            {PROFILE.monogram}
            <span className="navbar__brand-dot">.</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`navbar__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <MagneticButton
            href="#contact"
            variant="glass"
            className="navbar__cta"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Let&apos;s Connect
          </MagneticButton>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile glass-surface">
          <nav className="navbar__mobile-links" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`navbar__mobile-link ${
                  activeId === item.href.slice(1) ? 'is-active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
