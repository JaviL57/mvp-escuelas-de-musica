import { Router } from "express";
import { decodeToken, findUserByEmailAndPassword, generateToken } from "../services/auth.service";
import { AuthenticatedRequestUser, Role } from "../types";

const router = Router();

// Comentario: login muy simple para pruebas locales.
router.post("/login", async (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    return res.status(400).json({ message: "Email y contraseña son obligatorios." });
  }

  try {
    const user = await findUserByEmailAndPassword(email, password);
    if (!user) {
      return res.status(401).json({ message: "Credenciales no válidas." });
    }

    const token = generateToken({ userId: user.id, role: user.role });
    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      centerId: user.centerId
    };

    return res.json({ token, user: safeUser });
  } catch (error) {
    console.error("Error en login:", error);
    return res.status(500).json({ message: "Error inesperado en login." });
  }
});

// Middleware simple de autenticación para reutilizar en app.ts cuando se necesite.
export function authMiddleware(req: any, res: any, next: any) {
  const header = req.headers["authorization"] as string | undefined;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token no proporcionado." });
  }

  const token = header.substring("Bearer ".length);
  const payload = decodeToken(token);
  if (!payload) {
    return res.status(401).json({ message: "Token no válido." });
  }

  const user: AuthenticatedRequestUser = {
    id: payload.userId,
    role: payload.role,
    // Comentario: para simplificar no resolvemos aquí el centerId; se puede enriquecer en servicios si hace falta.
  };

  // Comentario: se adjunta el usuario en la request para que otros middlewares/handlers lo lean.
  (req as any).user = user;
  next();
}

export function requireRole(allowedRoles: Role[]) {
  return (req: any, res: any, next: any) => {
    const user = (req as any).user as AuthenticatedRequestUser | undefined;
    if (!user) {
      return res.status(401).json({ message: "No autenticado." });
    }
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ message: "No tienes permisos suficientes." });
    }
    next();
  };
}

export default router;
