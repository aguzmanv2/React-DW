import React from 'react';
import { BookOpenText, PenTool, Users, Upload } from 'lucide-react';
import { BackgroundVideo } from '../components/BackgroundVideo';
import { FadeIn } from '../components/FadeIn';
import { SectionHeading } from '../components/SectionHeading';

const solutionVideo =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4';

const features = [
  {
    icon: BookOpenText,
    title: 'Feed curado',
    description: 'Entrega primero las historias correctas, con más pulso editorial y menos ruido.',
  },
  {
    icon: PenTool,
    title: 'Herramientas para escribir',
    description: 'Escribe, pule y publica desde un sistema diseñado para mantener las ideas en movimiento.',
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Construye confianza con una experiencia consistente que invita a los lectores a volver cada semana.',
  },
  {
    icon: Upload,
    title: 'Distribución',
    description: 'Diseña cada publicación para alcanzar más, retener mejor y generar interacción repetida en varios canales.',
  },
];

export function SolutionSection() {
  return (
    <section className="section subtle-border-top" id="use-cases" aria-labelledby="solution-title">
      <div className="site-container solution-grid">
        <div className="solution-copy">
          <FadeIn>
            <SectionHeading
              kicker="Casos de uso"
              titleId="solution-title"
              title={
                <>
                  La solución es <span className="serif-accent">silenciosa</span>, y ese es el punto.
                </>
              }
              subtitle="Mindloop ofrece a los equipos de newsletters un lienzo monocromático para narrativa, utilidad y crecimiento, sin sacrificar elegancia."
            />
          </FadeIn>

          <FadeIn delay={0.1} className="solution-media feature-video-wrap glass-card video-shell">
            <BackgroundVideo className="feature-video" src={solutionVideo} />
          </FadeIn>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <FadeIn key={feature.title} delay={0.08 * index}>
                <article className="feature-card glass-card">
                  <span className="icon-badge">
                    <Icon size={16} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
