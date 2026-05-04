"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "../../components/layout/AppLayout";

// Comentario: dashboard muy simple que solo muestra accesos y el usuario actual.
export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null;

  return (
    <AppLayout>
      <h1 className="page-title">Panel principal</h1>

      <div className="card">
        {user && (
          <p style={{ margin: "0 0 10px 0" }}>
            Sesión iniciada como <strong>{user.name}</strong> ({user.role})
          </p>
        )}

        <p style={{ margin: "0 0 10px 0" }}>
          Usa el menú lateral para acceder a:
        </p>

        <ul style={{ margin: 0, paddingLeft: "18px" }}>
          <li>Actividades: ver actividades disponibles.</li>
          <li>Solicitudes: revisar y registrar solicitudes.</li>
          <li>Instrumentos: revisar inventario y préstamos.</li>
          <li>Asistencia: registrar y consultar asistencia.</li>
        </ul>
      </div>
    </AppLayout>
  );
}
