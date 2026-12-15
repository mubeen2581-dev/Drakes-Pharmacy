import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { pharmacy } from "./config/pharmacy";
import "./styles/global.css";

// Apply the branch's template and branding before first paint.
const root = document.documentElement;
root.dataset.template = pharmacy.template;
root.style.setProperty("--brand", pharmacy.brand.primary);
root.style.setProperty("--font-display", `"${pharmacy.brand.fonts.display}", Georgia, serif`);
root.style.setProperty("--font-body", `"${pharmacy.brand.fonts.body}", system-ui, sans-serif`);
if (pharmacy.brand.fonts.googleFonts) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?${pharmacy.brand.fonts.googleFonts}&display=swap`;
  document.head.appendChild(link);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
