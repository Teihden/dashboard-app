import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { ErrorBoundary } from "react-error-boundary";
import "@app/styles/vendors";
import { initI18n } from "@shared/i18n";
import { renderToStaticMarkup } from "react-dom/server";
import { AppInitError } from "@shared/ui/appInitError";
import { startMocking } from "./msw/startMocking";
import { registerSW } from "virtual:pwa-register";

/**
 * Initializes and renders the application.
 *
 * @returns Promise resolved after the app render starts.
 */
const appStart = async () => {
  const rootElement = document.getElementById("root");
  if (!rootElement) {
    throw new Error("Application root element #root was not found.");
  }

  const root = createRoot(rootElement);
  await startMocking();
  await initI18n();

  root.render(
    <StrictMode>
      <ErrorBoundary fallback={<AppInitError />}>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
};

await appStart()
  .then(() => {
    if (import.meta.env.PROD) {
      registerSW({ immediate: true });
    }
    return null;
  })
  .catch((error: unknown) => {
    console.error("Application initialization error:", error);
    document.body.innerHTML = renderToStaticMarkup(<AppInitError />);
  });
