# 📄 Generador de CV Inteligente

Generador de currículums con interfaz paso a paso, 8 plantillas profesionales, panel de personalización visual, autoguardado local, importación/exportación de datos, tarjeta de contacto y código QR, y exportación a PDF mediante la impresión del navegador. Es una aplicación estática: no tiene backend, no necesita build ni dependencias y funciona sin conexión.

> 🔗 **Repositorio:** [Gajeta21/CV-Generator](https://github.com/Gajeta21/CV-Generator)  
> 🖥️ **Demo en vivo:** [GitHub Pages](https://gajeta21.github.io/CV-Generator/)

---

## ✨ Características

- **Asistente de 10 pasos**: datos personales, experiencia, educación, referencias, logros, proyectos, habilidades, idiomas, certificaciones y vista previa.
- **8 plantillas**: Clásico, Moderno, Minimalista, Ejecutivo, Creativo, Académico, ATS Optimizado y Doble Columna, cada una con miniatura local en el selector.
- **Datos de contacto ampliados**: LinkedIn, sitio web, disponibilidad laboral y correo en referencias.
- **Publicaciones académicas** en la plantilla Académica, editables dentro del paso de Proyectos.
- **Orden y visibilidad personalizables**: botones ↑/↓ para elementos y un panel «Diseño del CV» para reordenar u ocultar secciones.
- **Panel de personalización visual**: color de acento (paleta corta o valor hexadecimal), tipografía, densidad y forma de la foto en las 8 plantillas, con elección de papel A4 o Carta y contador de páginas orientativo. Las preferencias se guardan con cada CV.
- **Varios CV en el navegador**: crear, duplicar, renombrar, eliminar y deshacer acciones durante la sesión.
- **Autoguardado** en `localStorage` cada 3 segundos y al cerrar, con aviso y botón «Exportar» si el guardado falla.
- **Foto segura**: JPG o PNG de hasta 10 MB, redimensionada antes de guardarse; avatar por defecto generado en SVG local.
- **Validación junto al campo** y foco en el primer error.
- **Indicador de completitud** con pesos reales por sección.
- **Portabilidad**: exporta el CV activo o todos tus CV de una vez en JSON, e importa eligiendo entre reemplazar tu colección o fusionarla, con validación de tipos y longitudes.
- **Tarjeta de contacto `.vcf`**: descarga nombre, teléfono, correo, dirección, LinkedIn y web en un archivo estándar que puedes abrir en cualquier app de contactos.
- **Código QR local**: genera y descarga en SVG un QR con tus datos de contacto o la URL de tu portafolio, creado en tu navegador sin servicios externos.
- **Impresión en A4 o Carta en la misma pestaña**, sin ventanas emergentes.
- **Análisis ATS local**: puntuación orientativa y comparación de palabras clave con una oferta pegada, sin peticiones de red.
- **Accesible**: etiquetas asociadas, navegación por teclado, foco gestionado y avisos accesibles.
- **Atajos de teclado**: `Alt` + `1`…`Alt` + `0` para saltar entre pasos, `Alt` + `E` para exportar y `Alt` + `G` para guardar; no se activan mientras escribes en un campo.
- **Modo oscuro del editor**: alterna la apariencia de la interfaz y guarda la preferencia en el navegador. El PDF siempre se imprime sobre papel claro.
- **«Cargar ejemplo»**: rellena un CV ficticio en el primer paso, con confirmación y opción de deshacer.
- **Español, inglés, francés o portugués**: selector ES/EN/FR/PT; el contenido que escribas nunca se traduce.
- **Markdown y DOC**: copiar el CV como Markdown o descargarlo como `.doc`.
- **Instalable como PWA**: funciona sin conexión cuando se sirve por `http(s)`.
- **Carta de presentación**: dos plantillas estáticas («Formal» y «Corta») rellenas con tus datos y editables, con impresión en A4, copia en Markdown y descarga en DOC. El texto se compone con frases fijas y tus propios datos: tú lo editas, sin generación automática ni servicios externos.
- **Secciones personalizadas**: crea, renombra, borra, reordena y oculta secciones tuyas con título y elementos, visibles en las 8 plantillas.
- **Registro de postulaciones**: por CV, con empresa, puesto, fecha, estado, enlace y notas, filtro por estado y contadores.
- **Comparador de dos CV**: completitud, habilidades, idiomas, plantilla usada y número de postulaciones lado a lado, con las diferencias resaltadas.

---

## 🚀 Instalación

No hay build ni dependencias. Para usar la app basta con abrir los archivos.

**Opción A — abrir directamente:** abre `index.html` con doble clic. La aplicación funciona con `file://`.

**Opción B — servir localmente:**

```bash
git clone https://github.com/Gajeta21/CV-Generator.git
cd CV-Generator
python -m http.server 8000
```

Después visita `http://localhost:8000/`. Necesitas Python 3.

---

## ✍️ Uso

1. Abre `index.html` y pulsa **«Comenzar ahora →»**. Si prefieres partir de un ejemplo, pulsa **«Cargar ejemplo»** en el primer paso: se rellenará un CV ficticio que puedes revertir con «Deshacer último cambio».
2. Rellena los pasos. Solo son obligatorios nombre, correo y teléfono celular; en cada lista basta el campo principal si añades un elemento.
3. Revisa el indicador de completitud. El 100 % requiere al menos una cifra en la experiencia o en los logros.
4. En el último paso elige plantilla, ajusta el panel «Diseño del CV» y consulta el análisis ATS.
5. En ese mismo paso, usa el panel de personalización para cambiar el color de acento, la tipografía, la densidad, la forma de la foto y el tamaño de papel (A4 o Carta). El contador de páginas es orientativo y se actualiza mientras editas.
6. Pulsa **«🖨️ Imprimir / Guardar PDF»** y elige «Guardar como PDF». Si pulsas Ctrl+P en los primeros pasos verás un aviso en lugar de una página en blanco.

Los botones «💾 Exportar», «📂 Cargar» y «🗑️ Borrar datos del CV actual» están en el primer y último paso. «Exportar» guarda el CV activo; «Exportar todos» descarga un único JSON con toda tu colección. Al «Cargar» un archivo puedes elegir **reemplazar** (sustituye tus CV actuales) o **fusionar** (conserva los tuyos y añade los importados, renombrando los que se llamen igual). En la cabecera del editor puedes alternar el tema claro/oscuro y elegir el idioma de la interfaz (español, inglés, francés o portugués).

### 🧰 Herramientas del último paso

En el paso 9, junto a «Vista previa» y «Análisis ATS», tienes estas herramientas. Ninguna añade pasos al asistente: siguen siendo 10.

- **Carta de presentación**: elige la plantilla «Formal» (tres párrafos) o «Corta» (un párrafo). Se rellena con tu nombre, tu puesto, la empresa de tu primera experiencia y tus datos de contacto; después puedes editar libremente destinatario, ciudad, fecha y cuerpo. La carta se guarda con cada CV y se conserva al recargar. Impresión en A4 en la misma pestaña, copia como Markdown y descarga como `.doc`. La composición usa frases fijas y tus propios datos: nadie redacta el texto por ti, no hay generación automática y nada se envía a servicios externos. Editar la carta no cambia los datos del CV.
- **Secciones propias**: en el panel «Diseño del CV» puedes crear secciones con un título y sus elementos, por ejemplo «Voluntariado» o «Idiomas de señas». Renómbralas, bórralas, añade o quita elementos y colócalas donde quieras con los botones ↑/↓ entre las secciones habituales. Aparecen en las 8 plantillas; ocultar una sección la retira de la vista previa y del PDF, y volver a mostrarla recupera su contenido. Las secciones sin título o sin elementos no se muestran.
- **Registro de postulaciones**: anota a qué oferta enviaste cada CV, con empresa, puesto, fecha, estado (Enviada, Entrevista, Rechazada o Aceptada), enlace y notas de hasta 500 caracteres. Puedes crear, editar y borrar entradas, filtrar por estado y ver contadores. Todo se guarda dentro de su CV, así que al cambiar de CV solo ves sus postulaciones. Los enlaces solo se vuelven clicables si empiezan por `http://` o `https://`.
- **Comparador de dos CV**: selecciona dos de tus CV y compara lado a lado completitud, habilidades, idiomas, plantilla usada y número de postulaciones. Las diferencias se marcan en negrita. Es una comparación de tus propios datos, sin recomendaciones automáticas ni peticiones de red.
- **Compartir contacto**: en el panel «Compartir» puedes descargar una tarjeta `.vcf` con tus datos y generar un QR con la información de contacto o la URL de tu portafolio. Puedes editar el texto que codificará el QR antes de descargarlo como SVG. Todo se crea localmente: nada se envía a servicios externos.

### ⌨️ Atajos de teclado

| Atajo | Acción |
|---|---|
| `Alt` + `1` … `Alt` + `0` | Ir al paso 1 … paso 10 |
| `Alt` + `E` | Exportar el CV activo |
| `Alt` + `G` | Guardar ahora |

Los atajos no se activan mientras escribes en un campo de texto o en un desplegable, para no interferir con lo que teclees.

---

## 💾 Datos y privacidad

- Los datos se guardan **solo en tu navegador**, en `localStorage` bajo `cvGeneratorData` con esquema v2. No hay backend, cuentas ni sincronización.
- No se usan servicios de terceros: el avatar es un SVG local y la aplicación no hace peticiones de red.
- Los enlaces solo se vuelven clicables si empiezan por `http://` o `https://`; el contenido importado se trata como texto.
- **Exportar** descarga un JSON con el CV activo y **Exportar todos** descarga un JSON con la colección completa, incluidos los nombres de cada CV. **Cargar** acepta esos JSON y formatos antiguos, validando los datos antes de usarlos.
- Al importar puedes **reemplazar** tu colección o **fusionarla**. La fusión conserva tus CV, añade los importados con identificadores nuevos y renombra con un sufijo los que tengan el mismo nombre; nada se sobrescribe sin confirmación.
- La tarjeta `.vcf` y el QR se generan en tu navegador con los datos que ya tienes. No se suben archivos ni se consulta ningún servicio para crearlos.
- «Deshacer último cambio» recupera borrados, eliminaciones y la carga de ejemplo mientras la pestaña siga abierta (hasta 10 acciones).
- Las preferencias de color, tipografía, densidad, forma de foto y papel se guardan junto a cada CV; el tema del editor y el idioma elegido se conservan en el navegador.
- La carta de presentación, las secciones propias y el registro de postulaciones se guardan dentro de cada CV, en el esquema v2. Al importar un archivo antiguo que no las contenga, se inicializan vacías sin borrar tus CV ni las secciones habituales.
- Si `localStorage` está lleno o bloqueado, los datos en memoria siguen intactos y puedes exportarlos.

---

## ⚠️ Limitaciones

- La impresión en A4 y Carta se ha verificado en navegadores Chromium; no se ha comprobado en Firefox.
- El contador de páginas es solo una estimación: puede variar según el navegador y nunca impide imprimir.
- El modo oscuro afecta únicamente al editor; el documento impreso mantiene el fondo claro.
- No hay respaldo automático fuera del navegador: exporta el JSON para llevar tus CV a otro dispositivo.
- El PDF depende del diálogo de impresión del navegador.
- El análisis ATS es orientativo, no representa la nota de un sistema real.
- La plantilla ATS Optimizado no incluye foto, iconos, fecha de nacimiento ni dirección.
- En Doble Columna el orden de secciones se respeta dentro de cada columna; ocultar «Educación» también oculta «Publicaciones».
- Algunos textos informativos (placeholders, avisos y panel ATS) permanecen en español al cambiar el idioma de la interfaz.
- La carta de presentación no redacta por ti: parte de frases fijas y datos del CV que después editas. Un texto muy largo puede ocupar más de una página.
- Las secciones propias admiten solo texto: no aceptan HTML.
- El registro de postulaciones y el comparador son herramientas locales y orientativas: no envían correos ni consultan portales de empleo.
- El QR admite hasta **271 bytes UTF-8** de texto (tus datos de contacto o la URL de tu portafolio). Los acentos y emojis ocupan más de un byte, así que con ellos caben menos caracteres; si superas el límite, no se genera el QR y queda vacío. Para llevarte el CV completo usa la exportación JSON.
- La tarjeta `.vcf` incluye los campos de contacto del CV activo; los cambios posteriores en la app no actualizan un archivo ya descargado.
- El service worker usa caché con versión manual: si cambias archivos precacheados, actualiza `CACHE_VERSION` en `sw.js`.

---

## 🛠️ Contribuir

El proyecto usa HTML, CSS y JavaScript puro, sin framework ni dependencias en tiempo de ejecución. Para proponer cambios, abre un issue o envía un pull request describiendo el problema y la solución.

Licencia: **MIT** (ver `LICENSE`). Historial de cambios: `CHANGELOG.md`.
