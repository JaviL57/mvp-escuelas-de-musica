import { readCollection } from "./data-store.service";
import { AuthTokenPayload, User } from "../types";
import { Buffer } from "buffer";

const USERS_FILE = "users.json";

// Comentario: en un entorno real se usaría JWT con firma. Para este MVP local
// usamos un token muy simple basado en base64, suficiente para pruebas.

export async function findUserByEmailAndPassword(
  email: string,
  password: string
): Promise<User | null> {
  const users = await readCollection<User>(USERS_FILE);
  const user = users.find(
    (u) => u.email === email && u.password === password && u.active
  );
  return user ?? null;
}

export function generateToken(payload: AuthTokenPayload): string {
  const json = JSON.stringify(payload);
  return Buffer.from(json, "utf-8").toString("base64");
}

export function decodeToken(token: string): AuthTokenPayload | null {
  try {
    const json = Buffer.from(token, "base64").toString("utf-8");
    return JSON.parse(json) as AuthTokenPayload;
  } catch {
    return null;
  }
}
