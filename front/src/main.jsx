import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app.jsx";
import Apropos from "./pages/apropos.jsx";
import Logements from "./pages/logements-pg.jsx";
import Err404 from "./pages/err404.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/logements/:id" element={<Logements />} />
        <Route path="/err404" element={<Err404 />} />
        <Route path="*" element={<Err404 />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
