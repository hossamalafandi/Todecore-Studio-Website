import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/lexend";
import "./styles/tokens.css";
import "./styles/global.css";
import App from "./App";

document.documentElement.classList.add("js");

const container = document.getElementById("root");
if (!container) throw new Error("Root element not found");

const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

createRoot(container).render(
  <StrictMode>
    <BrowserRouter basename={basename || "/"}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
