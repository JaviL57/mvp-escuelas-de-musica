import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes";
import activitiesRouter from "./routes/activities.routes";
import applicationsRouter from "./routes/applications.routes";
import instrumentsRouter from "./routes/instruments.routes";
import attendanceRouter from "./routes/attendance.routes";

// Comentario: aquí se configurará la aplicación Express y se registrarán las rutas.
const app = express();

app.use(cors());
app.use(express.json());

// Endpoint mínimo de salud para comprobar que el backend está vivo.
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Rutas de autenticación.
app.use("/auth", authRouter);

// Rutas de actividades.
app.use("/activities", activitiesRouter);

// Rutas de solicitudes.
app.use("/applications", applicationsRouter);

// Rutas de instrumentos y préstamos.
app.use("/instruments", instrumentsRouter);

// Rutas de asistencia.
app.use("/attendance", attendanceRouter);

export default app;
