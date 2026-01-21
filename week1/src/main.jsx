import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Signup from "./Signup";
import Sales from "./Sales";
import Harkirat from "./Harkirat";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Signup />
    <Sales />
    <Harkirat />
  </StrictMode>,
);
