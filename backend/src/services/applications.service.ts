import { readCollection, writeCollection } from "./data-store.service";
import { Application, ApplicationStatus } from "../types";
import { getActivityById } from "./activities.service";

const APPLICATIONS_FILE = "applications.json";

// Comentario: servicio simple para gestionar solicitudes de plaza sobre JSON.

export async function getAllApplications(): Promise<Application[]> {
  return readCollection<Application>(APPLICATIONS_FILE);
}

export async function getApplicationById(
  id: string
): Promise<Application | undefined> {
  const apps = await getAllApplications();
  return apps.find((a) => a.id === id);
}

export async function createApplication(
  data: Omit<Application, "id" | "createdAt" | "status">
): Promise<Application> {
  const apps = await getAllApplications();

  const newApp: Application = {
    ...data,
    id: `app-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "SUBMITTED"
  };

  apps.push(newApp);
  await writeCollection(APPLICATIONS_FILE, apps);
  return newApp;
}

export async function updateApplicationStatus(
  id: string,
  newStatus: ApplicationStatus
): Promise<Application | null> {
  const apps = await getAllApplications();
  const index = apps.findIndex((a) => a.id === id);
  if (index === -1) {
    return null;
  }

  const app = apps[index];

  // Comentario: regla simple de capacidad al aprobar.
  if (newStatus === "APPROVED") {
    const activity = await getActivityById(app.activityId);
    if (!activity) {
      throw new Error("Actividad no encontrada para la solicitud.");
    }

    const currentApproved = apps.filter(
      (a) => a.activityId === app.activityId && a.status === "APPROVED"
    ).length;

    if (currentApproved >= activity.totalSeats) {
      // Comentario: decisión conservadora: no permitir más aprobados
      // y sugerir el uso de WAITLISTED.
      throw new Error(
        "No hay plazas disponibles para aprobar esta solicitud. Considera usar WAITLISTED."
      );
    }
  }

  const updated: Application = {
    ...app,
    status: newStatus
  };

  apps[index] = updated;
  await writeCollection(APPLICATIONS_FILE, apps);
  return updated;
}
