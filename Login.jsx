import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const loginUser = async () => {
    try {
      setLoading(true);
      setError("");

     const res = await axios.post(
  "http://localhost:5000/api/auth/login",
  {
    email,
    password
  },
  {
    headers: {
      "Content-Type": "application/json"
    }
  }
);
      localStorage.setItem("token", res.data.token);

      alert("Login Successful 🚀");
      navigate("/dashboard");

    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data);

setError(
  err.response?.data?.error ||
  err.response?.data?.message ||
  "Login failed"
);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-box">
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={loginUser} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      {error && (
        <p style={{ color: "#ff4d4d", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
}