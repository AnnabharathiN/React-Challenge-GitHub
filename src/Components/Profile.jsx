
function Profile({ profile }) {
  return (
    <div className="profile">
      <img src={profile.avatar_url} alt="Profile" />

      <h2>{profile.name || profile.login}</h2>

      <p>@{profile.login}</p>

      <p>{profile.bio || "No bio available"}</p>

      <p>Company: {profile.company || "Not available"}</p>

      <p>Location: {profile.location || "Not available"}</p>

      <div className="stats">
        <p>Repositories: {profile.public_repos}</p>
        <p>Followers: {profile.followers}</p>
        <p>Following: {profile.following}</p>
      </div>

      <a href={profile.html_url} target="_blank" rel="noreferrer">
        View GitHub Profile
      </a>
    </div>
  );
}

export default Profile;
