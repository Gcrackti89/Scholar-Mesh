import { createRoot } from "react-dom/client";
import { PeerApp } from "./peer-app";
import "./style.css";

createRoot(document.getElementById("root")!).render(<PeerApp />);
