import React from "react";
import { createRoot } from "react-dom/client";
import { agentActions } from "./agent-actions";
import App from "./App";
import "./style.css";

window.ScholarMeshActions = agentActions;

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
