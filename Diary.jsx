import Navbar from "../components/Navbar";
import { useState } from "react";

export default function Diary() {
  const [text, setText] = useState("");
  const [entries, setEntries] = useState([]);

  const save = () => {
    setEntries([...entries, text]);
    setText("");
  };

  return (
    <div className="container">
      <h2>Diary</h2>

      <textarea value={text} onChange={(e)=>setText(e.target.value)} />
      <button onClick={save}>Save</button>

      {entries.map((e, i) => (
        <div className="card" key={i}>{e}</div>
      ))}
    </div>
  );
}