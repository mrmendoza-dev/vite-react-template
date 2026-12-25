import { useEffect } from "react";
import { site } from "@/config/site";

/** Sets the browser tab title. Call it once per page, with no title on home. */
export const usePageTitle = (title?: string): void => {
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : site.name;
  }, [title]);
};
