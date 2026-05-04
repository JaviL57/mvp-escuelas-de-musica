import { Router } from "express";
import { authMiddleware, requireRole } from "./auth.routes";
import { Activity, Role } from "../types";
import {
  changeActivityStatus,
  createActivity,
  getAllActivities,
  getActivityById,
  updateActivity
} from "../services/activities.service";

const router = Router();

const MANAGEMENT_ROLES: Role[] = ["ADMIN", "STAFF"];

// Listado de actividades (acceso para ADMIN, STAFF y TEACHER).
router.get("/", authMiddleware, async (_req, res) => {
  try {
    const activities = await getAllActivities();
    res.json(activities);
  } catch (error) {
    console.error("Error al listar actividades:", error);
    res.status(500).json({ message: "Error al listar actividades." });
  }
});

// Crear actividad (solo ADMIN y STAFF).
router.post("/", authMiddleware, requireRole(MANAGEMENT_ROLES), async (req, res) => {
  const body = req.body as Partial<Activity>;

  if (!body.centerId || !body.name || typeof body.totalSeats !== "number") {
    return res
      .status(400)
      .json({ message: "centerId, name y totalSeats son obligatorios." });
  }

  const newData: Omit<Activity, "id"> = {
    centerId: body.centerId,
    name: body.name,
    description: body.description ?? "",
    totalSeats: body.totalSeats,
    status: body.status ?? "ACTIVE",
    teacherId: body.teacherId
  };

  try {
    const created = await createActivity(newData);
    res.status(201).json(created);
  } catch (error) {
    console.error("Error al crear actividad:", error);
    res.status(500).json({ message: "Error al crear actividad." });
  }
});

// Actualizar actividad (solo ADMIN y STAFF).
router.put("/:id", authMiddleware, requireRole(MANAGEMENT_ROLES), async (req, res) => {
  const { id } = req.params;
  const body = req.body as Partial<Activity>;

  try {
    const existing = await getActivityById(id);
    if (!existing) {
      return res.status(404).json({ message: "Actividad no encontrada." });
    }

    const updated = await updateActivity(id, body);
    if (!updated) {
      return res.status(500).json({ message: "No se pudo actualizar la actividad." });
    }

    res.json(updated);
  } catch (error) {
    console.error("Error al actualizar actividad:", error);
    res.status(500).json({ message: "Error al actualizar actividad." });
  }
});

// Cambiar estado de actividad (solo ADMIN y STAFF).
router.patch("/:id/status", authMiddleware, requireRole(MANAGEMENT_ROLES), async (req, res) => {
  const { id } = req.params;
  const { status } = req.body as { status?: Activity["status"] };

  if (!status) {
    return res.status(400).json({ message: "El estado es obligatorio." });
  }

  try {
    const updated = await changeActivityStatus(id, status);
    if (!updated) {
      return res.status(404).json({ message: "Actividad no encontrada." });
    }
    res.json(updated);
  } catch (error) {
    console.error("Error al cambiar estado de actividad:", error);
    res.status(500).json({ message: "Error al cambiar estado de la actividad." });
  }
});

export default router;
