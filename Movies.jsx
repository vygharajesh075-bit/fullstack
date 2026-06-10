import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Movies() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovies = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/movies/search?query=${query}`
      );

      setMovies(res.data.Search || []);
    } catch (err) {
      console.log("Movie fetch error:", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🎬 Movies Page Working</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: 10, marginRight: 10 }}
      />

      <button onClick={searchMovies}>Search</button>

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: 20 }}>
        {movies.map((movie) => (
          <div key={movie.imdbID} style={{ margin: 10, width: 150 }}>
            <img
              src={movie.Poster}
              alt={movie.Title}
              style={{ width: "100%" }}
            />
            <h4>{movie.Title}</h4>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}