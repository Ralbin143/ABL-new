import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app/App.jsx";
import AppProviders from "./app/providers.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById("root")).render(
  <AppProviders>
    <App />
  </AppProviders>
);
