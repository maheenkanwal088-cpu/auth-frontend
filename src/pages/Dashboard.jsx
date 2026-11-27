import { useState } from "react";
import { useAuth } from "../AuthContext";

const fmt = (d) =>
  d ? new Date(d).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "—";

export default function Dashboard() {
  const { user, logout, updateName } = useAuth();
  const [name, setName] = useState(user.name);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await updateName(name);
      setMsg({ type: "ok", text: "Name saved" });
    } catch (err) {
      setMsg({ type: "err", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="dash">
      <header className="topbar">
        <div className="brand"><span className="brand-dot" />Keyhold</div>
        <div className="who">
          <span className="avatar">{user.name[0]?.toUpperCase()}</span>
          <button className="ghost" onClick={logout}>Log out</button>
        </div>
      </header>

      <main className="dash-body">
        <h1>Hi, {user.name.split(" ")[0]}</h1>
        <p className="muted">You're signed in. Here's what your database knows about this account.</p>

        <div className="stats">
          <div className="stat"><span>Member since</span><strong>{fmt(user.createdAt)}</strong></div>
          <div className="stat"><span>Last sign-in</span><strong>{fmt(user.lastLogin)}</strong></div>
          <div className="stat big"><span>Total sign-ins</span><strong>{user.loginCount}</strong></div>
        </div>

        <section className="panel">
          <h3>Profile</h3>
          <form onSubmit={save}>
            <label>Full name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
            <label>Email</label>
            <input value={user.email} disabled />
            {msg.text && <div className={msg.type === "ok" ? "toast" : "alert"}>{msg.text}</div>}
            <button className="primary" disabled={busy || name === user.name}>
              {busy ? "Saving…" : "Save changes"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
