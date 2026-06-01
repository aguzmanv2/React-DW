import React from 'react';

export function SectionHeading({ kicker, title, subtitle, centered = false, titleId }) {
  return (
    <header className={`section-heading${centered ? ' center-column' : ''}`}>
      {kicker ? <p className="section-kicker">{kicker}</p> : null}
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </header>
  );
}
