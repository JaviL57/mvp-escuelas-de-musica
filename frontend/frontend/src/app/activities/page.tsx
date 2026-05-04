"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "../../components/layout/AppLayout";
import { Activity } from "../../lib/types";
import { getActivities } from "../../lib/api";

// Comentario: listado muy simple de actividades para validación del MVP.
export default function ActivitiesPage() {
  const router = useRouter();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      router.replace("/login");
      return;
    }

    const load = async () => {
      try {
        const data = await getActivities();
        setActivities(data);
      } catch (e: any) {
        setError(e.message || "Error al cargar actividades.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [router]);

  return (
    <AppLayout>
      <h1 className="page-title">Actividades</h1>

      {loading && <div className="alert alert--info">Cargando actividades...</div>}
      {error && <div className="alert alert--error">{error}</div>}

      {!loading && !error && (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Centro</th>
                <th>Plazas</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((act) => (
                <tr key={act.id}>
                  <td>{act.id}</td>
                  <td>{act.name}</td>
                  <td>{act.centerId}</td>
                  <td>{act.totalSeats}</td>
                  <td>{act.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
}
