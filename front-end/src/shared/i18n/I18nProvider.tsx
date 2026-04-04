"use client";

import React, { ReactNode, useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "./config";

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    // Detect browser language manually after SSR hydration to prevent mismatch
    const browserLang = navigator.language.startsWith("en") ? "en" : "es";
    if (i18n.language !== browserLang) {
      i18n.changeLanguage(browserLang);
    }
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};
