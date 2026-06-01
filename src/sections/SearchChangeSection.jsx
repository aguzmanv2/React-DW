import React from 'react';
import { Bot, BrainCircuit, Globe } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { FadeIn } from '../components/FadeIn';
import iconChatgpt from '../assets/icon-chatgpt.png';
import iconPerplexity from '../assets/icon-perplexity.png';
import iconGoogle from '../assets/icon-google.png';

const cards = [
  {
    title: 'ChatGPT',
    description: 'La exploración conversacional está cambiando cómo los lectores encuentran profundidad, resúmenes y siguientes pasos.',
    icon: iconChatgpt,
    fallback: Bot,
  },
  {
    title: 'Perplexity',
    description: 'Los motores de respuesta están comprimiendo la búsqueda en un recorrido más rápido y contextual.',
    icon: iconPerplexity,
    fallback: BrainCircuit,
  },
  {
    title: 'Google IA',
    description: 'La búsqueda con IA está cambiando cómo la curiosidad se convierte en investigación, guardado y difusión.',
    icon: iconGoogle,
    fallback: Globe,
  },
];

export function SearchChangeSection() {
  return (
    <section className="section subtle-border-top" id="how-it-works" aria-labelledby="search-title">
      <div className="site-container">
        <FadeIn>
          <SectionHeading
            kicker="La búsqueda ha cambiado"
            titleId="search-title"
            title="La gente ya no solo busca. Ahora pregunta."
            subtitle="Mindloop posiciona tu newsletter y tu contenido alrededor de ese cambio: ganchos más claros, más valor y menos fricción desde el descubrimiento hasta la suscripción."
          />
        </FadeIn>

        <div className="search-cards search-card-grid">
          {cards.map((card, index) => (
            <FadeIn key={card.title} delay={0.08 * index}>
              <article className="search-card glass-card">
                <div className="icon-badge search-card-icon">
                  <img src={card.icon} alt="" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <p className="search-card-footer">
                  <card.fallback size={16} className="search-card-inline-icon" />
                  Pensado para el nuevo ritmo de búsqueda.
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <p className="tagline">
            La búsqueda cambió, y las marcas de contenido más fuertes son las que logran seguirle el paso.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
