import { THEME_TOGGLER_MODES, ICONS } from "../config";
import type { IThemeTogglerProps } from "../config";
import * as S from "./styles";
import { createElement, useState } from "react";
import type { FC } from "react";
import { useAppStore } from "@app/store/useAppStore";
import { getThemeTogglerMode } from "../lib";
import { useTranslation } from "react-i18next";

/**
 * Cycles through the available application theme modes.
 *
 * @param props - Component props.
 * @param props.variant - Visual variant of the toggle button.
 * @returns Theme toggler component.
 */
export const ThemeToggler: FC<IThemeTogglerProps> = (props) => {
  const {
    variant = "secondary",
  } = props;

  const { t } = useTranslation([ "features" ]);
  const [ togglerThemeMode, setThemeTogglerMode ] = useState<typeof THEME_TOGGLER_MODES[number]>(() => getThemeTogglerMode());
  const updateTheme = useAppStore(({ updateTheme }) => updateTheme);
  const currentModeLabel = {
    dark: t(($) => $.themeToggler.modes.dark),
    light: t(($) => $.themeToggler.modes.light),
    system: t(($) => $.themeToggler.modes.system),
  }[togglerThemeMode];

  /**
   * Switches the app theme to the next available mode.
   */
  const handleClick = () => {
    const nextIndex = (THEME_TOGGLER_MODES.indexOf(togglerThemeMode) + 1) % THEME_TOGGLER_MODES.length;
    const newTogglerThemeMode = THEME_TOGGLER_MODES[nextIndex] ?? "system";

    setThemeTogglerMode(() => newTogglerThemeMode);

    if (newTogglerThemeMode !== "system") {
      localStorage.setItem("theme", newTogglerThemeMode);
      updateTheme(newTogglerThemeMode);
    } else {
      localStorage.removeItem("theme");
      const isPreferDarkTheme = window.matchMedia("(prefers-color-scheme: dark)").matches;
      updateTheme(isPreferDarkTheme ? "dark" : "light");
    }
  };

  return (
    <S.ThemeToggler
      variant={variant}
      onClick={() => {
        handleClick();
      }}
      size={"md"}
      iconSize={24}
      icon={createElement(ICONS[togglerThemeMode])}
      isRound={true}
      title={t(($) => $.themeToggler.title, { mode: currentModeLabel })}
      aria-label={t(($) => $.themeToggler.ariaLabel, { mode: currentModeLabel })}
    />
  );
};
