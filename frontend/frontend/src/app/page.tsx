"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Comentario: página raíz.
// Si hay token en localStorage va a /dashboard, si no a /login.
export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [router]);

  return null;
}
