# 📄 Generador de CV Inteligente

Generador de currículums con interfaz paso a paso, 8 plantillas profesionales, autoguardado local, importación/exportación de datos y exportación a PDF mediante la impresión del navegador. Es una aplicación estática: no tiene backend, no necesita build ni dependencias y funciona sin conexión.

> 🔗 **Repositorio:** [Gajeta21/CV-Generator](https://github.com/Gajeta21/CV-Generator)  
> 🖥️ **Demo en vivo:** [GitHub Pages](https://gajeta21.github.io/CV-Generator/)

---

## ✨ Características

- **Asistente de 10 pasos**: datos personales, experiencia, educación, referencias, logros, proyectos, habilidades, idiomas, certificaciones y vista previa.
- **8 plantillas**: Clásico, Moderno, Minimalista, Ejecutivo, Creativo, Académico, ATS Optimizado y Doble Columna, cada una con miniatura local en el selector.
- **Datos de contacto ampliados**: LinkedIn, sitio web, disponibilidad laboral y correo en referencias.
- **Publicaciones académicas** en la plantilla Académica, editables dentro del paso de Proyectos.
- **Orden y visibilidad personalizables**: botones ↑/↓ para elementos y un panel «Diseño del CV» para reordenar u ocultar secciones.
- **Varios CV en el navegador**: crear, duplicar, renombrar, eliminar y deshacer acciones durante la sesión.
- **Autoguardado** en `localStorage` cada 3 segundos y al cerrar, con aviso y botón «Exportar» si el guardado falla.
- **Foto segura**: JPG o PNG de hasta 10 MB, redimensionada antes de guardarse; avatar por defecto generado en SVG local.
- **Validación junto al campo** y foco en el primer error.
- **Indicador de completitud** con pesos reales por sección.
- **Importar/exportar** en JSON con validación de tipos y longitudes.
- **Impresión A4 en la misma pestaña**, sin ventanas emergentes.
- **Análisis ATS local**: puntuación orientativa y comparación de palabras clave con una oferta pegada, sin peticiones de red.
- **Accesible**: etiquetas asociadas, navegación por teclado, foco gestionado y avisos accesibles.
- **Español o inglés**: selector ES/EN; el contenido que escribas nunca se traduce.
- **Markdown y DOC**: copiar el CV como Markdown o descargarlo como `.doc`.
- **Instalable como PWA**: funciona sin conexión cuando se sirve por `http(s)`.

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

1. Abre `index.html` y pulsa **«Comenzar ahora →»**.
2. Rellena los pasos. Solo son obligatorios nombre, correo y teléfono celular; en cada lista basta el campo principal si añades un elemento.
3. Revisa el indicador de completitud. El 100 % requiere al menos una cifra en la experiencia o en los logros.
4. En el último paso elige plantilla, ajusta el panel «Diseño del CV» y consulta el análisis ATS.
5. Pulsa **«🖨️ Imprimir / Guardar PDF»** y elige «Guardar como PDF». Si pulsas Ctrl+P en los primeros pasos verás un aviso en lugar de una página en blanco.

Los botones «💾 Exportar», «📂 Cargar» y «🗑️ Borrar datos del CV actual» están en el primer y último paso.

---

## 💾 Datos y privacidad

- Los datos se guardan **solo en tu navegador**, en `localStorage` bajo `cvGeneratorData`. No hay backend, cuentas ni sincronización.
- No se usan servicios de terceros: el avatar es un SVG local y la aplicación no hace peticiones de red.
- Los enlaces solo se vuelven clicables si empiezan por `http://` o `https://`; el contenido importado se trata como texto.
- **Exportar** descarga un JSON con el CV activo. **Cargar** acepta ese JSON y formatos antiguos, validando los datos antes de reemplazarlos.
- «Deshacer último cambio» recupera borrados y eliminaciones mientras la pestaña siga abierta (hasta 10 acciones).
- Si `localStorage` está lleno o bloqueado, los datos en memoria siguen intactos y puedes exportarlos.

---

## ⚠️ Limitaciones

- La impresión A4 se ha verificado en navegadores Chromium; no se ha comprobado en Firefox.
- No hay respaldo automático fuera del navegador: exporta el JSON para llevar tus CV a otro dispositivo.
- El PDF depende del diálogo de impresión del navegador.
- El análisis ATS es orientativo, no representa la nota de un sistema real.
- La plantilla ATS Optimizado no incluye foto, iconos, fecha de nacimiento ni dirección.
- En Doble Columna el orden de secciones se respeta dentro de cada columna; ocultar «Educación» también oculta «Publicaciones».
- Algunos textos informativos (placeholders, avisos y panel ATS) permanecen en español al cambiar la interfaz a inglés.
- El service worker usa caché con versión manual: si cambias archivos precacheados, actualiza `CACHE_VERSION` en `sw.js`.

---

## 🛠️ Contribuir

El proyecto usa HTML, CSS y JavaScript puro, sin framework ni dependencias en tiempo de ejecución. Para proponer cambios, abre un issue o envía un pull request describiendo el problema y la solución.

Licencia: **MIT** (ver `LICENSE`). Historial de cambios: `CHANGELOG.md`.
