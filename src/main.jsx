import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Bar from "./assets/Bar.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Bar></Bar>
    <App />
  </StrictMode>
);
