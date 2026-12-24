import React from "react";
import { Nav, Button, Colors } from "e-ui-react";
import LangModule from "@MainComponents/LangModule/index.js";
import { useBase } from "@MainHooks/useBase/index.js";
import { HeaderData } from "./data.js";
import './index.css';

const Header = ({ activeId, menulinks })=>{
 const { lang } = useBase();
 return ( <header className="tj-header">
    <div className="container-fluid tj-header__inner">
      {/* Brand Logo (Left) */}
      <a href="index.html" className="tj-brand" aria-label="Telangana Jagruthi Home">
        <img src={"assets/logo/logo-"+lang+".png"} alt="Telangana Jagruthi"
          className="tj-brand__logo img-fluid" width="180" height="44" decoding="async" />
      </a>

      {/* Desktop Navigation (Right) */}
      <nav className="tj-nav-desktop" aria-label="Primary Navigation">
        <ul className="tj-nav-list">
          {(HeaderData?.menus?.[lang] || HeaderData?.menus.en).map((m, i) => (<li key={m.id}>
            <a href={process.env.PROJECT_MAIN_URL+m?.url} className={`tj-nav-link ${m.id === activeId ? 'tj-nav-link--active' : ''}`}>{m.label}</a>
          </li>))}
        </ul>

        {/* Three-Language Selector (CSS-only) */}
        <LangModule />

        <a href="#participate" className="tj-btn tj-btn--primary">{HeaderData?.joinBtn?.[lang]}</a>
      </nav>

      {/* Mobile Checkbox Toggle + Hamburger (Same Horizontal Row as Logo) */}
      <input type="checkbox" id="tj-nav-toggle" className="tj-nav-toggle" aria-hidden="true" />
      <label for="tj-nav-toggle" className="tj-hamburger" aria-label="Open Navigation Menu">
        <i className="bi bi-list" aria-hidden="true"></i>
      </label>

      {/* CSS-Only Backdrop & Side Drawer */}
      <label for="tj-nav-toggle" className="tj-drawer-backdrop" aria-hidden="true"></label>
      <aside className="tj-drawer" aria-label="Mobile Navigation Drawer">
        <div className="tj-drawer__header">
          <h2 className="tj-drawer__title">{HeaderData?.appTitle?.[lang]}</h2>
          <label for="tj-nav-toggle" className="tj-drawer__close" aria-label="Close Navigation Menu">
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </label>
        </div>

        <ul className="tj-drawer__list">
          {(HeaderData?.menus?.[lang] || HeaderData?.menus.en).map((m, i) => (<li key={m.id}>
            <a href={process.env.PROJECT_MAIN_URL+m?.url} className={`tj-drawer__link ${m.id === activeId ? 'tj-nav-link--active' : ''}`}>{m.label}</a>
          </li>))}
        </ul>

        <LangModule variant="mobile" />

        <a href="#participate" className="tj-btn tj-btn--gold mt-3 w-100">{HeaderData?.joinBtn?.[lang]}</a>
      </aside>
    </div>
  </header>);
};

export default Header;