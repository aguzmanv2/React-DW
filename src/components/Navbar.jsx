import React, { useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { SocialButtons } from './SocialButtons';

const navItems = [
  { label: 'Inicio', href: '#home' },
  { label: 'Cómo funciona', href: '#how-it-works' },
  { label: 'Filosofía', href: '#philosophy' },
  { label: 'Casos de uso', href: '#use-cases' },
];

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const mobileLabel = useMemo(() => (isMobileOpen ? 'Cerrar menú' : 'Abrir menú'), [isMobileOpen]);

  return (
    <header className="nav-shell">
      <div className="site-container">
        <div className="nav-inner">
          <a className="nav-brand" href="#home" aria-label="Ir al inicio de Mindloop">
            <LogoMark />
            <span className="brand-name">Mindloop</span>
          </a>

          <nav className="nav-menu" aria-label="Navegación principal">
            {navItems.map((item, index) => (
              <React.Fragment key={item.label}>
                <a className="nav-link" href={item.href}>
                  {item.label}
                </a>
                {index < navItems.length - 1 ? <span className="dot-separator" aria-hidden="true" /> : null}
              </React.Fragment>
            ))}
          </nav>

          <div className="nav-social">
            <SocialButtons />
          </div>

          <button
            className="button button--ghost liquid-glass nav-mobile-toggle"
            type="button"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileLabel}
            onClick={() => setIsMobileOpen((current) => !current)}
          >
            {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {isMobileOpen ? (
          <div id="mobile-menu" className="mobile-panel glass-card">
            <nav aria-label="Navegación móvil">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setIsMobileOpen(false)}>
                  {item.label}
                </a>
              ))}
            </nav>
            <SocialButtons compact />
          </div>
        ) : null}
      </div>
    </header>
  );
}
