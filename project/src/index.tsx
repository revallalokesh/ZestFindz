import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WebsiteDesign } from "./screens/WebsiteDesign";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <WebsiteDesign />
  </StrictMode>,
);
