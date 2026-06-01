import React from 'react';

export function GlassButton({ as: Component = 'button', className = '', children, ...props }) {
  return (
    <Component className={`button liquid-glass ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
