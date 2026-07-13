import React from "react";
import ReactDOM from "react-dom/client";
import { StrictMode } from "react";

import App from "./App.jsx";
import "./index.css";
import RoleProvider from "./context/RoleContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <RoleProvider>
    <div className="w-full min-h-screen overflow-x-hidden">
      <App />
    </div>
  </RoleProvider>,
);
