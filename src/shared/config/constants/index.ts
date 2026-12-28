export const API_URL = import.meta.env.VITE_API_URL ?? "https://dummyjson.com";

export const API_ENDPOINTS = {
  example: "/example",
};

export const PUBLIC_URLS = {
  example: `${API_URL}${API_ENDPOINTS.example}`,
};

export const STATE_CLASSES = {
  isActive: "is-active",
  isDisabled: "is-disabled",
};

export const LANGUAGES = ["en", "ru"] as const;
