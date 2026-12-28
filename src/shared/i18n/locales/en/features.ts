export default {
  burgerBtn: {
    closeMenu: "Close menu",
    openMenu: "Open menu",
  },
  languageToggler: {
    currentLanguage: "Current language is {{language}}. Open language menu.",
    setLanguage: "Set language to {{language}}",
  },
  themeToggler: {
    ariaLabel: "Switch theme mode. Current mode: {{mode}}.",
    modes: {
      dark: "dark",
      light: "light",
      system: "system",
    },
    title: "{{mode}} theme",
  },
} as const;
