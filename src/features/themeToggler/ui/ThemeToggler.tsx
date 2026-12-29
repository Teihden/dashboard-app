import { useAppStore } from "@app/store/useAppStore";
import { Btn } from "@shared/ui/btn";
import type { FC } from "react";
import { createElement, useState } from "react";
import { useTranslation } from "react-i18next";
import type { IThemeTogglerProps } from "../config";
import { ICONS, THEME_TOGGLER_MODES } from "../config";
import { getThemeTogglerMode } from "../lib";
import * as S from "./styles";

/**
 * Cycles through the available application theme modes.
 *
 * @param props - Component props.
 * @param props.variant - Visual variant of the toggle button.
 * @returns Theme toggler component.
 */
export const ThemeToggler: FC<IThemeTogglerProps> = (props) => {
  const { variant = "secondary" } = props;

  const { t } = useTranslation(["features"]);
  const [togglerThemeMode, setTogglerThemeMode] = useState<(typeof THEME_TOGGLER_MODES)[number]>(() => getThemeTogglerMode());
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

    setTogglerThemeMode(newTogglerThemeMode);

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
    <Btn
      css={S.themeTogglerStyles}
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
