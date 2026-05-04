import { promises as fs } from "fs";
import path from "path";

// Comentario: servicio genérico muy simple para leer y escribir arrays JSON en disco.
// No hay caché ni lógica avanzada: es suficiente para pruebas locales.

const dataDir = path.join(__dirname, "..", "..", "data");

async function ensureFileExists(fileName: string): Promise<void> {
  const fullPath = path.join(dataDir, fileName);
  try {
    await fs.access(fullPath);
  } catch {
    // Si el fichero no existe, se crea con un array vacío.
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(fullPath, "[]", "utf-8");
  }
}

export async function readCollection<T>(fileName: string): Promise<T[]> {
  const fullPath = path.join(dataDir, fileName);
  await ensureFileExists(fileName);
  const raw = await fs.readFile(fullPath, "utf-8");
  if (!raw.trim()) {
    return [];
  }
  return JSON.parse(raw) as T[];
}

export async function writeCollection<T>(
  fileName: string,
  items: T[]
): Promise<void> {
  const fullPath = path.join(dataDir, fileName);
  await ensureFileExists(fileName);
  const content = JSON.stringify(items, null, 2);
  await fs.writeFile(fullPath, content, "utf-8");
}
