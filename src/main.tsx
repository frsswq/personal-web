import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { About } from "@/about";
import { App } from "@/app";

import "@/index.css";

const root = document.querySelector("#root");

if (!root) {
  throw new Error("Missing root element");
}

const isAboutPage = window.location.pathname.startsWith("/about");

createRoot(root).render(
  <StrictMode>{isAboutPage ? <About /> : <App />}</StrictMode>
);
