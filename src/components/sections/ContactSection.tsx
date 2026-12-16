import React, { useEffect, useState } from 'react';
import { BRAND_INFO } from '../../data/navigation';
import {
  ArrowRightIcon,
  CheckIcon,
  CompassIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from '../ui/Icons';
import './ContactSection.css';

interface ContactSectionProps {
  selectedService: string;
  prefillMessage: string;
}

const SERVICE_OPTIONS = [
  'Yat Kiralama',
  'Yat Bakım ve Onarım',
  'Denizcilik Danışmanlığı',
  'Yat Ekipmanları & Market',
  'Genel İletişim & Özel Talep',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
  prefillMessage,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(selectedService || SERVICE_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
      setSubmitted(false);
    }
  }, [prefillMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="iletisim" className="contact-section">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info reveal">
            <span className="eyebrow eyebrow--on-dark">
              <span className="eyebrow__rule" />
              İLETİŞİM · ÖZEL CONCIERGE & TEKNİK OFİS
            </span>

            <h2 className="contact-info__title serif-title">
              Denizdeki Yeni Rotanızı{' '}
              <span className="serif-italic">Birlikte Planlayalım.</span>
            </h2>

            <p className="contact-info__desc">
              Mürettebatlı yat kiralama rezervasyonları, sezon öncesi bakım ve refit
              planlaması, sörvey danışmanlığı veya yat ekipmanı talepleriniz için Marmaris
              merkez ofisimizle doğrudan iletişime geçebilirsiniz.
            </p>

            <div className="contact-info__details">
              <div className="contact-detail">
                <MapPinIcon size={18} className="contact-detail__icon" />
                <div>
                  <span className="contact-detail__label">MARMARİS MERKEZ OFİS</span>
                  <p className="contact-detail__value">{BRAND_INFO.address}</p>
                  <span className="contact-detail__sub">{BRAND_INFO.marinaLocation}</span>
                </div>
              </div>

              <div className="contact-detail">
                <PhoneIcon size={18} className="contact-detail__icon" />
                <div>
                  <span className="contact-detail__label">DOĞRUDAN HAT & CONCIERGE</span>
                  <p className="contact-detail__value">
                    <a href={BRAND_INFO.phoneHref}>{BRAND_INFO.phoneDisplay}</a>
                    {' · '}
                    <a href={BRAND_INFO.conciergeHref}>{BRAND_INFO.conciergeDisplay}</a>
                  </p>
                  <span className="contact-detail__sub">{BRAND_INFO.workingHours}</span>
                </div>
              </div>

              <div className="contact-detail">
                <MailIcon size={18} className="contact-detail__icon" />
                <div>
                  <span className="contact-detail__label">E-POSTA & DENİZ HABERLEŞME</span>
                  <p className="contact-detail__value">
                    <a href={BRAND_INFO.emailHref}>{BRAND_INFO.email}</a>
                  </p>
                  <span className="contact-detail__sub">{BRAND_INFO.vhfChannel}</span>
                </div>
              </div>
            </div>

            <div className="contact-info__coords">
              <CompassIcon size={16} />
              <span>{BRAND_INFO.coordinates} · MARMARİS, MUĞLA</span>
            </div>
          </div>

          <div className="contact-form-panel reveal">
            {submitted ? (
              <div className="contact-success" role="status" aria-live="polite">
                <span className="contact-success__icon">
                  <CheckIcon size={22} />
                </span>
                <span className="contact-success__eyebrow">TALEBİNİZ KAYDA ALINDI</span>
                <h3 className="contact-success__title serif-title">
                  Teşekkür Ederiz, {fullName || 'Sayın Misafirimiz'}.
                </h3>
                <p className="contact-success__text">
                  <strong>{service}</strong> konulu talebiniz Marmaris özel müşteri
                  ilişkileri ekibimize iletilmiştir. Uzman danışmanımız en kısa sürede
                  belirttiğiniz iletişim kanalı üzerinden sizinle irtibata geçecektir.
                </p>
                <button
                  type="button"
                  className="btn btn--outline-navy"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                >
                  <span>Yeni Bir Talep Oluştur</span>
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__head">
                  <span className="contact-form__kicker">ÖZEL TALEP & DANIŞMANLIK FORMU</span>
                  <h3 className="contact-form__title serif-title">
                    Size Özel Teklif ve Ön Görüşme
                  </h3>
                </div>

                <div className="contact-form__row">
                  <div className="form-field">
                    <label htmlFor="contact-name">Adınız Soyadınız *</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Örn. Selim Karahan"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-phone">Telefon Numaranız *</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+90 (5XX) XXX XX XX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="form-field">
                    <label htmlFor="contact-email">E-Posta Adresiniz *</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="isim@ornek.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-date">Planlanan Dönem / Tarih</label>
                    <input
                      id="contact-date"
                      type="text"
                      placeholder="Örn. Temmuz 2027 · 1 Hafta"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-service">İlgilendiğiniz Hizmet *</label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Talebiniz ve Notlarınız *</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Misafir sayısı, tercih ettiğiniz rota veya teknik hizmet detaylarını paylaşabilirsiniz..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div className="contact-form__footer">
                  <p className="contact-form__privacy">
                    Bilgileriniz yalnızca Kerteriz Yachting danışmanlık süreci kapsamında
                    gizlilikle değerlendirilir.
                  </p>
                  <button type="submit" className="btn btn--navy contact-form__submit">
                    <span>Talebi Gönderin</span>
                    <ArrowRightIcon size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
