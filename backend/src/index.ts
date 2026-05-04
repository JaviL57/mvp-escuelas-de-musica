import http from "http";
import app from "./app";

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

// Comentario: punto de entrada simple que arranca el servidor HTTP.
const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
