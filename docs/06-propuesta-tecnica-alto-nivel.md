# Propuesta técnica de alto nivel

## Tipo de solución recomendada
Aplicación web interna de complejidad baja, centrada en formularios y listados, accesible desde navegador y orientada a uso de personal autorizado.

## Arquitectura mínima sugerida
Arquitectura simple de tres capas:
- interfaz web
- API o capa de servicios
- base de datos relacional

Despliegue recomendado:
- una única aplicación desplegada en entorno cloud gestionado o servidor sencillo
- base de datos gestionada si el coste lo permite
- almacenamiento limitado a datos estructurados, sin gestión documental compleja

## Recomendación tecnológica de alto nivel
- frontend web estándar para formularios y listados
- backend ligero con API REST
- base de datos relacional
- autenticación con usuarios internos y contraseñas seguras
- registro de logs básicos de acceso y cambios relevantes

No se propone tecnología específica cerrada para no condicionar la implementación, pero sí se recomienda:
- stack ampliamente conocido y fácil de mantener
- componentes maduros
- evitar microservicios
- evitar dependencias innecesarias
- evitar integraciones en MVP

## Justificación por simplicidad, coste y mantenibilidad
- una aplicación web evita despliegues en equipos y facilita adopción progresiva
- arquitectura monolítica modular reduce coste y complejidad
- base de datos relacional encaja con entidades simples y reglas claras
- un único sistema centralizado reduce errores por consolidación manual
- roles simples y pantallas básicas facilitan formación y soporte
- despliegue único reduce esfuerzo operativo

## Consideraciones de implantación
- comenzar con carga inicial de centros, actividades, instrumentos y usuarios
- pilotar en un subconjunto de centros
- recoger incidencias de uso real antes de extender
- preparar soporte básico y guía breve de uso
