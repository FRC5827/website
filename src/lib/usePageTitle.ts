import { useEffect } from "react";

/** Sets the document title for the active page. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
