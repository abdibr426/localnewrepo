function Welcome({ onLogin, onSignup }) {
  return (
    <div className="auth-card">
      <h2>Welcome</h2>
      <p className="subtitle">Find your perfect dress</p>
      <hr />
      <p className="question">Do you already have an account?</p>
      <div className="btn-row">
        <button className="btn" onClick={onSignup}>Sign up</button>
        <button className="btn primary" onClick={onLogin}>Log in</button>
      </div>
    </div>
  );
}

export default Welcome;