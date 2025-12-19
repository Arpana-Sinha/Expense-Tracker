import { useState } from "react";
import { registerUser } from "../api";

interface Props {
  goLogin: () => void;
}

export default function Register({ goLogin }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [err, setErr] = useState("");

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setErr("");

    try {
      await registerUser({ name, email, password });
      setMessage("Registered successfully. You can now login.");
    } catch (e: any) {
      setErr(e.response?.data?.message || "Error registering");
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Create account</h2>
      <p className="card-subtitle">Track where your money goes</p>

      {message && <p className="alert alert-success">{message}</p>}
      {err && <p className="alert alert-error">{err}</p>}

      <form onSubmit={submitHandler} className="form">
        <label className="field">
          <span>Name</span>
          <input
            className="input"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            className="input"
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            className="input"
            type="password"
            placeholder="Min 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button type="submit" className="btn btn-primary full">
          Register
        </button>
      </form>

      <p className="text-muted center">
        Already have an account?{" "}
        <button className="link" onClick={goLogin}>
          Login
        </button>
      </p>
    </div>
  );
}
