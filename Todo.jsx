import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // ✅ GET TODOS
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todo");

      console.log("TODOS RESPONSE:", res.data); // 🔥 check in console

      setTodos(res.data || []);
    } catch (err) {
      console.log("Fetch error:", err.message);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ✅ ADD TODO
  const addTodo = async () => {
    try {
      if (!text) return;

      await axios.post("http://localhost:5000/api/todo", {
        text
      });

      setText("");
      fetchTodos(); // 🔥 refresh list
    } catch (err) {
      console.log("Add error:", err.message);
    }
  };

  // ✅ TOGGLE TODO
  const toggleTodo = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/todo/${id}`);
      fetchTodos();
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="container">
      <Navbar />

      <h1>📝 Todo</h1>

      {/* INPUT */}
      <div className="card">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task..."
        />

        <button onClick={addTodo}>Add Task</button>
      </div>

      {/* LIST */}
      <div className="card">
        {todos.length === 0 ? (
          <p>No tasks yet</p>
        ) : (
          todos.map((t) => (
            <p
              key={t._id}
              onClick={() => toggleTodo(t._id)}
              style={{
                cursor: "pointer",
                textDecoration: t.done ? "line-through" : "none"
              }}
            >
              {t.text}
            </p>
          ))
        )}
      </div>
    </div>
  );
}