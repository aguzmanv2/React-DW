import React from 'react';
import { ArrowRight, PenLine } from 'lucide-react';
import { BackgroundVideo } from '../components/BackgroundVideo';
import { FadeIn } from '../components/FadeIn';
import { GlassButton } from '../components/GlassButton';

const ctaVideo = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';

export function CtaSection() {
  return (
    <section className="section section--cta" id="contact" aria-labelledby="cta-title">
      <div className="cta-layout">
        <FadeIn className="cta-video-wrap glass-card video-shell video-shell--cta">
          <BackgroundVideo className="cta-video" src={ctaVideo} />
          <div className="cta-overlay" />
          <div className="cta-content cta-content-inner">
            <div className="site-container cta-copy-shell">
              <div className="cta-copy-inner">
                <p className="section-kicker">Únete al flujo</p>
                <h2 id="cta-title" className="section-title">
                  Suscríbete ahora o empieza a escribir con una plataforma que no estorba.
                </h2>
                <p className="section-subtitle">
                  Lee, publica y distribuye con una experiencia de producto que se siente enfocada desde el primer scroll.
                </p>
                <div className="cta-button-stack">
                  <GlassButton as="a" href="#home" className="button--primary">
                    Suscribirme ahora
                    <ArrowRight size={16} />
                  </GlassButton>
                  <GlassButton as="a" href="#use-cases" className="button--secondary">
                    Empezar a escribir
                    <PenLine size={16} />
                  </GlassButton>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
