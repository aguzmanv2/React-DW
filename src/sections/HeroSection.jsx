import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BackgroundVideo } from '../components/BackgroundVideo';
import { AvatarStack } from '../components/AvatarStack';
import { FadeIn } from '../components/FadeIn';
import { GlassButton } from '../components/GlassButton';

const heroVideo =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function HeroSection() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState({ tone: '', text: '' });

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedFirstName || !trimmedLastName || !trimmedEmail) {
      setMessage({ tone: 'error', text: 'Completa nombre, apellido y correo electrónico.' });
      return;
    }

    if (trimmedFirstName.length < 2 || trimmedLastName.length < 2) {
      setMessage({ tone: 'error', text: 'El nombre y el apellido deben tener al menos 2 caracteres.' });
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setMessage({ tone: 'error', text: 'El formato del correo parece incompleto. Intenta de nuevo.' });
      return;
    }

    setMessage({ tone: 'success', text: 'Listo. Bienvenido a la lista de Mindloop.' });
    setFirstName('');
    setLastName('');
    setEmail('');
  }

  return (
    <section className="section section--hero" aria-labelledby="hero-title">
      <div className="site-container hero-layout">
        <div className="hero-copy">
          <FadeIn>
            <span className="eyebrow-pill">
              <Sparkles size={14} />
              Plataforma de newsletters y contenido para mentes modernas
            </span>
          </FadeIn>

          <div className="section-heading hero-heading">
            <FadeIn delay={0.04} as="h1">
              <span id="hero-title" className="headline">
                Inspírate <span className="serif-accent">con</span> nosotros
              </span>
            </FadeIn>
            <FadeIn delay={0.12}>
              <p className="body-copy">
                Mindloop mantiene a los lectores cerca de las ideas que importan: publicación cuidadosa,
                herramientas útiles y una experiencia monocromática tranquila pensada para concentrarse.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.16}>
            <div className="subscriber-row">
              <AvatarStack />
              <div className="hero-stat">
                <strong>12,000+</strong>
                <span className="muted">suscriptores leyendo cada semana</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="hero-form-block">
            <form className="form-field" onSubmit={handleSubmit} noValidate>
              <div className="form-name-grid">
                <div className="field-group">
                  <input
                    id="first-name"
                    className="input"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Nombre"
                    aria-label="Nombre"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                  />
                </div>
                <div className="field-group">
                  <input
                    id="last-name"
                    className="input"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Apellido"
                    aria-label="Apellido"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                  />
                </div>
              </div>

              <div className="input-wrap">
                <input
                  id="email"
                  className="input"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Correo electrónico"
                  aria-label="Correo electrónico"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-describedby="email-message"
                />
                <GlassButton type="submit">
                  Suscribirse
                  <ArrowRight size={16} />
                </GlassButton>
              </div>
              <p id="email-message" className="form-message" data-tone={message.tone || undefined}>
                {message.text || 'Sin spam. Solo lectura, escritura e ideas de calidad.'}
              </p>
            </form>
          </FadeIn>
        </div>

        <FadeIn delay={0.12} className="hero-panel">
          <div className="hero-panel-inner glass-card">
            <div className="hero-video-wrap video-shell video-shell--hero">
              <BackgroundVideo className="hero-video" src={heroVideo} />
            </div>
            <div className="hero-panel-copy">
              <div className="hero-stats">
                <span className="hero-stat">Envíos diarios</span>
                <span className="hero-stat">Flujos pensados para escritores</span>
              </div>
              <p className="support-copy">
                Un hogar enfocado para pensamiento de largo formato, novedades de la comunidad y herramientas
                de distribución que mantienen todo en movimiento sin ruido visual.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
