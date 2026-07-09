import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("https://api.github.com/users/Abhinayasree05")
      .then((response) => response.json())
      .then((data) => setUser(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="container">
      <h1>My GitHub Profile</h1>

      {user && (
        <div className="card">
          <img src={user.avatar_url} alt="Profile" />

          <h2>{user.name}</h2>

          <h3>@{user.login}</h3>

          <p>{user.bio}</p>

          <p>Followers: {user.followers}</p>

          <p>Following: {user.following}</p>

          <p>Public Repositories: {user.public_repos}</p>

          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Profile
          </a>
        </div>
      )}
    </div>
  );
}

export default App;