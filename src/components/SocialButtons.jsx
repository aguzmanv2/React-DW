import React from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

const socialLinks = [
  { label: 'Instagram', icon: Instagram, href: '#' },
  { label: 'LinkedIn', icon: Linkedin, href: '#' },
  { label: 'X', icon: Twitter, href: '#' },
];

export function SocialButtons({ compact = false }) {
  return (
    <div className="social-row" aria-label="Redes sociales">
      {socialLinks.map(({ label, icon: Icon, href }) => (
        <a
          key={label}
          className={`social-button liquid-glass${compact ? ' compact' : ''}`}
          href={href}
          aria-label={label}
        >
          <Icon size={16} />
        </a>
      ))}
    </div>
  );
}
