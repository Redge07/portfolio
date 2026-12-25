import React, { useState } from "react";

const Header = ({ setActiveSearch, refLogoSearch }) => {
  // Pour ouvrir ou fermer le menu sur mobile
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header>
      <div className="container-header">
        <div
          className="go-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ion-icon name="arrow-up-outline"></ion-icon>
        </div>
        <div className="photo-profil">
          <img src="./images/photo-profil.webp" alt="photo de profil" />
        </div>
        <ul
          className={menuOpen ? "open" : ""}
          onClick={() => setMenuOpen(false)}
        >
          <a href="#home">Home</a>
          <a href="#realisations">Réalisations</a>
          <a href="#Other">Technologies</a>
          <a href="#stages">Stages</a>
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <a href="#job">Job</a>
          <a href="#centres">Centres d'intérêt</a>
        </ul>
        <div className="search" onClick={() => setActiveSearch(true)}>
          <ion-icon name="search-outline" ref={refLogoSearch}></ion-icon>
        </div>
        <button
          className="menu"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <ion-icon
            name={menuOpen ? "close-outline" : "menu-outline"}
          ></ion-icon>
        </button>
      </div>
    </header>
  );
};

export default Header;
