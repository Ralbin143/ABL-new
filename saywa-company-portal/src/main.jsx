import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import AppProviders from "./app/providers.jsx";
import "antd/dist/reset.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <AppProviders>
    <App />
  </AppProviders>
);
