import type { FC, ReactNode } from "react";

export interface IPreloaderProps {
  className?: string;
  logo?: ReactNode;
}

export const PRELOADER_COOKIE_CFG = {
  name: "preloader_is_shown",
  value: "1",
  expires: 7,
};

export type TPreloader = FC<IPreloaderProps>;
