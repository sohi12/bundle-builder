import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BundleProvider } from "./context/BundleContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BundleProvider>
      <App />
    </BundleProvider>
  </React.StrictMode>,
);
