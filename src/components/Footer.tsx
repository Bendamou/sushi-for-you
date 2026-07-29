import {
    EnvelopeSimpleIcon,
    FacebookLogoIcon,
    InstagramLogoIcon,
    MapPinIcon,
    PhoneIcon,
    TiktokLogoIcon,
} from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

import logoKuro from '../assets/images/suchi_logo.jpeg';
import './Footer.css';

export default function Footer() {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    return (
        <footer className="sfy-footer">

            {/* Kanji géant en filigrane */}
            <span className="sfy-footer-watermark" aria-hidden="true">
        鮨
      </span>

            {/* Bande verticale de texte japonais ambiant */}
            <span className="sfy-footer-vertical" aria-hidden="true">
        美味しい寿司をあなたに
      </span>

            <div className="sfy-footer-inner">
                <div className="sfy-footer-grid">

                    {/* Colonne marque */}
                    <div className="sfy-footer-brand">
                        <div className="sfy-footer-brand-row">
                            <div className="sfy-footer-logo-frame">
                                <img src={logoKuro} alt="Logo Sushi For You" />
                            </div>
                            <div className="sfy-footer-wordmark">
                                <span className="sfy-footer-wordmark-main">SUSHI</span>
                                <span className="sfy-footer-wordmark-sub">for you</span>
                            </div>
                        </div>

                        <p className="sfy-footer-tagline">
                            {t('footer.tagline', 'Des sushis préparés avec passion, une tradition japonaise revisitée pour vous.')}
                        </p>

                        <div className="sfy-footer-social">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sfy-footer-social-btn"
                                aria-label="Facebook"
                            >
                                <FacebookLogoIcon size={17} weight="light" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sfy-footer-social-btn"
                                aria-label="Instagram"
                            >
                                <InstagramLogoIcon size={17} weight="light" />
                            </a>
                            <a
                                href="https://tiktok.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sfy-footer-social-btn"
                                aria-label="TikTok"
                            >
                                <TiktokLogoIcon size={17} weight="light" />
                            </a>
                        </div>
                    </div>

                    {/* Colonne carte de localisation */}
                    <div className="sfy-footer-map">
            <span className="sfy-footer-heading">
              {t('footer.mapTitle', 'Nous localiser')}
                <span className="sfy-footer-heading-jp">地図</span>
            </span>

                        <div className="sfy-footer-map-frame">
                            <iframe
                                className="sfy-footer-map-iframe"
                                title={t('footer.mapTitle', 'Nous localiser')}
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.942880861877!2d-2.3348834!3d34.938940099999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd78256bb30d197f%3A0xa984a88f98f4a71d!2sSushi%20For%20You!5e1!3m2!1sfr!2sma!4v1785248389297!5m2!1sfr!2sma"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>

                        <div className="sfy-footer-map-caption">
              <span className="sfy-footer-map-address">
                {t('footer.address', '12 rue des Cerisiers, Casablanca')}
              </span>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=12+rue+des+Cerisiers,+Casablanca"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sfy-footer-map-link"
                            >
                                {t('footer.openMap', 'Ouvrir dans Maps')} →
                            </a>
                        </div>
                    </div>

                    {/* Colonne contact */}
                    <div className="sfy-footer-col">
            <span className="sfy-footer-heading">
              {t('footer.contactTitle', 'Nous trouver')}
                <span className="sfy-footer-heading-jp">連絡先</span>
            </span>

                        <div className="sfy-footer-contact-item">
                            <MapPinIcon size={16} weight="light" />
                            <span>{t('footer.address', '12 rue des Cerisiers, Casablanca')}</span>
                        </div>

                        <div className="sfy-footer-contact-item">
                            <PhoneIcon size={16} weight="light" />
                            <a
                                href="tel:+212600000000"
                                className="sfy-footer-link"
                                style={{ padding: 0 }}
                            >
                                +212 6 00 00 00 00
                            </a>
                        </div>

                        <div className="sfy-footer-contact-item">
                            <EnvelopeSimpleIcon size={16} weight="light" />
                            <a
                                href="mailto:contact@sushiforyou.ma"
                                className="sfy-footer-link"
                                style={{ padding: 0 }}
                            >
                                contact@sushiforyou.ma
                            </a>
                        </div>
                    </div>
                </div>

                {/* Barre inférieure : sceau + copyright */}
                <div className="sfy-footer-bottom">
          <span className="sfy-footer-copyright">
            © {year} Sushi For You — {t('footer.rights', 'Tous droits réservés')}
          </span>

                    <div className="sfy-footer-seal-row">
                        <span className="sfy-footer-hanko" aria-hidden="true">鮨</span>
                        <span className="sfy-footer-seal-label">
              {t('footer.madeWith', 'Fait avec soin, à la japonaise')}
            </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}