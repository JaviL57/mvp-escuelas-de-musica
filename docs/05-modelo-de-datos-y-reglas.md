# Modelo de datos y reglas

## Entidades mínimas

### Centro
- id
- nombre
- estado

### Usuario
- id
- nombre
- email o identificador de acceso
- rol
- centro_id opcional
- estado

### Actividad
- id
- centro_id
- nombre
- descripción breve opcional
- plazas_totales
- estado
- responsable opcional

### Alumno
- id
- nombre
- apellidos
- fecha_nacimiento
- centro_referencia opcional

### Tutor legal
- id
- nombre
- apellidos
- teléfono
- email opcional
- relación

### Solicitud
- id
- actividad_id
- alumno_id
- tutor_id si aplica
- fecha_solicitud
- estado
- observaciones opcionales

### Instrumento
- id
- centro_id
- identificador_interno
- tipo
- marca_modelo opcional
- estado
- observaciones opcionales

### Préstamo
- id
- instrumento_id
- alumno_id o beneficiario_texto según decisión final
- fecha_prestamo
- fecha_prevista_devolucion
- fecha_devolucion opcional
- estado
- incidencias opcionales

### Sesión de actividad
- id
- actividad_id
- fecha
- observaciones opcionales

### Asistencia
- id
- sesion_id
- alumno_id
- estado_asistencia
- observaciones opcionales

## Relaciones
- un centro tiene muchas actividades
- un centro tiene muchos instrumentos
- un usuario puede estar asociado a un centro
- una actividad pertenece a un centro
- una solicitud pertenece a una actividad
- una solicitud se asocia a un alumno o alumna
- un alumno o alumna puede tener uno o varios tutores, aunque para MVP basta uno principal
- un instrumento puede tener muchos préstamos a lo largo del tiempo
- una actividad puede tener muchas sesiones
- una sesión puede tener muchos registros de asistencia

## Reglas de negocio esenciales
1. una actividad debe pertenecer a un único centro
2. una solicitud solo puede asociarse a una actividad activa
3. el cambio de estado de solicitud es manual
4. no puede haber dos préstamos activos del mismo instrumento
5. un instrumento en mantenimiento o baja no se puede prestar
6. solo alumnado admitido debe aparecer por defecto en asistencia
7. una sesión pertenece a una única actividad
8. la asistencia se registra por sesión y alumno o alumna, sin duplicados
9. la baja de una actividad o instrumento no elimina histórico
10. los usuarios solo deben ver datos acordes a su rol y centro

## Validaciones clave
- campos obligatorios al crear actividad: centro, nombre, plazas, estado
- plazas_totales mayor o igual que 0
- identificador_interno de instrumento único
- fecha_prevista_devolucion igual o posterior a fecha_prestamo
- fecha_devolucion no anterior a fecha_prestamo
- una solicitud debe tener alumno o alumna identificado
- si el alumno o alumna es menor, debe existir tutor legal principal
- no permitir duplicado exacto de asistencia para misma sesión y alumno o alumna
- no permitir préstamo si el instrumento no está disponible

## Datos sensibles
- datos identificativos de menores
- datos de contacto de tutores legales
- histórico de asistencia
- observaciones operativas si contienen información personal

Se debe aplicar minimización de datos y evitar registrar información no necesaria en campos libres.
