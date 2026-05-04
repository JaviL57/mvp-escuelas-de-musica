// Comentario: tipos mínimos del dominio para el MVP, simplificados para mantener el código manejable.

export type Role = "ADMIN" | "STAFF" | "TEACHER";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Comentario: en entorno real debería ir hasheado; aquí es texto plano para pruebas.
  role: Role;
  centerId?: string;
  active: boolean;
}

export type ActivityStatus = "DRAFT" | "ACTIVE" | "CLOSED" | "DISABLED";

export interface Activity {
  id: string;
  centerId: string;
  name: string;
  description?: string;
  totalSeats: number;
  status: ActivityStatus;
  teacherId?: string;
}

export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "APPROVED"
  | "WAITLISTED"
  | "REJECTED";

export interface Application {
  id: string;
  activityId: string;
  studentName: string;
  studentSurname: string;
  studentBirthDate?: string;
  legalGuardianName?: string;
  legalGuardianPhone?: string;
  createdAt: string;
  status: ApplicationStatus;
  notes?: string;
}

export type InstrumentState = "AVAILABLE" | "LOANED" | "MAINTENANCE" | "REMOVED";

export interface Instrument {
  id: string;
  centerId: string;
  internalId: string;
  type: string;
  brandModel?: string;
  state: InstrumentState;
  notes?: string;
}

export type LoanStatus = "ACTIVE" | "RETURNED";

export interface Loan {
  id: string;
  instrumentId: string;
  beneficiaryName: string; // Comentario: simplificado a texto en vez de id de alumno.
  startDate: string;
  expectedReturnDate: string;
  returnDate?: string;
  status: LoanStatus;
  incidents?: string;
}

export type AttendanceStatus = "PRESENT" | "ABSENT" | "JUSTIFIED";

export interface Attendance {
  id: string;
  activityId: string;
  sessionDate: string;
  studentName: string;
  studentSurname: string;
  status: AttendanceStatus;
  notes?: string;
}

// Tipos de ayuda para auth y contexto de petición.
export interface AuthTokenPayload {
  userId: string;
  role: Role;
}

export interface AuthenticatedRequestUser {
  id: string;
  role: Role;
  centerId?: string;
}
