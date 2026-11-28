import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import GlobalProvider from "./context/GlobalState.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/amazon-app">
      {" "}
      <GlobalProvider>
        {" "}
        <App />
      </GlobalProvider>
    </BrowserRouter>
  </StrictMode>,
);
