
function Repositories({ repositories }) {
  return (
    <div className="repositories">
      <h2>Repositories</h2>

      {repositories.length === 0 && (
        <p>No public repositories found.</p>
      )}

      {repositories.map((repo) => (
        <div className="repo-card" key={repo.id}>
          <h3>
            <a href={repo.html_url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
          </h3>

          <p>{repo.description || "No description available"}</p>

          <p>Language: {repo.language || "Not specified"}</p>

          <p>Stars: {repo.stargazers_count}</p>
        </div>
      ))}
    </div>
  );
}

export default Repositories;
