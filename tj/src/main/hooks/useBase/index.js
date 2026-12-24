
import React, { createContext, useContext, useState } from "react";
import { STORAGE_KEY } from "@MainEnums/LocalStorage.js";

const BaseContext = createContext(null);

export const BaseProvider = ({ children, defaultLang = 'en' }) => {

  const [lang, setLang] = useState(() => {
    return window.localStorage.getItem(STORAGE_KEY) || defaultLang;
  });

  const changeLang = (value) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setLang(value);
  };

  return (
    <BaseContext.Provider value={{ lang, setLang: changeLang }}>
      {children}
    </BaseContext.Provider>
  );
};

export const useBase = () => {
  const context = useContext(BaseContext);

  if (!context) {
    throw new Error("useBase must be used within BaseProvider");
  }

  return context;
};
