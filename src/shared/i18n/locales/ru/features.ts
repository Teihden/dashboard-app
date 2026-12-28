export default {
  burgerBtn: {
    closeMenu: "Закрыть меню",
    openMenu: "Открыть меню",
  },
  languageToggler: {
    currentLanguage: "Текущий язык: {{language}}. Откройте меню выбора языка.",
    setLanguage: "Переключить язык на {{language}}",
  },
  themeToggler: {
    ariaLabel: "Переключить режим темы. Текущий режим: {{mode}}.",
    modes: {
      dark: "тёмная",
      light: "светлая",
      system: "системная",
    },
    title: "{{mode}} тема",
  },
} as const;
