// ==================== 1. FUNCIONES AUXILIARES GLOBALES ====================
window.escapeHtml = s => !s ? '' : String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[m]));
window.safeUrl = url => {
    if (typeof url !== 'string') return '';
    const value = url.trim();
    return /^https?:\/\/\S+$/i.test(value) ? window.escapeHtml(value) : '';
};
window.formatDate = d => { const s = d ? String(d) : ''; return s ? window.escapeHtml(s.split('-').reverse().join('/')) : ''; };

// que evalúan script.js sin i18n.js siguen viendo los textos españoles originales.
if (typeof window.tr !== 'function') window.tr = texto => texto;
if (typeof window.i18nLang !== 'function') window.i18nLang = () => 'es';

window.renderNameAndTitle = (personal, template) => {
    const name = window.escapeHtml(personal.fullName);
    const jobTitle = personal.jobTitle ? `<div style="font-size:1.1rem; color:#4a5568; margin-top:0.25rem;">${window.escapeHtml(personal.jobTitle)}</div>` : '';
    if (template === 'minimal') {
        return `<h1 style="margin:0;">${name}</h1>${jobTitle}`;
    } else {
        return `<h1 style="margin:0 0 0.2rem;">${name}</h1>${jobTitle}`;
    }
};

window.renderSocialLinks = (tpl, p) => {
    const plain = [p.facebook && `Facebook: ${window.escapeHtml(p.facebook)}`, p.instagram && `Instagram: ${window.escapeHtml(p.instagram)}`, p.github && `GitHub: ${window.escapeHtml(p.github)}`];
    const links = [['LinkedIn', p.linkedin], ['Web', p.website]].map(([label, value]) => {
        const url = window.safeUrl(value);
        return url && `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}: ${url}</a>`;
    });
    const items = [...plain, ...links].filter(Boolean);
    const label = ['minimal', 'ats', 'double'].includes(tpl) ? 'Redes sociales: ' : '';
    return items.length ? `<div>${label}${items.join(' | ')}</div>` : '';
};

const AVAILABILITY_OPTIONS = ['', 'Presencial', 'Remoto', 'Híbrido', 'Disponible para reubicación'];
function normalizeAvailability(value){
    if (typeof value !== 'string') return '';
    const v = value.slice(0, 100).trim(); // recortar antes de comparar: nunca cabeceras largas en A4
    return AVAILABILITY_OPTIONS.includes(v) ? v : '';
}
window.normalizeAvailability = normalizeAvailability;

window.renderAvailability = personal => {
    const value = typeof personal?.availability === 'string' ? personal.availability.trim() : '';
    return value ? `<div>Disponibilidad: ${window.escapeHtml(value)}</div>` : '';
};

window.photoAlt = fullName => {
    const nombre = String(fullName || '').trim();
    return nombre ? `Foto de ${window.escapeHtml(nombre)}` : 'Foto de perfil';
};

window.renderWorkExperiences = arr => {
    const items = arr.filter(w => w.jobTitle || w.company);
    if (!items.length) return '';
    return items.map(w => `<div><strong>${window.escapeHtml(w.jobTitle)}</strong> en ${window.escapeHtml(w.company)} (${window.escapeHtml(w.startDate)} - ${window.escapeHtml(w.endDate)})<br><span>${window.escapeHtml(w.description)}</span></div><br>`).join('');
};

window.renderEducation = arr => {
    const items = arr.filter(e => e.study);
    if (!items.length) return '';
    return items.map(e => `<div><strong>${window.escapeHtml(e.study)}</strong> - ${window.escapeHtml(e.institution)} (${window.escapeHtml(e.periodStart)}/${window.escapeHtml(e.periodEnd)}) - ${window.escapeHtml(e.status)} | Duración: ${window.escapeHtml(e.duration)}<br><span>${window.escapeHtml(e.description)}</span></div><br>`).join('');
};

window.renderSkills = s => s?.length ? `<ul>${s.map(v => `<li>${window.escapeHtml(v)}</li>`).join('')}</ul>` : '';
window.renderLanguages = l => l?.length ? `<ul>${l.map(l => `<li><strong>${window.escapeHtml(l.name)}</strong> (${window.escapeHtml(l.level)})</li>`).join('')}</ul>` : '';
window.renderCertifications = c => c?.length ? `<ul>${c.map(c => { const url = window.safeUrl(c.url); return `<li><strong>${window.escapeHtml(c.name)}</strong> - ${window.escapeHtml(c.institution)} (${window.escapeHtml(c.date)})${url ? ` - <a href="${url}" target="_blank" rel="noopener noreferrer">Ver credencial</a>` : ''}</li>`; }).join('')}</ul>` : '';
window.renderReferences = (tpl, refs) => {
    const items = refs.filter(r => r.name);
    if (!items.length) return '';
    return items.map(r => {
        const email = typeof r.email === 'string' && r.email.trim() ? ` | Correo: ${window.escapeHtml(r.email)}` : '';
        return tpl === 'minimal' ? `<div>${window.escapeHtml(r.name)} - ${window.escapeHtml(r.relation)} | Teléfono: ${window.escapeHtml(r.phone)}${email}</div>` : `<div>${window.escapeHtml(r.name)} - ${window.escapeHtml(r.relation)} | 📞 ${window.escapeHtml(r.phone)}${email}</div>`;
    }).join('');
};
window.renderAchievements = arr => arr?.length ? `<ul>${arr.map(a => `<li>${window.escapeHtml(a)}</li>`).join('')}</ul>` : '';
window.renderProjects = arr => arr?.length ? arr.map(p => { const url = window.safeUrl(p.url); return `<div style="margin-bottom:1rem;"><strong>${window.escapeHtml(p.name)}</strong><br>${window.escapeHtml(p.description)}<br>Tecnologías: ${window.escapeHtml(p.technologies)}${url ? ` <a href="${url}" target="_blank" rel="noopener noreferrer">(Enlace)</a>` : ''}</div>`; }).join('') : '';
window.renderPublications = arr => {
    const items = Array.isArray(arr) ? arr.filter(p => p && typeof p === 'object' && String(p.title || '').trim()) : [];
    if (!items.length) return '';
    return items.map(p => {
        const url = window.safeUrl(p.url);
        return `<div style="margin-bottom:0.75rem;"><strong>${window.escapeHtml(p.title)}</strong> - ${window.escapeHtml(p.journal)} (${window.escapeHtml(p.year)})${url ? ` - <a href="${url}" target="_blank" rel="noopener noreferrer">Ver publicación</a>` : ''}</div>`;
    }).join('');
};
window.renderPortfolioProjects = arr => {
    const items = Array.isArray(arr) ? arr.filter(p => p && typeof p === 'object' && (String(p.name || '').trim() || String(p.description || '').trim())) : [];
    if (!items.length) return '';
    return items.map(p => {
        const url = window.safeUrl(p.url);
        const link = url ? `<a href="${url}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:0.4rem;background:#d4af37;color:#1e3a2a;padding:0.35rem 0.9rem;border-radius:40px;text-decoration:none;font-weight:bold;">Ver proyecto</a>` : '';
        return `<div style="margin-bottom:1.2rem;"><strong style="color:#2c5530;font-size:1.05rem;">${window.escapeHtml(p.name)}</strong><br>${window.escapeHtml(p.description)}${p.technologies ? `<br>Tecnologías: ${window.escapeHtml(p.technologies)}` : ''}${link}</div>`;
    }).join('');
};
// ==================== 2. VALIDACIONES ====================
function isValidPhone(p) { return !p || /^\+?[0-9\s\-]{6,15}$/.test(p.replace(/[\s\-]/g, '')); }
function isValidYearPeriod(v) { return !v.trim() || /^[a-zA-Z0-9\-\sáéíóúüñÑ]+$/.test(v.trim()); }
function isEndDateAfterStart(s, e) {
    if (!s || !e || e.toLowerCase() === 'actualidad') return true;
    const sY = (s.match(/\b(19|20)\d{2}\b/) || [])[0], eY = (e.match(/\b(19|20)\d{2}\b/) || [])[0];
    return !sY || !eY || parseInt(eY) >= parseInt(sY);
}
window.isValidPhone = isValidPhone;
window.isEndDateAfterStart = isEndDateAfterStart;
function clearFieldError(el){
    if(!el || typeof el.removeAttribute !== 'function') return;
    el.removeAttribute('aria-invalid');
    let span = el.nextElementSibling;
    while(span && span.classList?.contains('field-error')){
        const next = span.nextElementSibling;
        span.remove();
        span = next;
    }
    refreshValidationSummary();
}
function refreshValidationSummary(){
    const summary = document.getElementById('validationSummary');
    if(!summary || !stepContent) return;
    const count = stepContent.querySelectorAll('.field-error').length;
    if(!count) summary.remove();
    else summary.textContent = `Revisa ${count} campo${count===1?'':'s'} marcado${count===1?'':'s'}`;
}
function clearFieldErrors(){
    if(!stepContent) return;
    stepContent.querySelectorAll('.field-error').forEach(el=>el.remove());
    stepContent.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
    const summary = document.getElementById('validationSummary');
    if(summary) summary.remove();
}
function showFieldError(el, message){
    if(!el) return;
    el.setAttribute('aria-invalid','true');
    const span = document.createElement('span');
    span.className = 'field-error';
    span.setAttribute('aria-live','polite');
    span.textContent = message;
    el.insertAdjacentElement('afterend', span);
}
function showValidationSummary(count){
    if(!stepContent) return;
    const summary = document.createElement('div');
    summary.id = 'validationSummary';
    summary.className = 'validation-summary';
    summary.setAttribute('role','status');
    summary.textContent = `Revisa ${count} campo${count===1?'':'s'} marcado${count===1?'':'s'}`;
    stepContent.insertBefore(summary, stepContent.firstChild);
}
const VALIDATED_LIST_STEPS = { 1:'work', 2:'edu', 3:'ref', 5:'projects', 7:'languages', 8:'certifications' };
const PRIMARY_FIELDS = { work:['jobTitle','company'], edu:['study'], ref:['name'], projects:['name'], languages:['name'], certifications:['name'] };
const PRIMARY_MESSAGES = { work:'Indica el cargo o la empresa.', edu:'Indica el estudio.', ref:'Indica el nombre de la referencia.', projects:'Indica el nombre del proyecto.', languages:'Indica el idioma.', certifications:'Indica la certificación.' };
function isDynamicItemEmpty(item, cfg){
    if(!item || typeof item !== 'object') return true;
    return cfg.fields.every(f=>{
        const v = item[f.name] ?? '';
        const def = cfg.defaultItem?.[f.name] ?? '';
        return String(v).trim() === '' || v === def;
    });
}
function validateCurrentStep(){
    clearFieldErrors();
    const errors = [];
    const add = (el, msg) => { if(el) errors.push({ el, msg }); };

    if(currentStep === 0){
        const p = cvData.personal, el = id => document.getElementById(id), val = id => String(p[id] ?? '').trim();
        if(!val('fullName')) add(el('fullName'), 'El nombre completo es obligatorio.');
        if(!val('email') || !val('email').includes('@')) add(el('email'), 'Introduce un correo electrónico válido.');
        if(!val('mobilePhone')) add(el('mobilePhone'), 'El teléfono celular es obligatorio.');
        else if(!isValidPhone(val('mobilePhone'))) add(el('mobilePhone'), 'El teléfono celular no es válido.');
        if(val('homePhone') && !isValidPhone(val('homePhone'))) add(el('homePhone'), 'El teléfono de casa no es válido.');
    } else {
        const key = VALIDATED_LIST_STEPS[currentStep];
        if(key){
            const cfg = listConfigs[key], container = document.getElementById(`${key}Container`);
            cfg.array().forEach((item, idx) => {
                if(isDynamicItemEmpty(item, cfg)) return;
                const control = f => container ? container.querySelector(`[data-idx="${idx}"][data-field="${f}"]`) : null;
                const value = f => String(item[f] ?? '').trim();
                const label = f => cfg.fields.find(x => x.name === f)?.label || f;

                if(!PRIMARY_FIELDS[key].some(f => value(f))) add(control(PRIMARY_FIELDS[key][0]), PRIMARY_MESSAGES[key]);
                ['startDate','endDate','periodStart','periodEnd'].forEach(f=>{
                    const v = item[f] || '';
                    if(!isValidYearPeriod(v)) add(control(f), `"${label(f)}" tiene caracteres no permitidos.`);
                });
                if(value('endDate') && value('startDate') && !isEndDateAfterStart(item.startDate, item.endDate)) add(control('endDate'), `Fin (${item.endDate}) no puede ser anterior a inicio (${item.startDate}).`);
                if(value('periodEnd') && value('periodStart') && !isEndDateAfterStart(item.periodStart, item.periodEnd)) add(control('periodEnd'), `Fin (${item.periodEnd}) no puede ser anterior a inicio (${item.periodStart}).`);
                if(value('phone') && !isValidPhone(item.phone)) add(control('phone'), `Teléfono "${item.phone}" no válido.`);
                if(value('email') && !value('email').includes('@')) add(control('email'), `Correo electrónico "${item.email}" no válido.`);
            });
        }
    }

    if(errors.length){
        errors.forEach(({el, msg}) => showFieldError(el, msg));
        showValidationSummary(errors.length);
        errors[0].el.focus();
        return false;
    }
    return true;
}

// ==================== 2b. FOTO: VALIDACIÓN Y REDIMENSIONADO ====================
const PHOTO_MAX_SIDE = 900;
const PHOTO_JPEG_QUALITY = 0.82;
const PHOTO_MAX_BYTES = 10 * 1024 * 1024;
const PHOTO_ALLOWED_TYPES = ['image/jpeg', 'image/png'];
// Avatar por defecto: SVG local (data URL), sin servicios externos ni red.
window.defaultAvatarUrl = (fullName, color) => {
    const words = String(fullName || '').trim().split(/\s+/).filter(Boolean).slice(0, 2);
    const letters = words.map(w => Array.from(w).find(c => /\p{L}/u.test(c)) || '').join('').toUpperCase().slice(0, 2) || 'CV';
    const initials = window.escapeHtml(letters);
    const hex = String(color || '').replace(/^#/, '');
    const bg = /^[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(hex) ? hex : '3b82f6';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><circle cx="64" cy="64" r="64" fill="#${bg}"/><text x="64" y="64" fill="#ffffff" font-family="Arial, sans-serif" font-size="48" font-weight="bold" text-anchor="middle" dominant-baseline="central">${initials}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
function resizePhotoForCV(file, done){
    if(!PHOTO_ALLOWED_TYPES.includes(file?.type)){ alert('❌ Formato de imagen no válido. Usa un archivo JPG o PNG.'); return false; }
    if(file.size > PHOTO_MAX_BYTES){ alert('❌ La imagen supera el tamaño máximo de 10 MB.'); return false; }
    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            const scale = Math.min(1, PHOTO_MAX_SIDE / Math.max(img.width, img.height, 1));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff'; // PNG con transparencia → JPEG sobre fondo blanco (el fondo del CV)
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            done(canvas.toDataURL('image/jpeg', PHOTO_JPEG_QUALITY));
        };
        img.onerror = () => alert('❌ No se pudo leer la imagen.');
        img.src = ev.target.result;
    };
    reader.onerror = () => alert('❌ No se pudo leer el archivo.');
    reader.readAsDataURL(file);
    return true;
}

// ==================== 3. ESTADO GLOBAL ====================
const CV_SECTION_IDS = ['profile','work','education','achievements','projects','skills','languages','certifications','references'];
const CV_SECTION_LABELS = {
    profile: 'Perfil profesional', work: 'Experiencia laboral', education: 'Educación',
    achievements: 'Logros destacados', projects: 'Proyectos personales', skills: 'Habilidades',
    languages: 'Idiomas', certifications: 'Certificaciones', references: 'Referencias'
};
window.cvSectionIds = CV_SECTION_IDS.slice();

// desconocidos/duplicados y se añaden al final los que falten.
function normalizeSectionOrder(value){
    const valid = Array.isArray(value) ? value.filter((id,i,arr)=>CV_SECTION_IDS.includes(id) && arr.indexOf(id)===i) : [];
    CV_SECTION_IDS.forEach(id=>{ if(!valid.includes(id)) valid.push(id); });
    return valid;
}
function normalizeHiddenSections(value){
    return Array.isArray(value) ? value.filter((id,i,arr)=>CV_SECTION_IDS.includes(id) && arr.indexOf(id)===i) : [];
}
// en el orden efectivo; las vacías siguen siendo filtradas por cada plantilla.
window.getCvSectionOrder = data => {
    const hidden = normalizeHiddenSections(data?.hiddenSections);
    return normalizeSectionOrder(data?.sectionOrder).filter(id => !hidden.includes(id));
};
window.renderCvSections = (data, htmlById) => window.getCvSectionOrder(data).map(id => htmlById[id] || '').join('');

let cvData = {
    personal: { fullName: '', jobTitle: '', birthDate: '', address: '', mobilePhone: '', homePhone: '', email: '', linkedin: '', website: '', availability: '', facebook: '', instagram: '', github: '', photoDataURL: '', profileSummary: '' },
    workExperiences: [], educationList: [], references: [], achievements: [], projects: [], publications: [], skills: [], languages: [], certifications: [],
    sectionOrder: CV_SECTION_IDS.slice(), hiddenSections: []
};

// ==================== 4. CONFIGURACIÓN DE LISTAS DINÁMICAS (con placeholders en español) ====================
const listConfigs = {
    work: {
        array: () => cvData.workExperiences,
        defaultItem: { jobTitle:'', company:'', startDate:'', endDate:'', description:'' },
        minItems: 1,
        emptyMsg: 'Debe tener al menos una experiencia',
        fields: [
            { name: 'jobTitle', label: 'Cargo', type: 'text', placeholder: 'Ej: Desarrollador Frontend' },
            { name: 'company', label: 'Empresa', type: 'text', placeholder: 'Ej: Google, Microsoft' },
            { name: 'startDate', label: 'Desde', type: 'text', placeholder: 'Ej: Ene 2020' },
            { name: 'endDate', label: 'Hasta', type: 'text', placeholder: 'Ej: Actualidad' },
            { name: 'description', label: 'Descripción', type: 'textarea', placeholder: 'Describe tus responsabilidades y logros...', fullWidth: true }
        ],
        gridCols: '1fr 1fr'
    },
    edu: {
        array: () => cvData.educationList,
        defaultItem: { study:'', institution:'', periodStart:'', periodEnd:'', status:'finalizado', duration:'', description:'' },
        minItems: 1,
        emptyMsg: 'Debe tener al menos un estudio',
        fields: [
            { name: 'study', label: 'Estudio', type: 'text', placeholder: 'Ej: Ingeniería Informática' },
            { name: 'institution', label: 'Institución', type: 'text', placeholder: 'Ej: Universidad de Buenos Aires' },
            { name: 'periodStart', label: 'Desde', type: 'text', placeholder: 'Ej: 2020' },
            { name: 'periodEnd', label: 'Hasta', type: 'text', placeholder: 'Ej: 2024' },
            { name: 'status', label: 'Estado', type: 'select', options: ['finalizado', 'en curso'] },
            { name: 'duration', label: 'Duración', type: 'text', placeholder: 'Ej: 200 horas / 6 meses' },
            { name: 'description', label: 'Descripción', type: 'textarea', placeholder: 'Logros, materias...', fullWidth: true }
        ],
        gridCols: '1fr 1fr'
    },
    ref: {
        array: () => cvData.references,
        defaultItem: { name:'', phone:'', relation:'', email:'' },
        minItems: 0,
        fields: [
            { name: 'name', label: 'Nombre', type: 'text', placeholder: 'Ej: Juan Pérez' },
            { name: 'phone', label: 'Teléfono', type: 'tel', placeholder: 'Ej: +123456789' },
            { name: 'relation', label: 'Relación', type: 'text', placeholder: 'Ej: Ex jefe, compañero' },
            { name: 'email', label: 'Correo electrónico', type: 'email', placeholder: 'Ej: juan@ejemplo.com' }
        ],
        gridCols: '1fr 1fr 1fr'
    },
    achievements: {
        array: () => cvData.achievements,
        defaultItem: '',
        minItems: 0,
        fields: [{ name: 'value', label: 'Logro', type: 'text', placeholder: 'Ej: Aumenté ventas en un 30%' }],
        gridCols: '1fr'
    },
    projects: {
        array: () => cvData.projects,
        defaultItem: { name:'', description:'', technologies:'', url:'' },
        minItems: 0,
        fields: [
            { name: 'name', label: 'Nombre del proyecto', type: 'text', placeholder: 'Ej: Mi App' },
            { name: 'description', label: 'Descripción', type: 'textarea', placeholder: '¿Qué problema resuelve?' },
            { name: 'technologies', label: 'Tecnologías usadas', type: 'text', placeholder: 'Ej: JavaScript, React, Node.js' },
            { name: 'url', label: 'Enlace (opcional)', type: 'text', placeholder: 'https://...' }
        ],
        gridCols: '1fr 1fr'
    },
    publications: {
        array: () => cvData.publications,
        defaultItem: { title:'', journal:'', year:'', url:'' },
        minItems: 0,
        fields: [
            { name: 'title', label: 'Título', type: 'text', placeholder: 'Ej: Un nuevo enfoque para...' },
            { name: 'journal', label: 'Revista', type: 'text', placeholder: 'Ej: Journal of Computer Science' },
            { name: 'year', label: 'Año', type: 'text', placeholder: 'Ej: 2024' },
            { name: 'url', label: 'Enlace (opcional)', type: 'text', placeholder: 'https://...' }
        ],
        gridCols: '1fr 1fr'
    },
    skills: {
        array: () => cvData.skills,
        defaultItem: '',
        minItems: 0,
        fields: [{ name: 'value', label: 'Habilidad', type: 'text', placeholder: 'Ej: Python, SQL, Liderazgo' }],
        gridCols: '1fr'
    },
    languages: {
        array: () => cvData.languages,
        defaultItem: { name:'', level:'Intermedio (B1)' },
        minItems: 0,
        fields: [
            { name: 'name', label: 'Idioma', type: 'text', placeholder: 'Ej: Inglés' },
            { name: 'level', label: 'Nivel', type: 'select', options: ['Básico (A1)','Básico (A2)','Intermedio (B1)','Intermedio (B2)','Avanzado (C1)','Avanzado (C2)','Nativo'] }
        ],
        gridCols: '1fr 1fr'
    },
    certifications: {
        array: () => cvData.certifications,
        defaultItem: { name:'', institution:'', date:'', url:'' },
        minItems: 0,
        fields: [
            { name: 'name', label: 'Certificación', type: 'text', placeholder: 'Ej: AWS Certified' },
            { name: 'institution', label: 'Institución', type: 'text', placeholder: 'Ej: Amazon' },
            { name: 'date', label: 'Fecha', type: 'text', placeholder: 'Ej: 2023' },
            { name: 'url', label: 'Enlace (opcional)', type: 'text', placeholder: 'https://...' }
        ],
        gridCols: '1fr 1fr'
    }
};
const ITEM_MOVE_LABELS = { work:'experiencia', edu:'estudio', ref:'referencia', achievements:'logro', projects:'proyecto', publications:'publicación', skills:'habilidad', languages:'idioma', certifications:'certificación' };
cvData.workExperiences.push({ ...listConfigs.work.defaultItem });
cvData.educationList.push({ ...listConfigs.edu.defaultItem });

const STORAGE_KEY = 'cvGeneratorData';
const SCHEMA_VERSION = 2;
const MAX_SNAPSHOTS = 10;
function clampStep(value){ return Number.isInteger(value) && value >= 0 && value < 10 ? value : 0; }
function createEmptyCvData(){
    return {
        personal: { fullName: '', jobTitle: '', birthDate: '', address: '', mobilePhone: '', homePhone: '', email: '', linkedin: '', website: '', availability: '', facebook: '', instagram: '', github: '', photoDataURL: '', profileSummary: '' },
        workExperiences: [{ ...listConfigs.work.defaultItem }],
        educationList: [{ ...listConfigs.edu.defaultItem }],
        references: [], achievements: [], projects: [], publications: [], skills: [], languages: [], certifications: [],
        sectionOrder: CV_SECTION_IDS.slice(), hiddenSections: []
    };
}

(function() {
    const KEY = STORAGE_KEY;
    const SAVE_OK = '💾 Guardado automático';
    const SAVE_ERROR = '💾 No se pudo guardar. Exporta tus datos antes de cerrar.';
    let last = null, hideTimer = null, saveBlocked = false, stepInicial = 0, cvStore = null;
    const undoStack = [];

    function show(message, isError) {
        let el = document.getElementById('autoSaveIndicator');
        const estado = isError ? 'error' : 'ok';
        const sinCambios = el && el.dataset.estado === estado && el.dataset.mensaje === message;
        if(!el){ el = Object.assign(document.createElement('div'),{id:'autoSaveIndicator'}); el.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#10b981;color:white;padding:8px 16px;border-radius:40px;font-size:0.8rem;opacity:0;transition:opacity 0.3s;pointer-events:none;z-index:1000;'; document.body.appendChild(el); }
        if(hideTimer){ clearTimeout(hideTimer); hideTimer = null; }
        if(!sinCambios){
            el.textContent = message; // reescribirlo borraría el botón "Exportar" del aviso de error
            el.dataset.estado = estado;
            el.dataset.mensaje = message;
            // El aviso de error es la única vía de rescate: debe anunciarse a lectores de pantalla.
            if(typeof el.setAttribute === 'function'){
                el.setAttribute('role', isError ? 'alert' : 'status');
                el.setAttribute('aria-live', isError ? 'assertive' : 'polite');
            }
            el.style.background = isError ? '#dc2626' : '#10b981';
            if(isError){
                // El aviso permanece visible y ofrece la exportación desde cualquier paso.
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.textContent = 'Exportar';
                btn.style.cssText = 'margin-left:10px;padding:4px 10px;font-size:0.8rem;pointer-events:auto;';
                btn.addEventListener('click', exportData);
                el.appendChild(btn);
            }
        }
        el.style.opacity = '1';
        el.style.pointerEvents = isError ? 'auto' : 'none';
        if(!isError) hideTimer = setTimeout(()=>el.style.opacity='0',1500);
    }
    function makeId(){ return 'cv_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2,8); }
    function cleanName(value, fallback){
        const name = typeof value === 'string' ? value.trim().slice(0,60) : '';
        return name || fallback;
    }
    function migrate(target = cvData){ // aditiva: nunca elimina ni sobrescribe valores existentes
        if(!target.personal || typeof target.personal !== 'object') target.personal = {};
        if(!target.workExperiences?.length) target.workExperiences = [{ ...listConfigs.work.defaultItem }];
        if(!target.educationList?.length) target.educationList = [{ ...listConfigs.edu.defaultItem }];
        if(!target.achievements) target.achievements = [];
        if(!target.projects) target.projects = [];
        if(!target.publications) target.publications = [];
        ['skills','languages','certifications'].forEach(k=>{ if(!target[k]) target[k]=[]; });
        if(target.personal.profileSummary===undefined) target.personal.profileSummary='';
        if(target.personal.jobTitle===undefined) target.personal.jobTitle='';
        if(target.personal.photoDataURL===undefined) target.personal.photoDataURL='';
        ['linkedin','website','availability'].forEach(k=>{ if(target.personal[k]===undefined) target.personal[k]=''; });
        target.personal.availability = normalizeAvailability(target.personal.availability);
        if(Array.isArray(target.references)) target.references.forEach(r=>{ if(r && typeof r === 'object' && r.email===undefined) r.email=''; });
        target.sectionOrder = normalizeSectionOrder(target.sectionOrder);
        target.hiddenSections = normalizeHiddenSections(target.hiddenSections);
    }
    window.migrateCvData = () => migrate(cvData);

    // S1: `raw` son siempre los datos del CV; `meta` aporta nombre/paso/fecha del entry v2.
    function makeEntry(raw, fallbackName, meta){
        // Detectar ese envoltorio y usar solo el CV interior; nombre y paso se toman del
        // contenedor (meta) para no perder la navegación del store v2.
        if(raw && typeof raw === 'object' && !raw.personal && raw.data && typeof raw.data === 'object'
            && !Array.isArray(raw.data) && raw.data.personal && typeof raw.data.personal === 'object'){
            raw = raw.data;
        }
        const data = JSON.parse(JSON.stringify(raw && typeof raw === 'object' ? raw : {}));
        delete data.schemaVersion;
        delete data.data;
        migrate(data);
        const updatedAt = meta?.updatedAt ?? raw?.updatedAt;
        return {
            name: cleanName(meta?.name ?? raw?.name, fallbackName),
            data,
            currentStep: clampStep(meta?.currentStep ?? raw?.currentStep),
            updatedAt: typeof updatedAt === 'string' ? updatedAt : new Date().toISOString()
        };
    }
    function freshStore(){
        const id = makeId();
        return { schemaVersion: SCHEMA_VERSION, activeId: id, cvs: { [id]: { name:'Mi CV', data: createEmptyCvData(), currentStep:0, updatedAt:new Date().toISOString() } } };
    }
    // Migra en memoria: el valor anterior solo se sustituye cuando setItem termina bien.
    function normalizeStore(raw){
        if(!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
        if(raw.schemaVersion === SCHEMA_VERSION && raw.cvs && typeof raw.cvs === 'object' && !Array.isArray(raw.cvs)){
            const cvs = {};
            Object.keys(raw.cvs).forEach(id => {
                const entry = raw.cvs[id];
                if(entry && typeof entry === 'object' && entry.data && typeof entry.data === 'object' && !Array.isArray(entry.data)){
                    // S1: el entry es el contenedor; makeEntry debe recibir SOLO entry.data.
                    cvs[id] = makeEntry(entry.data, 'Mi CV', entry);
                }
            });
            if(!Object.keys(cvs).length) return freshStore();
            const activeId = Object.prototype.hasOwnProperty.call(cvs, raw.activeId) ? raw.activeId : Object.keys(cvs)[0];
            return { schemaVersion: SCHEMA_VERSION, activeId, cvs };
        }
        if(raw.schemaVersion === undefined || raw.schemaVersion === 1){
            const id = makeId();
            const name = cleanName(raw.personal?.fullName, 'Mi CV');
            return { schemaVersion: SCHEMA_VERSION, activeId: id, cvs: { [id]: makeEntry(raw, name) } };
        }
        return null; // versión desconocida: no se interpreta ni se sobrescribe
    }

    function syncActiveCv(){
        const entry = cvStore && cvStore.cvs[cvStore.activeId];
        if(!entry) return;
        entry.data = cvData;
        entry.currentStep = clampStep(currentStep);
        entry.updatedAt = new Date().toISOString();
    }
    function storePayload(conTimestamps){
        const payload = { schemaVersion: SCHEMA_VERSION, activeId: cvStore.activeId, cvs: {} };
        Object.keys(cvStore.cvs).forEach(id => {
            const e = cvStore.cvs[id];
            payload.cvs[id] = { name: e.name, data: e.data, currentStep: e.currentStep };
            if(conTimestamps) payload.cvs[id].updatedAt = e.updatedAt;
        });
        return payload;
    }
    function signature(){ syncActiveCv(); return JSON.stringify(storePayload(false)); }

    function save(){
        // Versión desconocida: no se sobrescribe el dato guardado, pero se mantiene
        // el aviso con "Exportar" para que las ediciones de la sesión se puedan rescatar.
        if(saveBlocked){ last = signature(); show(SAVE_ERROR, true); return; }
        try {
            syncActiveCv();
            localStorage.setItem(KEY, JSON.stringify(storePayload(true)));
            last = signature(); // sin updatedAt: el autoguardado no escribe cada 3 s sin cambios reales
            show(SAVE_OK, false);
        } catch(e){
            show(SAVE_ERROR, true); // los datos siguen intactos en memoria
        }
    }
    function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch(e){ return null; } }

    // undoStack (memoria de la sesión); se conserva la firma por compatibilidad API.
    function pushSnapshot(){ /* intencionalmente vacío: los snapshots no se persisten */ }
    function registerUndo(label, restore){
        if(undoStack.length >= 10) undoStack.shift();
        undoStack.push({ label, restore });
        if(typeof updateUndoButton === 'function') updateUndoButton();
    }
    function undoLast(){ const action = undoStack.pop(); if(typeof updateUndoButton === 'function') updateUndoButton(); return action; }

    const saved = load();
    if(saved && typeof saved === 'object' && !Array.isArray(saved)){
        if(saved.schemaVersion !== undefined && saved.schemaVersion !== 1 && saved.schemaVersion !== SCHEMA_VERSION){
            saveBlocked = true;
            alert('⚠️ Los datos guardados tienen una versión desconocida. No se sobrescribirán.');
            show(SAVE_ERROR, true); // aviso persistente con "Exportar" desde la detección
            cvStore = freshStore();
        } else {
            cvStore = normalizeStore(saved) || freshStore();
        }
    } else cvStore = freshStore();
    cvData = cvStore.cvs[cvStore.activeId].data;
    stepInicial = cvStore.cvs[cvStore.activeId].currentStep;

    setInterval(()=>{ if(signature() !== last) save(); },3000);
    window.addEventListener('beforeunload', ()=>save());
    window.forceSave = save;
    window.cvStoreApi = {
        getStore: () => cvStore,
        getInitialStep: () => stepInicial,
        save, sync: syncActiveCv, makeId, cleanName, pushSnapshot,
        normalizeStore, makeEntry,
        normalizeData: data => { migrate(data); return data; },
        emptyData: createEmptyCvData,
        registerUndo, undoLast,
        getUndoCount: () => undoStack.length,
        getUndoLabel: () => undoStack.length ? undoStack[undoStack.length-1].label : '',
        MAX_SNAPSHOTS, SCHEMA_VERSION
    };
})();

// ==================== 6. INDICADOR DE COMPLETITUD ====================
(function(){
    const SCORES = { personal:20, profile:10, work:25, education:15, skills:12, languages:8, projects:5, certifications:5 };
    const hasText = v => typeof v === 'string' && v.trim().length > 0;
    const longText = v => typeof v === 'string' && v.trim().length > 20;
    const hasNumber = v => /\d/.test(String(v ?? ''));
    const validList = (v, valid) => Array.isArray(v) ? v.filter(valid) : [];
    const getPersonal = () => (cvData.personal && typeof cvData.personal === 'object') ? cvData.personal : {};

    // el estado global; los tests comprueban que ambas copias no divergen.
    function calculateCompletion(data){
        const p = (data && data.personal && typeof data.personal === 'object') ? data.personal : {};
        let total = 0;

        // Datos personales (20): nombre 7, email 7, teléfono celular 6.
        let ps = 0;
        if(hasText(p.fullName)) ps += 7;
        if(hasText(p.email) && p.email.includes('@')) ps += 7;
        if(hasText(p.mobilePhone) && isValidPhone(p.mobilePhone)) ps += 6;
        total += Math.min(ps, SCORES.personal);

        // Resumen profesional (10): completo a partir de 20 caracteres.
        const summary = typeof p.profileSummary === 'string' ? p.profileSummary.trim() : '';
        total += summary.length > 20 ? SCORES.profile : summary.length ? 4 : 0;

        // Experiencia (25): entrada válida, fechas, descripción y logro cuantificado.
        const works = validList(data && data.workExperiences, w => w && typeof w === 'object' && (hasText(w.jobTitle) || hasText(w.company)));
        if(works.length){
            let ws = 10;
            if(works.some(w => hasText(w.startDate) && hasText(w.endDate))) ws += 5;
            if(works.some(w => longText(w.description))) ws += 5;
            const quantified = works.some(w => hasNumber(w.description)) ||
                validList(data && data.achievements, a => typeof a === 'string' && hasNumber(a)).length > 0;
            if(quantified) ws += 5;
            total += Math.min(ws, SCORES.work);
        }

        // Educación (15): estudio, institución, fechas y descripción.
        const edus = validList(data && data.educationList, e => e && typeof e === 'object' && hasText(e.study));
        if(edus.length){
            let es = 6;
            if(edus.some(e => hasText(e.institution))) es += 3;
            if(edus.some(e => hasText(e.periodStart) && hasText(e.periodEnd))) es += 3;
            if(edus.some(e => longText(e.description))) es += 3;
            total += Math.min(es, SCORES.education);
        }

        // Habilidades (12): hasta 4 habilidades a 3 puntos.
        total += Math.min(validList(data && data.skills, hasText).length, 4) * 3;

        // Idiomas (8): hasta 4 idiomas a 2 puntos.
        total += Math.min(validList(data && data.languages, l => l && typeof l === 'object' && hasText(l.name)).length, 4) * 2;

        // Proyectos (5): presencia y descripción.
        const projects = validList(data && data.projects, pr => pr && typeof pr === 'object' && hasText(pr.name));
        if(projects.length){
            total += 3;
            if(projects.some(pr => hasText(pr.description))) total += 2;
        }

        // Certificaciones (5): presencia e institución o fecha.
        const certs = validList(data && data.certifications, c => c && typeof c === 'object' && hasText(c.name));
        if(certs.length){
            total += 3;
            if(certs.some(c => hasText(c.institution) || hasText(c.date))) total += 2;
        }

        return Math.max(0, Math.min(100, Math.round(total)));
    }
    window.calculateCompletion = data => calculateCompletion(data || cvData);
    function calc(){ return calculateCompletion(cvData); }

    function update(){
        let el = document.getElementById('completionIndicator');
        if(!el){ el = document.createElement('div'); el.id='completionIndicator'; const h = document.querySelector('.step-header'); if(h){ el.style.cssText='margin-top:0.75rem;background:rgba(255,255,255,0.15);border-radius:40px;padding:0.3rem 0.8rem;display:inline-block;font-size:0.8rem;'; h.appendChild(el); } else { el.style.cssText='position:fixed;bottom:20px;left:20px;background:#1e293b;color:white;border-radius:40px;padding:0.4rem 1rem;font-size:0.8rem;z-index:1000;'; document.body.appendChild(el); } }
        const p = calc();
        const msg = p===100?'🎉 CV listo para revisar':p>=80?'👍 Muy bien, casi listo':p>=50?'📝 Vas por buen camino':p>0?'💪 Completa más datos':'✨ Empieza a llenar tu CV';
        const personal = getPersonal();
        const optional = [];
        if(!hasText(personal.photoDataURL)) optional.push('foto');
        if(!hasText(personal.birthDate)) optional.push('fecha de nacimiento');
        if(!validList(cvData.references, r => r && typeof r === 'object' && hasText(r.name)).length) optional.push('referencias');
        const note = optional.length ? ` · Opcional: ${optional.join(', ')}` : '';
        el.textContent = `📊 Completitud: ${p}% ${msg}${note}`;
        el.style.backgroundColor = p===100?'#10b981':'rgba(255,255,255,0.15)';
    }
    window.refreshCompletion = update;
})();

// ==================== 7. NAVEGACIÓN Y RENDERIZADO PRINCIPAL ====================
let currentStep = clampStep(window.cvStoreApi.getInitialStep()), totalSteps = 10, selectedTemplate = 'classic', loadedTemplates = {};
const completedSteps = new Set();
for(let i=0; i<currentStep; i++) completedSteps.add(i);
const stepIndicator = document.getElementById('stepIndicator'), stepContent = document.getElementById('stepContent');

// Compatibilidad temporal: se acepta el formato antiguo (un único objeto global) al leer,
// pero las plantillas siempre escriben en su propio namespace.
function getTemplateExports(id){
    const all = window.templateExports;
    if(!all) return null;
    const own = all[id];
    if(own && typeof own.render === 'function') return own;
    if(all.id === id && typeof all.render === 'function') return all;
    return null;
}
function loadTemplate(id){
    if(loadedTemplates[id]) return loadedTemplates[id];
    const existing = getTemplateExports(id);
    if(existing){ loadedTemplates[id] = Promise.resolve(existing.render); return loadedTemplates[id]; }

    let resolveRender, rejectLoad;
    const promise = new Promise((resolve, reject) => { resolveRender = resolve; rejectLoad = reject; });
    loadedTemplates[id] = promise; // se guarda antes de inyectar el script: llamadas concurrentes comparten la carga
    promise.catch(() => { delete loadedTemplates[id]; }); // si falla, se permite reintentar

    const s = document.createElement('script');
    s.src = `templates/${id}.js`;
    s.onload = () => {
        const entry = getTemplateExports(id);
        if(entry) resolveRender(entry.render);
        else rejectLoad(new Error(`La plantilla "${id}" no exportó su función de renderizado.`));
    };
    s.onerror = () => rejectLoad(new Error(`No se pudo cargar "templates/${id}.js".`));
    document.head.appendChild(s);
    return promise;
}
function updateIndicator(){
    const steps=['📝 Datos Personales','💼 Experiencia','🎓 Educación','📞 Referencias','🏆 Logros','💻 Proyectos','🛠️ Habilidades','🌐 Idiomas','📜 Certificaciones','🎨 Plantilla & Vista Previa'];
    stepIndicator.innerHTML = steps.map((s,i)=>`<button type="button" class="step-badge ${i===currentStep?'active':''}" data-step="${i}" ${completedSteps.has(i)||i===currentStep?'':'disabled'} ${i===currentStep?'aria-current="step"':''}>${window.tr(s)}</button>`).join('');
}
if(stepIndicator){
    stepIndicator.addEventListener('click', e => {
        const badge = e.target.closest('.step-badge');
        if(badge && !badge.disabled) goToStep(Number(badge.dataset.step));
    });
}
function goToStep(step){
    if(step===currentStep) return;
    if((currentStep===0 && step>0) || (currentStep>=1 && currentStep<=8 && step>currentStep)){
        if(!validateCurrentStep()) return;
    }
    if(step>=0 && step<totalSteps){
        if(step>currentStep) completedSteps.add(currentStep);
        currentStep=step; renderCurrentStep();
    }
}
function renderCurrentStep(){
    const t = window.tr;
    const f = [renderPersonalStep,()=>renderDynamicStep('work',t('💼 Experiencia'),t('➕ Agregar experiencia'),2),()=>renderDynamicStep('edu',t('🎓 Educación'),t('📘 Agregar estudio'),3),()=>renderDynamicStep('ref',t('📞 Referencias'),t('📇 Agregar referencia'),4),()=>renderDynamicStep('achievements',t('🏆 Logros Destacados'),t('➕ Agregar logro'),5),renderProjectsStep,()=>renderDynamicStep('skills',t('🛠️ Habilidades'),t('➕ Agregar habilidad'),7),()=>renderDynamicStep('languages',t('🌐 Idiomas'),t('➕ Agregar idioma'),8),()=>renderDynamicStep('certifications',t('📜 Certificaciones'),t('➕ Agregar certificación'),9),renderPreviewAndTemplateStep];
    f[currentStep](); updateIndicator(); window.refreshCompletion();
    const heading = stepContent.querySelector('h2[tabindex="-1"]');
    if(heading && typeof heading.focus === 'function') heading.focus();
}

// ==================== 8. PASO 0: DATOS PERSONALES (con placeholders en español) ====================
function renderPersonalStep(){
    const p = cvData.personal;
    const fields = [
        { id: 'fullName', label: window.tr('Nombre completo *'), type: 'text', placeholder: 'Ej: Ana García López' },
        { id: 'jobTitle', label: window.tr('Puesto deseado (opcional)'), type: 'text', placeholder: 'Ej: Desarrollador de Software' },
        { id: 'birthDate', label: window.tr('Fecha nacimiento'), type: 'date', placeholder: '' },
        { id: 'address', label: window.tr('Dirección'), type: 'text', placeholder: 'Ej: Calle Falsa 123, Ciudad, País' },
        { id: 'mobilePhone', label: window.tr('Teléfono celular *'), type: 'tel', placeholder: 'Ej: +123456789' },
        { id: 'homePhone', label: window.tr('Teléfono casa'), type: 'tel', placeholder: 'Ej: +123456789' },
        { id: 'email', label: window.tr('Correo electrónico *'), type: 'email', placeholder: 'Ej: usuario@ejemplo.com' },
        { id: 'linkedin', label: window.tr('LinkedIn'), type: 'text', placeholder: 'https://linkedin.com/in/tuusuario' },
        { id: 'website', label: window.tr('Sitio web / Portafolio'), type: 'text', placeholder: 'https://tusitio.com' },
        { id: 'availability', label: window.tr('Disponibilidad'), type: 'select', options: AVAILABILITY_OPTIONS },
        { id: 'facebook', label: window.tr('Facebook'), type: 'text', placeholder: 'https://facebook.com/tuusuario' },
        { id: 'instagram', label: window.tr('Instagram'), type: 'text', placeholder: '@tuusuario' },
        { id: 'github', label: window.tr('GitHub'), type: 'text', placeholder: 'https://github.com/tuusuario' }
    ];
    const fieldsHtml = fields.map(f => {
        if(f.type === 'select'){
            const val = p[f.id] || '';
            const opts = f.options.map(o=>`<option value="${o}" ${val===o?'selected':''}>${o || window.tr('Sin especificar')}</option>`).join('');
            return `
        <div class="form-group">
            <label for="${f.id}">${f.label}</label>
            <select id="${f.id}">${opts}</select>
        </div>`;
        }
        return `
        <div class="form-group">
            <label for="${f.id}">${f.label}</label>
            <input type="${f.type}" id="${f.id}" value="${window.escapeHtml(p[f.id] || '')}" placeholder="${f.placeholder}">
        </div>`;
    }).join('');

    const store = window.cvStoreApi.getStore();
    const cvOptions = Object.keys(store.cvs).map(id => `<option value="${window.escapeHtml(id)}" ${id===store.activeId?'selected':''}>${window.escapeHtml(store.cvs[id].name)}</option>`).join('');
    stepContent.innerHTML = `<h2 style="margin-bottom:1rem;" tabindex="-1">${window.tr('📝 Datos Personales')}</h2><div class="cv-manager" role="group" aria-label="${window.tr('Gestión de CV')}"><div class="cv-manager-row"><div class="form-group cv-select-group"><label for="cvSelector">${window.tr('CV activo')}</label><select id="cvSelector">${cvOptions}</select></div><button type="button" id="newCvBtn" class="secondary">${window.tr('➕ Nuevo CV')}</button><button type="button" id="duplicateCvBtn" class="secondary">${window.tr('⧉ Duplicar CV')}</button><button type="button" id="renameCvBtn" class="secondary">${window.tr('✏️ Renombrar')}</button><button type="button" id="deleteCvBtn" class="danger" style="background:#dc2626;">${window.tr('🗑️ Eliminar CV')}</button><button type="button" id="undoBtn" class="secondary undo-btn" disabled>${window.tr('↶ Deshacer último cambio')}</button><span id="undoStatus" class="visually-hidden" role="status" aria-live="polite" data-undo-status></span></div></div><div style="display:flex;justify-content:space-between;gap:0.8rem;margin-bottom:1.5rem;flex-wrap:wrap;"><button id="resetDataBtn" class="danger" style="background:#dc2626;">${window.tr('🗑️ Borrar datos del CV actual')}</button><div style="display:flex;gap:0.5rem;"><button id="exportDataBtn">${window.tr('💾 Exportar')}</button><label for="importFileInput" class="visually-hidden">${window.tr('📂 Cargar')}</label><button type="button" id="importDataBtn" class="import-btn" aria-label="${window.tr('Cargar CV desde archivo')}">${window.tr('📂 Cargar')}</button><input type="file" id="importFileInput" accept=".json" style="display:none;"></div></div><div class="form-grid">${fieldsHtml}<div class="form-group" style="grid-column:1/-1;"><label for="profileSummary">${window.tr('Resumen profesional / Perfil')}</label><textarea id="profileSummary" rows="3" placeholder="Breve descripción de tu perfil profesional...">${window.escapeHtml(p.profileSummary||'')}</textarea></div><div class="form-group"><label for="photoUpload">${window.tr('📸 Foto')}</label><input type="file" id="photoUpload" accept="image/jpeg,image/png"><img id="photoPreview" class="photo-preview" alt="${window.tr('Vista previa de tu foto de perfil')}" src="${window.escapeHtml(p.photoDataURL||window.defaultAvatarUrl(p.fullName, '3b82f6'))}"><button type="button" id="removePhotoBtn" class="secondary remove-photo-btn">${window.tr('🗑️ Quitar foto')}</button></div></div><div class="nav-buttons"><button class="secondary" disabled>${window.tr('◀ Anterior')}</button><button id="nextStepBtn">${window.tr('Continuar ➤')}</button></div>`;

    fields.forEach(f => {
        document.getElementById(f.id)?.addEventListener('input', e => {
            cvData.personal[f.id] = e.target.value;
            if (!cvData.personal.photoDataURL && f.id === 'fullName') {
                document.getElementById('photoPreview').src = window.defaultAvatarUrl(cvData.personal.fullName, '3b82f6');
            }
            window.refreshCompletion();
        });
    });
    document.getElementById('availability')?.addEventListener('change', e => { cvData.personal.availability = e.target.value; window.refreshCompletion(); });
    document.getElementById('profileSummary')?.addEventListener('input', e => { cvData.personal.profileSummary = e.target.value; window.refreshCompletion(); });
    document.getElementById('photoUpload')?.addEventListener('change', e => {
        const file = e.target.files[0];
        if(!file) return;
        resizePhotoForCV(file, dataURL => {
            cvData.personal.photoDataURL = dataURL;
            const preview = document.getElementById('photoPreview');
            if(preview) preview.src = dataURL;
            window.refreshCompletion();
        });
        e.target.value = '';
    });
    document.getElementById('removePhotoBtn')?.addEventListener('click', () => {
        cvData.personal.photoDataURL = '';
        const input = document.getElementById('photoUpload'); if(input) input.value = '';
        const preview = document.getElementById('photoPreview'); if(preview) preview.src = window.defaultAvatarUrl(cvData.personal.fullName, '3b82f6');
        window.refreshCompletion();
    });
    document.getElementById('resetDataBtn')?.addEventListener('click', resetAllData);
    document.getElementById('exportDataBtn')?.addEventListener('click', exportData);
    document.getElementById('importFileInput')?.addEventListener('change', importData);
    document.getElementById('importDataBtn')?.addEventListener('click',()=>document.getElementById('importFileInput')?.click());
    document.getElementById('cvSelector')?.addEventListener('change', e => switchCv(e.target.value));
    document.getElementById('newCvBtn')?.addEventListener('click', createNewCv);
    document.getElementById('duplicateCvBtn')?.addEventListener('click', duplicateCv);
    document.getElementById('renameCvBtn')?.addEventListener('click', renameCv);
    document.getElementById('deleteCvBtn')?.addEventListener('click', deleteCv);
    document.getElementById('undoBtn')?.addEventListener('click', undoLastChange);
    actualizarBotonDeshacer();
    document.getElementById('nextStepBtn')?.addEventListener('click', () => goToStep(1));
}

// ==================== 9. RENDERIZADO DE LISTAS DINÁMICAS ====================
function renderDynamicStep(key, title, addBtnText, nextStep){
    const cfg = listConfigs[key];
    stepContent.innerHTML = `<h2 style="margin-bottom:1rem;" tabindex="-1">${title}</h2><div id="${key}Container"></div><button id="add${key}Btn" class="add-button">${addBtnText}</button><div class="nav-buttons"><button id="prevBtn" class="secondary">${window.tr('◀ Anterior')}</button><button id="nextBtn">${window.tr('Continuar ➤')}</button></div>`;
    const container = document.getElementById(`${key}Container`);
    const render = ()=>renderDynamicItems(container, key);
    render();
    document.getElementById(`add${key}Btn`).onclick = ()=>{ cfg.array().push(key==='skills' || key==='achievements' ? '' : {...cfg.defaultItem}); render(); window.refreshCompletion(); };
    document.getElementById('prevBtn').onclick = ()=>goToStep(currentStep-1);
    document.getElementById('nextBtn').onclick = ()=>goToStep(nextStep);
}
function renderProjectsStep(){
    stepContent.innerHTML = `<h2 style="margin-bottom:1rem;" tabindex="-1">${window.tr('💻 Proyectos Personales')}</h2>
        <div id="projectsContainer"></div>
        <button id="addprojectsBtn" class="add-button">${window.tr('➕ Agregar proyecto')}</button>
        <h3 style="margin:1.5rem 0 0.75rem;">${window.tr('📚 Publicaciones')}</h3>
        <div id="publicationsContainer"></div>
        <button id="addpublicationsBtn" class="add-button">${window.tr('➕ Agregar publicación')}</button>
        <div class="nav-buttons"><button id="prevBtn" class="secondary">${window.tr('◀ Anterior')}</button><button id="nextBtn">${window.tr('Continuar ➤')}</button></div>`;
    ['projects','publications'].forEach(key=>{
        const cfg = listConfigs[key], container = document.getElementById(`${key}Container`);
        const render = ()=>renderDynamicItems(container, key);
        render();
        document.getElementById(`add${key}Btn`).onclick = ()=>{ cfg.array().push({...cfg.defaultItem}); render(); window.refreshCompletion(); };
    });
    document.getElementById('prevBtn').onclick = ()=>goToStep(4);
    document.getElementById('nextBtn').onclick = ()=>goToStep(6);
}
function renderDynamicItems(container, key){
    const cfg = listConfigs[key], arr = cfg.array();
    container.innerHTML = '';
    clearFieldErrors(); // El resumen vive fuera del contenedor: al redibujar la lista hay que recalcularlo.
    arr.forEach((item,idx)=>{
        const card = document.createElement('div'); card.className = 'card-item';
        let fieldsHtml = `<div class="form-grid" style="grid-template-columns:${cfg.gridCols};">`;
        if(key==='skills' || key==='achievements'){
            const placeholder = key==='skills' ? 'Ej: Python, SQL, Liderazgo' : 'Ej: Aumenté ventas en un 30%';
            const id = `f_${key}_${idx}_value`;
            fieldsHtml += `<div style="grid-column:1/-1;"><label for="${id}">${window.tr(cfg.fields[0].label)}</label><input id="${id}" type="text" data-field="value" data-idx="${idx}" value="${window.escapeHtml(item)}" placeholder="${placeholder}"></div>`;
        } else {
            for(const f of cfg.fields){
                const val = item[f.name]??'';
                const id = `f_${key}_${idx}_${f.name}`;
                if(f.type==='select'){
                    const opts = f.options.map(o=>`<option value="${o}" ${val===o?'selected':''}>${o}</option>`).join('');
                    fieldsHtml += `<div><label for="${id}">${window.tr(f.label)}</label><select id="${id}" data-field="${f.name}" data-idx="${idx}">${opts}</select></div>`;
                } else if(f.type==='textarea'){
                    fieldsHtml += `<div style="grid-column:1/-1;"><label for="${id}">${window.tr(f.label)}</label><textarea id="${id}" data-field="${f.name}" data-idx="${idx}" rows="2" placeholder="${f.placeholder||''}">${window.escapeHtml(val)}</textarea></div>`;
                } else {
                    fieldsHtml += `<div><label for="${id}">${window.tr(f.label)}</label><input id="${id}" type="${f.type||'text'}" data-field="${f.name}" data-idx="${idx}" value="${window.escapeHtml(val)}" placeholder="${f.placeholder||''}"></div>`;
                }
            }
        }
        fieldsHtml += '</div>';
        const itemLabel = ITEM_MOVE_LABELS[key] || 'elemento';
        card.innerHTML = `<div class="card-controls">
            <button type="button" class="move-btn" data-move="up" data-idx="${idx}" aria-label="Subir ${itemLabel} ${idx+1}" ${idx===0?'disabled':''}>↑</button>
            <button type="button" class="move-btn" data-move="down" data-idx="${idx}" aria-label="Bajar ${itemLabel} ${idx+1}" ${idx===arr.length-1?'disabled':''}>↓</button>
            <button type="button" class="remove-btn danger" data-idx="${idx}">🗑</button>
        </div>${fieldsHtml}`;
        container.appendChild(card);
    });
    container.querySelectorAll('input, select, textarea').forEach(el=>{
        el.addEventListener('input',e=>{
            const i = parseInt(e.target.dataset.idx), f = e.target.dataset.field;
            if(isNaN(i)) return;
            if(key==='skills' || key==='achievements') arr[i] = e.target.value;
            else if(f) arr[i][f] = e.target.value;
            if(f==='phone' && e.target.value && !isValidPhone(e.target.value)) e.target.style.borderColor='red';
            else if(['startDate','endDate','periodStart','periodEnd'].includes(f) && e.target.value && !isValidYearPeriod(e.target.value)) e.target.style.borderColor='red';
            else e.target.style.borderColor='';
            window.refreshCompletion();
        });
    });
    container.querySelectorAll('.remove-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{
            const i = parseInt(btn.dataset.idx);
            if(arr.length > cfg.minItems) arr.splice(i,1);
            else if(cfg.emptyMsg) alert(cfg.emptyMsg);
            renderDynamicItems(container, key);
            window.refreshCompletion();
            document.getElementById(`add${key}Btn`)?.focus();
        });
    });
    // (los listeners usan data-idx); el foco sigue al mismo botón en su nueva fila.
    container.querySelectorAll('.move-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{
            const i = parseInt(btn.dataset.idx,10), dir = btn.dataset.move;
            const j = dir==='up' ? i-1 : i+1;
            if(isNaN(i) || j<0 || j>=arr.length) return;
            [arr[i],arr[j]] = [arr[j],arr[i]];
            renderDynamicItems(container, key);
            window.refreshCompletion();
            // Si en la nueva posición el botón queda desactivado (borde de la lista),
            // el foco pasa al botón contrario de esa misma tarjeta.
            const mismo = container.querySelector(`.move-btn[data-move="${dir}"][data-idx="${j}"]`);
            const contrario = container.querySelector(`.move-btn[data-move="${dir==='up'?'down':'up'}"][data-idx="${j}"]`);
            (mismo && !mismo.disabled ? mismo : contrario)?.focus();
        });
    });
}

// ==================== 10. EXPORTAR / IMPORTAR / RESET ====================
const IMPORT_TEXT_LIMIT = 5000;
const IMPORT_PHOTO_LIMIT = 2000000;
const importTextFields = {
    personal: ['fullName','jobTitle','birthDate','address','mobilePhone','homePhone','email','linkedin','website','availability','facebook','instagram','github','photoDataURL','profileSummary'],
    workExperiences: ['jobTitle','company','startDate','endDate','description'],
    educationList: ['study','institution','periodStart','periodEnd','status','duration','description'],
    references: ['name','phone','relation','email'],
    projects: ['name','description','technologies','url'],
    publications: ['title','journal','year','url'],
    languages: ['name','level'],
    certifications: ['name','institution','date','url']
};
const importStringLists = ['achievements','skills'];
const importCollections = [...Object.keys(importTextFields).filter(k=>k!=='personal'), ...importStringLists];
function sanitizeImportText(obj, fields){
    for (const f of fields){
        if (!(f in obj)) continue;
        if (typeof obj[f] !== 'string') return false;
        const limit = f === 'photoDataURL' ? IMPORT_PHOTO_LIMIT : IMPORT_TEXT_LIMIT;
        if (obj[f].length > limit) obj[f] = obj[f].slice(0, limit);
        if (f === 'availability') obj[f] = normalizeAvailability(obj[f]);
    }
    return true;
}
function validateImportData(imp){
    if (!imp || typeof imp !== 'object' || Array.isArray(imp)) return false;
    if (!imp.personal || typeof imp.personal !== 'object' || Array.isArray(imp.personal)) return false;
    if (!Array.isArray(imp.workExperiences) || !Array.isArray(imp.educationList) || !Array.isArray(imp.references)) return false;
    for (const key of importCollections){ if (imp[key] !== undefined && !Array.isArray(imp[key])) return false; }
    if (imp.sectionOrder !== undefined && !Array.isArray(imp.sectionOrder)) return false;
    if (imp.hiddenSections !== undefined && !Array.isArray(imp.hiddenSections)) return false;
    if (!sanitizeImportText(imp.personal, importTextFields.personal)) return false;
    const birthDate = imp.personal.birthDate;
    if (birthDate !== undefined && birthDate !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return false;
    for (const key of Object.keys(importTextFields)){
        if (key === 'personal') continue;
        for (const item of imp[key] || []){
            if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
            if (!sanitizeImportText(item, importTextFields[key])) return false;
        }
    }
    for (const key of importStringLists){
        const list = imp[key] || [];
        for (let i=0; i<list.length; i++){
            if (typeof list[i] !== 'string') return false;
            if (list[i].length > IMPORT_TEXT_LIMIT) list[i] = list[i].slice(0, IMPORT_TEXT_LIMIT);
        }
    }
    return true;
}
const api = window.cvStoreApi;

function exportData(){
    api.sync();
    const store = api.getStore();
    const activo = store.cvs[store.activeId];
    const payload = { schemaVersion: SCHEMA_VERSION, activeId: store.activeId, cvs: { [store.activeId]: JSON.parse(JSON.stringify(activo)) } };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
    a.download = `${activo.data.personal.fullName?.replace(/\s/g,'_')||'cv_data'}.json`;
    a.click();
    alert('✅ Datos exportados.');
    api.save();
}

// Solo se exportan los datos escritos por el usuario; los encabezados son fijos
// y están en español para que el formato sea estable con cualquier idioma de la UI.
const MD_SECTION_LABELS = {
    profile: 'Perfil profesional', work: 'Experiencia', education: 'Educación',
    achievements: 'Logros destacados', projects: 'Proyectos personales', skills: 'Habilidades',
    languages: 'Idiomas', certifications: 'Certificaciones', references: 'Referencias'
};
function mdValue(v){ return typeof v === 'string' ? v.trim() : ''; }
function mdSection(label, lineas){
    const utiles = lineas.map(mdValue).filter(Boolean);
    return utiles.length ? [`## ${label}`, '', ...utiles, ''] : [];
}
function buildMarkdown(data){
    const d = data && typeof data === 'object' ? data : cvData;
    const p = (d && d.personal && typeof d.personal === 'object') ? d.personal : {};
    const lista = key => Array.isArray(d && d[key]) ? d[key] : [];
    const out = [`# ${mdValue(p.fullName) || 'Mi CV'}`, ''];
    if(mdValue(p.jobTitle)) out.push(`*${mdValue(p.jobTitle)}*`, '');
    const contacto = [p.email, p.mobilePhone, p.linkedin, p.website, p.address].map(mdValue).filter(Boolean);
    if(contacto.length) out.push(contacto.join(' | '), '');

    const porId = {
        profile: () => mdSection(MD_SECTION_LABELS.profile, [p.profileSummary]),
        work: () => mdSection(MD_SECTION_LABELS.work, lista('workExperiences')
            .filter(w => w && typeof w === 'object' && (mdValue(w.jobTitle) || mdValue(w.company)))
            .map(w => {
                const cargo = mdValue(w.jobTitle) || mdValue(w.company);
                const empresa = mdValue(w.company) ? ` — ${mdValue(w.company)}` : '';
                const fechas = (mdValue(w.startDate) || mdValue(w.endDate)) ? ` (${mdValue(w.startDate)} - ${mdValue(w.endDate)})` : '';
                return [`- **${cargo}**${empresa}${fechas}`, mdValue(w.description) ? `  ${mdValue(w.description)}` : ''].filter(Boolean).join('\n');
            })),
        education: () => mdSection(MD_SECTION_LABELS.education, lista('educationList')
            .filter(e => e && typeof e === 'object' && mdValue(e.study))
            .map(e => {
                const fechas = (mdValue(e.periodStart) || mdValue(e.periodEnd)) ? ` (${mdValue(e.periodStart)}/${mdValue(e.periodEnd)})` : '';
                return [`- **${mdValue(e.study)}**${mdValue(e.institution) ? ` — ${mdValue(e.institution)}` : ''}${fechas}`, mdValue(e.description) ? `  ${mdValue(e.description)}` : ''].filter(Boolean).join('\n');
            })),
        achievements: () => mdSection(MD_SECTION_LABELS.achievements, lista('achievements').filter(v => typeof v === 'string').map(v => `- ${mdValue(v)}`)),
        projects: () => {
            const lineas = lista('projects').filter(pr => pr && typeof pr === 'object' && mdValue(pr.name))
                .map(pr => `- **${mdValue(pr.name)}**${mdValue(pr.description) ? ` — ${mdValue(pr.description)}` : ''}${mdValue(pr.technologies) ? ` (${mdValue(pr.technologies)})` : ''}${mdValue(pr.url) ? ` ${mdValue(pr.url)}` : ''}`);
            const pubs = lista('publications').filter(pub => pub && typeof pub === 'object' && mdValue(pub.title))
                .map(pub => `- **${mdValue(pub.title)}**${mdValue(pub.journal) ? ` — ${mdValue(pub.journal)}` : ''}${mdValue(pub.year) ? ` (${mdValue(pub.year)})` : ''}${mdValue(pub.url) ? ` ${mdValue(pub.url)}` : ''}`);
            if(pubs.length) lineas.push('', '### Publicaciones', '', ...pubs);
            return mdSection(MD_SECTION_LABELS.projects, lineas);
        },
        skills: () => mdSection(MD_SECTION_LABELS.skills, lista('skills').filter(v => typeof v === 'string').map(v => `- ${mdValue(v)}`)),
        languages: () => mdSection(MD_SECTION_LABELS.languages, lista('languages').filter(l => l && typeof l === 'object' && mdValue(l.name)).map(l => `- ${mdValue(l.name)}${mdValue(l.level) ? ` (${mdValue(l.level)})` : ''}`)),
        certifications: () => mdSection(MD_SECTION_LABELS.certifications, lista('certifications').filter(c => c && typeof c === 'object' && mdValue(c.name)).map(c => `- **${mdValue(c.name)}**${mdValue(c.institution) ? ` — ${mdValue(c.institution)}` : ''}${mdValue(c.date) ? ` (${mdValue(c.date)})` : ''}${mdValue(c.url) ? ` ${mdValue(c.url)}` : ''}`)),
        references: () => mdSection(MD_SECTION_LABELS.references, lista('references').filter(r => r && typeof r === 'object' && mdValue(r.name)).map(r => `- **${mdValue(r.name)}**${mdValue(r.relation) ? ` — ${mdValue(r.relation)}` : ''}${mdValue(r.phone) ? ` · ${mdValue(r.phone)}` : ''}${mdValue(r.email) ? ` · ${mdValue(r.email)}` : ''}`))
    };
    const orden = typeof window.getCvSectionOrder === 'function' ? window.getCvSectionOrder(d) : Object.keys(MD_SECTION_LABELS);
    orden.forEach(id => { if(porId[id]) out.push(...porId[id]()); });
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}
function copiarFallback(texto){
    if(typeof document === 'undefined' || !document || typeof document.execCommand !== 'function') return false;
    try {
        const area = document.createElement('textarea');
        area.value = texto;
        area.style.cssText = 'position:fixed;top:-9999px;';
        document.body.appendChild(area);
        if(typeof area.select === 'function') area.select();
        const ok = document.execCommand('copy');
        area.remove();
        return !!ok;
    } catch(e){ return false; }
}
function avisarCopia(copiado){
    alert(copiado ? '✅ Markdown copiado al portapapeles.' : '⚠️ No se pudo copiar automáticamente.');
}
function copiarMarkdown(){
    const texto = buildMarkdown(cvData);
    if(typeof navigator === 'undefined' || !navigator.clipboard || typeof navigator.clipboard.writeText !== 'function'){
        const ok = copiarFallback(texto);
        avisarCopia(ok);
        return ok;
    }
    try {
        const promesa = navigator.clipboard.writeText(texto);
        if(promesa && typeof promesa.then === 'function'){
            // si rechaza se intenta execCommand y se avisa del resultado real.
            return promesa.then(() => avisarCopia(true), () => avisarCopia(copiarFallback(texto)));
        }
        avisarCopia(true);
        return true;
    } catch(e){
        const ok = copiarFallback(texto);
        avisarCopia(ok);
        return ok;
    }
}
function mdInlineHtml(linea){
    return window.escapeHtml(linea)
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
function buildDocHtml(data){
    const cuerpo = [];
    let enLista = false;
    function cerrarLista(){ if(enLista){ cuerpo.push('</ul>'); enLista = false; } }
    buildMarkdown(data).split('\n').forEach(linea => {
        if(linea.startsWith('## ')){ cerrarLista(); cuerpo.push(`<h2>${mdInlineHtml(linea.slice(3))}</h2>`); }
        else if(linea.startsWith('### ')){ cerrarLista(); cuerpo.push(`<h3>${mdInlineHtml(linea.slice(4))}</h3>`); }
        else if(linea.startsWith('# ')){ cerrarLista(); cuerpo.push(`<h1>${mdInlineHtml(linea.slice(2))}</h1>`); }
        else if(linea.startsWith('- ')){ if(!enLista){ cuerpo.push('<ul>'); enLista = true; } cuerpo.push(`<li>${mdInlineHtml(linea.slice(2))}</li>`); }
        else if(!linea.trim()){ cerrarLista(); }
        else { cerrarLista(); cuerpo.push(`<p>${mdInlineHtml(linea)}</p>`); }
    });
    cerrarLista();
    return '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>CV</title>'
        + '<style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#1e293b;line-height:1.4;}'
        + 'h1{font-size:20pt;margin-bottom:4pt;}h2{font-size:14pt;border-bottom:1px solid #94a3b8;margin-top:16pt;margin-bottom:6pt;}'
        + 'h3{font-size:12pt;margin-top:12pt;}ul{margin:0 0 8pt 18pt;padding:0;}li{margin-bottom:3pt;}p{margin:0 0 6pt;}</style>'
        + '</head><body>' + cuerpo.join('') + '</body></html>';
}
function descargarDoc(){
    const nombre = (cvData.personal && mdValue(cvData.personal.fullName)) || 'cv';
    const blob = new Blob(['\ufeff', buildDocHtml(cvData)], { type: 'application/msword' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${nombre.replace(/\s+/g, '_')}.doc`;
    a.click();
    alert('✅ Documento Word (.doc) descargado.');
}
window.buildMarkdown = buildMarkdown;
window.buildDocHtml = buildDocHtml;
window.copiarMarkdown = copiarMarkdown;
window.descargarDoc = descargarDoc;

// Acepta el formato v1 (un solo CV) y el v2 (CV activo o varios CV).
function unwrapImport(imp){
    if(!imp || typeof imp !== 'object' || Array.isArray(imp)) return null;
    if(imp.schemaVersion === undefined || imp.schemaVersion === 1) return { mode:'data', data:imp };
    if(imp.schemaVersion !== SCHEMA_VERSION) return null;
    if(imp.data && typeof imp.data === 'object' && !Array.isArray(imp.data)){
        return { mode:'data', data:imp.data, name:imp.name, step:imp.currentStep };
    }
    if(imp.cvs && typeof imp.cvs === 'object' && !Array.isArray(imp.cvs)){
        const ids = Object.keys(imp.cvs);
        const id = Object.prototype.hasOwnProperty.call(imp.cvs, imp.activeId) ? imp.activeId : ids[0];
        if(!id || !imp.cvs[id] || !imp.cvs[id].data) return null;
        return { mode:'store', entries:imp.cvs, activeId:id };
    }
    return null;
}
// `entry.data.data`. Se desenvolve ANTES de validar: validateImportData sigue
// comprobando los mismos tipos en el CV interior (sin relajar la validación).
function unwrapDefectiveCvData(value){
    if(value && typeof value === 'object' && !Array.isArray(value) && !value.personal
        && value.data && typeof value.data === 'object' && !Array.isArray(value.data)
        && value.data.personal && typeof value.data.personal === 'object'){
        const interior = Object.assign({}, value.data);
        delete interior.data; // clave `data` heredada del envoltorio
        return interior;
    }
    return value;
}
function cleanImportedData(imp){
    const cleanPersonal = {};
    for(const key of importTextFields.personal){ if(imp.personal[key]!==undefined) cleanPersonal[key] = imp.personal[key]; }
    const clean = { personal: cleanPersonal };
    for(const key of importCollections){ if(imp[key]!==undefined) clean[key] = imp[key]; }
    if(Array.isArray(imp.sectionOrder)) clean.sectionOrder = imp.sectionOrder.slice();
    if(Array.isArray(imp.hiddenSections)) clean.hiddenSections = imp.hiddenSections.slice();
    return clean;
}
function captureActiveState(){
    api.sync();
    return { id: api.getStore().activeId, data: JSON.parse(JSON.stringify(cvData)), step: currentStep };
}
function captureWholeStore(){
    api.sync();
    const store = api.getStore();
    return { cvs: JSON.parse(JSON.stringify(store.cvs)), activeId: store.activeId };
}
function restoreDataState(before){
    const store = api.getStore();
    if(store.cvs[before.id]){
        store.activeId = before.id;
        cvData = store.cvs[before.id].data;
        Object.assign(cvData, before.data);
        currentStep = clampStep(before.step);
    }
    seedCompletedSteps(); atsOfferText=''; renderCurrentStep(); api.save(); window.refreshCompletion();
}
// sobrescribió/añadió; los CV creados o duplicados después se conservan.
function restoreImportStore(before, importedIds){
    const store = api.getStore();
    importedIds.forEach(id => {
        if(Object.prototype.hasOwnProperty.call(before.cvs, id)) store.cvs[id] = JSON.parse(JSON.stringify(before.cvs[id]));
        else delete store.cvs[id]; // la importación añadió este CV: se retira al deshacer
    });
    Object.keys(before.cvs).forEach(id => {
        if(!importedIds.includes(id) && !store.cvs[id]) store.cvs[id] = JSON.parse(JSON.stringify(before.cvs[id]));
    });
    const activo = Object.prototype.hasOwnProperty.call(store.cvs, before.activeId) ? before.activeId : Object.keys(store.cvs)[0];
    store.activeId = activo;
    cvData = store.cvs[activo].data;
    currentStep = clampStep(store.cvs[activo].currentStep);
    seedCompletedSteps(); atsOfferText=''; renderCurrentStep(); api.save(); window.refreshCompletion();
}
function registerDataUndo(label, before){ api.registerUndo(label, () => restoreDataState(before)); }
function finalizeDataChange(message){
    atsOfferText=''; completedSteps.clear(); currentStep=0;
    renderCurrentStep(); alert(message); api.save(); window.refreshCompletion();
}
function importData(e){
    const file = e.target.files[0];
    if(!file) return;
    const r = new FileReader();
    r.onload = ev => {
        try {
            const payload = unwrapImport(JSON.parse(ev.target.result));
            if(!payload){ alert('❌ Formato incorrecto.'); e.target.value=''; return; }
            const store = api.getStore();
            if(payload.mode === 'data'){
                const datos = unwrapDefectiveCvData(payload.data);
                if(!validateImportData(datos)){ alert('❌ Formato incorrecto.'); e.target.value=''; return; }
                const before = captureActiveState();
                registerDataUndo('importar datos', before);
                Object.assign(cvData, cleanImportedData(datos));
                window.migrateCvData();
                if(payload.name !== undefined) store.cvs[before.id].name = api.cleanName(payload.name, store.cvs[before.id].name);
                finalizeDataChange('✅ Datos importados.');
            } else {
                const entries = {};
                for(const id of Object.keys(payload.entries)){
                    const raw = payload.entries[id];
                    const datos = raw && typeof raw === 'object' ? unwrapDefectiveCvData(raw.data) : null;
                    if(!raw || typeof raw !== 'object' || !datos || typeof datos !== 'object' || !validateImportData(datos)){
                        alert('❌ Formato incorrecto.'); e.target.value=''; return;
                    }
                    entries[id] = {
                        name: api.cleanName(raw.name, 'Mi CV'),
                        data: cleanImportedData(datos),
                        currentStep: clampStep(raw.currentStep),
                        updatedAt: new Date().toISOString()
                    };
                }
                const before = captureWholeStore();
                const importedIds = Object.keys(entries); // copia estable: store.cvs apunta al mismo objeto
                api.registerUndo('importar CV', () => restoreImportStore(before, importedIds));
                store.cvs = entries;
                store.activeId = Object.prototype.hasOwnProperty.call(entries, payload.activeId) ? payload.activeId : Object.keys(entries)[0];
                cvData = store.cvs[store.activeId].data;
                currentStep = clampStep(store.cvs[store.activeId].currentStep);
                seedCompletedSteps();
                alert('✅ Datos importados.'); api.save(); renderCurrentStep(); window.refreshCompletion();
            }
        } catch(err){ alert('❌ Error al leer archivo.'); }
        e.target.value = '';
    };
    r.readAsText(file);
}
function resetAllData(){
    if(!confirm('⚠️ ¿Borrar los datos del CV actual? Podrás recuperarlos con «Deshacer último cambio» durante esta sesión.')) return;
    const before = captureActiveState();
    registerDataUndo('borrar datos del CV', before);
    Object.assign(cvData, createEmptyCvData());
    finalizeDataChange('✅ Datos del CV eliminados. Puedes deshacerlo con «Deshacer último cambio».');
}

function actualizarBotonDeshacer(){
    const count = api.getUndoCount(), label = api.getUndoLabel();
    const mensaje = count ? `Deshacer disponible: ${label}.` : '';
    document.querySelectorAll('.undo-btn').forEach(btn => {
        btn.disabled = count === 0;
        btn.title = count ? `Deshacer: ${label}` : 'No hay cambios para deshacer en esta sesión.';
        if(typeof btn.setAttribute === 'function') btn.setAttribute('aria-live','polite');
    });
    document.querySelectorAll('[data-undo-status]').forEach(el => { el.textContent = mensaje; });
}
function updateUndoButton(){ actualizarBotonDeshacer(); } // nombre usado por el módulo de almacenamiento
function seedCompletedSteps(){
    completedSteps.clear();
    for(let i=0; i<currentStep; i++) completedSteps.add(i);
}
function undoLastChange(){
    const action = api.undoLast();
    if(!action){ alert('No hay cambios para deshacer en esta sesión.'); return; }
    try { action.restore(); }
    catch(err){ alert('No se pudo deshacer el último cambio.'); }
}
function switchCv(id){
    const store = api.getStore();
    if(!store.cvs[id] || id === store.activeId) return;
    api.sync();
    store.activeId = id;
    cvData = store.cvs[id].data;
    currentStep = clampStep(store.cvs[id].currentStep);
    atsOfferText = '';
    seedCompletedSteps();
    renderCurrentStep();
    api.save();
}
function createNewCv(){
    const store = api.getStore();
    const base = 'Nuevo CV';
    const nombres = Object.keys(store.cvs).map(id => store.cvs[id].name);
    let sugerido = base, i = 2;
    while(nombres.includes(sugerido)) sugerido = `${base} ${i++}`;
    const respuesta = prompt('Nombre del nuevo CV:', sugerido);
    if(respuesta === null) return;
    const id = api.makeId();
    store.cvs[id] = { name: api.cleanName(respuesta, base), data: api.emptyData(), currentStep: 0, updatedAt: new Date().toISOString() };
    switchCv(id);
}
function duplicateCv(){
    const store = api.getStore(), actual = store.cvs[store.activeId];
    const sugerido = `${actual.name} (copia)`.slice(0,60);
    const respuesta = prompt('Nombre de la copia:', sugerido);
    if(respuesta === null) return;
    const id = api.makeId();
    store.cvs[id] = {
        name: api.cleanName(respuesta, sugerido),
        data: JSON.parse(JSON.stringify(cvData)),
        currentStep: clampStep(currentStep),
        updatedAt: new Date().toISOString()
    };
    switchCv(id);
}
function renameCv(){
    const store = api.getStore(), actual = store.cvs[store.activeId];
    const respuesta = prompt('Nuevo nombre del CV:', actual.name);
    if(respuesta === null) return;
    actual.name = api.cleanName(respuesta, actual.name);
    renderCurrentStep();
    api.save();
}
function deleteCv(){
    const store = api.getStore(), id = store.activeId, entry = store.cvs[id];
    const ids = Object.keys(store.cvs);
    if(ids.length === 1){ alert('⚠️ No puedes eliminar el único CV. Usa «Borrar datos del CV actual».'); return; }
    if(!confirm(`⚠️ ¿Eliminar el CV «${entry.name}»? Podrás recuperarlo con «Deshacer último cambio» durante esta sesión.`)) return;
    api.sync();
    const indice = ids.indexOf(id), eliminado = JSON.parse(JSON.stringify(entry));
    delete store.cvs[id];
    const siguiente = ids[indice+1] || ids[indice-1] || Object.keys(store.cvs)[0];
    store.activeId = siguiente;
    cvData = store.cvs[siguiente].data;
    currentStep = clampStep(store.cvs[siguiente].currentStep);
    atsOfferText = '';
    seedCompletedSteps();
    api.registerUndo('eliminar CV', () => {
        const pares = Object.entries(store.cvs);
        pares.splice(indice, 0, [id, JSON.parse(JSON.stringify(eliminado))]);
        store.cvs = Object.fromEntries(pares);
        store.activeId = id;
        cvData = store.cvs[id].data;
        currentStep = clampStep(store.cvs[id].currentStep);
        seedCompletedSteps(); atsOfferText=''; renderCurrentStep(); api.save(); window.refreshCompletion();
    });
    renderCurrentStep();
    api.save();
}

window.cvManager = { createNewCv, duplicateCv, renameCv, deleteCv, switchCv, undoLastChange, getStore: api.getStore };

// Heurística 100 % local: no hay peticiones de red ni servicios externos.
// La puntuación es orientativa: no representa el parseo de ningún ATS real.
// Términos técnicos frecuentes: se detectan aunque aparezcan una sola vez,
const ATS_TECH_TERMS = [
    { label: 'SQL', re: /\bsql\b/ },
    { label: 'Power BI', re: /\bpower\s*bi\b/ },
    { label: 'Metodologías ágiles', re: /\b(?:metodologias\s+agiles|agiles|agile|scrum)\b/ },
    { label: 'Python', re: /\bpython\b/ },
    { label: 'Excel', re: /\bexcel\b/ },
    { label: 'JavaScript', re: /\b(?:javascript|js)\b/ },
    { label: 'TypeScript', re: /\btypescript\b/ },
    { label: 'React', re: /\breact\b/ },
    { label: 'Angular', re: /\bangular\b/ },
    { label: 'Node.js', re: /\bnode\.?js\b/ },
    { label: 'Git', re: /\bgit\b/ },
    { label: 'Docker', re: /\bdocker\b/ },
    { label: 'AWS', re: /\baws\b/ },
    { label: 'Azure', re: /\bazure\b/ },
    { label: 'Linux', re: /\blinux\b/ },
    { label: 'HTML', re: /\bhtml\b/ },
    { label: 'CSS', re: /\bcss\b/ },
    { label: 'API REST', re: /\b(?:api\s+rest|rest\s+api|rest)\b/ }
];

// Stopwords en español (sin tildes: atsNormalize las elimina antes de comparar).
// Incluye relleno habitual de ofertas para que no desplace a los términos útiles.
const ATS_STOPWORDS = new Set(('de la que el en y a los se del las un por con no una su para es al lo como mas pero sus le ya o este si porque esta entre cuando muy sin sobre tambien me hasta hay donde quien desde todo nos durante todos uno les ni contra otros ese eso ante ellos e esto mi antes algunos unos yo otro otras otra tanto esa estos mucho quienes nada muchos cual poco ella estar estas algunas algo nosotros tus te ti tu ellas nosotras vosotros buscamos busca requerimos requiere ofrecemos ofrece candidato candidatos postulacion postulado perfil puesto cargo empresa equipo trabajo trabajar experiencia conocimientos conocimiento habilidades competencias responsabilidades funciones tareas personas anos meses nivel deseable imprescindible valorable ademas asi cada toda solo disponibilidad incorporacion proceso seleccion').split(/\s+/));

function atsNormalize(text){
    return String(text == null ? '' : text)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9+#.\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}
function atsEscapeRegex(value){ return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// más los términos técnicos conocidos (que pueden aparecer una sola vez).
function atsExtractKeywords(text){
    const norm = atsNormalize(text);
    if(!norm) return [];
    const found = [];
    ATS_TECH_TERMS.forEach(term => {
        if(term.re.test(norm)){
            found.push({ label: term.label, norm: atsNormalize(term.label), re: term.re,
                count: (norm.match(new RegExp(term.re.source, 'g')) || []).length });
        }
    });
    const techNorms = found.map(k => k.norm);
    const freq = new Map();
    (norm.match(/[a-z]{4,}/g) || []).forEach(word => {
        if(ATS_STOPWORDS.has(word)) return;
        freq.set(word, (freq.get(word) || 0) + 1);
    });
    Array.from(freq.entries())
        .filter(([word,count]) => count >= 2 && !techNorms.some(label => label.includes(word)))
        .sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es'))
        .forEach(([word,count]) => found.push({ label: word, norm: word, re: new RegExp('\\b' + atsEscapeRegex(word) + '\\b'), count }));
    return found.slice(0, 15); // tope de la heurística para no inundar el panel
}

const ATS_SECTION_LABELS = {
    profile: 'Perfil profesional', work: 'Experiencia laboral', education: 'Educación',
    achievements: 'Logros destacados', projects: 'Proyectos personales', skills: 'Habilidades',
    languages: 'Idiomas', certifications: 'Certificaciones', references: 'Referencias'
};
function atsList(data, key){ return Array.isArray(data && data[key]) ? data[key] : []; }
function atsWorkDescription(data){
    return atsList(data, 'workExperiences')
        .filter(w => w && typeof w === 'object')
        .map(w => [w.jobTitle, w.company, w.description].filter(Boolean).join(' ')).join(' ');
}
// Texto del CV en minúsculas/sin tildes: solo contenido profesional, sin URLs
// ni correos, para que un dominio no cuente como palabra clave de la oferta.
function atsCvText(data){
    const p = (data && data.personal) || {};
    const byId = {
        profile: p.profileSummary || '',
        work: atsList(data, 'workExperiences').filter(w => w && typeof w === 'object')
            .map(w => [w.jobTitle, w.company, w.startDate, w.endDate, w.description].filter(Boolean).join(' ')).join(' '),
        education: atsList(data, 'educationList').filter(e => e && typeof e === 'object')
            .map(e => [e.study, e.institution, e.periodStart, e.periodEnd, e.status, e.duration, e.description].filter(Boolean).join(' ')).join(' '),
        achievements: atsList(data, 'achievements').filter(v => typeof v === 'string').join(' '),
        projects: atsList(data, 'projects').filter(pr => pr && typeof pr === 'object')
            .map(pr => [pr.name, pr.description, pr.technologies].filter(Boolean).join(' ')).join(' '),
        skills: atsList(data, 'skills').filter(v => typeof v === 'string').join(' '),
        languages: atsList(data, 'languages').filter(l => l && typeof l === 'object')
            .map(l => [l.name, l.level].filter(Boolean).join(' ')).join(' '),
        certifications: atsList(data, 'certifications').filter(c => c && typeof c === 'object')
            .map(c => [c.name, c.institution, c.date].filter(Boolean).join(' ')).join(' '),
        references: atsList(data, 'references').filter(r => r && typeof r === 'object')
            .map(r => [r.name, r.relation].filter(Boolean).join(' ')).join(' ')
    };
    const parts = [p.fullName, p.jobTitle];
    const order = typeof window.getCvSectionOrder === 'function' ? window.getCvSectionOrder(data) : Object.keys(byId);
    order.forEach(id => { if(byId[id]) parts.push(ATS_SECTION_LABELS[id] || id, byId[id]); });
    return atsNormalize(parts.filter(Boolean).join(' '));
}
function atsDateIssues(data){
    const issues = [], pairs = [];
    const value = v => typeof v === 'string' ? v.trim() : '';
    atsList(data, 'workExperiences').forEach(w => { if(w && typeof w === 'object') pairs.push([value(w.startDate), value(w.endDate)]); });
    atsList(data, 'educationList').forEach(e => { if(e && typeof e === 'object') pairs.push([value(e.periodStart), value(e.periodEnd)]); });
    pairs.forEach(([start,end]) => {
        [start,end].forEach(v => {
            if(v && (v.length > 40 || (/\d/.test(v) && !/\b(?:19|20)\d{2}\b/.test(v)))) issues.push(v);
        });
        const sY = (start.match(/\b(?:19|20)\d{2}\b/) || [])[0], eY = (end.match(/\b(?:19|20)\d{2}\b/) || [])[0];
        if(sY && eY && parseInt(eY, 10) < parseInt(sY, 10)) issues.push(`${start} - ${end}`);
    });
    return issues;
}
function atsInvalidLinks(data){
    const p = (data && data.personal) || {};
    const urls = [p.linkedin, p.website, p.github];
    [p.facebook, p.instagram].forEach(v => { if(typeof v === 'string' && /^(?:https?:)?\/\//i.test(v.trim())) urls.push(v); });
    atsList(data, 'projects').forEach(pr => { if(pr && typeof pr === 'object') urls.push(pr.url); });
    atsList(data, 'publications').forEach(pub => { if(pub && typeof pub === 'object') urls.push(pub.url); });
    atsList(data, 'certifications').forEach(c => { if(c && typeof c === 'object') urls.push(c.url); });
    return urls.filter(v => typeof v === 'string' && v.trim() && !window.safeUrl(v));
}

// imprime, no las etiquetas canónicas que atsCvText inyecta desde cvData
// (eso daba 15 puntos gratis aunque la plantilla usara otros títulos).
const ATS_CANONICAL_HEADINGS = [
    { key: 'experiencia', label: 'Experiencia' },
    { key: 'educacion', label: 'Educación' },
    { key: 'habilidades', label: 'Habilidades' }
];
function atsRenderedHeadings(data, opts){
    let html = typeof opts.previewHtml === 'string' ? opts.previewHtml : '';
    if(!html){
        const entry = getTemplateExports(opts.template || 'ats');
        if(entry){ try{ html = entry.render(data); } catch { html = ''; } }
    }
    return Array.from(html.matchAll(/<h[123]\b[^>]*>([\s\S]*?)<\/h[123]>/gi),
        m => atsNormalize(m[1].replace(/<[^>]*>/g, ' '))).filter(Boolean);
}

// TODAS las secciones llenas y visibles; así no se confunde «Formación
// académica» (Ejecutiva) con un encabezado estándar que falte por estar vacía.
const atsCanonicalCache = {};
// existe en sectionOrder/hiddenSections. «Vacía» significa que el render no
// imprimiría nada, con los mismos filtros que renderWorkExperiences/
// renderEducation/renderSkills (script.js:52-64).
const ATS_SECTION_BY_HEADING = { experiencia: 'workExperiences', educacion: 'educationList', habilidades: 'skills' };
const ATS_SECTION_ID_BY_KEY = { workExperiences: 'work', educationList: 'education', skills: 'skills' };
const ATS_SECTION_LABEL = { workExperiences: 'Experiencia', educationList: 'Educación', skills: 'Habilidades' };
const ATS_SECTION_RENDERED = {
    workExperiences: arr => Array.isArray(arr) && arr.some(w => w && typeof w === 'object' && (w.jobTitle || w.company)),
    educationList: arr => Array.isArray(arr) && arr.some(e => e && typeof e === 'object' && e.study),
    skills: arr => Array.isArray(arr) && arr.length > 0
};
function atsTemplateIsCanonical(template){
    if(atsCanonicalCache[template] !== undefined) return atsCanonicalCache[template];
    const entry = getTemplateExports(template);
    if(!entry || typeof entry.render !== 'function') return template === 'ats';
    const probe = {
        personal: { fullName: 'Sonda ATS', jobTitle: 'Analista', profileSummary: 'Perfil de prueba.',
            mobilePhone: '+34000000000', homePhone: '', email: 'sonda@example.com', linkedin: '',
            website: '', github: '', facebook: '', instagram: '', availability: '', birthDate: '',
            address: '', photoDataURL: '' },
        workExperiences: [{ jobTitle: 'Analista', company: 'Acme', startDate: '2020', endDate: '2024', description: 'Informes.' }],
        educationList: [{ study: 'Grado', institution: 'UCM', periodStart: '2016', periodEnd: '2020', description: '' }],
        achievements: ['Logro'], projects: [{ name: 'Proyecto', description: 'Descripción', technologies: 'SQL' }],
        skills: ['Excel'], languages: [{ name: 'Español', level: 'Nativo' }],
        certifications: [{ name: 'Certificación', institution: 'UCM', date: '2020' }],
        references: [{ name: 'Referencia', relation: 'Jefe' }],
        sectionOrder: CV_SECTION_IDS.slice(), hiddenSections: []
    };
    let html;
    try{ html = entry.render(probe); } catch { return template === 'ats'; }
    const hs = atsRenderedHeadings(probe, { previewHtml: html });
    const result = ATS_CANONICAL_HEADINGS.every(h => hs.some(x => x.includes(h.key)));
    atsCanonicalCache[template] = result;
    return result;
}

// reglas fallidas, ordenadas por peso (impacto) y limitadas a 5.
function atsAnalyzeCv(data, options){
    const opts = options || {};
    const p = (data && data.personal) || {};
    const template = opts.template || 'ats';
    const cvNorm = atsCvText(data);
    const keywords = atsExtractKeywords(opts.offerText || '');
    const matched = keywords.filter(k => k.re.test(cvNorm));
    const missing = keywords.filter(k => !matched.includes(k));
    const matchPercent = keywords.length ? Math.round(matched.length / keywords.length * 100) : 0;
    const descNorm = atsNormalize(atsWorkDescription(data));
    const keywordsInDesc = keywords.filter(k => k.re.test(descNorm));
    const techInDesc = ATS_TECH_TERMS.filter(t => t.re.test(descNorm)).length;
    const dates = atsDateIssues(data);
    const links = atsInvalidLinks(data);
    const headings = atsRenderedHeadings(data, opts);
    const missingHeadings = ATS_CANONICAL_HEADINGS.filter(h => !headings.some(x => x.includes(h.key)));
    // cambiar de plantilla sería inalcanzable. Todas las plantillas omiten
    // secciones vacías/ocultas, así que el consejo es completarla o mostrarla.
    const emptyOrHidden = key => (Array.isArray(data && data.hiddenSections) && data.hiddenSections.includes(ATS_SECTION_ID_BY_KEY[key]))
        || !ATS_SECTION_RENDERED[key](data && data[key]);
    const actionable = atsTemplateIsCanonical(template) && missingHeadings.length > 0
        && missingHeadings.every(h => emptyOrHidden(ATS_SECTION_BY_HEADING[h.key]));
    let headingsTip;
    if(actionable){
        const names = missingHeadings.map(h => ATS_SECTION_LABEL[ATS_SECTION_BY_HEADING[h.key]]);
        const list = names.length === 1 ? `la sección «${names[0]}»` : `las secciones «${names.join('» y «')}»`;
        headingsTip = `Completa o muestra ${list} en el panel «Diseño del CV».`;
    } else {
        headingsTip = 'Elige una plantilla con encabezados ATS estándar «Experiencia», «Educación» y «Habilidades» (p. ej., «ATS Optimizado»)'
            + (missingHeadings.length ? `; tu plantilla no imprime ${missingHeadings.map(h => `«${h.label}»`).join(', ')}` : '') + '.';
    }
    const charCount = cvNorm.length; // ~3000 caracteres por página A4 (estimación)
    const pages = Math.ceil(charCount / 3000);
    const photo = typeof p.photoDataURL === 'string' && /^data:image\//.test(p.photoDataURL);
    const checks = [
        { id: 'columna', weight: 15, pass: template !== 'double', tip: 'Elige una plantilla de una sola columna (evita «Doble Columna»).' },
        { id: 'encabezados', weight: 15, pass: headings.length > 0 && missingHeadings.length === 0, tip: headingsTip },
        { id: 'fechas', weight: 15, pass: dates.length === 0, tip: 'Unifica el formato de fechas (p. ej., «Ene 2020 – Dic 2022») y corrige los rangos invertidos.' },
        { id: 'keywords', weight: 15, pass: keywords.length ? keywordsInDesc.length > 0 : (techInDesc > 0 || (/\d/.test(descNorm) && descNorm.length >= 20)), tip: 'Incluye palabras clave de la oferta en la descripción de experiencia y cuantifica los resultados.' },
        { id: 'tablas', weight: 10, pass: !/<table\b/i.test(String(opts.previewHtml || '')), tip: 'Evita tablas: usa listas y párrafos sencillos.' },
        { id: 'enlaces', weight: 10, pass: links.length === 0, tip: 'Revisa los enlaces: deben empezar por http:// o https://.' },
        { id: 'longitud', weight: 10, pass: charCount >= 200 && pages <= 2, tip: 'Ajusta el CV a 1-2 páginas: condensa descripciones y elimina repeticiones.' },
        { id: 'foto', weight: 10, pass: template !== 'ats' || !photo, tip: 'La plantilla «ATS Optimizado» no imprime la foto; quítala del paso 1 para un CV neutro.' }
    ];
    const score = checks.reduce((sum, c) => sum + (c.pass ? c.weight : 0), 0);
    const recommendations = checks.filter(c => !c.pass)
        .sort((a,b) => b.weight - a.weight).slice(0, 5).map(c => c.tip);
    return { score, checks, recommendations, keywords, matched, missing, matchPercent, charCount, pages };
}
window.atsNormalizeText = atsNormalize;
window.atsExtractKeywords = atsExtractKeywords;
window.atsAnalyzeCv = atsAnalyzeCv;

// El texto de la oferta es un insumo del análisis, no un dato del CV: se guarda
// solo en memoria para no cambiar el esquema de localStorage ni la importación.
let atsOfferText = '';
let atsUpdateTimer = null;
let atsLastInputAt = 0;
const ATS_UPDATE_DELAY = 300;
// en una edición suelta o pegada); el resto se agrupa en un debounce de 300 ms
// para no redibujar ni anunciar el panel en cada carácter.
function scheduleAtsAnalysis(){
    const now = Date.now();
    const firstInBurst = now - atsLastInputAt > ATS_UPDATE_DELAY;
    atsLastInputAt = now;
    if(atsUpdateTimer){ clearTimeout(atsUpdateTimer); atsUpdateTimer = null; }
    if(firstInBurst){ updateAtsAnalysis(); return; }
    atsUpdateTimer = setTimeout(() => { atsUpdateTimer = null; updateAtsAnalysis(); }, ATS_UPDATE_DELAY);
}
function updateAtsAnalysis(){
    const results = document.getElementById('atsResults');
    if(!results) return;
    const preview = document.getElementById('livePreview');
    const report = atsAnalyzeCv(cvData, {
        template: selectedTemplate, offerText: atsOfferText,
        previewHtml: preview ? preview.innerHTML : ''
    });
    const value = document.getElementById('atsScoreValue');
    const fill = document.getElementById('atsScoreFill');
    const label = document.getElementById('atsScoreLabel');
    if(value) value.textContent = String(report.score);
    if(fill){
        fill.style.width = report.score + '%';
        fill.style.backgroundColor = report.score >= 80 ? '#10b981' : report.score >= 50 ? '#f59e0b' : '#ef4444';
    }
    if(label) label.textContent = report.score >= 80 ? 'Buena legibilidad' : report.score >= 50 ? 'Mejorable' : 'A revisar';
    const recs = document.getElementById('atsRecommendations');
    if(recs) recs.innerHTML = report.recommendations.length
        ? report.recommendations.map(r => `<li>${window.escapeHtml(r)}</li>`).join('')
        : '<li>✅ Sin recomendaciones: tu CV cumple las reglas comprobables.</li>';
    // #atsResults). Las recomendaciones y los chips se pintan fuera de ella (o
    // con aria-live="off"), así que sus cambios no se anuncian por carácter.
    const live = document.getElementById('atsLiveSummary');
    const summary = `Puntuación ATS: ${report.score} de 100.`
        + (atsOfferText.trim() ? ` Coincidencia con la oferta: ${report.matchPercent}%.` : '');
    if(live && live.textContent !== summary) live.textContent = summary;
    const detail = document.getElementById('atsOfferDetail');
    if(!detail) return;
    let html;
    if(!atsOfferText.trim()){
        html = '<p class="ats-hint">Pega una oferta para comparar sus palabras clave con tu CV.</p>';
    } else if(!report.keywords.length){
        html = '<p class="ats-hint">No se detectaron términos relevantes. Pega una oferta más larga o con términos técnicos.</p>';
    } else {
        const chips = (arr, cls) => arr.length
            ? arr.map(k => `<span class="ats-chip ${cls}">${window.escapeHtml(k.label)}</span>`).join(' ')
            : '<span class="ats-hint">ninguno</span>';
        html = `<p class="ats-match"><strong>Coincidencia con la oferta: ${report.matchPercent}%</strong> <span class="ats-hint">(${report.matched.length} de ${report.keywords.length} términos)</span></p>
        <p class="ats-keywords"><strong>Coincidentes:</strong> ${chips(report.matched, 'ats-chip-ok')}</p>
        <p class="ats-keywords"><strong>Faltantes:</strong> ${chips(report.missing, 'ats-chip-missing')}</p>`;
    }
    if(detail.innerHTML !== html) detail.innerHTML = html;
}

// ==================== 11. VISTA PREVIA Y SELECCIÓN DE PLANTILLA ====================
// el resto del paso; el foco se restaura en el botón ↑/↓ de la sección movida.
function renderDesignPanel(){
    const list = document.getElementById('sectionOrderList');
    if(!list) return;
    const hidden = cvData.hiddenSections;
    list.innerHTML = cvData.sectionOrder.map((id, idx) => {
        const nombre = window.escapeHtml(window.tr(CV_SECTION_LABELS[id] || id));
        const checked = hidden.includes(id) ? '' : 'checked';
        const upDisabled = idx===0 ? 'disabled' : '';
        const downDisabled = idx===cvData.sectionOrder.length-1 ? 'disabled' : '';
        return `<li class="design-section-row">
            <span class="design-section-name">${nombre}</span>
            <span class="design-section-actions">
                <button type="button" class="move-btn" data-section="${id}" data-move="up" data-idx="${idx}" aria-label="Subir sección ${nombre}" ${upDisabled}>↑</button>
                <button type="button" class="move-btn" data-section="${id}" data-move="down" data-idx="${idx}" aria-label="Bajar sección ${nombre}" ${downDisabled}>↓</button>
                <input type="checkbox" id="visibility_${id}" data-section="${id}" ${checked}>
                <label for="visibility_${id}">${window.tr('Mostrar ')}${nombre}</label>
            </span>
        </li>`;
    }).join('');
}
async function renderPreviewAndTemplateStep(){
    const templates = window.cvTemplatesList || [];
    if(!templates.length){ stepContent.innerHTML=`<h2 style="margin-bottom:1rem;" tabindex="-1">${window.tr('🎨 Plantilla & Vista Previa')}</h2><div role="alert">${window.tr('Error: No se encontraron plantillas.')}</div>`; return; }
    stepContent.innerHTML = `<h2 style="margin-bottom:1rem;" tabindex="-1">${window.tr('🎨 Plantilla & Vista Previa')}</h2><div style="display:flex;justify-content:space-between;gap:0.8rem;flex-wrap:wrap;margin-bottom:1rem;"><button type="button" id="importDataBtn2" class="import-btn" aria-label="${window.tr('Cargar CV desde archivo')}">${window.tr('📂 Cargar')}</button><label for="importFile2" class="visually-hidden">${window.tr('📂 Cargar')}</label><input type="file" id="importFile2" accept=".json" style="display:none;"><button id="resetBtn2" class="danger" style="background:#dc2626;">${window.tr('🗑️ Borrar datos del CV actual')}</button><button type="button" id="undoBtn2" class="secondary undo-btn" disabled>${window.tr('↶ Deshacer último cambio')}</button><span id="undoStatus2" class="visually-hidden" role="status" aria-live="polite" data-undo-status></span><div style="display:flex;gap:0.5rem;"><button id="exportBtn2">${window.tr('💾 Exportar')}</button></div></div>
        <section class="ats-panel" aria-labelledby="atsPanelTitle">
            <h3 id="atsPanelTitle" style="margin-bottom:0.5rem;">${window.tr('🤖 Análisis ATS')} <span class="ats-hint">${window.tr('(guía orientativa, no garantía)')}</span></h3>
            <p class="ats-intro">Revisamos tu CV con reglas comprobables (una columna, sin tablas, encabezados claros, fechas, enlaces, longitud y palabras clave). Todo se calcula en tu navegador: no se envía ningún dato a un servidor.</p>
            <div id="atsResults" class="ats-results" aria-live="polite">
                <p id="atsLiveSummary" class="visually-hidden"></p>
            </div>
            <div class="ats-score-line"><strong>Puntuación orientativa: <span id="atsScoreValue">0</span>/100</strong> <span id="atsScoreLabel" class="ats-score-label"></span></div>
            <div class="ats-score-bar" role="img" aria-label="Puntuación ATS orientativa sobre 100"><div id="atsScoreFill" class="ats-score-fill" style="width:0%;"></div></div>
            <ul id="atsRecommendations" class="ats-recommendations"></ul>
            <div class="ats-offer">
                <label for="atsOfferText">🔍 Analizar una oferta de empleo</label>
                <p class="ats-hint">Pega la descripción del puesto para comparar sus palabras clave con tu CV.</p>
                <textarea id="atsOfferText" rows="4" placeholder="Ej: Buscamos analista con SQL, Power BI y metodologías ágiles...">${window.escapeHtml(atsOfferText)}</textarea>
                <div id="atsOfferResults" class="ats-offer-results" aria-live="polite"><div id="atsOfferDetail" aria-live="off"></div></div>
            </div>
            <div class="ats-tips">
                <strong>Consejos ATS para mejorar tu puntuación:</strong>
                <ul>
                    <li>📌 Usa la plantilla <strong>ATS Optimizado</strong>: una sola columna, sin foto, fecha de nacimiento ni dirección.</li>
                    <li>📊 Cuantifica tus logros: “Reduje tiempos en 30%”, “Aumenté ventas un 20%”.</li>
                    <li>🔍 Incluye keywords de la oferta: SQL, Oracle, Power BI, Python, metodologías ágiles, etc.</li>
                    <li>📄 Guarda siempre como PDF nativo desde el botón “Imprimir / Guardar PDF”.</li>
                    <li>🧹 Evita columnas, tablas complejas y gráficos. Mantén una sola columna.</li>
                </ul>
            </div>
        </section>
        <div class="template-selector">${templates.map(t=>`<button type="button" data-template="${window.escapeHtml(t.id)}" class="template-option ${selectedTemplate===t.id?'selected':''}" aria-pressed="${selectedTemplate===t.id}"><img class="template-thumb" src="${window.escapeHtml(t.miniatura || '')}" alt="" width="80" height="56"><span class="template-option-label">${window.escapeHtml(t.icono)} ${window.escapeHtml(t.nombre)}</span></button>`).join('')}</div>
        <section class="design-panel" aria-labelledby="designPanelTitle">
            <h3 id="designPanelTitle" style="margin-bottom:0.5rem;">${window.tr('🎨 Diseño del CV')}</h3>
            <p style="font-size:0.85rem;color:#475569;margin-bottom:0.75rem;">Ordena las secciones y elige cuáles quieres mostrar. Las secciones vacías no aparecen en el CV.</p>
            <ul id="sectionOrderList" class="design-section-list"></ul>
        </section>
        <div id="livePreview" class="cv-preview"></div>
        <div class="nav-buttons" style="margin-top:1.5rem;"><button id="prevStepBtn" class="secondary">${window.tr('◀ Editar')}</button><button type="button" id="copyMarkdownBtn">${window.tr('📋 Copiar Markdown')}</button><button type="button" id="downloadDocBtn">${window.tr('📄 Descargar DOC')}</button><button id="printBtn">${window.tr('🖨️ Imprimir / Guardar PDF')}</button></div>`;
    document.getElementById('resetBtn2')?.addEventListener('click',resetAllData);
    document.getElementById('undoBtn2')?.addEventListener('click',undoLastChange);
    actualizarBotonDeshacer();
    document.getElementById('exportBtn2')?.addEventListener('click',exportData);
    document.getElementById('copyMarkdownBtn')?.addEventListener('click',copiarMarkdown);
    document.getElementById('downloadDocBtn')?.addEventListener('click',descargarDoc);
    document.getElementById('importFile2')?.addEventListener('change',importData);
    document.getElementById('importDataBtn2')?.addEventListener('click',()=>document.getElementById('importFile2')?.click());
    document.getElementById('atsOfferText')?.addEventListener('input', e => {
        atsOfferText = e.target.value;
        scheduleAtsAnalysis();
    });
    document.querySelectorAll('.template-option').forEach(opt=>opt.addEventListener('click',async e=>{
        const id = e.currentTarget.dataset.template;
        selectedTemplate=id;
        try{ await loadTemplate(id); } catch(e){ /* updatePreview mostrará el error concreto */ }
        // fuera del paso 9 mientras cargaba: al renderizar otro paso se desconecta
        // #livePreview. Así no se sobrescribe el DOM del paso activo.
        if(selectedTemplate !== id || !document.getElementById('livePreview')?.isConnected) return;
        renderPreviewAndTemplateStep();
        document.querySelector(`.template-option[data-template="${id}"]`)?.focus();
    }));
    renderDesignPanel();
    const sectionList = document.getElementById('sectionOrderList');
    sectionList?.addEventListener('click', async e=>{
        const btn = e.target.closest('button[data-move]');
        if(!btn || btn.disabled) return;
        const id = btn.dataset.section, dir = btn.dataset.move;
        const order = cvData.sectionOrder, i = order.indexOf(id);
        const j = dir==='up' ? i-1 : i+1;
        if(i<0 || j<0 || j>=order.length) return;
        order.splice(j,0,order.splice(i,1)[0]);
        renderDesignPanel();
        const mismo = sectionList.querySelector(`button[data-section="${id}"][data-move="${dir}"]`);
        const contrario = sectionList.querySelector(`button[data-section="${id}"][data-move="${dir==='up'?'down':'up'}"]`);
        (mismo && !mismo.disabled ? mismo : contrario)?.focus();
        await updatePreview();
        updateAtsAnalysis();
    });
    sectionList?.addEventListener('change', async e=>{
        const cb = e.target.closest('input[type="checkbox"][data-section]');
        if(!cb) return;
        const id = cb.dataset.section;
        cvData.hiddenSections = normalizeHiddenSections(cb.checked ? cvData.hiddenSections.filter(x=>x!==id) : [...cvData.hiddenSections, id]);
        await updatePreview();
        updateAtsAnalysis();
    });
    await updatePreview();
    updateAtsAnalysis();
    document.getElementById('prevStepBtn')?.addEventListener('click',()=>goToStep(8));
    document.getElementById('printBtn')?.addEventListener('click',printCV);
}
async function updatePreview(){
    const preview = document.getElementById('livePreview');
    if(!preview) return;
    const id = selectedTemplate;
    try{
        const render = await loadTemplate(id);
        if(selectedTemplate !== id || !preview.isConnected) return; // descarta resultados obsoletos
        preview.innerHTML = render(cvData);
    } catch(e){
        if(selectedTemplate !== id || !preview.isConnected) return;
        const detalle = window.escapeHtml(e?.message || 'Error desconocido');
        preview.innerHTML = `<p style="color:#dc2626;" role="alert">No se pudo cargar la plantilla "${window.escapeHtml(id)}": ${detalle}</p>`;
    }
}

// ==================== 12. IMPRIMIR ====================
// Estado de la impresión en curso en ámbito de módulo: un doble clic no debe
let estadoImpresion = null;
let temporizadorImpresion = null;

function restaurarImpresion(){
    if(!estadoImpresion) return; // idempotente: afterprint + temporizador + clics repetidos
    const estado = estadoImpresion;
    estadoImpresion = null;
    window.clearTimeout(temporizadorImpresion);
    temporizadorImpresion = null;
    window.removeEventListener('afterprint', restaurarImpresion);
    const preview = document.getElementById('livePreview') || estado.preview;
    if(preview && preview.isConnected){
        preview.style.maxHeight = estado.maxHeight;
        preview.style.overflow = estado.overflow;
    }
}

function prepararImpresion(preview){
    if(!estadoImpresion){ // guardia reentrante: solo se captura el estado original una vez
        estadoImpresion = { preview, maxHeight: preview.style.maxHeight, overflow: preview.style.overflow };
        window.addEventListener('afterprint', restaurarImpresion);
    }
    preview.style.maxHeight = 'none';
    preview.style.overflow = 'visible';
    window.clearTimeout(temporizadorImpresion);
    temporizadorImpresion = window.setTimeout(restaurarImpresion, 1500);
}

async function printCV(){
    const preview = document.getElementById('livePreview');
    if(!preview) return;
    const id = selectedTemplate;
    try{
        const render = await loadTemplate(id);
        if(selectedTemplate !== id || !preview.isConnected) return;
        preview.innerHTML = render(cvData);
    } catch(e){
        if(selectedTemplate !== id || !preview.isConnected) return;
        const detalle = window.escapeHtml(e?.message || 'Error desconocido');
        preview.innerHTML = `<p style="color:#dc2626;" role="alert">No se pudo cargar la plantilla "${window.escapeHtml(id)}": ${detalle}</p>`;
        return; // no se imprime una página de error
    }

    // Sin popup: se imprime esta pestaña. El @media print de styles.css ya fuerza
    // max-height:none, así que liberar el panel no afecta al PDF.
    prepararImpresion(preview);
    try{
        window.print();
    } catch(e){
        restaurarImpresion();
    }
}

// ==================== 13. INICIO ====================
if(stepContent){
    stepContent.addEventListener('input', e => clearFieldError(e.target));
    stepContent.addEventListener('change', e => clearFieldError(e.target));
}
renderCurrentStep();

window.i18nOnChange = function () { renderCurrentStep(); };

// funcionando sin service worker ni peticiones de red.
if (typeof location !== 'undefined' && typeof navigator !== 'undefined' && navigator.serviceWorker
    && (location.protocol === 'http:' || location.protocol === 'https:')) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
    });
}

// El @media print oculta la UI: Ctrl+P en los pasos 0-8 daría una página en blanco.
// El aviso se crea aquí (sin tocar generator.html) y solo se ve en impresión.
(function configurarAvisoImpresion(){
    if(!document.body || document.getElementById('printNotice')) return;
    const aviso = document.createElement('div');
    aviso.id = 'printNotice';
    aviso.textContent = 'Para imprimir o guardar el CV en PDF, ve al paso 9 (Vista previa) y pulsa «Imprimir / Guardar PDF».';
    document.body.appendChild(aviso);
    window.addEventListener('beforeprint', () => {
        document.body.classList.toggle('aviso-print', !document.querySelector('.cv-preview'));
    });
    window.addEventListener('afterprint', () => {
        document.body.classList.remove('aviso-print');
    });
})();
