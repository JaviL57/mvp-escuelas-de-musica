"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../lib/api";

// Comentario: pantalla de login muy simple para usar usuarios semilla del backend.
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (e: any) {
      setError(e.message || "Error al iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="centered-page">
      <form onSubmit={handleSubmit} className="card login-card form">
        <h1 className="page-title">Acceso interno</h1>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <div className="alert alert--error">{error}</div>}

        <button type="submit" disabled={loading} className="btn">
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <div className="muted">
          Usuarios de prueba:
          <ul>
            <li>admin@example.com / admin123</li>
            <li>staff.norte@example.com / staff123</li>
            <li>teacher.piano@example.com / teacher123</li>
          </ul>
        </div>
      </form>
    </div>
  );
}
