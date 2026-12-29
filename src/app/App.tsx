import { BrowserRouterProvider, ReduxProvider, StyleProvider } from "@app/providers";
import { useAppStore } from "@app/store/useAppStore";
import { getGlobalStyles } from "@app/styles";
import { Global } from "@emotion/react";
import { i18n } from "@shared/i18n/init";
import type { TLanguage } from "@shared/types";
import { setThemeChangeListener } from "@shared/utils";
import type { FC } from "react";
import { useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";

/**
 * Renders the root application providers and router.
 *
 * @returns App component.
 */
export const App: FC = () => {
  const updateTheme = useAppStore(({ updateTheme }) => updateTheme);
  const updateLanguage = useAppStore(({ updateLanguage }) => updateLanguage);

  useEffect(() => {
    const currentLanguage = ((i18n.resolvedLanguage ?? i18n.language) || "en") as TLanguage;
    updateLanguage(currentLanguage, true);
  }, [updateLanguage]);

  useEffect(() => setThemeChangeListener(updateTheme), [updateTheme]);

  return (
    <ReduxProvider>
      <StyleProvider>
        <HelmetProvider>
          <Global styles={getGlobalStyles} />
          <BrowserRouterProvider />
        </HelmetProvider>
      </StyleProvider>
    </ReduxProvider>
  );
};
