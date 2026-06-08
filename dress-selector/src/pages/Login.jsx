import { useState } from "react";

function Login({ onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit() {
    alert(`Logging in as: ${username}`);
    // Later: connect to real auth here
  }

  return (
    <div className="auth-card">
      <h2>Log in</h2>
      <div className="field">
        <label>Username</label>
        <input
          type="text"
          placeholder="your_username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="field">
        <label>Password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button className="btn primary" onClick={handleSubmit}>Continue</button>
      <button className="btn" onClick={onBack}>← Back</button>
    </div>
  );
}

export default Login;