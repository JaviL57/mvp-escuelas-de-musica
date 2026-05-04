import { Router } from "express";
import { authMiddleware, requireRole } from "./auth.routes";
import { Attendance, AttendanceStatus, Role } from "../types";
import {
  getAttendanceByActivityAndDateRange,
  saveAttendanceRecord
} from "../services/attendance.service";

const router = Router();

const MANAGEMENT_ROLES: Role[] = ["ADMIN", "STAFF", "TEACHER"];

// Registrar o actualizar asistencia.
router.post(
  "/",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (req, res) => {
    const body = req.body as Partial<Attendance>;

    if (!body.activityId || !body.sessionDate || !body.studentName || !body.studentSurname) {
      return res.status(400).json({
        message:
          "activityId, sessionDate, studentName y studentSurname son obligatorios."
      });
    }
    if (!body.status) {
      return res.status(400).json({ message: "El estado de asistencia es obligatorio." });
    }

    try {
      const saved = await saveAttendanceRecord({
        activityId: body.activityId,
        sessionDate: body.sessionDate,
        studentName: body.studentName,
        studentSurname: body.studentSurname,
        status: body.status as AttendanceStatus,
        notes: body.notes ?? ""
      });
      res.status(201).json(saved);
    } catch (error) {
      console.error("Error al guardar asistencia:", error);
      res.status(500).json({ message: "Error al guardar asistencia." });
    }
  }
);

// Consultar asistencia por actividad y rango de fechas.
router.get(
  "/",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (req, res) => {
    const { activityId, fromDate, toDate } = req.query as {
      activityId?: string;
      fromDate?: string;
      toDate?: string;
    };

    if (!activityId) {
      return res
        .status(400)
        .json({ message: "activityId es obligatorio para consultar asistencia." });
    }

    try {
      const records = await getAttendanceByActivityAndDateRange(
        activityId,
        fromDate,
        toDate
      );
      res.json(records);
    } catch (error) {
      console.error("Error al consultar asistencia:", error);
      res.status(500).json({ message: "Error al consultar asistencia." });
    }
  }
);

export default router;
