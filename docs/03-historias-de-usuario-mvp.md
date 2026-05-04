# Historias de usuario MVP

## Épicas mínimas
- E1. Gestión básica de actividades
- E2. Gestión básica de solicitudes de plaza
- E3. Gestión básica de préstamo de instrumentos
- E4. Registro básico de asistencia
- E5. Acceso y permisos internos

## Historias de usuario prioritarias

### E1. Gestión básica de actividades

#### HU-01
Como personal administrativo
quiero crear una actividad con centro, nombre y plazas
para poder ofrecerla de forma ordenada.

Criterios de aceptación:
- Given que tengo permisos de gestión
  When creo una actividad con los datos obligatorios
  Then la actividad queda registrada en estado activa o borrador según configuración mínima
- Given que falta un dato obligatorio
  When intento guardar
  Then el sistema informa del error y no guarda

Prioridad: Must

#### HU-02
Como coordinador de centro
quiero consultar las actividades de mi centro
para conocer su disponibilidad y estado.

Criterios de aceptación:
- Given que accedo al listado
  When filtro por centro
  Then veo solo las actividades correspondientes según mis permisos
- Given que una actividad está desactivada
  When consulto el listado
  Then su estado se muestra claramente

Prioridad: Must

### E2. Gestión básica de solicitudes de plaza

#### HU-03
Como personal administrativo
quiero registrar una solicitud de plaza
para no depender de papel o correos dispersos.

Criterios de aceptación:
- Given que existe una actividad activa
  When registro una solicitud con los datos mínimos requeridos
  Then la solicitud queda asociada a la actividad en estado pendiente
- Given que la actividad no admite más solicitudes por regla acordada
  When intento registrarla
  Then el sistema informa y bloquea o permite lista de espera según decisión validada

Prioridad: Must

#### HU-04
Como coordinador de centro
quiero revisar y actualizar el estado de una solicitud
para gestionar admisiones de forma manual y controlada.

Criterios de aceptación:
- Given una solicitud pendiente
  When cambio su estado a admitida, en espera o rechazada
  Then el nuevo estado queda guardado con fecha de actualización
- Given una solicitud admitida
  When se supera el límite de plazas
  Then el sistema advierte antes de confirmar

Prioridad: Must

### E3. Gestión básica de préstamo de instrumentos

#### HU-05
Como personal administrativo
quiero registrar instrumentos disponibles
para controlar su inventario prestable.

Criterios de aceptación:
- Given que tengo permisos
  When doy de alta un instrumento con identificador, tipo y centro
  Then el instrumento queda registrado
- Given que intento repetir un identificador único
  When guardo
  Then el sistema muestra error

Prioridad: Must

#### HU-06
Como personal autorizado
quiero registrar un préstamo de instrumento
para saber quién lo tiene y cuándo debe devolverlo.

Criterios de aceptación:
- Given que el instrumento está disponible
  When registro el préstamo con persona beneficiaria y fecha prevista de devolución
  Then el instrumento pasa a estado prestado
- Given que el instrumento ya está prestado
  When intento generar otro préstamo
  Then el sistema lo impide

Prioridad: Must

#### HU-07
Como personal autorizado
quiero registrar la devolución de un instrumento
para liberar su disponibilidad.

Criterios de aceptación:
- Given que existe un préstamo activo
  When registro la devolución
  Then el préstamo queda cerrado y el instrumento pasa a disponible o mantenimiento según se indique
- Given que la devolución se registra con incidencia
  When la marco
  Then queda observación asociada

Prioridad: Should

### E4. Registro básico de asistencia

#### HU-08
Como profesorado
quiero registrar asistencia por sesión
para llevar seguimiento básico del alumnado.

Criterios de aceptación:
- Given que existe una actividad con alumnado admitido
  When abro una sesión y marco asistencia
  Then el registro queda guardado por alumno o alumna
- Given que necesito corregir un error del mismo día o posterior según permisos
  When modifico la asistencia
  Then queda actualizada

Prioridad: Must

#### HU-09
Como coordinador de centro
quiero consultar asistencia de una actividad
para detectar ausencias reiteradas de forma manual.

Criterios de aceptación:
- Given que existen registros
  When consulto por actividad y rango simple de fechas
  Then veo el histórico básico de asistencia
- Given que no hay registros
  When consulto
  Then el sistema muestra resultado vacío sin error

Prioridad: Should

### E5. Acceso y permisos internos

#### HU-10
Como administrador
quiero gestionar usuarios y roles simples
para controlar quién accede a cada función.

Criterios de aceptación:
- Given un usuario interno válido
  When se le asigna rol y centro
  Then puede acceder solo a lo permitido
- Given un usuario sin permisos suficientes
  When intenta acceder a una función restringida
  Then el sistema bloquea el acceso

Prioridad: Must

## Priorización MVP

### Must
- HU-01 Crear actividad
- HU-02 Consultar actividades
- HU-03 Registrar solicitud
- HU-04 Cambiar estado de solicitud
- HU-05 Alta de instrumento
- HU-06 Registrar préstamo
- HU-08 Registrar asistencia
- HU-10 Gestionar acceso y permisos simples

### Should
- HU-07 Registrar devolución con incidencia
- HU-09 Consultar histórico básico de asistencia

### Could
- filtros adicionales
- observaciones opcionales
- exportaciones simples de apoyo

### Won't en MVP
- notificaciones automáticas
- autoservicio de familias
- asignación automática de plazas
- informes avanzados
