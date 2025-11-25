import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import EditorLayout from "./pages/EditorLayout.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}></Route>
        <Route path="notes">
          <Route index element={<EditorLayout />}></Route>
          <Route path=":noteId" element={<EditorLayout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
