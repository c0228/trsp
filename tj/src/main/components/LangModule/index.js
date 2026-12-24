
import React, { useRef } from "react";
import { useBase } from "@MainHooks/useBase/index.js";

const LangModule = ({ variant = "desktop" }) => {
  const { lang, setLang } = useBase();
  const detailsRef = useRef(null);

  const data = [
    { id: 'EN', label: 'English', value: 'en' },
    { id: 'తె', label: 'తెలుగు', value: 'te' },
    { id: 'ار', label: 'اردو', value: 'ur' }
  ];

  const selectHandler = (value) => {
    setLang(value);

    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  if (variant === "mobile") {
    return (
      <div className="tj-drawer__langs" aria-label="Language Selection">
        {data.map(d => (
          <button
            key={d.id}
            type="button"
            className={`tj-drawer__lang-pill ${
              lang === d.value ? "active" : ""
            }`}
            onClick={() => selectHandler(d.value)}
            aria-pressed={lang === d.value}
          >
            {d.id}
          </button>
        ))}
      </div>
    );
  }

  return (
    <details className="tj-lang" ref={detailsRef}>
      <summary className="tj-lang__summary" aria-label="Select Language">
        <i className="bi bi-translate" aria-hidden="true"></i>
        <span>{data.find(d => d.value === lang)?.id}</span>
        <i className="bi bi-chevron-down" aria-hidden="true"></i>
      </summary>

      <div className="tj-lang__menu" role="menu">
        {data.map(d => (
          <li
            key={d.id}
            type="button"
            className="tj-lang__option"
            role="menuitem"
            onClick={() => selectHandler(d.value)}
          >
            {d.label}
          </li>
        ))}
      </div>
    </details>
  );
};

export default LangModule;
