import type { CSSProp } from "styled-components";
import { defaultStyles, defaultStylesDark } from "./defaultStyles";
import { breakpoints as bp } from "./media";
import { palette } from "./palette";
import {
  body,
  btn,
  btnDark,
  container,
  footer,
  footerDark,
  header,
  headerDark,
  html,
  input,
  inputDark,
  main,
  overlay,
  overlayDark,
  placeholder,
  placeholderDark,
  scrollbar,
  scrollbarDark,
  section,
  selection,
  selectionDark,
  subTitle,
  text,
  title,
  toast,
  toastDark,
  tooltip,
  tooltipDark,
} from "./ui";

type TThemeTokens = typeof themeTokens;
export type TThemeType = typeof defaultTheme;

declare module "styled-components" {
  export interface DefaultTheme extends TThemeTokens {
    mode: TThemeType["mode"];
  }
}

declare module "react" {
  interface Attributes {
    css?: CSSProp;
  }
}

const themeTokens = {
  palette,
  bp,
  default: defaultStyles,
  scrollbar,
  selection,
  html,
  body,
  main,
  header,
  footer,
  container,
  section,
  title,
  subTitle,
  btn,
  text,
  overlay,
  input,
  toast,
  tooltip,
  placeholder,
};

export const defaultTheme = {
  mode: "default",
  ...themeTokens,
};

export const lightTheme = {
  ...defaultTheme,
  mode: "light",
};

export const darkTheme = {
  ...defaultTheme,
  mode: "dark",
  default: defaultStylesDark,
  scrollbar: scrollbarDark,
  selection: selectionDark,
  header: headerDark,
  footer: footerDark,
  btn: btnDark,
  overlay: overlayDark,
  input: inputDark,
  toast: toastDark,
  tooltip: tooltipDark,
  placeholder: placeholderDark,
};
