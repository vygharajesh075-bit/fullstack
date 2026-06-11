import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import StudyHub from "./pages/StudyHub";
import Diary from "./pages/Diary";
import Movies from "./pages/Movies";
import Register from "./pages/Register";
import AI from "./pages/AI";
import Weather from "./pages/Weather";
import Todo from "./pages/Todo";
export default function App() {
  return (
    <Routes>

      {/* AUTH */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* MAIN DASHBOARD */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* FEATURES */}
      <Route path="/study" element={<StudyHub />} />
      <Route path="/todo" element={<Todo />} />
      <Route path="/diary" element={<Diary />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/weather" element={<Weather />} />
      <Route path="/ai" element={<AI />} />

      {/* fallback */}
      <Route path="*" element={<Login />} />

    </Routes>
  );
}