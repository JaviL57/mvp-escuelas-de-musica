import { readCollection, writeCollection } from "./data-store.service";
import { Activity, ActivityStatus } from "../types";

const ACTIVITIES_FILE = "activities.json";

// Comentario: servicio muy simple para gestionar actividades sobre un fichero JSON.

export async function getAllActivities(): Promise<Activity[]> {
  return readCollection<Activity>(ACTIVITIES_FILE);
}

export async function getActivityById(id: string): Promise<Activity | undefined> {
  const activities = await getAllActivities();
  return activities.find((a) => a.id === id);
}

export async function createActivity(
  data: Omit<Activity, "id">
): Promise<Activity> {
  const activities = await getAllActivities();
  const newActivity: Activity = {
    ...data,
    id: `act-${Date.now()}`
  };
  activities.push(newActivity);
  await writeCollection(ACTIVITIES_FILE, activities);
  return newActivity;
}

export async function updateActivity(
  id: string,
  data: Partial<Omit<Activity, "id">>
): Promise<Activity | null> {
  const activities = await getAllActivities();
  const index = activities.findIndex((a) => a.id === id);
  if (index === -1) {
    return null;
  }
  const updated: Activity = { ...activities[index], ...data, id };
  activities[index] = updated;
  await writeCollection(ACTIVITIES_FILE, activities);
  return updated;
}

export async function changeActivityStatus(
  id: string,
  status: ActivityStatus
): Promise<Activity | null> {
  return updateActivity(id, { status });
}
