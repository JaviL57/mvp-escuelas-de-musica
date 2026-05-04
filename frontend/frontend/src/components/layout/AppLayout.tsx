import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "../../lib/api";

// Comentario: layout muy simple con navegación básica entre pantallas del MVP.
// Importante: aquí hacemos un guard sencillo para evitar pantallazos cuando no hay sesión.
interface Props {
  children: React.ReactNode;
}

function NavLink({
  href,
  children
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} aria-current={isActive ? "page" : undefined}>
      {children}
    </Link>
  );
}

export default function AppLayout({ children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    // Comentario: comprobación mínima de sesión en cliente.
    // Si no hay token, redirigimos a /login salvo que ya estemos ahí.
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;

    if (!token && pathname !== "/login") {
      router.replace("/login");
      return;
    }

    setCheckingSession(false);
  }, [pathname, router]);

  const handleLogout = () => {
    // Comentario: logout muy sencillo borrando token y usuario.
    logout();
    router.replace("/login");
  };

  if (checkingSession) {
    return (
      <div className="main">
        <div className="container">
          <div className="alert alert--info">Cargando...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar__title">MVP Escuelas de Música</div>

        <nav className="nav">
          <NavLink href="/dashboard">Dashboard</NavLink>
          <NavLink href="/activities">Actividades</NavLink>
          <NavLink href="/applications">Solicitudes</NavLink>
          <NavLink href="/instruments">Instrumentos</NavLink>
          <NavLink href="/attendance">Asistencia</NavLink>
        </nav>

        <div className="sidebar__footer">
          <button type="button" onClick={handleLogout} className="btn btn--secondary">
            Cerrar sesión
          </button>
        </div>
      </aside>

      <main className="main">
        <div className="container">{children}</div>
      </main>
    </div>
  );
}
