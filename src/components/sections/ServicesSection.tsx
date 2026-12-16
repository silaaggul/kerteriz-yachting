import React from 'react';
import { CORE_SERVICES } from '../../data/services';
import { ModalTopic, ServiceItem } from '../../types/yachting';
import { ArrowRightIcon, CheckIcon } from '../ui/Icons';
import { SectionHeader } from '../ui/SectionHeader';
import './ServicesSection.css';

interface ServicesSectionProps {
  onOpenModal: (topic: ModalTopic) => void;
  onSelectInquiryTopic: (service: string, note: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenModal,
  onSelectInquiryTopic,
}) => {
  const handleServiceAction = (service: ServiceItem) => {
    onSelectInquiryTopic(
      service.title,
      `${service.title} hizmetiniz kapsamında detaylı bilgi ve ön görüşme talep ediyorum.`
    );
  };

  return (
    <section id="hizmetlerimiz" className="services-section">
      <div className="container">
        <SectionHeader
          eyebrow="UZMANLIK ALANLARIMIZ · HİZMETLERİMİZ"
          onDark
          title={
            <>
              Denizde Kusursuzluğu Tanımlayan{' '}
              <span className="serif-italic">Üç Temel Disiplin</span>
            </>
          }
          description="Kerteriz Yachting; lüks yat kiralamadan tersane hassasiyetinde teknik bakıma ve stratejik denizcilik danışmanlığına uzanan bütüncül bir uzmanlık sunar."
        />

        <div className="services-showcase">
          {CORE_SERVICES.map((service) => (
            <article key={service.id} className="service-row reveal">
              <div className="service-row__media">
                <img
                  src={service.image}
                  alt={`${service.title} — Kerteriz Yachting Marmaris`}
                  className="service-row__image"
                  loading="lazy"
                />
                <span className="service-row__number serif-title">{service.number}</span>
              </div>

              <div className="service-row__content">
                <span className="service-row__subtitle">{service.subtitle}</span>
                <h3 className="service-row__title serif-title">{service.title}</h3>
                <p className="service-row__desc">{service.description}</p>

                <ul className="service-row__list">
                  {service.deliverables.map((item) => (
                    <li key={item} className="service-row__list-item">
                      <CheckIcon size={14} className="service-row__check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-row__actions">
                  <a
                    href="#iletisim"
                    className="btn btn--gold-outline"
                    onClick={() => handleServiceAction(service)}
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRightIcon size={14} />
                  </a>
                  <button
                    type="button"
                    className="editorial-link editorial-link--on-dark service-row__more"
                    onClick={() => onOpenModal({ type: 'service', service })}
                  >
                    <span>Hizmet Kapsamı</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
