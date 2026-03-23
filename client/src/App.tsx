import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home/Home";
import { FormBuilder } from "./pages/FormBuilder/FormBuilder";
import { FormFiller } from "./pages/FormFiller/FormFiller";
import { Responses } from "./pages/Responses/Responses";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/forms/new" element={<FormBuilder />} />
        <Route path="/forms/:id/fill" element={<FormFiller />} />
        <Route path="/forms/:id/responses" element={<Responses />} />
      </Routes>
    </BrowserRouter>
  );
}
