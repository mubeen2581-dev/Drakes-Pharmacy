import { useEffect } from "react";
import { pharmacy } from "../config/pharmacy";

const BASE = `${pharmacy.name} ${pharmacy.location}`;

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | NHS & Private Pharmacy Services`;
  }, [title]);
}
