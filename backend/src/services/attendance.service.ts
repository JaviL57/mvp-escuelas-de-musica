import { readCollection, writeCollection } from "./data-store.service";
import { Attendance, AttendanceStatus } from "../types";

const ATTENDANCE_FILE = "attendance.json";

// Comentario: servicio simple para gestionar asistencia por actividad, fecha y alumno.

export async function getAllAttendance(): Promise<Attendance[]> {
  return readCollection<Attendance>(ATTENDANCE_FILE);
}

export async function saveAttendanceRecord(
  data: Omit<Attendance, "id">
): Promise<Attendance> {
  const records = await getAllAttendance();

  // Evitar duplicado por combinación actividad + fecha + alumno.
  const existingIndex = records.findIndex(
    (r) =>
      r.activityId === data.activityId &&
      r.sessionDate === data.sessionDate &&
      r.studentName === data.studentName &&
      r.studentSurname === data.studentSurname
  );

  if (existingIndex !== -1) {
    const updated: Attendance = {
      ...records[existingIndex],
      status: data.status,
      notes: data.notes ?? records[existingIndex].notes
    };
    records[existingIndex] = updated;
    await writeCollection(ATTENDANCE_FILE, records);
    return updated;
  }

  const newRecord: Attendance = {
    ...data,
    id: `att-${Date.now()}`
  };

  records.push(newRecord);
  await writeCollection(ATTENDANCE_FILE, records);
  return newRecord;
}

export async function getAttendanceByActivityAndDateRange(
  activityId: string,
  fromDate?: string,
  toDate?: string
): Promise<Attendance[]> {
  const records = await getAllAttendance();

  return records.filter((r) => {
    if (r.activityId !== activityId) {
      return false;
    }
    if (fromDate && r.sessionDate < fromDate) {
      return false;
    }
    if (toDate && r.sessionDate > toDate) {
      return false;
    }
    return true;
  });
}
