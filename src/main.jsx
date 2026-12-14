// src/main.jsx
import { createRoot } from "react-dom/client";
import "./index.css"; // Sirf Global yahan aayega
import "./index3.css";
// Auth.css -> Auth.jsx se import hogi
// Dashboard.css -> Dashboard.jsx se import hogi
import App from "./App.jsx";
import "./index2.css";

createRoot(document.getElementById("root")).render(<App />);