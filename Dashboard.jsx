import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const token = localStorage.getItem("token");

  // ================= STUDY (PERSONAL) =================
  const [studyTasks, setStudyTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");

  // ================= STUDY HUB (API / RESOURCES) =================
  const [studyResources, setStudyResources] = useState([]);

  // ================= AI SECTION =================
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");

  // ================= MOVIES (optional feature) =================
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  // =========================================================
  // 📚 STUDY TASKS (CRUD)
  // =========================================================
  const fetchStudyTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/study", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudyTasks(res.data || []);
    } catch (err) {
      console.log("Study fetch error:", err.message);
      setStudyTasks([]);
    }
  };

  const addStudyTask = async () => {
    try {
      if (!taskTitle) return;

      await axios.post(
        "http://localhost:5000/api/study",
        { title: taskTitle, description: taskDesc },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTaskTitle("");
      setTaskDesc("");
      fetchStudyTasks();
    } catch (err) {
      console.log("Study add error:", err.message);
    }
  };

  // =========================================================
  // 🧠 STUDY HUB (READ ONLY / API CONTENT)
  // =========================================================
  const fetchStudyHub = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/studyhub");
      setStudyResources(res.data || []);
    } catch (err) {
      console.log("StudyHub error:", err.message);
      setStudyResources([]);
    }
  };

  // =========================================================
  // 🤖 AI (frontend hook - backend not required yet)
  // =========================================================
  const askAI = async () => {
    try {
      if (!aiPrompt) return;

      setAiResponse("Thinking... 🤖");

      // later you can connect OpenAI backend here
      setTimeout(() => {
        setAiResponse(
          `AI Response (mock): You asked -> "${aiPrompt}"`
        );
      }, 800);

      setAiPrompt("");
    } catch (err) {
      console.log("AI error:", err.message);
    }
  };

  // =========================================================
  // 🎬 MOVIES
  // =========================================================
  const searchMovies = async () => {
    try {
      if (!query) return;

      const res = await axios.get(
        `http://localhost:5000/api/movies/search?query=${query}`
      );

      setMovies(res.data?.Search || []);
    } catch (err) {
      console.log("Movie error:", err.message);
      setMovies([]);
    }
  };

  // =========================================================
  // LOAD
  // =========================================================
  useEffect(() => {
    fetchStudyTasks();
    fetchStudyHub();
  }, []);

  return (
    <div className="container">

      <Navbar />

      <h1>🚀 SaaS Learning Dashboard</h1>

      {/* ===================================================== */}
      {/* 📚 STUDY SECTION */}
      {/* ===================================================== */}
     

      {/* ===================================================== */}
      {/* 🤖 AI SECTION */}
      {/* ===================================================== */}
      <section style={{ marginTop: 50 }}>
        <h2>🤖 AI Assistant</h2>

        <input
          placeholder="Ask AI..."
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
        />

        <button onClick={askAI}>Ask</button>

        {aiResponse && (
          <div className="card">
            <p>{aiResponse}</p>
          </div>
        )}
      </section>

      {/* ===================================================== */}
      {/* 🎬 MOVIES */}
      {/* ===================================================== */}
      <section style={{ marginTop: 50 }}>
        <h2>🎬 Movies</h2>

        <input
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button onClick={searchMovies}>Search</button>

        <div className="grid">
          {movies.map((m) => (
            <div key={m.imdbID} className="card">
              <img src={m.Poster} alt={m.Title} />
              <h4>{m.Title}</h4>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}