import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import mailBodyIcon from '../assets/icons/mail-body.svg';
import mailFlapIcon from '../assets/icons/mail-flap.svg';
import phoneIcon from '../assets/icons/phone.svg';
import linkedinIcon from '../assets/icons/linkedin.svg';
import behanceIcon from '../assets/icons/behance.svg';
import { useEditorialReveal } from '../hooks/useEditorialReveal';
import { siteConfig } from '../data/siteConfig';
import './Footer.css';

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const { pathname } = useLocation();
  useEditorialReveal(footerRef, pathname);

  return (
    <footer ref={footerRef} className="footer">
      <div className="footer__container" data-editorial-reveal="footer">
        <div className="footer__top">
          <h2 className="footer__heading">
            I craft{' '}
            <span className="footer__heading-accent">meaningful</span> digital
            experiences.
          </h2>
          <p className="footer__subtitle">
            Open to new opportunities, collaborations, and conversations.
          </p>

          <div className="footer__contacts">
            <a
              href={`mailto:${siteConfig.email}`}
              className="footer__contact-item"
            >
              <span className="footer__circle-icon footer__circle-icon--bordered">
                <span className="footer__mail-svg" aria-hidden="true">
                  <img
                    src={mailBodyIcon}
                    alt=""
                    className="footer__mail-body"
                  />
                  <img
                    src={mailFlapIcon}
                    alt=""
                    className="footer__mail-flap"
                  />
                </span>
              </span>
              <span className="footer__contact-label">{siteConfig.email}</span>
            </a>

            <a href={siteConfig.phoneHref} className="footer__contact-item">
              <span className="footer__circle-icon footer__circle-icon--bordered">
                <img
                  src={phoneIcon}
                  alt=""
                  className="footer__phone-svg"
                  aria-hidden="true"
                />
              </span>
              <span className="footer__contact-label footer__contact-label--upper">
                {siteConfig.phone}
              </span>
            </a>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copyright">{siteConfig.footerYearText}</p>

          <div className="footer__socials">
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="LinkedIn profile"
            >
              <span className="footer__circle-icon">
                <img
                  src={linkedinIcon}
                  alt=""
                  className="footer__linkedin-svg"
                  aria-hidden="true"
                />
              </span>
              <span className="footer__social-label">LinkedIn</span>
            </a>

            <a
              href={siteConfig.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Behance profile"
            >
              <span className="footer__circle-icon">
                <img
                  src={behanceIcon}
                  alt=""
                  className="footer__behance-svg"
                  aria-hidden="true"
                />
              </span>
              <span className="footer__social-label">BEHANCE</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
