import { useState } from "react";
import { loginUser } from "../api";

interface Props {
  onLogin: () => void;
  goRegister: () => void;
}

export default function Login({ onLogin, goRegister }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const { data } = await loginUser({ email, password });
      localStorage.setItem("token", data.token);
      onLogin();
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Welcome back</h2>
      <p className="card-subtitle">Login to see your expenses</p>

      {error && <p className="alert alert-error">{error}</p>}

      <form onSubmit={submitHandler} className="form">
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
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button type="submit" className="btn btn-primary full">
          Login
        </button>
      </form>

      <p className="text-muted center">
        New here?{" "}
        <button className="link" onClick={goRegister}>
          Create an account
        </button>
      </p>
    </div>
  );
}
