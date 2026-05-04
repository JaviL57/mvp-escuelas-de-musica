# Proyecto MVP - Asociación Comarcal de Escuelas de Música del Valle Norte

## Visión general
Este repositorio recoge la definición documental de un MVP orientado a simplificar cuatro procesos operativos comunes entre los centros:
- actividades
- solicitudes de plaza
- préstamo de instrumentos
- asistencia

La propuesta prioriza simplicidad, bajo coste de implantación y adopción progresiva.

## Estructura de carpetas
- backend/
- docs/
- frontend/frontend/
- memory-bank/
- README.md

## Lista de documentos

### docs/
- 01-resumen-ejecutivo.md
- 02-requisitos-mvp.md
- 03-historias-de-usuario-mvp.md
- 04-diseno-funcional-mvp.md
- 05-modelo-de-datos-y-reglas.md
- 06-propuesta-tecnica-alto-nivel.md
- 07-plan-de-pruebas-mvp.md
- 08-seguridad-y-calidad-mvp.md

### memory-bank/
- project-brief.md
- reglas-clave.md
- decisiones-abiertas.md
- modulos-mvp.md

## Orden recomendado de lectura
1. docs/01-resumen-ejecutivo.md
2. docs/02-requisitos-mvp.md
3. docs/03-historias-de-usuario-mvp.md
4. docs/04-diseno-funcional-mvp.md
5. docs/05-modelo-de-datos-y-reglas.md
6. docs/06-propuesta-tecnica-alto-nivel.md
7. docs/08-seguridad-y-calidad-mvp.md
8. docs/07-plan-de-pruebas-mvp.md
9. memory-bank/project-brief.md
10. memory-bank/reglas-clave.md
11. memory-bank/decisiones-abiertas.md
12. memory-bank/modulos-mvp.md

## Cómo ejecutar la aplicación (local)
### Requisitos previos
- **Node.js >= 18 LTS**
- **npm >= 9**

### 1) Instalar dependencias
Backend:
```bash
cd backend
npm install
```

Frontend:
```bash
cd frontend/frontend
npm install
```

### 2) Configurar variables de entorno (opcional)
Por defecto funciona sin tocar nada, pero puedes revisar:
- `backend/.env.example`
- `frontend/frontend/.env.example`

### 3) Arrancar backend
```bash
cd backend
npm run dev
```
- URL: `http://localhost:4000`
- Health: `GET http://localhost:4000/health`

### 4) Arrancar frontend
En otra terminal:
```bash
cd frontend/frontend
npm run dev -- -p 3000
```

> Nota Windows (PowerShell): si tienes problemas con operadores en la terminal, usa:
```bash
cmd /c "cd frontend\frontend && npm run dev -- -p 3000"
```

- URL: `http://localhost:3000/login`

### 5) Usuarios de prueba (login)
- `admin@example.com` / `admin123` (ADMIN)
- `staff.norte@example.com` / `staff123` (STAFF)
- `teacher.piano@example.com` / `teacher123` (TEACHER)

### 6) Reiniciar datos de prueba (reset rápido)
La persistencia se guarda en JSON dentro de `backend/data/`.
Si quieres reiniciar el estado, restaura manualmente estos ficheros a su estado inicial en el repo:
- `backend/data/users.json`
- `backend/data/activities.json`
- `backend/data/applications.json`
- `backend/data/instruments.json`
- `backend/data/loans.json`
- `backend/data/attendance.json`

## Capturas (frontend)
> Ruta: `docs/Capturas/`

| Pantalla | Captura |
|---|---|
| Dashboard | ![Dashboard](docs/Capturas/Dashboard.png) |
| Actividades | ![Actividades](docs/Capturas/Actividades.png) |
| Solicitudes | ![Solicitudes](docs/Capturas/Solicitudes.png) |
| Instrumentos | ![Instrumentos](docs/Capturas/Instrumentos.png) |
| Instrumentos (detalle) | ![Instrumentos 2](docs/Capturas/Instrumentos%202.png) |
| Asistencia | ![Asistencia](docs/Capturas/Asistencia.png) |

## Funcionalidades del MVP (pantallas)
Tras iniciar sesión, el menú lateral da acceso a:

### Dashboard (`/dashboard`)
- Muestra el usuario/rol con sesión iniciada.
- Acceso rápido a módulos.

### Actividades (`/activities`)
- Listado de actividades existentes (ID, nombre, centro, plazas, estado).

### Solicitudes (`/applications`)
- Formulario simple para **crear una solicitud** (actividad, nombre y apellidos).
- Listado de solicitudes registradas.

Reglas mínimas aplicadas:
- La solicitud se crea en estado básico (según backend) y queda persistida en JSON.

### Instrumentos y préstamos (`/instruments`)
- Listado de instrumentos.
- Formulario para **crear préstamo** (solo permite instrumentos en estado AVAILABLE).
- Listado de préstamos.
- Formulario para **registrar devolución** de un préstamo activo.

Regla de negocio aplicada:
- **No se permite un préstamo activo duplicado del mismo instrumento**.

### Asistencia (`/attendance`)
- Filtro por `activityId` y fecha.
- Listado de asistencia (si hay registros).
- Formulario para registrar/actualizar asistencia (PRESENT/ABSENT/JUSTIFIED).

Regla mínima aplicada:
- Registro simple por actividad+fecha+alumno/a.

## Nota de alcance
El foco del repositorio es mantener una solución MVP **muy simple**, sin Docker ni base de datos externa.
La persistencia se hace con ficheros JSON locales (`backend/data/`).
