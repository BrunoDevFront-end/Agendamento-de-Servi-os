import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Agenda from "./pages/Agenda.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Agenda" element={<Agenda />} />
    </Routes>
  );
}
