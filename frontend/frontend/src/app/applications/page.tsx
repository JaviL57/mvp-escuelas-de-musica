"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "../../components/layout/AppLayout";
import { Application } from "../../lib/types";
import { getApplications, createApplicationApi, getActivities } from "../../lib/api";
import { Activity } from "../../lib/types";

// Comentario: listado de solicitudes y formulario muy simple para crear una nueva.
export default function ApplicationsPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const [activityId, setActivityId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentSurname, setStudentSurname] = useState("");

  useEffect(() => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      router.replace("/login");
      return;
    }

    const load = async () => {
      try {
        const [apps, acts] = await Promise.all([
          getApplications(),
          getActivities()
        ]);
        setApplications(apps);
        setActivities(acts);
        if (acts.length > 0) {
          setActivityId(acts[0].id);
        }
      } catch (e: any) {
        setError(e.message || "Error al cargar solicitudes.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [router]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!activityId || !studentName || !studentSurname) {
      setFormError("Todos los campos son obligatorios.");
      return;
    }
    setSaving(true);
    try {
      const created = await createApplicationApi({
        activityId,
        studentName,
        studentSurname
      } as any);
      setApplications((prev) => [...prev, created]);
      setStudentName("");
      setStudentSurname("");
    } catch (err: any) {
      setFormError(err.message || "Error al crear la solicitud.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <h1 className="page-title">Solicitudes de plaza</h1>

      {loading && <div className="alert alert--info">Cargando solicitudes...</div>}
      {error && <div className="alert alert--error">{error}</div>}

      {!loading && !error && (
        <>
          <div className="card">
            <h2 style={{ margin: "0 0 10px 0" }}>Crear nueva solicitud</h2>

            <form onSubmit={handleCreate} className="form">
              <div className="row">
                <div className="field" style={{ minWidth: 260, flex: "1 1 260px" }}>
                  <label>Actividad</label>
                  <select
                    value={activityId}
                    onChange={(e) => setActivityId(e.target.value)}
                  >
                    {activities.map((act) => (
                      <option key={act.id} value={act.id}>
                        {act.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field" style={{ minWidth: 180, flex: "1 1 180px" }}>
                  <label>Nombre alumno/a</label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                </div>

                <div className="field" style={{ minWidth: 220, flex: "1 1 220px" }}>
                  <label>Apellidos</label>
                  <input
                    type="text"
                    value={studentSurname}
                    onChange={(e) => setStudentSurname(e.target.value)}
                  />
                </div>

                <div className="row" style={{ alignItems: "flex-end" }}>
                  <button type="submit" disabled={saving} className="btn">
                    {saving ? "Guardando..." : "Crear solicitud"}
                  </button>
                </div>
              </div>

              {formError && <div className="alert alert--error">{formError}</div>}
            </form>
          </div>

          <div className="spacer" />

          <div className="card">
            <h2 style={{ margin: "0 0 10px 0" }}>Listado de solicitudes</h2>

            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Actividad</th>
                  <th>Alumno/a</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>{app.id}</td>
                    <td>{app.activityId}</td>
                    <td>
                      {app.studentName} {app.studentSurname}
                    </td>
                    <td>{app.status}</td>
                    <td>{app.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </AppLayout>
  );
}
