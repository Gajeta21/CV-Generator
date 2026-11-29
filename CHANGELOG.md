# Changelog

Todos los cambios relevantes del Generador de CV Inteligente se registran aquí.

## [2026-11-29] — Versión pública limpia

### Añadido

- Asistente de 10 pasos con validación junto al campo y autoguardado en el navegador.
- 8 plantillas con miniaturas locales, orden y visibilidad de secciones personalizables.
- Varios CV por navegador, duplicado, renombrado, eliminación y deshacer durante la sesión.
- Datos de contacto ampliados: LinkedIn, sitio web, disponibilidad y correo de referencia.
- Publicaciones académicas, portafolio creativo y perfil de liderazgo ejecutivo.
- Foto comprimida localmente y avatar SVG sin servicios externos.
- Impresión A4 en la misma pestaña y exportación Markdown/DOC.
- Análisis ATS local con puntuación orientativa y comparación de palabras clave.
- Interfaz en español o inglés, sin traducir el contenido escrito por el usuario.
- Instalación como PWA con funcionamiento offline.
- `LICENSE` (MIT) y este changelog.

### Cambiado

- Documentación unificada: 8 plantillas, uso real del asistente y privacidad local-first.
- Los datos guardados en el formato anterior se migran automáticamente sin sobrescribirlos antes de confirmar.

### Corregido

- Inyección de HTML en datos importados y en la fecha de nacimiento.
- Pérdida silenciosa de datos por fotos grandes o versiones desconocidas del esquema.
- Error intermitente al cambiar rápido de plantilla y carrera entre carga de plantilla y navegación.
- Márgenes de impresión, restauración de la vista previa y página en blanco con Ctrl+P.
- Accesibilidad de teclado, etiquetas y anuncios para lectores de pantalla.
- Diseño en móvil y desbordamiento en las plantillas Minimalista y Doble Columna.
- Recuperación de respaldos guardados con el formato anterior.
