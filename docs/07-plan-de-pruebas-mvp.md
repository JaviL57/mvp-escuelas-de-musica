# Plan de pruebas MVP

## Estrategia de pruebas mínima
Se propone una validación manual enfocada en procesos críticos del MVP:
- revisión funcional por módulo
- pruebas end to end de los flujos principales
- validación de permisos por rol
- revisión básica de usabilidad con usuarios internos
- comprobación de manejo de errores y datos inválidos

## Casos clave

### Actividades
- crear actividad válida
- intentar crear actividad sin datos obligatorios
- editar actividad existente
- desactivar actividad y verificar visibilidad

### Solicitudes de plaza
- registrar solicitud válida
- registrar solicitud para actividad no activa
- cambiar estado de pendiente a admitida
- advertencia al superar plazas
- consulta por centro y estado

### Instrumentos y préstamos
- alta de instrumento válido
- intento de alta con identificador duplicado
- registrar préstamo de instrumento disponible
- bloquear préstamo de instrumento ya prestado
- registrar devolución
- marcar incidencia en devolución
- visualizar préstamos vencidos

### Asistencia
- crear sesión de actividad
- registrar asistencia de alumnado admitido
- corregir asistencia existente
- consultar asistencia por actividad y fecha

### Seguridad y permisos
- acceso correcto con credenciales válidas
- rechazo con credenciales no válidas
- usuario de centro no accede a datos de otro centro si no corresponde
- profesorado no accede a gestión de usuarios
- administración global accede a todas las funciones permitidas

## Criterios de aceptación
- los flujos Must funcionan sin bloqueos críticos
- las reglas de negocio esenciales se cumplen
- no hay pérdida de datos en operaciones básicas
- los permisos restringen funciones y visibilidad correctamente
- la interfaz permite operar sin formación extensa
- los errores de validación son comprensibles

## Riesgos de calidad
- datos iniciales inconsistentes
- validaciones insuficientes en formularios
- permisos mal configurados
- campos de texto libre usados para datos sensibles no previstos
- lentitud o confusión en pantallas si se añaden demasiados campos

## Salida mínima esperada
- acta de validación funcional
- listado de incidencias con prioridad
- visto bueno para piloto controlado
