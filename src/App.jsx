import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchProfile = async () => {
    if (!username) return;

    setLoading(true);
    setError("");
    setProfile(null);

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error("User not found");

      const data = await res.json();
      setProfile(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getAccountAge = (createdAt) => {
    const createdYear = new Date(createdAt).getFullYear();
    const currentYear = new Date().getFullYear();
    return currentYear - createdYear;
  };

  const getProfileLevel = (profile) => {
    if (profile.followers > 500 && profile.public_repos > 20) {
      return "Highly Active Developer 🚀";
    }
    if (profile.followers > 100) {
      return "Moderately Active Developer 👍";
    }
    return "Beginner / Low Activity Developer 🌱";
  };

  return (
    <div className="container">
      {/* ===== HEADER ===== */}
      <div className="header">
        <h1>GitHub Profile Analyzer</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter GitHub username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={fetchProfile}>Search</button>
        </div>
      </div>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {profile && (
        <div className="result">
          {/* ===== PROFILE CARD ===== */}
          <div className="card">
            <img src={profile.avatar_url} alt="avatar" />
            <h2>{profile.name || profile.login}</h2>
            <p className="bio">{profile.bio || "No bio available"}</p>

            <div className="stats">
              <span>Repos: {profile.public_repos}</span>
              <span>Followers: {profile.followers}</span>
              <span>Following: {profile.following}</span>
            </div>

            <a href={profile.html_url} target="_blank">
              View Profile
            </a>
          </div>

          {/* ===== ANALYSIS SECTION ===== */}
          <div className="analysis-box">
            <h3>Profile Analysis</h3>

            <p>
              <strong>Account Age:</strong>{" "}
              {getAccountAge(profile.created_at)} years
            </p>

            <p>
              <strong>Engagement Level:</strong>{" "}
              {getProfileLevel(profile)}
            </p>

            <p>
              <strong>Follower Ratio:</strong>{" "}
              {(profile.followers / (profile.following || 1)).toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
