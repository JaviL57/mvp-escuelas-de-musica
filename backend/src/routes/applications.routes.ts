import { Router } from "express";
import { authMiddleware, requireRole } from "./auth.routes";
import { Application, Role, ApplicationStatus } from "../types";
import {
  createApplication,
  getAllApplications,
  getApplicationById,
  updateApplicationStatus
} from "../services/applications.service";

const router = Router();

const MANAGEMENT_ROLES: Role[] = ["ADMIN", "STAFF"];

// Listado de solicitudes (ADMIN, STAFF).
router.get("/", authMiddleware, requireRole(MANAGEMENT_ROLES), async (_req, res) => {
  try {
    const apps = await getAllApplications();
    res.json(apps);
  } catch (error) {
    console.error("Error al listar solicitudes:", error);
    res.status(500).json({ message: "Error al listar solicitudes." });
  }
});

// Crear solicitud (ADMIN, STAFF).
router.post("/", authMiddleware, requireRole(MANAGEMENT_ROLES), async (req, res) => {
  const body = req.body as Partial<Application>;

  if (!body.activityId || !body.studentName || !body.studentSurname) {
    return res.status(400).json({
      message: "activityId, studentName y studentSurname son obligatorios."
    });
  }

  try {
    const newApp = await createApplication({
      activityId: body.activityId,
      studentName: body.studentName,
      studentSurname: body.studentSurname,
      studentBirthDate: body.studentBirthDate,
      legalGuardianName: body.legalGuardianName,
      legalGuardianPhone: body.legalGuardianPhone,
      notes: body.notes ?? ""
    });
    res.status(201).json(newApp);
  } catch (error) {
    console.error("Error al crear solicitud:", error);
    res.status(500).json({ message: "Error al crear solicitud." });
  }
});

// Cambiar estado de solicitud (ADMIN, STAFF).
router.patch(
  "/:id/status",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (req, res) => {
    const { id } = req.params;
    const { status } = req.body as { status?: ApplicationStatus };

    if (!status) {
      return res.status(400).json({ message: "El estado es obligatorio." });
    }

    try {
      const existing = await getApplicationById(id);
      if (!existing) {
        return res.status(404).json({ message: "Solicitud no encontrada." });
      }

      const updated = await updateApplicationStatus(id, status);
      if (!updated) {
        return res
          .status(500)
          .json({ message: "No se pudo actualizar el estado de la solicitud." });
      }

      res.json(updated);
    } catch (error: any) {
      console.error("Error al cambiar estado de solicitud:", error);
      if (error instanceof Error) {
        // Comentario: si la capacidad está llena al aprobar, devolvemos 400 con el mensaje.
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: "Error al cambiar estado de la solicitud." });
    }
  }
);

export default router;
