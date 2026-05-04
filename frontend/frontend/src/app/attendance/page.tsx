"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "../../components/layout/AppLayout";
import { Attendance } from "../../lib/types";
import { getAttendance } from "../../lib/api";

// Comentario: pantalla mínima para consultar y registrar asistencia.
export default function AttendancePage() {
  const router = useRouter();
  const [activityId, setActivityId] = useState("act-1");
  const [date, setDate] = useState("");
  const [records, setRecords] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [studentName, setStudentName] = useState("");
  const [studentSurname, setStudentSurname] = useState("");
  const [status, setStatus] = useState<Attendance["status"]>("PRESENT");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      router.replace("/login");
      return;
    }
  }, [router]);

  const loadAttendance = async () => {
    if (!activityId) {
      setError("Debes indicar una actividad.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const data = await getAttendance(activityId);
      // Filtramos por fecha si se indica, comparando sessionDate.
      const filtered =
        date && date.trim().length > 0
          ? data.filter((r) => r.sessionDate === date)
          : data;
      setRecords(filtered);
    } catch (e: any) {
      setError(e.message || "Error al cargar asistencia.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError("");
    if (!activityId || !date || !studentName || !studentSurname) {
      setSaveError("Todos los campos son obligatorios para registrar asistencia.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000"}/attendance`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`
          },
          body: JSON.stringify({
            activityId,
            sessionDate: date,
            studentName,
            studentSurname,
            status
          })
        }
      );
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || "Error al registrar asistencia.");
      }
      // Tras guardar recargamos listados.
      await loadAttendance();
      setStudentName("");
      setStudentSurname("");
    } catch (err: any) {
      setSaveError(err.message || "Error al registrar asistencia.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <h1 className="page-title">Asistencia</h1>

      <section className="card">
        <h2 style={{ margin: "0 0 10px 0" }}>Filtro básico</h2>

        <div className="row">
          <div className="field" style={{ minWidth: 180, flex: "1 1 180px" }}>
            <label>Actividad (ID)</label>
            <input
              type="text"
              value={activityId}
              onChange={(e) => setActivityId(e.target.value)}
            />
          </div>

          <div className="field" style={{ minWidth: 180, flex: "1 1 180px" }}>
            <label>Fecha sesión</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="row" style={{ alignItems: "flex-end" }}>
            <button type="button" onClick={loadAttendance} className="btn">
              Cargar asistencia
            </button>
          </div>
        </div>

        <div className="spacer" />

        {loading && <div className="alert alert--info">Cargando asistencia...</div>}
        {error && <div className="alert alert--error">{error}</div>}
        {!loading && !error && records.length === 0 && (
          <div className="muted">No hay registros para los filtros indicados.</div>
        )}

        {!loading && !error && records.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Alumno/a</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id}>
                  <td>{r.sessionDate}</td>
                  <td>
                    {r.studentName} {r.studentSurname}
                  </td>
                  <td>{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <div className="spacer" />

      <section className="card">
        <h2 style={{ margin: "0 0 10px 0" }}>Registrar / actualizar asistencia</h2>

        <form onSubmit={handleSave} className="form">
          <div className="row">
            <div className="field" style={{ minWidth: 180, flex: "1 1 180px" }}>
              <label>Actividad (ID)</label>
              <input
                type="text"
                value={activityId}
                onChange={(e) => setActivityId(e.target.value)}
              />
            </div>

            <div className="field" style={{ minWidth: 180, flex: "1 1 180px" }}>
              <label>Fecha sesión</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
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

            <div className="field" style={{ minWidth: 180, flex: "1 1 180px" }}>
              <label>Estado</label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as Attendance["status"])
                }
              >
                <option value="PRESENT">PRESENT</option>
                <option value="ABSENT">ABSENT</option>
                <option value="JUSTIFIED">JUSTIFIED</option>
              </select>
            </div>

            <div className="row" style={{ alignItems: "flex-end" }}>
              <button type="submit" disabled={saving} className="btn">
                {saving ? "Guardando..." : "Guardar asistencia"}
              </button>
            </div>
          </div>

          {saveError && <div className="alert alert--error">{saveError}</div>}
        </form>
      </section>
    </AppLayout>
  );
}
