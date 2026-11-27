import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import AuthLayout from "../components/AuthLayout";
import PasswordInput from "../components/PasswordInput";

const strength = (p) => {
  let s = 0;
  if (p.length >= 6) s++;
  if (p.length >= 10) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/\d/.test(p) && /[^A-Za-z0-9]/.test(p)) s++;
  return s;
};
const labels = ["Too short", "Weak", "Okay", "Good", "Strong"];

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const score = form.password ? strength(form.password) : 0;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await register(form);
      nav("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Create your account" subtitle="It takes less than a minute.">
      <form onSubmit={submit}>
        {error && <div className="alert">{error}</div>}
        <label>Full name</label>
        <input placeholder="Ada Lovelace" autoComplete="name" required
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label>Email</label>
        <input type="email" placeholder="you@example.com" autoComplete="email" required
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label>Password</label>
        <PasswordInput autoComplete="new-password" placeholder="At least 6 characters" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {form.password && (
          <div className="meter" data-score={score}>
            <span /><span /><span /><span />
            <em>{labels[score]}</em>
          </div>
        )}
        <button className="primary" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
      </form>
      <p className="switch">Already registered? <Link to="/login">Log in</Link></p>
    </AuthLayout>
  );
}
