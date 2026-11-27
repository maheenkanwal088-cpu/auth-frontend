export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="auth">
      <aside className="auth-art">
        <div className="brand"><span className="brand-dot" />Keyhold</div>
        <div className="rings" aria-hidden="true"><i /><i /><i /><b /></div>
        <h2>Your account, behind a door only you can open.</h2>
        <p>Passwords are hashed, sessions expire, and every sign-in is recorded in your own database.</p>
      </aside>
      <section className="auth-panel">
        <div className="card">
          <h1>{title}</h1>
          <p className="muted">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  );
}
