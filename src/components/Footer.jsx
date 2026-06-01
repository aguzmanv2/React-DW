import React from 'react';

export function Footer() {
  return (
    <footer className="footer-shell">
      <div className="site-container">
        <div className="footer-inner">
          <p>© 2026 Mindloop. Todos los derechos reservados.</p>
          <nav className="footer-links" aria-label="Pie de página">
            <a href="#privacy">Privacidad</a>
            <a href="#terms">Términos</a>
            <a href="#contact">Contacto</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
