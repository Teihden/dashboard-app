import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { PRELOADER_COOKIE_CFG } from "@shared/ui/preloader/config";
import { isPreloaderShown } from "./isPreloaderShown.ts";

/**
 * Tracks page loading progress and returns the current value.
 *
 * @returns Current progress value.
 */
export const usePageLoadProgress = () => {
  const [ progress, setProgress ] = useState(0);

  useEffect(() => {
    if (isPreloaderShown()) {
      return;
    }

    let interval: ReturnType<typeof setInterval> | undefined;
    const stopProgress = () => {
      if (interval !== undefined) {
        clearInterval(interval);
        interval = undefined;
      }
    };

    const handleReadyStateChange = () => {
      if (document.readyState === "complete") {
        stopProgress();
        setProgress(100);
        Cookies.set(PRELOADER_COOKIE_CFG.name, PRELOADER_COOKIE_CFG.value, { expires: PRELOADER_COOKIE_CFG.expires });
      } else {
        interval ??= setInterval(() => {
          setProgress((prev) => {
            if (prev < 90) {
              const step = Math.max(1, Math.round((90 - prev) / 10));
              return Math.min(prev + step, 90);
            }
            return prev;
          });
        }, 300);
      }
    };

    document.addEventListener("readystatechange", handleReadyStateChange);
    const initialCheck = setTimeout(handleReadyStateChange, 0);

    return () => {
      clearTimeout(initialCheck);
      stopProgress();
      document.removeEventListener("readystatechange", handleReadyStateChange);
    };
  }, []);

  return progress;
};
