import { useAppStore } from "@app/store/useAppStore";
import { darkTheme, lightTheme } from "@app/styles";
import { ThemeProvider } from "@emotion/react";
import type { FC, PropsWithChildren } from "react";

const themes = {
  light: lightTheme,
  dark: darkTheme,
};

/**
 * Provides the Emotion theme for application content.
 *
 * @param props - Component props.
 * @returns Style provider component.
 */
export const StyleProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props;
  const themeMode = useAppStore(({ themeMode }) => themeMode);

  return <ThemeProvider theme={themes[themeMode]}>{children}</ThemeProvider>;
};
