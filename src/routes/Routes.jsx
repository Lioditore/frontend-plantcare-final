import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Detection from "../pages/Detection";
import About from "../pages/About";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/detection" element={<Detection />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}