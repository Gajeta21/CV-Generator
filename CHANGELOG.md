# Changelog

Todos los cambios relevantes del Generador de CV Inteligente se registran aquí.

## [2026-11-29] — Portabilidad, tarjeta de contacto y QR local

### Añadido

- Botón para exportar todos los CV en un único JSON con la colección completa y el nombre de cada currículum, además de la exportación del CV activo que ya existía.
- Importación con dos modos explícitos: **reemplazar** la colección actual o **fusionarla**. La fusión conserva los CV existentes, añade los importados con identificadores nuevos y renombra con un sufijo los que tengan el mismo nombre; nada se sobrescribe sin confirmación. La validación de tipos y longitudes sigue aplicando en ambos modos.
- Descarga de una tarjeta de contacto `.vcf` con nombre, teléfono, correo, dirección, LinkedIn y web, creada localmente como archivo estándar legible por aplicaciones de contactos.
- Generación y descarga en SVG de un código QR con los datos de contacto o la URL del portafolio. El código se crea en el navegador, sin librerías ni servicios externos.

### Cambiado

- El último paso incorpora un panel para compartir la tarjeta y el QR, sin añadir pasos al asistente (siguen siendo 10).
- Las opciones de portabilidad mantienen el esquema v2 de los datos guardados, sin cambios incompatibles.

## [2026-11-29] — Carta de presentación, secciones propias y registro de postulaciones

### Añadido

- Carta de presentación con dos plantillas estáticas («Formal» y «Corta»), rellenas con los datos del CV y totalmente editables. Se guarda por CV, se imprime en A4 y se puede copiar como Markdown o descargar como `.doc`. La composición usa frases fijas y datos del CV: el texto lo escribe el usuario, sin generación automática ni servicios externos, y no modifica los datos del currículum.
- Secciones personalizadas: crear, renombrar, borrar, reordenar y ocultar secciones propias con título y elementos. Aparecen en las 8 plantillas, respetan el orden y la visibilidad y se omiten cuando están vacías.
- Registro de postulaciones por CV con empresa, puesto, fecha, estado (Enviada, Entrevista, Rechazada o Aceptada), enlace y notas; filtro por estado y contadores.
- Comparador de dos CV: completitud, habilidades, idiomas, plantilla usada y número de postulaciones lado a lado, con las diferencias resaltadas.

### Cambiado

- El último paso reúne ahora, sin añadir pasos al asistente (siguen siendo 10), paneles para la carta, las secciones propias, las postulaciones y la comparación, junto a la vista previa, el diseño y el análisis ATS.
- Los datos nuevos se guardan dentro de cada CV en el esquema v2; los CV y archivos anteriores se migran de forma aditiva, sin perder la información existente.

## [2026-11-29] — Personalización visual y mejoras de uso

### Añadido

- Panel de personalización visual en el último paso, aplicable a las 8 plantillas: color de acento (paleta corta o valor hexadecimal), tipografía, densidad, forma de la foto y papel A4 o Carta, con contador de páginas orientativo.
- Preferencias visuales guardadas junto a cada CV en el esquema v2, sin añadir pasos al asistente (siguen siendo 10).
- Modo oscuro del editor, con la preferencia guardada en el navegador; el PDF sigue imprimiéndose sobre papel claro.
- Atajos de teclado: `Alt` + `1`…`Alt` + `0` para ir a los pasos 1-10, `Alt` + `E` para exportar y `Alt` + `G` para guardar; se ignoran mientras se escribe en un campo.
- Botón «Cargar ejemplo» en el primer paso, con confirmación y opción de deshacer.
- Interfaz en español, inglés, francés y portugués; el contenido que escribas no se traduce.

### Cambiado

- La impresión admite papel A4 o Carta.
- El selector de idioma y el control de tema están en la cabecera del editor.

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
