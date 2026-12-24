import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { App } from "./App";
import "@app/styles/vendors";
import { registerSW } from "virtual:pwa-register";
import { initI18n } from "@shared/i18n";
import { AppInitError } from "@shared/ui/appInitError";
import { renderToStaticMarkup } from "react-dom/server";
import { startMocking } from "./msw/startMocking";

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
