import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function StudyHub() {
  const [study, setStudy] = useState([]);

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [resource, setResource] = useState("");

  const [success, setSuccess] = useState("");

  // ================= FETCH STUDY =================
  const fetchStudy = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/studyhub");
      setStudy(res.data || []);
    } catch (err) {
      console.log("Fetch error:", err.message);
    }
  };

  useEffect(() => {
    fetchStudy();
  }, []);

  // ================= ADD STUDY =================
  const addStudy = async () => {
    try {
      if (!subject || !topic || !resource) return;

      await axios.post("http://localhost:5000/api/studyhub", {
        subject,
        topic,
        resource
      });

      setSubject("");
      setTopic("");
      setResource("");

      fetchStudy();

      // ✅ SUCCESS MESSAGE
      setSuccess("📚 Study Added Successfully!");

      setTimeout(() => {
        setSuccess("");
      }, 2000);

    } catch (err) {
      console.log("Add error:", err.message);
    }
  };

  return (
    <div className="container">
      <Navbar />

      <h1>📚 Study Hub</h1>

      {/* SUCCESS MESSAGE */}
      {success && (
        <p style={{ color: "#00ffcc", fontWeight: "bold" }}>
          {success}
        </p>
      )}

      {/* FORM */}
      <div className="card">
        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          placeholder="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <input
          placeholder="Resource Link"
          value={resource}
          onChange={(e) => setResource(e.target.value)}
        />

        <button onClick={addStudy}>Add Study</button>
      </div>

      {/* LIST */}
      <div className="grid">
        {study.length === 0 ? (
          <p>No study materials yet</p>
        ) : (
          study.map((s) => (
            <div className="card" key={s._id}>
              <h3>{s.subject}</h3>
              <p>{s.topic}</p>
              <a href={s.resource} target="_blank" rel="noreferrer">
                Open Resource
              </a>
          
            </div>
          ))
        )}
      </div>
    </div>
  );
}