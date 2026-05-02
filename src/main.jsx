import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Root from "./home-chores.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
