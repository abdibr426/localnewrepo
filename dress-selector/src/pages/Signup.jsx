import { useState } from "react";

function Signup({ onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleSubmit() {
    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }
    alert(`Account created for: ${username}`);
    // Later: connect to real auth here
  }

  return (
    <div className="auth-card">
      <h2>Create account</h2>
      <div className="field">
        <label>Username</label>
        <input
          type="text"
          placeholder="choose_a_username"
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
      <div className="field">
        <label>Confirm password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
      </div>
      <button className="btn primary" onClick={handleSubmit}>Create account</button>
      <button className="btn" onClick={onBack}>← Back</button>
    </div>
  );
}

export default Signup;