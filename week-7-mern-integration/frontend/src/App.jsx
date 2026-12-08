import { useEffect, useState } from "react";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5002").replace(/\/$/, "");

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      ...options.headers
    }
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

export default function App() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [token, setToken] = useState(() => localStorage.getItem("taskManagerToken") || "");
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    apiRequest("/api/auth/me", { token })
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem("taskManagerToken");
        setToken("");
        setUser(null);
      });
  }, [token]);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const payload = mode === "signup"
        ? { name: form.name.trim(), email: form.email.trim(), password: form.password }
        : { email: form.email.trim(), password: form.password };

      const data = await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(payload)
      });

      localStorage.setItem("taskManagerToken", data.token);
      setToken(data.token);
      setUser(data.user);
      setMessage(data.message || "Success");
      setForm({ name: "", email: "", password: "" });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("taskManagerToken");
    setToken("");
    setUser(null);
    setMessage("You have been logged out.");
    setError("");
  }

  if (token && user) {
    return (
      <main className="page-shell">
        <header className="topbar">
          <a className="brand" href="/">Task<span>Manager</span></a>
          <button className="button button-ghost" onClick={logout}>Log out</button>
        </header>
        <section className="dashboard-card">
          <div className="eyebrow">WEEK 7 · MERN INTEGRATION</div>
          <div className="avatar">{user.name?.charAt(0)?.toUpperCase() || "U"}</div>
          <h1>Welcome, {user.name}!</h1>
          <p className="muted">{user.email}</p>
          <div className="connected"><span className="status-dot" /> Authenticated with JWT</div>
          <div className="notice">
            Your React frontend is connected to the Week 6 Express authentication API.
            Task creation and management will be added in the next integration step.
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell auth-layout">
      <section className="intro-panel">
        <div className="eyebrow">YOUR WORK, IN ONE PLACE</div>
        <h1>Make room for<br /><span>great work.</span></h1>
        <p>Sign in to your Task Manager workspace and keep your next steps moving.</p>
        <div className="feature-list">
          <div><span>01</span> Secure account access</div>
          <div><span>02</span> JWT-powered sessions</div>
          <div><span>03</span> Personal task space</div>
        </div>
      </section>

      <section className="auth-card">
        <div className="brand">Task<span>Manager</span></div>
        <div className="eyebrow">{mode === "signup" ? "CREATE YOUR ACCOUNT" : "WELCOME BACK"}</div>
        <h2>{mode === "signup" ? "Get started" : "Sign in"}</h2>
        <p className="muted">{mode === "signup" ? "Create an account to continue." : "Enter your details to access your workspace."}</p>

        <div className="mode-switch" role="tablist" aria-label="Authentication mode">
          <button className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); setMessage(""); }}>Login</button>
          <button className={mode === "signup" ? "active" : ""} onClick={() => { setMode("signup"); setError(""); setMessage(""); }}>Sign up</button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label>
              Full name
              <input name="name" value={form.name} onChange={updateField} placeholder="Your name" autoComplete="name" required />
            </label>
          )}
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={updateField} placeholder="At least 8 characters" minLength={8} autoComplete={mode === "signup" ? "new-password" : "current-password"} required />
          </label>
          {error && <div className="alert error" role="alert">{error}</div>}
          {message && <div className="alert success" role="status">{message}</div>}
          <button className="button button-primary submit-button" type="submit" disabled={loading}>
            {loading ? "Please wait..." : mode === "signup" ? "Create account" : "Sign in"}
          </button>
        </form>
        <p className="footnote">Protected by your Task Manager API · Week 6 JWT</p>
      </section>
      <footer>Built as part of the MERN Stack internship practical work.</footer>
    </main>
  );
}
