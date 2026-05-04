import { Activity, Application, Attendance, Instrument, Loan, User } from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

// Comentario: cliente muy simple basado en fetch para llamar al backend.

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    let message = text;
    try {
      const parsed = JSON.parse(text);
      message = parsed.message || text;
    } catch {
      // ignorar error de parseo
    }
    throw new Error(message || `Error HTTP ${response.status}`);
  }

  if (response.status === 204) {
    // sin contenido
    return undefined as T;
  }

  return (await response.json()) as T;
}

// Auth
export async function login(email: string, password: string): Promise<{
  token: string;
  user: User;
}> {
  const result = await request<{ token: string; user: User }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });

  if (typeof window !== "undefined") {
    localStorage.setItem("token", result.token);
    localStorage.setItem("user", JSON.stringify(result.user));
  }

  return result;
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
}

// Actividades
export async function getActivities(): Promise<Activity[]> {
  return request<Activity[]>("/activities");
}

// Solicitudes
export async function getApplications(): Promise<Application[]> {
  return request<Application[]>("/applications");
}

export async function createApplicationApi(
  payload: Omit<Application, "id" | "createdAt" | "status">
): Promise<Application> {
  return request<Application>("/applications", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

// Instrumentos y préstamos
export async function getInstruments(): Promise<Instrument[]> {
  return request<Instrument[]>("/instruments");
}

export async function getLoans(): Promise<Loan[]> {
  return request<Loan[]>("/instruments/loans");
}

// Asistencia
export async function getAttendance(
  activityId: string
): Promise<Attendance[]> {
  const params = new URLSearchParams({ activityId });
  return request<Attendance[]>(`/attendance?${params.toString()}`);
}
