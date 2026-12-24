import type { TLanguage } from "@shared/types";
import type { ICommonBtnProps } from "@shared/ui/btn";

export interface ILanguageTogglerProps {
  variant?: ICommonBtnProps["variant"];
}

export interface IStyledBtn {
  $isTooltipOpen?: boolean;
}

export const LANGUAGE_LABELS: Record<TLanguage, string> = {
  en: "EN",
  ru: "RU",
};
