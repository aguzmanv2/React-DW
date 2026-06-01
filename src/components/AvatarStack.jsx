import React from 'react';
import avatar1 from '../assets/avatar-1.png';
import avatar2 from '../assets/avatar-2.png';
import avatar3 from '../assets/avatar-3.png';

const avatars = [
  { src: avatar1, alt: 'Avatar de miembro de la comunidad 1' },
  { src: avatar2, alt: 'Avatar de miembro de la comunidad 2' },
  { src: avatar3, alt: 'Avatar de miembro de la comunidad 3' },
];

export function AvatarStack() {
  return (
    <div className="avatar-stack" aria-label="Suscriptores recientes">
      {avatars.map((avatar) => (
        <img key={avatar.src} src={avatar.src} alt={avatar.alt} />
      ))}
    </div>
  );
}
