# Diseño funcional MVP

## Módulos
1. Actividades
   - alta, edición, consulta y desactivación
2. Solicitudes de plaza
   - registro, consulta y cambio de estado
3. Instrumentos y préstamos
   - inventario básico, préstamo y devolución
4. Asistencia
   - creación de sesión y pase de lista básico
5. Usuarios y permisos
   - acceso interno y visibilidad por rol

## Flujos básicos

### 1. Alta de actividad
- usuario con permisos accede a actividades
- crea actividad con datos mínimos
- define centro, plazas y estado
- guarda y queda visible en listados

### 2. Registro de solicitud
- usuario selecciona actividad
- introduce datos mínimos del alumno o alumna
- añade tutor legal si procede
- guarda solicitud en estado pendiente
- coordinador revisa y cambia estado manualmente

### 3. Préstamo de instrumento
- usuario busca instrumento disponible
- registra persona beneficiaria y fechas
- confirma préstamo
- el sistema cambia estado del instrumento a prestado

### 4. Devolución de instrumento
- usuario localiza préstamo activo
- registra devolución
- indica incidencias si existen
- el sistema cierra préstamo y actualiza estado del instrumento

### 5. Registro de asistencia
- profesorado accede a una actividad
- selecciona sesión o fecha
- visualiza alumnado admitido
- marca presente, ausente o no registrado según diseño final mínimo
- guarda asistencia

## Pantallas principales
- inicio con accesos a módulos
- listado de actividades
- ficha de actividad
- listado de solicitudes
- ficha de solicitud
- listado de instrumentos
- ficha de instrumento
- listado de préstamos
- ficha de préstamo
- listado de sesiones o acceso a asistencia por actividad
- pantalla de pase de lista
- gestión básica de usuarios

## Acciones por rol

### Administrador de asociación
- gestionar usuarios
- ver todos los centros
- crear y editar actividades
- gestionar solicitudes
- gestionar instrumentos y préstamos
- consultar y corregir asistencia si procede

### Coordinador de centro
- ver y gestionar información de su centro
- revisar solicitudes y cambiar estados
- consultar préstamos y asistencia
- editar actividades de su centro

### Personal administrativo
- registrar actividades si se decide
- registrar solicitudes
- registrar préstamos y devoluciones
- consultar listados operativos

### Profesorado
- consultar sus actividades asignadas
- registrar asistencia
- consultar alumnado admitido de sus actividades
- sin acceso a gestión global de usuarios

## Estados mínimos

### Actividad
- borrador
- activa
- cerrada
- desactivada

### Solicitud
- pendiente
- admitida
- en espera
- rechazada
- cancelada

### Instrumento
- disponible
- prestado
- mantenimiento
- baja

### Préstamo
- activo
- devuelto
- vencido

### Asistencia
- presente
- ausente

## Notas de simplificación
- no se incluye calendario complejo
- no se incluyen reglas automáticas avanzadas
- la admisión es manual
- la asistencia se registra de forma simple por sesión o fecha
- la gestión se diseña para escritorio y uso interno
