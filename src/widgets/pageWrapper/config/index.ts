import type { PropsWithChildren, ReactNode } from "react";

export interface IPageWrapperProps extends PropsWithChildren {
  header?: ReactNode;
}

export const PAGE_WRAPPER_SITE_NAME = "Dashboard App";

export const PAGE_WRAPPER_SITE_URL = window.location.origin;

export const PAGE_WRAPPER_DEFAULT_DESCRIPTION = "Dashboard application for administration and analytics.";

export const PAGE_WRAPPER_SOCIAL_IMAGE_URL = `${PAGE_WRAPPER_SITE_URL}/favicons/og-preview.png`;
