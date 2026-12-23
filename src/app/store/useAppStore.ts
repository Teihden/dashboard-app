import { create } from "zustand";
import { devtools, combine } from "zustand/middleware";
import type { TLanguage, TThemeMode } from "@shared/types";
import { getThemeMode } from "@shared/utils";
import { i18n } from "@shared/i18n";

interface IAppState {
  themeMode: TThemeMode;
  language: TLanguage;
}

const initialState: IAppState = {
  themeMode: getThemeMode(),
  language: "en",
};

export const useAppStore = create(
  devtools(
    combine(
      initialState,

      // actions
      (set, _get, store) => ({
        /**
         * Updates the current application theme.
         *
         * @param newThemeMode - New theme mode to apply, either `"light"` or `"dark"`.
         */
        updateTheme: (newThemeMode: TThemeMode = "light") => {
          document.documentElement.setAttribute("data-theme", newThemeMode);

          set({
            themeMode: newThemeMode,
          });
        },
        /**
         * Updates the application language.
         *
         * @param newLanguage - New language to apply, either `"en"` or `"ru"`.
         * @param isInit - Whether the update happens during the initial app bootstrap.
         */
        updateLanguage: (newLanguage: TLanguage = "en", isInit = false) => {
          if (!isInit) {
            void i18n.changeLanguage(newLanguage).catch((error: unknown) => {
              console.error("Language change failed:", error);
            });
          }

          set({
            language: newLanguage,
          });
        },

        /**
         * Resets the store to its initial state.
         */
        resetStore: () => {
          set(store.getInitialState());
        },
      }),
    ),
    { name: "appStore" },
  ),
);
