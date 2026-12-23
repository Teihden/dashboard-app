import type { IndexRouteObject, NonIndexRouteObject, UIMatch } from "react-router";
import type { TTranslationResources } from "@shared/i18n/resources";

export type TThemeMode = "light" | "dark";

export type TLanguage = "en" | "ru";

export type TMetaTitleKey = (src: TTranslationResources["meta"]) => string;

export type TMetaDescriptionKey = (src: TTranslationResources["meta"]) => string;

export type TWidgetPageLabelKey = (src: TTranslationResources["widgets"]) => string;

export interface IRouteHandle {
  titleKey?: TMetaTitleKey;
  descriptionKey?: TMetaDescriptionKey;
  navLabelKey?: TWidgetPageLabelKey;
  showInMenu?: boolean;
}

export type TAppRouteMatch = UIMatch<unknown, IRouteHandle | undefined>;

export type TAppRouteObject = (
  | Omit<IndexRouteObject, "handle">
  | (Omit<NonIndexRouteObject, "handle" | "children"> & { children?: TAppRouteObject[] })
) & { handle?: IRouteHandle };

export interface IMenuRoute {
  id: string;
  href: string;
  navLabelKey: TWidgetPageLabelKey;
}

export type TNullValue = null | undefined | void;
