
import { useState, useEffect } from "react";
import axios from "axios";

import Profile from "./Components/Profile";
import Repositories from "./Components/Repositories";
import SearchUser from "./Components/SearchUser";

const API_URL = "http://localhost:3000";

function App() {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cache, setCache] = useState({});

  const fetchUser = async (user) => {
    const searchName = user.trim();
    if (!searchName) return;

    const cacheKey = searchName.toLowerCase();
    setError("");

    if (cache[cacheKey]) {
      setProfile(cache[cacheKey].profile);
      setRepositories(cache[cacheKey].repositories);
      return;
    }

    try {
      setLoading(true);
      setProfile(null);
      setRepositories([]);

      const profileResponse = await axios.get(
        `${API_URL}/api/users/${encodeURIComponent(searchName)}`
      );

      const repoResponse = await axios.get(
        `${API_URL}/api/users/${encodeURIComponent(searchName)}/repos`
      );

      setProfile(profileResponse.data);
      setRepositories(repoResponse.data);

      setCache((previousCache) => ({
        ...previousCache,
        [cacheKey]: {
          profile: profileResponse.data,
          repositories: repoResponse.data,
        },
      }));
    } catch (err) {
      setProfile(null);
      setRepositories([]);

      if (err.response?.status === 404) {
        setError("GitHub user not found!");
      } else if (err.response?.status === 403) {
        setError("GitHub API rate limit exceeded.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser("AnnabharathiN");
  }, []);

  return (
    <div className="container">
      <h1>GitHub Profile Viewer</h1>

      <SearchUser onSearch={fetchUser} />

      {loading && <h3>Loading...</h3>}

      {error && <p className="error">{error}</p>}

      {!loading && profile && (
        <>
          <Profile profile={profile} />
          <Repositories repositories={repositories} />
        </>
      )}
    </div>
  );
}

export default App;
