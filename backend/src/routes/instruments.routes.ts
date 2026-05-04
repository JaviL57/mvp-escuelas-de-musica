import { Router } from "express";
import { authMiddleware, requireRole } from "./auth.routes";
import { Instrument, Role } from "../types";
import {
  createInstrument,
  createLoan,
  getAllInstruments,
  getAllLoans,
  getInstrumentById,
  getLoanById,
  returnLoan,
  updateInstrument
} from "../services/instruments.service";

const router = Router();

const MANAGEMENT_ROLES: Role[] = ["ADMIN", "STAFF"];

// Listado de instrumentos (ADMIN, STAFF).
router.get(
  "/",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (_req, res) => {
    try {
      const instruments = await getAllInstruments();
      res.json(instruments);
    } catch (error) {
      console.error("Error al listar instrumentos:", error);
      res.status(500).json({ message: "Error al listar instrumentos." });
    }
  }
);

// Crear instrumento (ADMIN, STAFF).
router.post(
  "/",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (req, res) => {
    const body = req.body as Partial<Instrument>;

    if (!body.centerId || !body.internalId || !body.type) {
      return res.status(400).json({
        message: "centerId, internalId y type son obligatorios."
      });
    }

    try {
      const created = await createInstrument({
        centerId: body.centerId,
        internalId: body.internalId,
        type: body.type,
        brandModel: body.brandModel,
        state: body.state ?? "AVAILABLE",
        notes: body.notes ?? ""
      });
      res.status(201).json(created);
    } catch (error: any) {
      console.error("Error al crear instrumento:", error);
      if (error instanceof Error) {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: "Error al crear instrumento." });
    }
  }
);

// Actualizar instrumento (ADMIN, STAFF).
router.put(
  "/:id",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (req, res) => {
    const { id } = req.params;
    const body = req.body as Partial<Instrument>;

    try {
      const existing = await getInstrumentById(id);
      if (!existing) {
        return res.status(404).json({ message: "Instrumento no encontrado." });
      }

      const updated = await updateInstrument(id, body);
      if (!updated) {
        return res
          .status(500)
          .json({ message: "No se pudo actualizar el instrumento." });
      }

      res.json(updated);
    } catch (error: any) {
      console.error("Error al actualizar instrumento:", error);
      if (error instanceof Error) {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: "Error al actualizar instrumento." });
    }
  }
);

// Listado de préstamos (ADMIN, STAFF).
router.get(
  "/loans",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (_req, res) => {
    try {
      const loans = await getAllLoans();
      res.json(loans);
    } catch (error) {
      console.error("Error al listar préstamos:", error);
      res.status(500).json({ message: "Error al listar préstamos." });
    }
  }
);

// Crear préstamo (ADMIN, STAFF).
// Comentario: soportamos 2 formatos por simplicidad:
// - POST /instruments/:id/loans  (más REST)
// - POST /instruments/loans con { instrumentId } (más cómodo para el frontend simple)
async function handleCreateLoan(req: any, res: any, instrumentId: string) {
  const {
    beneficiaryName,
    borrowerName,
    startDate,
    expectedReturnDate
  } = req.body as {
    beneficiaryName?: string;
    borrowerName?: string;
    startDate?: string;
    expectedReturnDate?: string;
  };

  const effectiveBeneficiaryName = beneficiaryName || borrowerName;
  const effectiveStartDate =
    startDate || new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  if (!effectiveBeneficiaryName || !effectiveStartDate || !expectedReturnDate) {
    return res.status(400).json({
      message:
        "beneficiaryName (o borrowerName), startDate (opcional) y expectedReturnDate son obligatorios."
    });
  }

  try {
    const loan = await createLoan(
      instrumentId,
      effectiveBeneficiaryName,
      effectiveStartDate,
      expectedReturnDate
    );
    res.status(201).json(loan);
  } catch (error: any) {
    console.error("Error al crear préstamo:", error);
    if (error instanceof Error) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "Error al crear préstamo." });
  }
}

router.post(
  "/:id/loans",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (req, res) => {
    const { id } = req.params;
    return handleCreateLoan(req, res, id);
  }
);

// Alias para frontend simple.
router.post(
  "/loans",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (req, res) => {
    const { instrumentId } = req.body as { instrumentId?: string };

    if (!instrumentId) {
      return res.status(400).json({ message: "instrumentId es obligatorio." });
    }

    return handleCreateLoan(req, res, instrumentId);
  }
);

// Registrar devolución (ADMIN, STAFF).
router.post(
  "/loans/:loanId/return",
  authMiddleware,
  requireRole(MANAGEMENT_ROLES),
  async (req, res) => {
    const { loanId } = req.params;
    const { returnDate, instrumentState, incidents } = req.body as {
      returnDate?: string;
      instrumentState?: Instrument["state"];
      incidents?: string;
    };

    if (!returnDate) {
      return res.status(400).json({ message: "returnDate es obligatorio." });
    }

    try {
      const existing = await getLoanById(loanId);
      if (!existing) {
        return res.status(404).json({ message: "Préstamo no encontrado." });
      }

      const updated = await returnLoan(
        loanId,
        returnDate,
        (instrumentState as any) ?? "AVAILABLE",
        incidents
      );
      if (!updated) {
        return res
          .status(500)
          .json({ message: "No se pudo registrar la devolución." });
      }

      res.json(updated);
    } catch (error: any) {
      console.error("Error al registrar devolución:", error);
      if (error instanceof Error) {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: "Error al registrar devolución." });
    }
  }
);

export default router;
