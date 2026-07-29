import { MoonIcon, SunIcon } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

import logoKuro from '../assets/images/suchi_logo.jpeg';
import './Navbar.css';

interface NavbarProps {
  toggleTheme: () => void;
  isDark: boolean;
}

export default function Navbar({ toggleTheme, isDark }: NavbarProps) {


  return (
      <nav className="sfy-navbar">
        <div className="sfy-navbar-inner">

          {/* Bande verticale de texte japonais ambiant : "pour vous" */}
          <span className="sfy-vertical-text" aria-hidden="true">
            あなたのために
          </span>

          {/* STRUCTURE GAUCHE : Logo + Wordmark + Hanko */}
          <Link to="/" aria-label="Retour à l'accueil" className="sfy-brand">
            <div className="sfy-logo-frame">
              <img src={logoKuro} alt="Logo Sushi For You" />
            </div>

            <div className="sfy-wordmark">
              <span className="sfy-wordmark-main">SUSHI</span>
              <span className="sfy-wordmark-sub">for you</span>
              <span className="sfy-wordmark-tag">すし専門店</span>
            </div>

            {/* Sceau hanko — élément signature, s'anime au survol du bloc marque */}
            <span className="sfy-hanko" aria-hidden="true">鮨</span>
          </Link>

          {/* STRUCTURE DROITE : Actions */}
          <div className="sfy-actions">
            <div className="sfy-divider" />

            <button
                onClick={toggleTheme}
                className="sfy-btn"
                title="Changer le thème"
                aria-label={isDark ? "Passer au thème clair" : "Passer au thème sombre"}
            >
              {isDark ? <SunIcon size={18} weight="light" /> : <MoonIcon size={18} weight="light" />}
            </button>

          </div>
        </div>
      </nav>
  );
}