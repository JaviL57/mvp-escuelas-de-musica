# Requisitos MVP

## Actores
- Administrador de asociación
- Coordinador de centro
- Personal administrativo
- Profesorado
- Consulta limitada interna, si se necesita para seguimiento

## Necesidades prioritarias
- disponer de un listado único de actividades y plazas
- registrar solicitudes de plaza sin pérdida de información
- conocer el estado de cada solicitud
- controlar qué instrumentos están disponibles, prestados o en mantenimiento
- registrar quién tiene cada instrumento y cuándo debe devolverlo
- registrar asistencia de forma homogénea y rápida
- consultar información por centro sin depender de hojas de cálculo dispersas

## Requisitos funcionales mínimos
1. Talleres o actividades
   - crear, editar y desactivar actividades
   - asociar actividad a centro
   - indicar plazas disponibles
   - definir estado básico de la actividad

2. Solicitudes de plaza
   - registrar solicitud con datos mínimos del alumno o alumna y tutor legal si aplica
   - asociar solicitud a una actividad
   - consultar solicitudes por centro, actividad y estado
   - cambiar estado de solicitud de forma manual

3. Préstamo de instrumentos
   - dar de alta instrumentos prestables
   - registrar estado del instrumento
   - registrar préstamo y devolución
   - evitar préstamo simultáneo del mismo instrumento
   - consultar préstamos activos y vencidos

4. Asistencia
   - registrar sesiones básicas por actividad
   - marcar asistencia por alumno o alumna inscrita
   - permitir corregir una asistencia registrada
   - consultar asistencia por actividad y periodo simple

5. Usuarios y permisos
   - acceso autenticado
   - roles simples con permisos básicos por función
   - acceso restringido a datos según rol y centro cuando aplique

## Requisitos no funcionales mínimos
- aplicación web usable en navegador actual
- interfaz simple y aprendible
- rendimiento correcto para volumen bajo o medio
- disponibilidad suficiente en horario laboral
- copias de seguridad periódicas
- trazabilidad básica de cambios relevantes
- protección de datos personales y de menores
- exportación simple de listados si se considera imprescindible en una fase posterior, no como requisito central del MVP

## Restricciones
- recursos económicos y técnicos limitados
- madurez digital desigual
- implantación sin interrumpir la actividad
- procedimientos no totalmente unificados entre centros
- tratamiento de datos de menores
- se debe evitar dependencia de integraciones externas

## Supuestos
- cada centro tendrá al menos una persona referente
- las actividades, instrumentos y usuarios se cargarán inicialmente con apoyo manual
- la asignación final de plazas puede mantenerse como decisión manual
- el registro de asistencia será interno y no requerirá firma ni validación externa
- el número de usuarios concurrentes será reducido

## Riesgos
- resistencia al cambio por parte del personal
- datos iniciales incompletos o heterogéneos
- diferencias operativas entre centros
- exceso de expectativas sobre automatización
- errores en permisos o visibilidad de datos sensibles

## Fuera de alcance
- autoservicio para familias
- comunicaciones automáticas por correo o mensajería
- pagos, recibos o contabilidad
- firma digital de préstamos o autorizaciones
- analítica avanzada y cuadros de mando
- integración con padrón, ERP o sistemas municipales
- app móvil nativa
