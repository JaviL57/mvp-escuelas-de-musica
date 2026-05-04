import "./globals.css";

export const metadata = {
  title: "MVP Escuelas de Música",
  description: "MVP interno para actividades, solicitudes, préstamos y asistencia."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
