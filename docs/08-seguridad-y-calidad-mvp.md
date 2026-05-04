# Seguridad y calidad MVP

## Riesgos básicos
- acceso no autorizado a datos personales
- exposición de datos de menores
- permisos excesivos entre centros
- pérdida de trazabilidad en cambios manuales
- uso de contraseñas débiles
- registro de datos personales innecesarios en observaciones
- ausencia de copias de seguridad o recuperación simple

## Controles mínimos
- autenticación obligatoria para todo acceso
- gestión de roles y permisos por función y centro
- contraseñas robustas y política básica de renovación si aplica
- cifrado en tránsito
- copias de seguridad periódicas
- registro de accesos e hitos relevantes
- cierre o expiración de sesión tras inactividad razonable
- validación de entradas y mensajes de error no reveladores
- principio de mínimo privilegio
- desactivación de usuarios que ya no necesiten acceso

## RGPD y datos de menores
- recoger solo los datos estrictamente necesarios
- identificar base legitimadora y finalidad del tratamiento
- limitar acceso a personal autorizado
- proteger especialmente datos de menores y tutores legales
- definir política de conservación y borrado o anonimización cuando proceda
- informar de forma clara en los procesos de recogida de datos fuera de la herramienta si aplica
- evitar adjuntos o campos libres con información excesiva
- revisar contrato de encargado de tratamiento si hay proveedor externo
- asegurar ubicación y condiciones del alojamiento conforme a requisitos aplicables

## Deuda técnica a vigilar
- exceso de lógica manual sin trazabilidad suficiente
- permisos implementados de forma rígida o poco revisable
- crecimiento de campos opcionales sin control
- mezcla de datos operativos e históricos sin criterio de conservación
- ausencia de monitorización básica
- decisiones rápidas de modelado que dificulten ampliaciones futuras

## Criterios mínimos de calidad
- formularios con validaciones claras
- mensajes de error comprensibles
- consistencia de estados y nomenclatura
- rendimiento aceptable en operaciones habituales
- histórico básico sin borrado destructivo de operaciones clave
- capacidad de soporte con documentación breve
- incidencias críticas resueltas antes del piloto ampliado
