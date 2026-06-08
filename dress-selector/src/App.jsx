import { useState } from "react";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./index.css";

function App() {
  // "welcome" | "login" | "signup"
  const [screen, setScreen] = useState("welcome");

  function renderMiddle() {
    if (screen === "login")  return <Login  onBack={() => setScreen("welcome")} />;
    if (screen === "signup") return <Signup onBack={() => setScreen("welcome")} />;
    return (
      <Welcome
        onLogin={() => setScreen("login")}
        onSignup={() => setScreen("signup")}
      />
    );
  }

  return (
    <div className="app-layout">

      {/* Left sidebar */}
      <aside className="sidebar">
        <h3>Filters</h3>
        <div className="sidebar-item">🎨 Style</div>
        <div className="sidebar-item">🌈 Color</div>
        <div className="sidebar-item">📐 Size</div>
        <div className="sidebar-item">🏷️ Price</div>
        <div className="sidebar-item">✨ Occasion</div>
      </aside>

      {/* Middle — auth section */}
      <main className="main-section">
        {renderMiddle()}
      </main>

      {/* Right sidebar */}
      <aside className="sidebar">
        <h3>Trending</h3>
        <div className="sidebar-item">🔥 Summer picks</div>
        <div className="sidebar-item">❤️ Saved looks</div>
        <div className="sidebar-item">🕐 Recent views</div>
        <div className="sidebar-item">🤖 AI stylist</div>
        <div className="sidebar-item">🔔 Alerts</div>
      </aside>

    </div>
  );
}

export default App;