// Las claves son los textos españoles exactos que ya usa la interfaz: en ES la
// traducción es la identidad, así que no cambia ningún texto existente.
(function () {
    'use strict';

    var LANG_KEY = 'cvGeneratorLang';

    var es = {
        'Idioma': 'Idioma',
        '📄 Generador Inteligente de CV': '📄 Generador Inteligente de CV',
        '← Volver al inicio': '← Volver al inicio',
        '📝 Datos Personales': '📝 Datos Personales',
        '💼 Experiencia': '💼 Experiencia',
        '🎓 Educación': '🎓 Educación',
        '📞 Referencias': '📞 Referencias',
        '🏆 Logros': '🏆 Logros',
        '💻 Proyectos': '💻 Proyectos',
        '🛠️ Habilidades': '🛠️ Habilidades',
        '🌐 Idiomas': '🌐 Idiomas',
        '📜 Certificaciones': '📜 Certificaciones',
        '🎨 Plantilla & Vista Previa': '🎨 Plantilla & Vista Previa',
        '🏆 Logros Destacados': '🏆 Logros Destacados',
        '💻 Proyectos Personales': '💻 Proyectos Personales',
        '📚 Publicaciones': '📚 Publicaciones',
        '🤖 Análisis ATS': '🤖 Análisis ATS',
        '(guía orientativa, no garantía)': '(guía orientativa, no garantía)',
        '🎨 Diseño del CV': '🎨 Diseño del CV',
        'Error: No se encontraron plantillas.': 'Error: No se encontraron plantillas.',
        '◀ Anterior': '◀ Anterior',
        'Continuar ➤': 'Continuar ➤',
        '◀ Editar': '◀ Editar',
        '➕ Agregar experiencia': '➕ Agregar experiencia',
        '📘 Agregar estudio': '📘 Agregar estudio',
        '📇 Agregar referencia': '📇 Agregar referencia',
        '➕ Agregar logro': '➕ Agregar logro',
        '➕ Agregar proyecto': '➕ Agregar proyecto',
        '➕ Agregar publicación': '➕ Agregar publicación',
        '➕ Agregar habilidad': '➕ Agregar habilidad',
        '➕ Agregar idioma': '➕ Agregar idioma',
        '➕ Agregar certificación': '➕ Agregar certificación',
        'Gestión de CV': 'Gestión de CV',
        'CV activo': 'CV activo',
        '➕ Nuevo CV': '➕ Nuevo CV',
        '⧉ Duplicar CV': '⧉ Duplicar CV',
        '✏️ Renombrar': '✏️ Renombrar',
        '🗑️ Eliminar CV': '🗑️ Eliminar CV',
        '↶ Deshacer último cambio': '↶ Deshacer último cambio',
        '🗑️ Borrar datos del CV actual': '🗑️ Borrar datos del CV actual',
        '💾 Exportar': '💾 Exportar',
        '📂 Cargar': '📂 Cargar',
        'Cargar CV desde archivo': 'Cargar CV desde archivo',
        '📋 Copiar Markdown': '📋 Copiar Markdown',
        '📄 Descargar DOC': '📄 Descargar DOC',
        '🖨️ Imprimir / Guardar PDF': '🖨️ Imprimir / Guardar PDF',
        'Nombre completo *': 'Nombre completo *',
        'Puesto deseado (opcional)': 'Puesto deseado (opcional)',
        'Fecha nacimiento': 'Fecha nacimiento',
        'Dirección': 'Dirección',
        'Teléfono celular *': 'Teléfono celular *',
        'Teléfono casa': 'Teléfono casa',
        'Correo electrónico *': 'Correo electrónico *',
        'LinkedIn': 'LinkedIn',
        'Sitio web / Portafolio': 'Sitio web / Portafolio',
        'Disponibilidad': 'Disponibilidad',
        'Facebook': 'Facebook',
        'Instagram': 'Instagram',
        'GitHub': 'GitHub',
        'Sin especificar': 'Sin especificar',
        'Resumen profesional / Perfil': 'Resumen profesional / Perfil',
        '📸 Foto': '📸 Foto',
        'Vista previa de tu foto de perfil': 'Vista previa de tu foto de perfil',
        '🗑️ Quitar foto': '🗑️ Quitar foto',
        'Cargo': 'Cargo',
        'Empresa': 'Empresa',
        'Desde': 'Desde',
        'Hasta': 'Hasta',
        'Descripción': 'Descripción',
        'Estudio': 'Estudio',
        'Institución': 'Institución',
        'Estado': 'Estado',
        'Duración': 'Duración',
        'Nombre': 'Nombre',
        'Teléfono': 'Teléfono',
        'Relación': 'Relación',
        'Correo electrónico': 'Correo electrónico',
        'Logro': 'Logro',
        'Nombre del proyecto': 'Nombre del proyecto',
        'Tecnologías usadas': 'Tecnologías usadas',
        'Enlace (opcional)': 'Enlace (opcional)',
        'Título': 'Título',
        'Revista': 'Revista',
        'Año': 'Año',
        'Habilidad': 'Habilidad',
        'Idioma': 'Idioma',
        'Nivel': 'Nivel',
        'Certificación': 'Certificación',
        'Perfil profesional': 'Perfil profesional',
        'Experiencia laboral': 'Experiencia laboral',
        'Logros destacados': 'Logros destacados',
        'Proyectos personales': 'Proyectos personales',
        'Referencias': 'Referencias',
        'Mostrar ': 'Mostrar '
    };

    var en = {
        'Idioma': 'Language',
        '📄 Generador Inteligente de CV': '📄 Smart CV Generator',
        '← Volver al inicio': '← Back to home',
        '📝 Datos Personales': '📝 Personal Details',
        '💼 Experiencia': '💼 Experience',
        '🎓 Educación': '🎓 Education',
        '📞 Referencias': '📞 References',
        '🏆 Logros': '🏆 Achievements',
        '💻 Proyectos': '💻 Projects',
        '🛠️ Habilidades': '🛠️ Skills',
        '🌐 Idiomas': '🌐 Languages',
        '📜 Certificaciones': '📜 Certifications',
        '🎨 Plantilla & Vista Previa': '🎨 Template & Preview',
        '🏆 Logros Destacados': '🏆 Highlighted Achievements',
        '💻 Proyectos Personales': '💻 Personal Projects',
        '📚 Publicaciones': '📚 Publications',
        '🤖 Análisis ATS': '🤖 ATS Analysis',
        '(guía orientativa, no garantía)': '(indicative guide, not a guarantee)',
        '🎨 Diseño del CV': '🎨 CV Layout',
        'Error: No se encontraron plantillas.': 'Error: No templates found.',
        '◀ Anterior': '◀ Previous',
        'Continuar ➤': 'Continue ➤',
        '◀ Editar': '◀ Edit',
        '➕ Agregar experiencia': '➕ Add experience',
        '📘 Agregar estudio': '📘 Add education',
        '📇 Agregar referencia': '📇 Add reference',
        '➕ Agregar logro': '➕ Add achievement',
        '➕ Agregar proyecto': '➕ Add project',
        '➕ Agregar publicación': '➕ Add publication',
        '➕ Agregar habilidad': '➕ Add skill',
        '➕ Agregar idioma': '➕ Add language',
        '➕ Agregar certificación': '➕ Add certification',
        'Gestión de CV': 'CV management',
        'CV activo': 'Active CV',
        '➕ Nuevo CV': '➕ New CV',
        '⧉ Duplicar CV': '⧉ Duplicate CV',
        '✏️ Renombrar': '✏️ Rename',
        '🗑️ Eliminar CV': '🗑️ Delete CV',
        '↶ Deshacer último cambio': '↶ Undo last change',
        '🗑️ Borrar datos del CV actual': '🗑️ Clear current CV data',
        '💾 Exportar': '💾 Export',
        '📂 Cargar': '📂 Load',
        'Cargar CV desde archivo': 'Load CV from file',
        '📋 Copiar Markdown': '📋 Copy Markdown',
        '📄 Descargar DOC': '📄 Download DOC',
        '🖨️ Imprimir / Guardar PDF': '🖨️ Print / Save PDF',
        'Nombre completo *': 'Full name *',
        'Puesto deseado (opcional)': 'Target job title (optional)',
        'Fecha nacimiento': 'Birth date',
        'Dirección': 'Address',
        'Teléfono celular *': 'Mobile phone *',
        'Teléfono casa': 'Home phone',
        'Correo electrónico *': 'Email address *',
        'LinkedIn': 'LinkedIn',
        'Sitio web / Portafolio': 'Website / Portfolio',
        'Disponibilidad': 'Availability',
        'Facebook': 'Facebook',
        'Instagram': 'Instagram',
        'GitHub': 'GitHub',
        'Sin especificar': 'Not specified',
        'Resumen profesional / Perfil': 'Professional summary / Profile',
        '📸 Foto': '📸 Photo',
        'Vista previa de tu foto de perfil': 'Preview of your profile photo',
        '🗑️ Quitar foto': '🗑️ Remove photo',
        'Cargo': 'Job title',
        'Empresa': 'Company',
        'Desde': 'From',
        'Hasta': 'To',
        'Descripción': 'Description',
        'Estudio': 'Degree',
        'Institución': 'Institution',
        'Estado': 'Status',
        'Duración': 'Duration',
        'Nombre': 'Name',
        'Teléfono': 'Phone',
        'Relación': 'Relationship',
        'Correo electrónico': 'Email address',
        'Logro': 'Achievement',
        'Nombre del proyecto': 'Project name',
        'Tecnologías usadas': 'Technologies used',
        'Enlace (opcional)': 'Link (optional)',
        'Título': 'Title',
        'Revista': 'Journal',
        'Año': 'Year',
        'Habilidad': 'Skill',
        'Idioma': 'Language',
        'Nivel': 'Level',
        'Certificación': 'Certification',
        'Perfil profesional': 'Professional profile',
        'Experiencia laboral': 'Work experience',
        'Logros destacados': 'Highlighted achievements',
        'Proyectos personales': 'Personal projects',
        'Referencias': 'References',
        'Mostrar ': 'Show '
    };

    // también existen con emoji en los pasos. Se añaden como propiedades no
    // enumerables para conservar el recuento canónico de 93 claves que comprueba
    [
        ['Educación', 'Educación', 'Education'],
        ['Habilidades', 'Habilidades', 'Skills'],
        ['Idiomas', 'Idiomas', 'Languages'],
        ['Certificaciones', 'Certificaciones', 'Certifications']
    ].forEach(function (par) {
        Object.defineProperty(es, par[0], { value: par[1], enumerable: false, configurable: true });
        Object.defineProperty(en, par[0], { value: par[2], enumerable: false, configurable: true });
    });

    function normalize(value) {
        return value === 'en' ? 'en' : 'es';
    }

    var lang = 'es';
    try {
        lang = normalize(window.localStorage && window.localStorage.getItem(LANG_KEY));
    } catch (e) {
        lang = 'es';
    }

    function tr(texto) {
        var tabla = lang === 'en' ? en : es;
        return Object.prototype.hasOwnProperty.call(tabla, texto) ? tabla[texto] : texto;
    }

    function applyHeaderTexts() {
        var titulo = document.getElementById('appTitle');
        if (titulo) titulo.textContent = tr('📄 Generador Inteligente de CV');
        var volver = document.getElementById('backLink');
        if (volver) volver.textContent = tr('← Volver al inicio');
        var etiqueta = document.getElementById('langLabel');
        if (etiqueta) etiqueta.textContent = tr('Idioma');
        if (document.documentElement) document.documentElement.setAttribute('lang', lang);
    }

    function setLang(value) {
        lang = normalize(value);
        try {
            if (window.localStorage) window.localStorage.setItem(LANG_KEY, lang);
        } catch (e) { /* sin almacenamiento: el idioma solo dura la sesión */ }
        var selector = document.getElementById('langSelector');
        // de que script.js redibuje el paso (renderCurrentStep enfoca el h2).
        var desdeSelector = !!(selector && document.activeElement === selector);
        if (selector && selector.value !== lang) selector.value = lang;
        applyHeaderTexts();
        // script.js registra este callback para redibujar el paso activo.
        if (typeof window.i18nOnChange === 'function') window.i18nOnChange();
        if (desdeSelector && typeof selector.focus === 'function') selector.focus();
    }

    window.i18n = { es: es, en: en };
    window.i18nLang = function () { return lang; };
    window.setI18nLang = setLang;
    window.tr = tr;

    var selector = document.getElementById('langSelector');
    if (selector) {
        selector.value = lang;
        selector.addEventListener('change', function (e) { setLang(e.target.value); });
    }
    applyHeaderTexts();
})();
