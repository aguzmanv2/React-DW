import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { BackgroundVideo } from '../components/BackgroundVideo';
import { WordReveal } from '../components/WordReveal';

const missionVideo =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4';

const missionText =
  'Creemos que el futuro de las newsletters no es publicar con más ruido. Es publicar con más intención: una voz más clara, un diseño más sereno y un impulso significativo para cada lector.';

export function MissionSection() {
  return (
    <section className="section subtle-border-top" id="philosophy" aria-labelledby="mission-title">
      <div className="site-container center-column">
        <FadeIn>
          <div className="section-heading center-column mission-heading">
            <p className="section-kicker">Filosofía</p>
            <h2 id="mission-title" className="section-title">
              Un sistema sereno para escritores, pensadores y suscriptores.
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="section-media mission-video-wrap glass-card video-shell">
          <BackgroundVideo className="mission-video" src={missionVideo} />
        </FadeIn>

        <FadeIn delay={0.12} className="solution-copy">
          <WordReveal text={missionText} />
        </FadeIn>
      </div>
    </section>
  );
}
