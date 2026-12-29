import type { CSSObject } from "@emotion/react";

export const fonts: CSSObject[] = [
  {
    "@font-face": {
      fontFamily: "Roboto",
      fontWeight: 400,
      fontStyle: "normal",
      fontDisplay: "swap",
      src: 'url("/fonts/Roboto-Regular.woff2") format("woff2")',
    },
  },
  {
    "@font-face": {
      fontFamily: "Roboto",
      fontWeight: 500,
      fontStyle: "normal",
      fontDisplay: "swap",
      src: 'url("/fonts/Roboto-Medium.woff2") format("woff2")',
    },
  },
];
