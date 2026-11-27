import { useState } from "react";

export default function PasswordInput({ value, onChange, placeholder = "Password", autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className="pw">
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        minLength={6}
      />
      <button type="button" className="ghost" onClick={() => setShow(!show)} aria-label="Toggle password visibility">
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}
