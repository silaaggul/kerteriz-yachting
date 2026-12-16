import React from 'react';
import { WHY_KERTERIZ_PILLARS } from '../../data/marmaris';
import { CompassIcon } from '../ui/Icons';
import { SectionHeader } from '../ui/SectionHeader';
import './WhyKerterizSection.css';

export const WhyKerterizSection: React.FC = () => {
  return (
    <section className="why-section" aria-labelledby="why-kerteriz-heading">
      <div className="container">
        <SectionHeader
          eyebrow="NEDEN KERTERİZ YACHTING?"
          align="split"
          title={
            <span id="why-kerteriz-heading">
              Denizde Güven ve Prestijin{' '}
              <span className="serif-italic">Dört Temel Pusulası</span>
            </span>
          }
          description="Lüks yatçılıkta farkı yaratan unsur yalnızca teknenin ihtişamı değil; arkasındaki yerel bilgi, teknik disiplin ve koşulsuz güven ilişkisiyle kurulan kusursuz operasyondur."
        />

        <div className="why-grid">
          {WHY_KERTERIZ_PILLARS.map((pillar) => (
            <article key={pillar.id} className="why-card reveal">
              <div className="why-card__top">
                <span className="why-card__roman serif-title">{pillar.index}</span>
                <span className="why-card__bearing">
                  <CompassIcon size={14} />
                  {pillar.bearing}
                </span>
              </div>

              <h3 className="why-card__title serif-title">{pillar.title}</h3>
              <p className="why-card__desc">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
