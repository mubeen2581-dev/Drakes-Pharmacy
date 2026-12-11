import { useEffect } from "react";

const BASE = "Drakes Pharmacy Bootle";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Travel Clinic & Vaccinations`;
  }, [title]);
}
