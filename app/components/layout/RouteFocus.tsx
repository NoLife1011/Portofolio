import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

export function RouteFocus() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (location.hash) {
      let id: string;
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        return;
      }
      const section = document.getElementById(id);
      section?.scrollIntoView();
      section?.focus({ preventScroll: true });
    } else if (navigationType !== "POP") {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [location.key, location.hash, navigationType]);

  return null;
}
