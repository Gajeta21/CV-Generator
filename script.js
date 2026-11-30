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

const CUSTOM_SECTION_ID_RE = /^custom-[a-z0-9_-]+$/i;
const CUSTOM_SECTION_ID_MAX = 60;
const CUSTOM_SECTION_TITLE_MAX = 120;
const CUSTOM_SECTION_ITEM_MAX = 1000;
const CUSTOM_SECTION_ITEMS_MAX = 60;

function makeCustomSectionId(){
    return 'custom-' + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
}
window.makeCustomSectionId = makeCustomSectionId;

function customIdsFrom(data){
    const list = Array.isArray(data && data.customSections) ? data.customSections : [];
    const seen = new Set(), out = [];
    list.forEach(s => {
        const id = s && typeof s === 'object' && !Array.isArray(s) ? s.id : '';
        if(typeof id === 'string' && CUSTOM_SECTION_ID_RE.test(id) && id.length <= CUSTOM_SECTION_ID_MAX && !seen.has(id)){
            seen.add(id); out.push(id);
        }
    });
    return out;
}
function normalizeCustomSections(value){
    if(!Array.isArray(value)) return [];
    const used = new Set();
    return value.slice(0, 40).map(s => {
        if(!s || typeof s !== 'object' || Array.isArray(s)) return null;
        let id = typeof s.id === 'string' ? s.id.trim() : '';
        if(!CUSTOM_SECTION_ID_RE.test(id) || id.length > CUSTOM_SECTION_ID_MAX || used.has(id)) id = makeCustomSectionId();
        used.add(id);
        const title = typeof s.title === 'string' ? s.title.slice(0, CUSTOM_SECTION_TITLE_MAX) : '';
        const items = Array.isArray(s.items)
            ? s.items.filter(v => typeof v === 'string').slice(0, CUSTOM_SECTION_ITEMS_MAX).map(v => v.slice(0, CUSTOM_SECTION_ITEM_MAX))
            : [];
        return { id, title, items };
    }).filter(Boolean);
}
window.normalizeCustomSections = normalizeCustomSections;

// desconocidos/duplicados y se añaden al final los que falten. Los ids custom-*
// solo son válidos si existen entre las secciones del CV que se está normalizando.
function normalizeSectionOrder(value, data){
    const validIds = CV_SECTION_IDS.concat(customIdsFrom(data || cvData));
    const valid = Array.isArray(value) ? value.filter((id,i,arr)=>validIds.includes(id) && arr.indexOf(id)===i) : [];
    validIds.forEach(id=>{ if(!valid.includes(id)) valid.push(id); });
    return valid;
}
function normalizeHiddenSections(value, data){
    const validIds = CV_SECTION_IDS.concat(customIdsFrom(data || cvData));
    return Array.isArray(value) ? value.filter((id,i,arr)=>validIds.includes(id) && arr.indexOf(id)===i) : [];
}
// en el orden efectivo; las vacías siguen siendo filtradas por cada plantilla.
window.getCvSectionOrder = data => {
    const hidden = normalizeHiddenSections(data?.hiddenSections, data);
    return normalizeSectionOrder(data?.sectionOrder, data).filter(id => !hidden.includes(id));
};
window.renderCvSections = (data, htmlById) => window.getCvSectionOrder(data).map(id => {
    if(/^custom-/.test(id)) return window.renderCustomSections(data, id);
    return (htmlById && htmlById[id]) || '';
}).join('');

// Devuelve HTML escapado. Con onlyId se usa desde renderCvSections para colocar
// cada sección en su posición exacta dentro del pipe compartido de plantillas.
window.renderCustomSections = function(data, onlyId){
    const sections = normalizeCustomSections(data && data.customSections);
    return window.getCvSectionOrder(data).filter(id => /^custom-/.test(id) && (!onlyId || id === onlyId)).map(id => {
        const sec = sections.find(s => s.id === id);
        if(!sec || !sec.title.trim()) return '';
        const bullets = sec.items.filter(v => v.trim()).map(v => `<li>${window.escapeHtml(v)}</li>`).join('');
        if(!bullets) return '';
        return `<section class="cv-section custom-section" data-custom-id="${window.escapeHtml(sec.id)}"><h2>${window.escapeHtml(sec.title)}</h2><ul>${bullets}</ul></section>`;
    }).join('');
};

window.addCustomSection = function(title){
    if(!Array.isArray(cvData.customSections)) cvData.customSections = [];
    const sec = {
        id: makeCustomSectionId(),
        title: typeof title === 'string' ? title.slice(0, CUSTOM_SECTION_TITLE_MAX) : '',
        items: []
    };
    cvData.customSections.push(sec);
    cvData.sectionOrder = normalizeSectionOrder(cvData.sectionOrder, cvData);
    const store = window.cvStoreApi && window.cvStoreApi.getStore && window.cvStoreApi.getStore();
    if(store && window.cvStoreApi.save) window.cvStoreApi.save();
    return sec;
};

// ==================== 3b. PREFERENCIAS VISUALES POR CV ====================
// Las preferencias viven en el entry del store v2 (cvStore.cvs[id].prefs), no en
// cvData. Así cambiar el estilo no altera los datos escritos por el usuario ni
// la validación/importación de las 10 secciones.
const CV_PREF_DEFAULTS = Object.freeze({ accent: '#3b82f6', font: 'sistema', density: 'normal', photoShape: 'circulo', paper: 'A4' });
const CV_FONT_CHOICES = ['sistema', 'serif', 'sans', 'mono'];
const CV_DENSITY_CHOICES = ['compacta', 'normal', 'aireada'];
const CV_PHOTO_SHAPE_CHOICES = ['circulo', 'redondeado', 'cuadrado'];
const CV_PAPER_CHOICES = ['A4', 'Carta'];
const CV_FONT_STACKS = {
    sistema: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    sans: 'Arial, Helvetica, sans-serif',
    mono: '"Courier New", Courier, monospace'
};
const CV_DENSITY_SCALES = { compacta: '0.85', normal: '1', aireada: '1.2' };
const CV_PHOTO_RADIUS = { circulo: '50%', redondeado: '14%', cuadrado: '0' };
const CV_PREF_LABELS = {
    sistema: 'Sistema', serif: 'Serif', sans: 'Sans', mono: 'Mono',
    compacta: 'Compacta', normal: 'Normal', aireada: 'Aireada',
    circulo: 'Círculo', redondeado: 'Cuadrado redondeado', cuadrado: 'Cuadrado',
    A4: 'A4', Carta: 'Carta'
};
// Regex estricta (3 o 6 hexadecimales): nunca se interpola en HTML ni en SVG.
function normalizeAccent(value){
    const s = typeof value === 'string' ? value.trim() : '';
    return /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(s) ? s.toLowerCase() : CV_PREF_DEFAULTS.accent;
}
function normalizeCvPrefs(value){
    const raw = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    const pick = (key, choices) => choices.includes(raw[key]) ? raw[key] : CV_PREF_DEFAULTS[key];
    return {
        accent: normalizeAccent(raw.accent),
        font: pick('font', CV_FONT_CHOICES),
        density: pick('density', CV_DENSITY_CHOICES),
        photoShape: pick('photoShape', CV_PHOTO_SHAPE_CHOICES),
        paper: pick('paper', CV_PAPER_CHOICES)
    };
}
window.cvPrefDefaults = { ...CV_PREF_DEFAULTS };
window.cvPrefChoices = { fonts: CV_FONT_CHOICES.slice(), densities: CV_DENSITY_CHOICES.slice(), photoShapes: CV_PHOTO_SHAPE_CHOICES.slice(), papers: CV_PAPER_CHOICES.slice() };
window.cvPrefLabels = { ...CV_PREF_LABELS };
window.normalizeCvPrefs = normalizeCvPrefs;
window.normalizeAccentColor = normalizeAccent;

// Aplica las variables CSS al raíz de .cv-preview. Con los valores por defecto
// se ELIMINA la variable inline para no sobrescribir el acento/tipografía/radio
// propios de cada plantilla: así sus var(..., fallback) siguen
// funcionando. Las claves crudas sí se escriben siempre en data-*/--cv-*-key.
window.applyCvPrefs = function(prefs, rootEl){
    const p = normalizeCvPrefs(prefs);
    const root = rootEl || document.querySelector('.cv-preview') || document.getElementById('livePreview');
    if(root && root.style && typeof root.style.setProperty === 'function'){
        const setVar = (name, value, esDefault) => {
            if(esDefault && typeof root.style.removeProperty === 'function') root.style.removeProperty(name);
            else root.style.setProperty(name, value);
        };
        setVar('--cv-accent', p.accent, p.accent === CV_PREF_DEFAULTS.accent);
        setVar('--cv-font', CV_FONT_STACKS[p.font], p.font === CV_PREF_DEFAULTS.font);
        setVar('--cv-density', CV_DENSITY_SCALES[p.density], p.density === CV_PREF_DEFAULTS.density);
        setVar('--cv-photo-shape', CV_PHOTO_RADIUS[p.photoShape], p.photoShape === CV_PREF_DEFAULTS.photoShape);
        root.style.setProperty('--cv-font-key', p.font);
        root.style.setProperty('--cv-density-key', p.density);
        root.style.setProperty('--cv-photo-shape-key', p.photoShape);
        if(root.setAttribute){
            root.setAttribute('data-font', p.font);
            root.setAttribute('data-density', p.density);
            root.setAttribute('data-photo-shape', p.photoShape);
            root.setAttribute('data-paper', p.paper === 'Carta' ? 'letter' : 'a4');
        }
    }
    if(typeof document !== 'undefined' && document.body && document.body.setAttribute){
        document.body.setAttribute('data-cv-paper', p.paper === 'Carta' ? 'letter' : 'a4');
    }
    // @page dinámico: regla propia, posterior a styles.css, sin tocar CSS.
    if(typeof document !== 'undefined' && document.head){
        let style = document.getElementById('cvPaperPageStyle');
        if(!style){ style = document.createElement('style'); style.id = 'cvPaperPageStyle'; document.head.appendChild(style); }
        const css = `@page { size: ${p.paper === 'Carta' ? 'Letter' : 'A4'}; margin: 12mm; }`;
        if(style.textContent !== css) style.textContent = css;
    }
    return p;
};

// Estimación orientativa: altura renderizada frente a la altura útil de la página.
// Nunca bloquea la impresión.
window.estimatePages = function(previewEl){
    const preview = previewEl || document.getElementById('livePreview') || document.querySelector('.cv-preview');
    const counter = document.getElementById('pageCounter');
    const paper = (typeof window.getCvPrefs === 'function' ? window.getCvPrefs() : CV_PREF_DEFAULTS).paper;
    const pxPerPage = paper === 'Carta' ? 1056 : 1123;
    const height = preview ? (Number(preview.scrollHeight) || Number(preview.offsetHeight) || 0) : 0;
    const pages = height > 0 ? Math.max(1, Math.ceil(height / Math.round(pxPerPage * 0.92))) : 1;
    if(counter && typeof counter.textContent === 'string'){
        const txt = `≈ ${pages} ${window.tr(pages === 1 ? 'página' : 'páginas')} (${window.tr('orientativo')})`;
        if(counter.textContent !== txt) counter.textContent = txt;
    }
    return pages;
};

// ==================== 3c. CARTA, POSTULACIONES Y PLANTILLA POR CV ====================
// Estos datos viven en el entry del almacén, igual que prefs: editarlos no
// modifica ninguna de las 10 secciones escritas por el usuario.
const LETTER_TEMPLATES = ['formal', 'corta'];
const LETTER_LIMITS = { destinatario: 120, ciudad: 80, fecha: 60, cuerpo: 12000 };
const APP_STATUSES = ['Enviada', 'Entrevista', 'Rechazada', 'Aceptada'];
const APP_LIMITS = { empresa: 120, puesto: 120, fecha: 60, enlace: 500, notas: 500 };
const CV_TEMPLATE_FALLBACK = 'classic';

function textField(value, max){ return typeof value === 'string' ? value.slice(0, max) : ''; }
function normalizeLetter(value){
    const raw = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    return {
        destinatario: textField(raw.destinatario, LETTER_LIMITS.destinatario),
        ciudad: textField(raw.ciudad, LETTER_LIMITS.ciudad),
        fecha: textField(raw.fecha, LETTER_LIMITS.fecha),
        cuerpo: textField(raw.cuerpo, LETTER_LIMITS.cuerpo),
        plantilla: LETTER_TEMPLATES.includes(raw.plantilla) ? raw.plantilla : LETTER_TEMPLATES[0],
        actualizado: typeof raw.actualizado === 'string' ? raw.actualizado.slice(0, 40) : ''
    };
}
function normalizeApplications(value){
    if(!Array.isArray(value)) return [];
    const used = new Set();
    return value.slice(0, 200).map(a => {
        if(!a || typeof a !== 'object' || Array.isArray(a)) return null;
        let id = typeof a.id === 'string' ? a.id.trim().slice(0, 60) : '';
        if(!id || used.has(id)) id = 'app_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
        used.add(id);
        return {
            id,
            empresa: textField(a.empresa, APP_LIMITS.empresa),
            puesto: textField(a.puesto, APP_LIMITS.puesto),
            fecha: textField(a.fecha, APP_LIMITS.fecha),
            estado: APP_STATUSES.includes(a.estado) ? a.estado : APP_STATUSES[0],
            enlace: textField(a.enlace, APP_LIMITS.enlace),
            notas: textField(a.notas, APP_LIMITS.notas)
        };
    }).filter(Boolean);
}
function normalizeCvTemplate(value){
    return typeof value === 'string' && /^[a-z0-9_-]{1,40}$/.test(value) ? value : CV_TEMPLATE_FALLBACK;
}
window.normalizeLetter = normalizeLetter;
window.normalizeApplications = normalizeApplications;
window.normalizeCvTemplate = normalizeCvTemplate;
window.letterTemplates = LETTER_TEMPLATES.slice();
window.appStatuses = APP_STATUSES.slice();

let cvData = {
    personal: { fullName: '', jobTitle: '', birthDate: '', address: '', mobilePhone: '', homePhone: '', email: '', linkedin: '', website: '', availability: '', facebook: '', instagram: '', github: '', photoDataURL: '', profileSummary: '' },
    workExperiences: [], educationList: [], references: [], achievements: [], projects: [], publications: [], skills: [], languages: [], certifications: [],
    sectionOrder: CV_SECTION_IDS.slice(), hiddenSections: [], customSections: []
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
        sectionOrder: CV_SECTION_IDS.slice(), hiddenSections: [], customSections: []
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
        target.customSections = normalizeCustomSections(target.customSections);
        if(target.personal.profileSummary===undefined) target.personal.profileSummary='';
        if(target.personal.jobTitle===undefined) target.personal.jobTitle='';
        if(target.personal.photoDataURL===undefined) target.personal.photoDataURL='';
        ['linkedin','website','availability'].forEach(k=>{ if(target.personal[k]===undefined) target.personal[k]=''; });
        target.personal.availability = normalizeAvailability(target.personal.availability);
        if(Array.isArray(target.references)) target.references.forEach(r=>{ if(r && typeof r === 'object' && r.email===undefined) r.email=''; });
        target.sectionOrder = normalizeSectionOrder(target.sectionOrder, target);
        target.hiddenSections = normalizeHiddenSections(target.hiddenSections, target);
    }
    // Sin argumento migra el CV activo; con uno, migra ese objeto (se usa al
    // añadir un CV importado sin tocar el estado global).
    window.migrateCvData = target => migrate(target || cvData);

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
            updatedAt: typeof updatedAt === 'string' ? updatedAt : new Date().toISOString(),
            // Migración aditiva; los datos del entry se reparan sin tocar
            // ninguna de las secciones escritas por el usuario.
            prefs: normalizeCvPrefs(meta?.prefs ?? raw?.prefs),
            letter: normalizeLetter(meta?.letter ?? raw?.letter),
            applications: normalizeApplications(meta?.applications ?? raw?.applications),
            template: normalizeCvTemplate(meta?.template ?? raw?.template)
        };
    }
    function freshStore(){
        const id = makeId();
        return { schemaVersion: SCHEMA_VERSION, activeId: id, cvs: { [id]: {
            name:'Mi CV', data: createEmptyCvData(), currentStep:0, updatedAt:new Date().toISOString(),
            prefs: normalizeCvPrefs(), letter: normalizeLetter(), applications: [], template: CV_TEMPLATE_FALLBACK
        } } };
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
            payload.cvs[id] = {
                name: e.name, data: e.data, currentStep: e.currentStep,
                prefs: normalizeCvPrefs(e.prefs),
                letter: normalizeLetter(e.letter),
                applications: normalizeApplications(e.applications),
                template: normalizeCvTemplate(e.template)
            };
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

    // API pública de preferencias del CV activo (entry-level, no cvData).
    window.getCvPrefs = () => {
        const entry = cvStore && cvStore.cvs[cvStore.activeId];
        return normalizeCvPrefs(entry ? entry.prefs : null);
    };
    window.setCvPref = partial => {
        const entry = cvStore && cvStore.cvs[cvStore.activeId];
        if(!entry) return normalizeCvPrefs();
        const prev = normalizeCvPrefs(entry.prefs);
        const patch = partial && typeof partial === 'object' && !Array.isArray(partial) ? partial : {};
        const next = normalizeCvPrefs(Object.assign({}, prev, patch));
        entry.prefs = next;
        const preview = document.getElementById('livePreview') || document.querySelector('.cv-preview');
        window.applyCvPrefs(next, preview); // también actualiza body/@page fuera del paso 9
        if(preview) window.estimatePages(preview);
        save(); // persistencia inmediata; el autoguardado sigue detectando cambios
        return next;
    };

    window.getCvLetter = () => normalizeLetter((cvStore && cvStore.cvs[cvStore.activeId] || {}).letter);
    window.setCvLetter = partial => {
        const entry = cvStore && cvStore.cvs[cvStore.activeId];
        if(!entry) return normalizeLetter();
        const prev = normalizeLetter(entry.letter);
        const patch = partial && typeof partial === 'object' && !Array.isArray(partial) ? partial : {};
        const next = normalizeLetter(Object.assign({}, prev, patch, { actualizado: new Date().toISOString() }));
        entry.letter = next;
        save();
        return next;
    };
    window.getActiveApplications = () => normalizeApplications((cvStore && cvStore.cvs[cvStore.activeId] || {}).applications);
    window.setActiveApplications = list => {
        const entry = cvStore && cvStore.cvs[cvStore.activeId];
        if(!entry) return [];
        entry.applications = normalizeApplications(list);
        save();
        return entry.applications;
    };
    window.getCvTemplate = id => {
        const key = id || (cvStore && cvStore.activeId);
        return normalizeCvTemplate(cvStore && cvStore.cvs[key] && cvStore.cvs[key].template);
    };
    window.setCvTemplate = id => {
        const entry = cvStore && cvStore.cvs[cvStore.activeId];
        if(!entry) return CV_TEMPLATE_FALLBACK;
        entry.template = normalizeCvTemplate(id);
        save();
        return entry.template;
    };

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
        normalizePrefs: normalizeCvPrefs,
        prefsDefaults: { ...CV_PREF_DEFAULTS },
        normalizeLetter, normalizeApplications, normalizeCvTemplate,
        emptyLetter: () => normalizeLetter(),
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
(function initSelectedTemplate(){
    const store = window.cvStoreApi.getStore();
    const entry = store && store.cvs[store.activeId];
    selectedTemplate = normalizeCvTemplate(entry && entry.template);
})();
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
    stepContent.innerHTML = `<h2 style="margin-bottom:1rem;" tabindex="-1">${window.tr('📝 Datos Personales')}</h2><div class="cv-manager" role="group" aria-label="${window.tr('Gestión de CV')}"><div class="cv-manager-row"><div class="form-group cv-select-group"><label for="cvSelector">${window.tr('CV activo')}</label><select id="cvSelector">${cvOptions}</select></div><button type="button" id="newCvBtn" class="secondary">${window.tr('➕ Nuevo CV')}</button><button type="button" id="duplicateCvBtn" class="secondary">${window.tr('⧉ Duplicar CV')}</button><button type="button" id="renameCvBtn" class="secondary">${window.tr('✏️ Renombrar')}</button><button type="button" id="deleteCvBtn" class="danger" style="background:#dc2626;">${window.tr('🗑️ Eliminar CV')}</button><button type="button" id="undoBtn" class="secondary undo-btn" disabled>${window.tr('↶ Deshacer último cambio')}</button><span id="undoStatus" class="visually-hidden" role="status" aria-live="polite" data-undo-status></span></div></div><div style="display:flex;justify-content:space-between;gap:0.8rem;margin-bottom:1.5rem;flex-wrap:wrap;"><button id="resetDataBtn" class="danger" style="background:#dc2626;">${window.tr('🗑️ Borrar datos del CV actual')}</button><button type="button" id="loadSampleBtn" class="secondary">${window.tr('✨ Cargar ejemplo')}</button><div style="display:flex;gap:0.5rem;align-items:flex-end;flex-wrap:wrap;"><button id="exportDataBtn">${window.tr('💾 Exportar')}</button><button type="button" id="exportAllBtn">${window.tr('💾 Exportar todos')}</button>${importModeHtml()}<label for="importFileInput" class="visually-hidden">${window.tr('📂 Cargar')}</label><button type="button" id="importDataBtn" class="import-btn" aria-label="${window.tr('Cargar CV desde archivo')}">${window.tr('📂 Cargar')}</button><input type="file" id="importFileInput" accept=".json" style="display:none;"></div></div><div class="form-grid">${fieldsHtml}<div class="form-group" style="grid-column:1/-1;"><label for="profileSummary">${window.tr('Resumen profesional / Perfil')}</label><textarea id="profileSummary" rows="3" placeholder="Breve descripción de tu perfil profesional...">${window.escapeHtml(p.profileSummary||'')}</textarea></div><div class="form-group"><label for="photoUpload">${window.tr('📸 Foto')}</label><input type="file" id="photoUpload" accept="image/jpeg,image/png"><img id="photoPreview" class="photo-preview" alt="${window.tr('Vista previa de tu foto de perfil')}" src="${window.escapeHtml(p.photoDataURL||window.defaultAvatarUrl(p.fullName, '3b82f6'))}"><button type="button" id="removePhotoBtn" class="secondary remove-photo-btn">${window.tr('🗑️ Quitar foto')}</button></div></div><div class="nav-buttons"><button class="secondary" disabled>${window.tr('◀ Anterior')}</button><button id="nextStepBtn">${window.tr('Continuar ➤')}</button></div>`;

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
    // La forma de foto elegida también se refleja en la miniatura del paso 0.
    // Con el default se retira el inline (deja el estilo original de la plantilla).
    const thumb = document.getElementById('photoPreview');
    if(thumb && thumb.style){
        const forma = window.getCvPrefs().photoShape;
        if(forma === CV_PREF_DEFAULTS.photoShape && typeof thumb.style.removeProperty === 'function'){
            thumb.style.removeProperty('border-radius');
            thumb.style.removeProperty('--cv-photo-shape');
        } else {
            const radius = CV_PHOTO_RADIUS[forma];
            thumb.style.borderRadius = radius;
            thumb.style.setProperty('--cv-photo-shape', radius);
        }
    }
    document.getElementById('resetDataBtn')?.addEventListener('click', resetAllData);
    document.getElementById('loadSampleBtn')?.addEventListener('click', () => window.loadSampleData());
    document.getElementById('exportDataBtn')?.addEventListener('click', exportData);
    document.getElementById('exportAllBtn')?.addEventListener('click', window.exportAllCvs);
    wireImportMode();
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
// Exporta la colección completa en el mismo formato v2 que se usa al guardar.
window.exportAllCvs = function(){
    api.sync();
    const store = api.getStore();
    const payload = { schemaVersion: SCHEMA_VERSION, activeId: store.activeId, cvs: JSON.parse(JSON.stringify(store.cvs)) };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
    a.download = 'todos_mis_cv.json';
    a.click();
    if(URL.revokeObjectURL) setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    alert(window.tr('✅ Todos los CV exportados.'));
    api.save();
    return payload;
};

// El modo de importación se recuerda durante la sesión por si el archivo se
// carga desde el paso 9, donde el selector también está disponible.
let importMode = 'replace';
function importModeHtml(){
    return `<div class="form-group import-mode-group"><label for="importMode">${window.tr('Modo de importación')}</label><select id="importMode"><option value="replace" ${importMode === 'replace' ? 'selected' : ''}>${window.tr('Reemplazar')}</option><option value="merge" ${importMode === 'merge' ? 'selected' : ''}>${window.tr('Fusionar')}</option></select></div>`;
}
function wireImportMode(){
    const sel = document.getElementById('importMode');
    if(!sel) return;
    sel.value = importMode;
    sel.addEventListener('change', e => { importMode = e.target.value === 'merge' ? 'merge' : 'replace'; });
}
function getImportMode(){
    const sel = document.getElementById('importMode');
    if(sel && (sel.value === 'merge' || sel.value === 'replace')) return sel.value;
    return importMode === 'merge' ? 'merge' : 'replace';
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
    const meta = { prefs: imp.prefs, letter: imp.letter, applications: imp.applications, template: imp.template };
    if(imp.schemaVersion === undefined || imp.schemaVersion === 1) return Object.assign({ mode:'data', data:imp }, meta);
    if(imp.schemaVersion !== SCHEMA_VERSION) return null;
    if(imp.data && typeof imp.data === 'object' && !Array.isArray(imp.data)){
        return Object.assign({ mode:'data', data:imp.data, name:imp.name, step:imp.currentStep }, meta);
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
    clean.customSections = normalizeCustomSections(imp.customSections);
    return clean;
}
function captureActiveState(){
    api.sync();
    const store = api.getStore(), entry = store.cvs[store.activeId];
    return {
        id: store.activeId, data: JSON.parse(JSON.stringify(cvData)), step: currentStep,
        letter: normalizeLetter(entry && entry.letter),
        applications: normalizeApplications(entry && entry.applications),
        template: normalizeCvTemplate(entry && entry.template)
    };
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
        // Reemplazo profundo: quitar claves añadidas después del snapshot y
        // copiar los valores del snapshot con clon profundo (no Object.assign).
        Object.keys(cvData).forEach(k => {
            if(!Object.prototype.hasOwnProperty.call(before.data, k)) delete cvData[k];
        });
        Object.keys(before.data).forEach(k => {
            cvData[k] = JSON.parse(JSON.stringify(before.data[k]));
        });
        currentStep = clampStep(before.step);
        const entry = store.cvs[before.id];
        if(before.letter !== undefined) entry.letter = normalizeLetter(before.letter);
        if(before.applications !== undefined) entry.applications = normalizeApplications(before.applications);
        if(before.template !== undefined) entry.template = normalizeCvTemplate(before.template);
        selectedTemplate = normalizeCvTemplate(entry.template);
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

// Las importaciones en modo fusión añaden entradas nuevas: nunca reutilizan un
// id del archivo y renombran los CV cuyo nombre ya existe en la colección.
function freshImportedId(cvs){
    let id = api.makeId();
    while(Object.prototype.hasOwnProperty.call(cvs, id)) id = api.makeId();
    return id;
}
function uniqueImportedName(base, nombres){
    const existing = Array.isArray(nombres) ? nombres.slice()
        : Object.keys(nombres || {}).map(k => nombres[k] && nombres[k].name);
    let nombre = api.cleanName(base, 'CV importado');
    if(!existing.includes(nombre)) return nombre;
    for(let n = 2; n < 1000; n++){
        const sufijo = ` (${n})`;
        const candidato = nombre.slice(0, Math.max(1, 60 - sufijo.length)) + sufijo;
        if(!existing.includes(candidato)) return candidato;
    }
    return `${nombre.slice(0, 48)} (${Date.now().toString(36)})`.slice(0, 60);
}
function makeImportedEntry(name, data, meta, fallbackName){
    const m = meta && typeof meta === 'object' ? meta : {};
    const d = data && typeof data === 'object' ? data : {};
    const pick = key => m[key] !== undefined ? m[key] : d[key];
    return {
        name: api.cleanName(name, fallbackName),
        data,
        currentStep: clampStep(m.step),
        updatedAt: new Date().toISOString(),
        prefs: normalizeCvPrefs(pick('prefs')),
        letter: normalizeLetter(pick('letter')),
        applications: normalizeApplications(pick('applications')),
        template: normalizeCvTemplate(pick('template'))
    };
}
function prepareStoreEntries(entriesObj){
    const list = [];
    for(const id of Object.keys(entriesObj)){
        const raw = entriesObj[id];
        const datos = raw && typeof raw === 'object' ? unwrapDefectiveCvData(raw.data) : null;
        if(!raw || typeof raw !== 'object' || !datos || typeof datos !== 'object' || !validateImportData(datos)) return null;
        list.push({
            sourceId: id,
            name: api.cleanName(raw.name, 'Mi CV'),
            data: cleanImportedData(datos),
            meta: { step: raw.currentStep, prefs: raw.prefs, letter: raw.letter, applications: raw.applications, template: raw.template }
        });
    }
    return list;
}
function finishMerge(message){
    const store = api.getStore();
    if(!Object.prototype.hasOwnProperty.call(store.cvs, store.activeId)) store.activeId = Object.keys(store.cvs)[0];
    api.save();
    renderCurrentStep();
    window.refreshCompletion();
    alert(message);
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
            const modo = getImportMode();
            if(payload.mode === 'data'){
                const datos = unwrapDefectiveCvData(payload.data);
                if(!validateImportData(datos)){ alert('❌ Formato incorrecto.'); e.target.value=''; return; }
                if(modo === 'merge'){
                    const before = captureWholeStore();
                    const id = freshImportedId(store.cvs);
                    const nombreBase = payload.name !== undefined ? payload.name
                        : (datos.personal && typeof datos.personal.fullName === 'string' ? datos.personal.fullName : '');
                    const data = Object.assign(api.emptyData(), cleanImportedData(datos));
                    window.migrateCvData(data);
                    const nombres = Object.keys(store.cvs).map(k => store.cvs[k] && store.cvs[k].name);
                    const nombre = uniqueImportedName(nombreBase, nombres);
                    store.cvs[id] = makeImportedEntry(nombre, data, {
                        step: payload.step,
                        prefs: payload.prefs !== undefined ? payload.prefs : datos.prefs,
                        letter: payload.letter !== undefined ? payload.letter : datos.letter,
                        applications: payload.applications !== undefined ? payload.applications : datos.applications,
                        template: payload.template !== undefined ? payload.template : datos.template
                    }, 'CV importado');
                    api.registerUndo('fusionar CV importado', () => restoreImportStore(before, [id]));
                    finishMerge('✅ CV añadido a tu colección.');
                } else {
                    const before = captureActiveState();
                    registerDataUndo('importar datos', before);
                    Object.assign(cvData, cleanImportedData(datos));
                    window.migrateCvData();
                    const importedPrefs = payload.prefs !== undefined ? payload.prefs : datos.prefs;
                    if(importedPrefs !== undefined) store.cvs[before.id].prefs = normalizeCvPrefs(importedPrefs);
                    store.cvs[before.id].letter = normalizeLetter(payload.letter !== undefined ? payload.letter : datos.letter);
                    store.cvs[before.id].applications = normalizeApplications(payload.applications !== undefined ? payload.applications : datos.applications);
                    store.cvs[before.id].template = normalizeCvTemplate(payload.template !== undefined ? payload.template : datos.template);
                    selectedTemplate = normalizeCvTemplate(store.cvs[before.id].template);
                    if(payload.name !== undefined) store.cvs[before.id].name = api.cleanName(payload.name, store.cvs[before.id].name);
                    finalizeDataChange('✅ Datos importados.');
                }
            } else {
                const preparados = prepareStoreEntries(payload.entries);
                if(!preparados){ alert('❌ Formato incorrecto.'); e.target.value=''; return; }
                if(modo === 'merge'){
                    const before = captureWholeStore();
                    const importedIds = [];
                    const nombres = Object.keys(store.cvs).map(k => store.cvs[k] && store.cvs[k].name);
                    preparados.forEach(item => {
                        const id = freshImportedId(store.cvs);
                        const nombre = uniqueImportedName(item.name, nombres);
                        nombres.push(nombre);
                        const data = Object.assign(api.emptyData(), item.data);
                        window.migrateCvData(data);
                        store.cvs[id] = makeImportedEntry(nombre, data, item.meta, 'Mi CV');
                        importedIds.push(id);
                    });
                    api.registerUndo('fusionar CV', () => restoreImportStore(before, importedIds));
                    finishMerge('✅ CV añadidos a tu colección.');
                } else {
                    const entries = {};
                    preparados.forEach(item => {
                        entries[item.sourceId] = makeImportedEntry(item.name, item.data, item.meta, 'Mi CV');
                    });
                    const before = captureWholeStore();
                    const importedIds = Object.keys(entries); // copia estable: store.cvs apunta al mismo objeto
                    api.registerUndo('importar CV', () => restoreImportStore(before, importedIds));
                    store.cvs = entries;
                    store.activeId = Object.prototype.hasOwnProperty.call(entries, payload.activeId) ? payload.activeId : Object.keys(entries)[0];
                    cvData = store.cvs[store.activeId].data;
                    currentStep = clampStep(store.cvs[store.activeId].currentStep);
                    selectedTemplate = normalizeCvTemplate(store.cvs[store.activeId].template);
                    seedCompletedSteps();
                    alert('✅ Datos importados.'); api.save(); renderCurrentStep(); window.refreshCompletion();
                }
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

// CV ficticio completo. Datos inventados, sin red ni servicios externos.
function buildSampleCvData(){
    return {
        personal: {
            fullName: 'Ana García López', jobTitle: 'Desarrolladora de Software', birthDate: '',
            address: 'Calle Falsa 123, Madrid, España', mobilePhone: '+34612345678', homePhone: '',
            email: 'ana.garcia@ejemplo.com', linkedin: 'https://linkedin.com/in/anagarcia',
            website: 'https://ejemplo.com', availability: 'Remoto', facebook: '', instagram: '', github: 'https://github.com/anagarcia',
            photoDataURL: '', profileSummary: 'Desarrolladora full stack con más de 8 años de experiencia creando aplicaciones web accesibles y escalables. Enfocada en mejorar la experiencia de usuario y la calidad del código.'
        },
        workExperiences: [
            { jobTitle: 'Desarrolladora Frontend Senior', company: 'Acme Tech', startDate: 'Ene 2021', endDate: 'Actualidad', description: 'Lideré la migración a componentes reutilizables y reduce los tiempos de carga en un 35%. Colaboré con diseño y producto en 12 lanzamientos.' },
            { jobTitle: 'Desarrolladora Web', company: 'Soluciones Delta', startDate: 'Jun 2018', endDate: 'Dic 2020', description: 'Implementé APIs REST y paneles de análisis que aumentaron la productividad del equipo en un 20%.' }
        ],
        educationList: [
            { study: 'Grado en Ingeniería Informática', institution: 'Universidad Complutense de Madrid', periodStart: '2014', periodEnd: '2018', status: 'finalizado', duration: '4 años', description: 'Proyecto final sobre accesibilidad web y renderizado de interfaces.' }
        ],
        references: [
            { name: 'Juan Pérez', phone: '+34600000001', relation: 'Ex jefe', email: 'juan@ejemplo.com' }
        ],
        achievements: ['Reduje un 35% el tiempo de carga de la aplicación principal', 'Mentoricé a 4 desarrolladores junior durante dos años'],
        projects: [
            { name: 'Panel de Analítica Local', description: 'Herramienta para visualizar métricas sin enviar datos a servidores externos.', technologies: 'JavaScript, CSS, Node.js', url: 'https://github.com/anagarcia/panel' }
        ],
        publications: [],
        skills: ['JavaScript', 'TypeScript', 'React', 'Accesibilidad web', 'SQL', 'Git'],
        languages: [
            { name: 'Español', level: 'Nativo' }, { name: 'Inglés', level: 'Avanzado (C1)' },
            { name: 'Francés', level: 'Intermedio (B1)' }, { name: 'Portugués', level: 'Básico (A2)' }
        ],
        certifications: [
            { name: 'Certificación en Accesibilidad Web', institution: 'W3C', date: '2023', url: 'https://ejemplo.com/certificacion' }
        ],
        sectionOrder: CV_SECTION_IDS.slice(), hiddenSections: [], customSections: []
    };
}
window.loadSampleData = function(){
    if(!confirm('⚠️ ¿Cargar un CV de ejemplo? Se reemplazarán los datos del CV activo. Podrás recuperarlos con «Deshacer último cambio».')) return false;
    const before = captureActiveState();
    registerDataUndo('cargar ejemplo', before);
    Object.assign(cvData, buildSampleCvData());
    window.migrateCvData();
    finalizeDataChange('✅ CV de ejemplo cargado. Puedes deshacerlo con «Deshacer último cambio».');
    return true;
};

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
    selectedTemplate = normalizeCvTemplate(store.cvs[id].template);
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
    store.cvs[id] = {
        name: api.cleanName(respuesta, base), data: api.emptyData(), currentStep: 0,
        updatedAt: new Date().toISOString(), prefs: normalizeCvPrefs(),
        letter: normalizeLetter(), applications: [], template: CV_TEMPLATE_FALLBACK
    };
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
        updatedAt: new Date().toISOString(),
        prefs: normalizeCvPrefs(actual.prefs),
        letter: normalizeLetter(actual.letter),
        applications: normalizeApplications(actual.applications),
        template: normalizeCvTemplate(actual.template)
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
    selectedTemplate = normalizeCvTemplate(store.cvs[siguiente].template);
    atsOfferText = '';
    seedCompletedSteps();
    api.registerUndo('eliminar CV', () => {
        const pares = Object.entries(store.cvs);
        pares.splice(indice, 0, [id, JSON.parse(JSON.stringify(eliminado))]);
        store.cvs = Object.fromEntries(pares);
        store.activeId = id;
        cvData = store.cvs[id].data;
        currentStep = clampStep(store.cvs[id].currentStep);
        selectedTemplate = normalizeCvTemplate(store.cvs[id].template);
        seedCompletedSteps(); atsOfferText=''; renderCurrentStep(); api.save(); window.refreshCompletion();
    });
    renderCurrentStep();
    api.save();
}

window.cvManager = { createNewCv, duplicateCv, renameCv, deleteCv, switchCv, undoLastChange, getStore: api.getStore };

// ==================== 10c. COMPARTIR: VCARD Y QR LOCAL ====================
// Datos de contacto en un formato estándar y código QR dibujado en el equipo.
// Ninguna de las dos acciones envía información a un servicio externo.
function vcardEscape(value){
    return String(value === undefined || value === null ? '' : value)
        .replace(/\\/g, '\\\\')
        .replace(/\r\n|\r|\n/g, '\\n')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,');
}
function vcardUrl(value){
    const s = typeof value === 'string' ? value.trim() : '';
    return /^https?:\/\/\S+$/i.test(s) ? s : '';
}
window.buildVCard = function(entry){
    const source = entry && typeof entry === 'object' ? entry : cvData;
    const d = source && source.data && typeof source.data === 'object' && source.data.personal ? source.data : source;
    const p = d && d.personal && typeof d.personal === 'object' ? d.personal : {};
    const val = key => typeof p[key] === 'string' ? p[key].trim() : '';
    const fullName = val('fullName');
    const palabras = fullName.split(/\s+/).filter(Boolean);
    const nombre = palabras.shift() || '';
    const apellidos = palabras.join(' ');
    const works = Array.isArray(d && d.workExperiences) ? d.workExperiences : [];
    const primera = works.find(w => w && typeof w === 'object'
        && (String(w.jobTitle || '').trim() || String(w.company || '').trim())) || {};
    const titulo = String(primera.jobTitle || '').trim() || String(primera.company || '').trim() || val('jobTitle');
    const campo = (key, value) => value ? `${key}:${vcardEscape(value)}` : '';
    const linkedin = vcardUrl(val('linkedin'));
    const website = vcardUrl(val('website'));
    const lineas = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:' + [vcardEscape(apellidos), vcardEscape(nombre), '', '', ''].join(';'),
        campo('FN', fullName),
        campo('TITLE', titulo),
        campo('TEL;TYPE=CELL', val('mobilePhone')),
        campo('TEL;TYPE=HOME', val('homePhone')),
        campo('EMAIL;TYPE=INTERNET', val('email')),
        val('address') ? 'ADR;TYPE=HOME:;;' + vcardEscape(val('address')) + ';;;;' : '',
        campo('URL', linkedin),
        campo('URL', website),
        'END:VCARD'
    ];
    return lineas.filter(Boolean).join('\r\n');
};
function vcardFileBase(entry){
    const source = entry && typeof entry === 'object' ? entry : cvData;
    const d = source && source.data && typeof source.data === 'object' && source.data.personal ? source.data : source;
    const p = d && d.personal && typeof d.personal === 'object' ? d.personal : {};
    const nombre = String(p.fullName || '').trim().replace(/[^\p{L}\p{N}_-]+/gu, '_').replace(/^_+|_+$/g, '');
    return nombre || 'contacto';
}
window.downloadVCard = function(entry){
    api.sync();
    const texto = window.buildVCard(entry || cvData);
    const blob = new Blob([texto], { type: 'text/vcard' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${vcardFileBase(entry)}.vcf`;
    a.click();
    if(URL.revokeObjectURL) setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    alert('✅ vCard descargado.');
    return texto;
};

const QR_SIZE = 220;
let qrSvgCache = '';
let qrTimer = null;
function qrDefaultText(){
    const p = (cvData && cvData.personal && typeof cvData.personal === 'object') ? cvData.personal : {};
    const web = vcardUrl(typeof p.website === 'string' ? p.website : '');
    if(web) return web;
    const linkedin = vcardUrl(typeof p.linkedin === 'string' ? p.linkedin : '');
    if(linkedin) return linkedin;
    const email = typeof p.email === 'string' ? p.email.trim() : '';
    if(email && email.includes('@')) return `mailto:${email}`;
    const phone = typeof p.mobilePhone === 'string' ? p.mobilePhone.trim() : '';
    if(phone) return `tel:${phone.replace(/[^\d+]/g, '')}`;
    return typeof p.fullName === 'string' && p.fullName.trim() ? p.fullName.trim() : 'CV';
}
const QR_BYTE_LIMIT = 271;
function utf8ByteLength(text){
    if(typeof TextEncoder === 'function') return new TextEncoder().encode(String(text)).length;
    let bytes = 0;
    for(const ch of String(text)){
        const cp = ch.codePointAt(0);
        bytes += cp <= 0x7f ? 1 : cp <= 0x7ff ? 2 : cp <= 0xffff ? 3 : 4;
    }
    return bytes;
}
// El codificador local de site/qr.js expone window.makeQrSvg; si no está
// cargado, el panel muestra un aviso en lugar de depender de un servicio externo.
function makeQrMarkup(text){
    if(typeof window.makeQrSvg !== 'function') return '';
    try{
        const svg = window.makeQrSvg(text, QR_SIZE);
        return typeof svg === 'string' && svg.trim() ? svg.trim() : '';
    } catch(e){ return ''; }
}
function renderQrPreview(){
    const preview = document.getElementById('qrPreview');
    if(!preview) return '';
    const input = document.getElementById('qrText');
    const texto = (input && typeof input.value === 'string' ? input.value.trim() : '') || qrDefaultText();
    const boton = document.getElementById('downloadQrBtn');
    if(utf8ByteLength(texto) > QR_BYTE_LIMIT){
        qrSvgCache = '';
        preview.setAttribute('role','status');
        preview.textContent = window.tr('⚠️ El texto del QR es demasiado largo (máximo 271 bytes). Acórtalo para generarlo.');
        if(boton) boton.disabled = true;
        if(input && typeof input.setAttribute === 'function') input.setAttribute('aria-invalid','true');
        return '';
    }
    if(input && typeof input.removeAttribute === 'function') input.removeAttribute('aria-invalid');
    const svg = makeQrMarkup(texto);
    if(!svg){
        qrSvgCache = '';
        preview.setAttribute('role','status');
        preview.textContent = window.tr('⚠️ Generador de QR no disponible. Puedes descargar el vCard.');
        if(boton) boton.disabled = true;
        return '';
    }
    if(boton) boton.disabled = false;
    preview.setAttribute('role','img');
    preview.setAttribute('aria-label', `${window.tr('Código QR de contacto')}: ${texto}`);
    if(/^<svg[\s>]/i.test(svg)){
        if(preview.innerHTML !== svg) preview.innerHTML = svg;
    } else if(/^data:image\/svg\+xml/i.test(svg)){
        let img = preview.querySelector('img');
        if(!img || img.parentNode !== preview){ preview.innerHTML = ''; img = document.createElement('img'); preview.appendChild(img); }
        img.setAttribute('src', svg);
        img.setAttribute('alt', texto);
    } else {
        preview.textContent = svg;
    }
    qrSvgCache = svg;
    return svg;
}
function downloadQrSvg(){
    const svg = qrSvgCache || renderQrPreview();
    if(!svg){ alert('⚠️ No se pudo generar el QR.'); return false; }
    const esDatos = /^data:image\/svg\+xml/i.test(svg);
    const href = esDatos ? svg : URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = href;
    a.download = 'contacto_qr.svg';
    a.click();
    if(!esDatos && URL.revokeObjectURL) setTimeout(() => URL.revokeObjectURL(href), 1000);
    alert('✅ QR descargado en SVG.');
    return true;
}
window.downloadQrSvg = downloadQrSvg;
function sharePanelHtml(){
    return `<section id="sharePanel" aria-labelledby="sharePanelTitle">
        <h3 id="sharePanelTitle" style="margin-bottom:0.5rem;">${window.tr('📇 Compartir contacto')}</h3>
        <p>${window.tr('Descarga tus datos de contacto como vCard o genera un QR en tu navegador.')}</p>
        <div class="form-group"><label for="qrText">${window.tr('Texto del QR')}</label><input id="qrText" type="text" maxlength="271" value="${window.escapeHtml(qrDefaultText())}"></div>
        <div id="qrPreview" role="img" aria-label="${window.tr('Código QR de contacto')}"></div>
        <div class="nav-buttons">
            <button type="button" id="downloadVcfBtn">${window.tr('📇 Descargar vCard (.vcf)')}</button>
            <button type="button" id="downloadQrBtn">${window.tr('🔲 Descargar QR (SVG)')}</button>
        </div>
    </section>`;
}
function wireSharePanel(){
    if(!document.getElementById('sharePanel')) return;
    const input = document.getElementById('qrText');
    renderQrPreview();
    input?.addEventListener('input', () => {
        if(qrTimer) clearTimeout(qrTimer);
        qrTimer = setTimeout(() => { qrTimer = null; renderQrPreview(); }, 120);
    });
    document.getElementById('downloadVcfBtn')?.addEventListener('click', () => window.downloadVCard());
    document.getElementById('downloadQrBtn')?.addEventListener('click', downloadQrSvg);
}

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

// ==================== 10b. CARTA, SECCIONES, POSTULACIONES Y COMPARADOR ====================
const LETTER_LABELS = { formal: 'Formal (3 párrafos)', corta: 'Corta (1 párrafo)' };
function letterValue(v){ return typeof v === 'string' ? v.trim() : ''; }

// Texto fijo con datos del CV: ninguna rama depende de campos opcionales.
function buildLetterBody(plantilla, cv){
    const d = cv && typeof cv === 'object' ? cv : cvData;
    const p = (d && d.personal && typeof d.personal === 'object') ? d.personal : {};
    const nombre = letterValue(p.fullName), puesto = letterValue(p.jobTitle);
    const works = Array.isArray(d && d.workExperiences) ? d.workExperiences : [];
    const first = works.find(w => w && typeof w === 'object' && (letterValue(w.jobTitle) || letterValue(w.company))) || {};
    const empresa = letterValue(first.company);
    const cargo = letterValue(first.jobTitle) || empresa;
    const skills = (Array.isArray(d && d.skills) ? d.skills : []).filter(v => typeof v === 'string' && v.trim()).slice(0, 4);
    const contacto = [letterValue(p.email), letterValue(p.mobilePhone)].filter(Boolean).join(' / ');
    const rol = puesto || cargo;
    const presentacion = `${nombre ? `Mi nombre es ${nombre}${puesto ? ` y soy ${puesto}` : ''}. ` : ''}Por medio de esta carta deseo presentar mi candidatura${rol ? ` al puesto de ${rol}` : ''}${empresa ? ` en ${empresa}` : ''}.`;
    const experiencia = cargo
        ? `En mi experiencia como ${cargo}${empresa ? ` en ${empresa}` : ''} he desarrollado responsabilidades y proyectos que me han permitido crecer profesionalmente y aportar resultados concretos al equipo.`
        : 'He desarrollado mi trayectoria profesional con dedicación, aprendiendo a trabajar en equipo y a afrontar nuevos retos con responsabilidad.';
    const habilidades = skills.length
        ? `Entre mis habilidades destacan ${skills.join(', ')}, que aplico para resolver problemas y mejorar los procesos de trabajo.`
        : 'Cuento con habilidades de comunicación, organización y aprendizaje continuo que me permiten adaptarme con rapidez a nuevos entornos.';
    const cierre = contacto
        ? `Adjunto mi currículum para su revisión y quedo a su disposición para ampliar cualquier información a través de ${contacto}. Agradezco de antemano la oportunidad de participar en el proceso de selección.`
        : 'Adjunto mi currículum para su revisión y agradezco de antemano la oportunidad de participar en el proceso de selección.';
    return plantilla === 'corta' ? `${presentacion} ${habilidades} ${cierre}` : [presentacion, `${experiencia} ${habilidades}`, cierre].join('\n\n');
}

window.buildLetter = function(plantilla, cv, letter){
    const kind = LETTER_TEMPLATES.includes(plantilla) ? plantilla : 'formal';
    const d = cv && typeof cv === 'object' ? cv : cvData;
    const l = normalizeLetter(letter || (d && d.letter) || window.getCvLetter());
    const p = (d && d.personal && typeof d.personal === 'object') ? d.personal : {};
    const cuerpo = letterValue(l.cuerpo) || buildLetterBody(kind, d);
    const partes = [];
    const encabezado = [letterValue(l.destinatario), [letterValue(l.ciudad), letterValue(l.fecha)].filter(Boolean).join(', ')].filter(Boolean);
    if(encabezado.length) partes.push(encabezado.join('\n'));
    partes.push(letterValue(l.destinatario) ? `Estimado/a ${letterValue(l.destinatario)}:` : 'Estimado/a:');
    partes.push(cuerpo);
    partes.push(`Atentamente,${letterValue(p.fullName) ? `\n${letterValue(p.fullName)}` : ''}`);
    return partes.join('\n\n');
};

function buildLetterMarkdown(){ return '## Carta de presentación\n\n' + window.buildLetter().trim() + '\n'; }
function avisarCarta(copiado){ alert(copiado ? '✅ Carta copiada al portapapeles.' : '⚠️ No se pudo copiar automáticamente.'); }
window.copiarCartaMarkdown = function(){
    const texto = buildLetterMarkdown();
    if(typeof navigator === 'undefined' || !navigator.clipboard || typeof navigator.clipboard.writeText !== 'function'){
        const ok = copiarFallback(texto); avisarCarta(ok); return ok;
    }
    try {
        const promesa = navigator.clipboard.writeText(texto);
        if(promesa && typeof promesa.then === 'function') return promesa.then(() => avisarCarta(true), () => avisarCarta(copiarFallback(texto)));
        avisarCarta(true); return true;
    } catch(e){ const ok = copiarFallback(texto); avisarCarta(ok); return ok; }
};
window.descargarCartaDoc = function(){
    const nombre = letterValue(cvData.personal && cvData.personal.fullName) || 'carta';
    const cuerpo = window.buildLetter().split('\n').filter(l => l.trim()).map(l => `<p>${window.escapeHtml(l)}</p>`).join('');
    const html = '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Carta de presentación</title>'
        + '<style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#1e293b;line-height:1.5;}</style>'
        + '</head><body>' + cuerpo + '</body></html>';
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${nombre.replace(/\s+/g, '_')}_carta.doc`;
    a.click();
    alert('✅ Carta descargada como documento Word (.doc).');
};

function actualizarLetterPreview(){
    const prev = document.getElementById('letterPreview');
    if(!prev) return;
    const texto = window.buildLetter();
    if(prev.textContent !== texto) prev.textContent = texto;
}
let estadoImpresionCarta = null;
let temporizadorCarta = null;
function restaurarImpresionCarta(){
    if(!estadoImpresionCarta) return; // idempotente: afterprint + temporizador + clics repetidos
    estadoImpresionCarta = null;
    window.clearTimeout(temporizadorCarta);
    temporizadorCarta = null;
    window.removeEventListener('afterprint', restaurarImpresionCarta);
    if(document.body && document.body.classList) document.body.classList.remove('printing-letter');
}
function prepararImpresionCarta(){
    if(!document.body || !document.body.classList) return false;
    if(!estadoImpresionCarta){ // guardia reentrante: solo se registra una vez
        estadoImpresionCarta = true;
        window.addEventListener('afterprint', restaurarImpresionCarta);
    }
    document.body.classList.add('printing-letter');
    window.clearTimeout(temporizadorCarta);
    temporizadorCarta = window.setTimeout(restaurarImpresionCarta, 1500);
    return true;
}
window.printLetter = function(){
    actualizarLetterPreview();
    if(!prepararImpresionCarta()) return false;
    try { window.print(); }
    catch(e){ restaurarImpresionCarta(); return false; }
    return true;
};
function ensureLetterSeed(){
    const l = window.getCvLetter();
    if(l.cuerpo.trim()) return;
    const p = cvData.personal || {};
    const conDatos = letterValue(p.fullName) || letterValue(p.jobTitle)
        || (Array.isArray(cvData.workExperiences) && cvData.workExperiences.some(w => w && typeof w === 'object' && (letterValue(w.jobTitle) || letterValue(w.company))));
    if(conDatos) window.setCvLetter({ cuerpo: buildLetterBody(l.plantilla, cvData) });
}
function letterPanelHtml(){
    ensureLetterSeed();
    const l = window.getCvLetter();
    const opts = LETTER_TEMPLATES.map(t => `<option value="${t}" ${l.plantilla === t ? 'selected' : ''}>${window.tr(LETTER_LABELS[t])}</option>`).join('');
    return `<section id="letterPanel" class="letter-panel" aria-labelledby="letterPanelTitle">
        <h3 id="letterPanelTitle" style="margin-bottom:0.5rem;">${window.tr('✉️ Carta de presentación')}</h3>
        <p style="font-size:0.85rem;color:#475569;margin-bottom:0.75rem;">${window.tr('Genera una carta con tus datos y edítala libremente antes de guardar.')}</p>
        <div class="form-grid">
            <div class="form-group"><label for="letterDest">${window.tr('Destinatario')}</label><input id="letterDest" type="text" maxlength="120" value="${window.escapeHtml(l.destinatario)}" placeholder="${window.tr('Ej: Departamento de Recursos Humanos')}"></div>
            <div class="form-group"><label for="letterCity">${window.tr('Ciudad')}</label><input id="letterCity" type="text" maxlength="80" value="${window.escapeHtml(l.ciudad)}" placeholder="${window.tr('Ej: Madrid')}"></div>
            <div class="form-group"><label for="letterDate">${window.tr('Fecha')}</label><input id="letterDate" type="text" maxlength="60" value="${window.escapeHtml(l.fecha)}" placeholder="Ej: 29/11/2026"></div>
            <div class="form-group"><label for="letterTemplate">${window.tr('Plantilla de carta')}</label><select id="letterTemplate">${opts}</select></div>
            <div class="form-group" style="grid-column:1/-1;"><label for="letterBody">${window.tr('Cuerpo de la carta')}</label><textarea id="letterBody" rows="8" maxlength="12000">${window.escapeHtml(l.cuerpo)}</textarea></div>
        </div>
        <div class="nav-buttons letter-actions" style="margin-top:0.75rem;">
            <button type="button" id="generateLetterBtn" class="secondary">${window.tr('↻ Generar desde mi CV')}</button>
            <button type="button" id="copyLetterMdBtn">${window.tr('📋 Copiar Markdown')}</button>
            <button type="button" id="downloadLetterDocBtn">${window.tr('📄 Descargar DOC')}</button>
            <button type="button" id="printLetterBtn">${window.tr('🖨️ Imprimir carta')}</button>
        </div>
        <h4 style="margin:1rem 0 0.5rem;">${window.tr('Vista previa de la carta')}</h4>
        <pre id="letterPreview" class="letter-preview" tabindex="0" style="white-space:pre-wrap;"></pre>
    </section>`;
}
function wireLetterPanel(){
    if(!document.getElementById('letterPanel')) return;
    [['letterDest','destinatario'],['letterCity','ciudad'],['letterDate','fecha'],['letterBody','cuerpo']].forEach(([id,key]) => {
        document.getElementById(id)?.addEventListener('input', e => {
            window.setCvLetter({ [key]: e.target.value });
            actualizarLetterPreview();
        });
    });
    document.getElementById('letterTemplate')?.addEventListener('change', e => {
        window.setCvLetter({ plantilla: e.target.value });
        actualizarLetterPreview();
    });
    document.getElementById('generateLetterBtn')?.addEventListener('click', () => {
        const plantilla = document.getElementById('letterTemplate')?.value || 'formal';
        const cuerpo = buildLetterBody(plantilla, cvData);
        const body = document.getElementById('letterBody');
        if(body) body.value = cuerpo;
        window.setCvLetter({ cuerpo, plantilla });
        actualizarLetterPreview();
        body?.focus();
    });
    document.getElementById('copyLetterMdBtn')?.addEventListener('click', window.copiarCartaMarkdown);
    document.getElementById('downloadLetterDocBtn')?.addEventListener('click', window.descargarCartaDoc);
    document.getElementById('printLetterBtn')?.addEventListener('click', window.printLetter);
    actualizarLetterPreview();
}

function reindexCustomIdsInOrder(){
    const order = normalizeSectionOrder(cvData.sectionOrder, cvData);
    const pos = order.map((id,i) => /^custom-/.test(id) ? i : -1).filter(i => i >= 0);
    const ids = cvData.customSections.map(s => s.id);
    pos.forEach((p,i) => { if(ids[i]) order[p] = ids[i]; });
    cvData.sectionOrder = order;
    cvData.hiddenSections = normalizeHiddenSections(cvData.hiddenSections, cvData);
}
function customSectionRow(sec, idx, total){
    const id = window.escapeHtml(sec.id), titulo = window.escapeHtml(sec.title);
    const titleId = `customTitle_${id}`, itemsId = `customItems_${id}`;
    return `<li class="custom-section-row" data-custom-id="${id}">
        <div class="custom-section-header">
            <div class="form-group"><label for="${titleId}">${window.tr('Título de la sección')}</label><input id="${titleId}" type="text" maxlength="120" data-custom-field="title" data-idx="${idx}" value="${titulo}"></div>
            <div class="card-controls">
                <button type="button" class="move-btn" data-custom-move="up" data-idx="${idx}" aria-label="${window.tr('Subir sección')} ${titulo}" ${idx === 0 ? 'disabled' : ''}>↑</button>
                <button type="button" class="move-btn" data-custom-move="down" data-idx="${idx}" aria-label="${window.tr('Bajar sección')} ${titulo}" ${idx === total - 1 ? 'disabled' : ''}>↓</button>
                <button type="button" class="remove-btn danger" data-custom-remove="${idx}" aria-label="${window.tr('Eliminar sección')} ${titulo}">🗑</button>
            </div>
        </div>
        <div class="form-group"><label for="${itemsId}">${window.tr('Elementos (uno por línea)')}</label><textarea id="${itemsId}" rows="3" data-custom-field="items" data-idx="${idx}">${window.escapeHtml(sec.items.join('\n'))}</textarea></div>
    </li>`;
}
function customSectionsPanelHtml(){
    const list = normalizeCustomSections(cvData.customSections);
    return `<section id="customSectionsPanel" aria-labelledby="customSectionsPanelTitle">
        <h3 id="customSectionsPanelTitle" style="margin-bottom:0.5rem;">${window.tr('📌 Secciones personalizadas')}</h3>
        <p style="font-size:0.85rem;color:#475569;margin-bottom:0.75rem;">${window.tr('Crea secciones propias y ordénalas en el panel de diseño.')}</p>
        <ul id="customSectionsList" class="custom-section-list">${list.map((s,i) => customSectionRow(s,i,list.length)).join('')}</ul>
        <button type="button" id="addCustomSectionBtn" class="add-button">${window.tr('➕ Agregar sección')}</button>
    </section>`;
}
function refreshCustomPanel(rebuildList = true){
    if(rebuildList){
        const list = document.getElementById('customSectionsList');
        if(list){
            const secs = normalizeCustomSections(cvData.customSections);
            list.innerHTML = secs.map((s,i) => customSectionRow(s,i,secs.length)).join('');
        }
    }
    renderDesignPanel();
    updatePreview();
    updateAtsAnalysis();
}
function wireCustomSectionsPanel(){
    if(!document.getElementById('customSectionsPanel')) return;
    const list = document.getElementById('customSectionsList');
    list?.addEventListener('input', e => {
        const el = e.target.closest('[data-custom-field]');
        if(!el) return;
        const i = Number(el.dataset.idx), sec = cvData.customSections[i];
        if(!sec) return;
        if(el.dataset.customField === 'title') sec.title = el.value.slice(0, CUSTOM_SECTION_TITLE_MAX);
        else sec.items = el.value.split('\n').map(v => v.slice(0, CUSTOM_SECTION_ITEM_MAX)).slice(0, CUSTOM_SECTION_ITEMS_MAX);
        refreshCustomPanel(false);
    });
    list?.addEventListener('click', e => {
        const mv = e.target.closest('[data-custom-move]'), rm = e.target.closest('[data-custom-remove]');
        if(mv){
            const i = Number(mv.dataset.idx), j = mv.dataset.customMove === 'up' ? i - 1 : i + 1;
            if(isNaN(i) || j < 0 || j >= cvData.customSections.length) return;
            [cvData.customSections[i], cvData.customSections[j]] = [cvData.customSections[j], cvData.customSections[i]];
            reindexCustomIdsInOrder();
            refreshCustomPanel();
            const mismo = list.querySelector(`[data-custom-move="${mv.dataset.customMove}"][data-idx="${j}"]`);
            const otro = list.querySelector(`[data-custom-move="${mv.dataset.customMove === 'up' ? 'down' : 'up'}"][data-idx="${j}"]`);
            (mismo && !mismo.disabled ? mismo : otro)?.focus();
            return;
        }
        if(rm){
            const i = Number(rm.dataset.idx), sec = cvData.customSections[i];
            if(!sec || !confirm(window.tr('⚠️ ¿Eliminar esta sección personalizada?'))) return;
            registerDataUndo('eliminar sección personalizada', captureActiveState());
            cvData.customSections.splice(i, 1);
            cvData.sectionOrder = cvData.sectionOrder.filter(id => id !== sec.id);
            cvData.hiddenSections = cvData.hiddenSections.filter(id => id !== sec.id);
            refreshCustomPanel();
            window.refreshCompletion();
            document.getElementById('addCustomSectionBtn')?.focus();
        }
    });
    document.getElementById('addCustomSectionBtn')?.addEventListener('click', () => {
        registerDataUndo('agregar sección personalizada', captureActiveState());
        const sec = window.addCustomSection('');
        refreshCustomPanel();
        document.getElementById(`customTitle_${sec.id}`)?.focus();
    });
}

function applicationsPanelHtml(){
    return `<section id="applicationsPanel" aria-labelledby="applicationsPanelTitle">
        <h3 id="applicationsPanelTitle" style="margin-bottom:0.5rem;">${window.tr('📮 Postulaciones')}</h3>
        <p style="font-size:0.85rem;color:#475569;margin-bottom:0.75rem;">${window.tr('Registra a qué empresas enviaste cada versión de tu CV.')}</p>
        <div id="applicationStats" class="application-stats" role="status" aria-live="polite"></div>
        <div class="form-grid">
            <div class="form-group"><label for="appEmpresa">${window.tr('Empresa')}</label><input id="appEmpresa" type="text" maxlength="120"></div>
            <div class="form-group"><label for="appPuesto">${window.tr('Puesto')}</label><input id="appPuesto" type="text" maxlength="120"></div>
            <div class="form-group"><label for="appFecha">${window.tr('Fecha')}</label><input id="appFecha" type="text" maxlength="60"></div>
            <div class="form-group"><label for="appEstado">${window.tr('Estado')}</label><select id="appEstado">${APP_STATUSES.map(s => `<option value="${s}">${window.tr(s)}</option>`).join('')}</select></div>
            <div class="form-group" style="grid-column:1/-1;"><label for="appEnlace">${window.tr('Enlace')}</label><input id="appEnlace" type="text" maxlength="500" placeholder="https://..."></div>
            <div class="form-group" style="grid-column:1/-1;"><label for="appNotas">${window.tr('Notas')}</label><textarea id="appNotas" rows="2" maxlength="500"></textarea></div>
        </div>
        <div class="nav-buttons" style="margin-top:0.75rem;">
            <button type="button" id="addApplicationBtn">${window.tr('➕ Agregar postulación')}</button>
            <button type="button" id="cancelApplicationBtn" class="secondary" hidden>${window.tr('✖ Cancelar')}</button>
        </div>
        <div class="form-group"><label for="applicationStatusFilter">${window.tr('Filtrar por estado')}</label><select id="applicationStatusFilter"><option value="">${window.tr('Todos')}</option>${APP_STATUSES.map(s => `<option value="${s}">${window.tr(s)}</option>`).join('')}</select></div>
        <ul id="applicationsList" class="applications-list"></ul>
    </section>`;
}
window.renderApplications = function(filter){
    const apps = normalizeApplications(window.getActiveApplications());
    const f = typeof filter === 'string' && APP_STATUSES.includes(filter) ? filter : '';
    const stats = document.getElementById('applicationStats');
    if(stats){
        const txt = `${window.tr('Total')}: ${apps.length} · ` + APP_STATUSES.map(s => `${window.tr(s)}: ${apps.filter(a => a.estado === s).length}`).join(' · ');
        if(stats.textContent !== txt) stats.textContent = txt;
    }
    const visibles = f ? apps.filter(a => a.estado === f) : apps;
    const html = visibles.length ? visibles.map(a => {
        const enlace = window.safeUrl(a.enlace);
        const link = enlace ? ` · <a href="${enlace}" target="_blank" rel="noopener noreferrer">${window.tr('Ver oferta')}</a>` : '';
        const id = window.escapeHtml(a.id);
        return `<li class="application-row" data-app-id="${id}">
            <div><strong>${window.escapeHtml(a.empresa) || '—'}</strong> — ${window.escapeHtml(a.puesto) || '—'} (${window.escapeHtml(a.fecha) || '—'})</div>
            <div>${window.tr('Estado')}: <span class="status-badge" data-status="${window.escapeHtml(a.estado)}">${window.escapeHtml(a.estado)}</span>${link}</div>
            ${a.notas ? `<div>${window.escapeHtml(a.notas)}</div>` : ''}
            <div class="card-controls"><button type="button" data-app-edit="${id}">${window.tr('Editar')}</button><button type="button" class="danger" data-app-delete="${id}">🗑 ${window.tr('Eliminar')}</button></div>
        </li>`;
    }).join('') : `<li class="ats-hint">${window.tr('Ninguna postulación registrada.')}</li>`;
    const list = document.getElementById('applicationsList');
    if(list && list.innerHTML !== html) list.innerHTML = html;
    return html;
};
window.addApplication = function(entry){
    const store = api.getStore(), active = store && store.cvs[store.activeId];
    if(!active) return null;
    const item = normalizeApplications([entry && typeof entry === 'object' ? entry : {}])[0];
    if(!item) return null;
    const lista = normalizeApplications(active.applications);
    lista.push(item);
    active.applications = lista;
    api.save();
    const filtro = document.getElementById('applicationStatusFilter');
    window.renderApplications(filtro ? filtro.value : '');
    return item;
};
let editingApplicationId = null;
function resetApplicationForm(){
    editingApplicationId = null;
    ['appEmpresa','appPuesto','appFecha','appEnlace','appNotas'].forEach(id => { const el = document.getElementById(id); if(el) el.value = ''; });
    const estado = document.getElementById('appEstado'); if(estado) estado.value = APP_STATUSES[0];
    const add = document.getElementById('addApplicationBtn'); if(add) add.textContent = window.tr('➕ Agregar postulación');
    const cancel = document.getElementById('cancelApplicationBtn'); if(cancel) cancel.hidden = true;
}
function readApplicationForm(){
    const val = id => document.getElementById(id)?.value || '';
    return { empresa: val('appEmpresa'), puesto: val('appPuesto'), fecha: val('appFecha'),
        estado: val('appEstado') || APP_STATUSES[0], enlace: val('appEnlace'), notas: val('appNotas') };
}
function wireApplicationsPanel(){
    if(!document.getElementById('applicationsPanel')) return;
    const filtro = document.getElementById('applicationStatusFilter');
    window.renderApplications(filtro ? filtro.value : '');
    filtro?.addEventListener('change', e => window.renderApplications(e.target.value));
    document.getElementById('addApplicationBtn')?.addEventListener('click', () => {
        const store = api.getStore(), active = store.cvs[store.activeId];
        const lista = normalizeApplications(active.applications);
        const datos = readApplicationForm();
        registerDataUndo(editingApplicationId ? 'editar postulación' : 'agregar postulación', captureActiveState());
        if(editingApplicationId){
            const i = lista.findIndex(a => a.id === editingApplicationId);
            if(i >= 0) lista[i] = normalizeApplications([Object.assign({ id: editingApplicationId }, datos)])[0];
        } else lista.push(normalizeApplications([datos])[0]);
        active.applications = lista;
        api.save();
        resetApplicationForm();
        window.renderApplications(filtro ? filtro.value : '');
    });
    document.getElementById('cancelApplicationBtn')?.addEventListener('click', resetApplicationForm);
    document.getElementById('applicationsList')?.addEventListener('click', e => {
        const edit = e.target.closest('[data-app-edit]'), del = e.target.closest('[data-app-delete]');
        const store = api.getStore(), active = store.cvs[store.activeId];
        const lista = normalizeApplications(active.applications);
        if(edit){
            const a = lista.find(x => x.id === edit.dataset.appEdit);
            if(!a) return;
            editingApplicationId = a.id;
            [['appEmpresa','empresa'],['appPuesto','puesto'],['appFecha','fecha'],['appEnlace','enlace'],['appNotas','notas']].forEach(([id,key]) => { const el = document.getElementById(id); if(el) el.value = a[key]; });
            const sel = document.getElementById('appEstado'); if(sel) sel.value = a.estado;
            const add = document.getElementById('addApplicationBtn'); if(add) add.textContent = window.tr('💾 Guardar cambios');
            const cancel = document.getElementById('cancelApplicationBtn'); if(cancel) cancel.hidden = false;
            document.getElementById('appEmpresa')?.focus();
            return;
        }
        if(del){
            const a = lista.find(x => x.id === del.dataset.appDelete);
            if(!a || !confirm(window.tr('⚠️ ¿Eliminar esta postulación?'))) return;
            registerDataUndo('eliminar postulación', captureActiveState());
            active.applications = lista.filter(x => x.id !== a.id);
            api.save();
            if(editingApplicationId === a.id) resetApplicationForm();
            window.renderApplications(filtro ? filtro.value : '');
        }
    });
}

function comparePanelHtml(){
    const store = api.getStore();
    const opts = Object.keys(store.cvs).map(id => `<option value="${window.escapeHtml(id)}">${window.escapeHtml(store.cvs[id].name)}</option>`).join('');
    return `<section id="comparePanel" aria-labelledby="comparePanelTitle">
        <h3 id="comparePanelTitle" style="margin-bottom:0.5rem;">${window.tr('🔍 Comparador de CV')}</h3>
        <p style="font-size:0.85rem;color:#475569;margin-bottom:0.75rem;">${window.tr('Compara dos CV guardados antes de decidir cuál enviar.')}</p>
        <div class="form-grid">
            <div class="form-group"><label for="compareCvA">${window.tr('CV A')}</label><select id="compareCvA">${opts}</select></div>
            <div class="form-group"><label for="compareCvB">${window.tr('CV B')}</label><select id="compareCvB">${opts}</select></div>
        </div>
        <div class="compare-grid"><div id="compareResult" class="compare-result" aria-live="polite"></div></div>
    </section>`;
}
window.compareCvs = function(idA, idB){
    const store = api.getStore();
    const a = store && store.cvs[idA], b = store && store.cvs[idB];
    const out = document.getElementById('compareResult');
    if(!a || !b){
        if(out) out.innerHTML = `<p class="ats-hint">${window.tr('Selecciona dos CV válidos.')}</p>`;
        return null;
    }
    const resume = entry => {
        const d = entry.data || {};
        const skills = (Array.isArray(d.skills) ? d.skills : []).filter(v => typeof v === 'string' && v.trim());
        const languages = (Array.isArray(d.languages) ? d.languages : []).filter(l => l && typeof l === 'object' && l.name)
            .map(l => `${l.name}${l.level ? ` (${l.level})` : ''}`);
        return {
            id: entry === a ? idA : idB, name: entry.name || 'Mi CV',
            completion: window.calculateCompletion(d), skills, languages,
            template: normalizeCvTemplate(entry.template),
            applications: normalizeApplications(entry.applications).length
        };
    };
    const ra = resume(a), rb = resume(b);
    const definiciones = [
        { key: 'completion', label: window.tr('Completitud'), va: `${ra.completion}%`, vb: `${rb.completion}%` },
        { key: 'skills', label: window.tr('Habilidades'), va: ra.skills.join(', ') || '—', vb: rb.skills.join(', ') || '—' },
        { key: 'languages', label: window.tr('Idiomas'), va: ra.languages.join(', ') || '—', vb: rb.languages.join(', ') || '—' },
        { key: 'template', label: window.tr('Plantilla'), va: ra.template, vb: rb.template },
        { key: 'applications', label: window.tr('Postulaciones'), va: String(ra.applications), vb: String(rb.applications) }
    ];
    const rows = definiciones.map(d => Object.assign({}, d, { different: d.va !== d.vb }));
    const celda = (valor, different) => different ? `<strong>${window.escapeHtml(valor)}</strong>` : window.escapeHtml(valor);
    const html = `<table class="compare-table"><thead><tr><th scope="col">${window.tr('Dato')}</th><th scope="col">${window.escapeHtml(ra.name)}</th><th scope="col">${window.escapeHtml(rb.name)}</th></tr></thead><tbody>`
        + rows.map(r => `<tr><th scope="row">${window.escapeHtml(r.label)}</th><td>${celda(r.va, r.different)}</td><td>${celda(r.vb, r.different)}</td></tr>`).join('')
        + '</tbody></table><p class="ats-hint">' + window.tr('Las diferencias aparecen en negrita.') + '</p>';
    if(out && out.innerHTML !== html) out.innerHTML = html;
    return { a: ra, b: rb, rows, html, different: rows.filter(r => r.different).length > 0 };
};
function wireComparePanel(){
    if(!document.getElementById('comparePanel')) return;
    const sa = document.getElementById('compareCvA'), sb = document.getElementById('compareCvB');
    const ids = Object.keys(api.getStore().cvs);
    if(sa && ids[0]) sa.value = ids[0];
    if(sb && ids[1]) sb.value = ids[1];
    const run = () => window.compareCvs(sa ? sa.value : null, sb ? sb.value : null);
    sa?.addEventListener('change', run);
    sb?.addEventListener('change', run);
    run();
}

// ==================== 11. VISTA PREVIA Y SELECCIÓN DE PLANTILLA ====================
// el resto del paso; el foco se restaura en el botón ↑/↓ de la sección movida.
function renderDesignPanel(){
    const list = document.getElementById('sectionOrderList');
    if(!list) return;
    const hidden = cvData.hiddenSections;
    list.innerHTML = cvData.sectionOrder.map((id, idx) => {
        const custom = /^custom-/.test(id) ? cvData.customSections.find(s => s.id === id) : null;
        const nombre = window.escapeHtml(custom ? (custom.title || id) : window.tr(CV_SECTION_LABELS[id] || id));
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
// Panel de preferencias visuales, generado desde script.js (el HTML no
// cambia). Las 10 badges de updateIndicator quedan intactas.
function stylePanelHtml(){
    const p = window.getCvPrefs();
    const t = window.tr;
    // type=color exige 6 dígitos: se expande solo al escribir el value del input.
    const colorValue = c => /^#[0-9a-f]{3}$/i.test(c) ? '#' + c.slice(1).split('').map(h => h + h).join('') : c;
    const palette = ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#0ea5e9', '#1e293b'];
    const select = (id, choices, current) => `<select id="${id}">${choices.map(v => `<option value="${v}" ${v === current ? 'selected' : ''}>${window.escapeHtml(t(CV_PREF_LABELS[v] || v))}</option>`).join('')}</select>`;
    return `<section id="stylePanel" class="style-panel" aria-labelledby="stylePanelTitle">
        <h3 id="stylePanelTitle" style="margin-bottom:0.5rem;">${t('🎨 Estilo visual')}</h3>
        <p style="font-size:0.85rem;color:#475569;margin-bottom:0.75rem;">${t('Personaliza color, tipografía, densidad, foto y papel. Se guarda por CV.')}</p>
        <div class="style-panel-grid">
            <div class="form-group"><label for="accentColor">${t('Color de acento')}</label><input type="color" id="accentColor" value="${colorValue(p.accent)}"><div class="accent-palette" role="group" aria-label="${t('Paleta de colores')}">${palette.map(c => `<button type="button" class="accent-swatch" data-accent="${c}" style="background:${c}" aria-label="${t('Color')} ${c}"></button>`).join('')}</div></div>
            <div class="form-group"><label for="fontChoice">${t('Tipografía')}</label>${select('fontChoice', CV_FONT_CHOICES, p.font)}</div>
            <div class="form-group"><label for="densityChoice">${t('Densidad')}</label>${select('densityChoice', CV_DENSITY_CHOICES, p.density)}</div>
            <div class="form-group"><label for="photoShapeChoice">${t('Forma de la foto')}</label>${select('photoShapeChoice', CV_PHOTO_SHAPE_CHOICES, p.photoShape)}</div>
            <div class="form-group"><label for="paperChoice">${t('Tamaño de papel')}</label>${select('paperChoice', CV_PAPER_CHOICES, p.paper)}</div>
        </div>
        <p id="pageCounter" class="page-counter" role="status" aria-live="polite">${t('≈ 1 página (orientativo)')}</p>
    </section>`;
}
function wireStylePanel(){
    const panel = document.getElementById('stylePanel');
    if(!panel) return;
    const alCambiar = (id, key) => {
        const el = document.getElementById(id);
        if(!el) return;
        el.addEventListener('change', async e => {
            window.setCvPref({ [key]: e.target.value });
            await updatePreview();
            updateAtsAnalysis();
        });
    };
    alCambiar('accentColor', 'accent');
    alCambiar('fontChoice', 'font');
    alCambiar('densityChoice', 'density');
    alCambiar('photoShapeChoice', 'photoShape');
    alCambiar('paperChoice', 'paper');
    panel.querySelectorAll('.accent-swatch').forEach(btn => btn.addEventListener('click', async () => {
        const color = normalizeAccent(btn.dataset.accent);
        const input = document.getElementById('accentColor');
        if(input) input.value = color; // type=color exige 6 dígitos
        window.setCvPref({ accent: color });
        await updatePreview();
        updateAtsAnalysis();
    }));
}

async function renderPreviewAndTemplateStep(){
    const templates = window.cvTemplatesList || [];
    if(!templates.length){ stepContent.innerHTML=`<h2 style="margin-bottom:1rem;" tabindex="-1">${window.tr('🎨 Plantilla & Vista Previa')}</h2><div role="alert">${window.tr('Error: No se encontraron plantillas.')}</div>`; return; }
    stepContent.innerHTML = `<h2 style="margin-bottom:1rem;" tabindex="-1">${window.tr('🎨 Plantilla & Vista Previa')}</h2><div style="display:flex;justify-content:space-between;gap:0.8rem;flex-wrap:wrap;margin-bottom:1rem;"><button type="button" id="importDataBtn2" class="import-btn" aria-label="${window.tr('Cargar CV desde archivo')}">${window.tr('📂 Cargar')}</button><label for="importFile2" class="visually-hidden">${window.tr('📂 Cargar')}</label><input type="file" id="importFile2" accept=".json" style="display:none;">${importModeHtml()}<button id="resetBtn2" class="danger" style="background:#dc2626;">${window.tr('🗑️ Borrar datos del CV actual')}</button><button type="button" id="undoBtn2" class="secondary undo-btn" disabled>${window.tr('↶ Deshacer último cambio')}</button><span id="undoStatus2" class="visually-hidden" role="status" aria-live="polite" data-undo-status></span><div style="display:flex;gap:0.5rem;"><button id="exportBtn2">${window.tr('💾 Exportar')}</button></div></div>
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
        ${stylePanelHtml()}
        ${sharePanelHtml()}
        ${letterPanelHtml()}
        ${customSectionsPanelHtml()}
        ${applicationsPanelHtml()}
        ${comparePanelHtml()}
        <div id="livePreview" class="cv-preview"></div>
        <div class="nav-buttons" style="margin-top:1.5rem;"><button id="prevStepBtn" class="secondary">${window.tr('◀ Editar')}</button><button type="button" id="copyMarkdownBtn">${window.tr('📋 Copiar Markdown')}</button><button type="button" id="downloadDocBtn">${window.tr('📄 Descargar DOC')}</button><button id="printBtn">${window.tr('🖨️ Imprimir / Guardar PDF')}</button></div>`;
    document.getElementById('resetBtn2')?.addEventListener('click',resetAllData);
    document.getElementById('undoBtn2')?.addEventListener('click',undoLastChange);
    actualizarBotonDeshacer();
    document.getElementById('exportBtn2')?.addEventListener('click',exportData);
    document.getElementById('copyMarkdownBtn')?.addEventListener('click',copiarMarkdown);
    document.getElementById('downloadDocBtn')?.addEventListener('click',descargarDoc);
    wireImportMode();
    document.getElementById('importFile2')?.addEventListener('change',importData);
    document.getElementById('importDataBtn2')?.addEventListener('click',()=>document.getElementById('importFile2')?.click());
    document.getElementById('atsOfferText')?.addEventListener('input', e => {
        atsOfferText = e.target.value;
        scheduleAtsAnalysis();
    });
    document.querySelectorAll('.template-option').forEach(opt=>opt.addEventListener('click',async e=>{
        const id = e.currentTarget.dataset.template;
        selectedTemplate=id;
        window.setCvTemplate(id);
        try{ await loadTemplate(id); } catch(e){ /* updatePreview mostrará el error concreto */ }
        // fuera del paso 9 mientras cargaba: al renderizar otro paso se desconecta
        // #livePreview. Así no se sobrescribe el DOM del paso activo.
        if(selectedTemplate !== id || !document.getElementById('livePreview')?.isConnected) return;
        renderPreviewAndTemplateStep();
        document.querySelector(`.template-option[data-template="${id}"]`)?.focus();
    }));
    renderDesignPanel();
    wireStylePanel();
    wireSharePanel();
    wireLetterPanel();
    wireCustomSectionsPanel();
    wireApplicationsPanel();
    wireComparePanel();
    window.applyCvPrefs(window.getCvPrefs(), document.getElementById('livePreview'));
    window.estimatePages(document.getElementById('livePreview'));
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
        window.applyCvPrefs(window.getCvPrefs(), preview);
        window.estimatePages(preview); // contador orientativo tras cada re-render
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

// ==================== 12b. UX: TEMA, ATAJOS E IDIOMAS ====================
// Tema del editor (no del CV impreso). Preferencia global del navegador.
(function initTheme(){
    const KEY = 'cvGeneratorTheme';
    function read(){ try { return localStorage.getItem(KEY) === 'oscuro' ? 'oscuro' : 'claro'; } catch(e){ return 'claro'; } }
    function apply(tema){
        const dark = tema === 'oscuro';
        if(document.body && document.body.classList) document.body.classList.toggle('cv-dark', dark);
        const btn = document.getElementById('themeToggle');
        if(btn && typeof btn.setAttribute === 'function'){
            // Los lectores de pantalla necesitan el estado pulsado del botón.
            btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
            if(!btn.getAttribute('aria-label')) btn.setAttribute('aria-label', window.tr('Alternar tema claro u oscuro'));
            btn.setAttribute('title', window.tr(dark ? '☀️ Cambiar a tema claro' : '🌙 Cambiar a tema oscuro'));
        }
        return dark;
    }
    window.getCvTheme = () => read();
    window.setCvTheme = tema => {
        const value = tema === 'oscuro' ? 'oscuro' : 'claro';
        try { localStorage.setItem(KEY, value); } catch(e){ /* sin almacenamiento: dura la sesión */ }
        return apply(value);
    };
    apply(read());
    // Delegación: funciona aunque #themeToggle se monte más tarde.
    document.addEventListener('click', e => {
        if(e.target && typeof e.target.closest === 'function' && e.target.closest('#themeToggle')){
            window.setCvTheme(read() === 'oscuro' ? 'claro' : 'oscuro');
        }
    });
})();

// Atajos de teclado: se ignoran mientras se escribe.
(function initShortcuts(){
    document.addEventListener('keydown', e => {
        if(!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const t = e.target, tag = t && t.tagName ? String(t.tagName).toLowerCase() : '';
        if(tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) return;
        const code = e.code || '', key = e.key || '';
        const digit = /^(?:Digit|Numpad)([0-9])$/.exec(code) || (/^[0-9]$/.test(key) ? [null, key] : null);
        let handled = true;
        if(digit) goToStep(digit[1] === '0' ? 9 : Number(digit[1]) - 1);
        else if(code === 'KeyE' || key === 'e' || key === 'E') exportData();
        else if(code === 'KeyG' || key === 'g' || key === 'G'){ if(typeof window.forceSave === 'function') window.forceSave(); }
        else handled = false;
        if(handled){ e.preventDefault(); e.stopPropagation(); }
    });
})();

// FR/PT: el contrato de i18n.js (js-render) aporta los diccionarios completos.
// Esta capa solo garantiza que script.js los acepte sin romper ES/EN: completa
// las tablas ausentes con las mismas claves y toma el control del selector para
// no duplicar el listener que i18n.js pudo registrar con normalized es/en.
(function initLanguages(){
    const LANG_KEY = 'cvGeneratorLang';
    const SUPPORTED = ['es', 'en', 'fr', 'pt'];
    const i18n = window.i18n || (window.i18n = { es: {}, en: {} });
    const base = i18n.es && Object.getOwnPropertyNames(i18n.es).length ? i18n.es : (i18n.en || {});
    function norm(value){ const v = String(value || '').toLowerCase(); return SUPPORTED.indexOf(v) >= 0 ? v : 'es'; }
    function fallback(overrides){
        const out = {};
        Object.getOwnPropertyNames(base).forEach(k => {
            if(k === 'constructor' || k === '__proto__') return;
            out[k] = base[k];
        });
        // Las etiquetas nuevas (panel de estilo, tema, ejemplo) no están en
        // es/en: se añaden también para que FR/PT las traduzcan.
        Object.keys(overrides).forEach(k => { out[k] = overrides[k]; });
        return out;
    }
    // i18n.js aporta fr/pt con 93 claves. Las etiquetas nuevas del panel de
    // estilo/tema/ejemplo se guardan en una tabla PRIVADA: no se añaden a
    // window.i18n para no romper la paridad exacta de diccionarios.
    const privadas = {
        en: fallback({
            '🎨 Estilo visual': '🎨 Visual style',
            'Personaliza color, tipografía, densidad, foto y papel. Se guarda por CV.': 'Customize color, font, density, photo and paper. Saved per CV.',
            'Color de acento': 'Accent color', 'Paleta de colores': 'Color palette', 'Color': 'Color',
            'Tipografía': 'Font', 'Densidad': 'Density', 'Forma de la foto': 'Photo shape', 'Tamaño de papel': 'Paper size',
            '≈ 1 página (orientativo)': '≈ 1 page (indicative)', 'página': 'page', 'páginas': 'pages', 'orientativo': 'indicative',
            '✨ Cargar ejemplo': '✨ Load sample',
            'Sistema': 'System', 'Serif': 'Serif', 'Sans': 'Sans', 'Mono': 'Mono',
            'Compacta': 'Compact', 'Normal': 'Normal', 'Aireada': 'Airy',
            'Círculo': 'Circle', 'Cuadrado redondeado': 'Rounded square', 'Cuadrado': 'Square',
            'A4': 'A4', 'Carta': 'Letter',
            'Alternar tema claro u oscuro': 'Toggle light/dark theme',
            '☀️ Cambiar a tema claro': '☀️ Switch to light theme', '🌙 Cambiar a tema oscuro': '🌙 Switch to dark theme'
        }),
        fr: fallback({
            '🎨 Estilo visual': '🎨 Style visuel',
            'Personaliza color, tipografía, densidad, foto y papel. Se guarda por CV.': 'Personnalisez couleur, police, densité, photo et papier. Enregistré par CV.',
            'Color de acento': 'Couleur d’accent', 'Paleta de colores': 'Palette de couleurs', 'Color': 'Couleur',
            'Tipografía': 'Police', 'Densidad': 'Densité', 'Forma de la foto': 'Forme de la photo', 'Tamaño de papel': 'Format du papier',
            '≈ 1 página (orientativo)': '≈ 1 page (indicatif)', 'página': 'page', 'páginas': 'pages', 'orientativo': 'indicatif',
            '✨ Cargar ejemplo': '✨ Charger un exemple',
            'Sistema': 'Système', 'Serif': 'Serif', 'Sans': 'Sans', 'Mono': 'Mono',
            'Compacta': 'Compacte', 'Normal': 'Normale', 'Aireada': 'Aérée',
            'Círculo': 'Cercle', 'Cuadrado redondeado': 'Carré arrondi', 'Cuadrado': 'Carré',
            'A4': 'A4', 'Carta': 'Lettre',
            'Alternar tema claro u oscuro': 'Basculer le thème clair / sombre',
            '☀️ Cambiar a tema claro': '☀️ Passer au thème clair', '🌙 Cambiar a tema oscuro': '🌙 Passer au thème sombre'
        }),
        pt: fallback({
            '🎨 Estilo visual': '🎨 Estilo visual',
            'Personaliza color, tipografía, densidad, foto y papel. Se guarda por CV.': 'Personalize cor, tipografia, densidade, foto e papel. Salvo por CV.',
            'Color de acento': 'Cor de destaque', 'Paleta de colores': 'Paleta de cores', 'Color': 'Cor',
            'Tipografía': 'Tipografia', 'Densidad': 'Densidade', 'Forma de la foto': 'Forma da foto', 'Tamaño de papel': 'Tamanho do papel',
            '≈ 1 página (orientativo)': '≈ 1 página (indicativo)', 'página': 'página', 'páginas': 'páginas', 'orientativo': 'indicativo',
            '✨ Cargar ejemplo': '✨ Carregar exemplo',
            'Sistema': 'Sistema', 'Serif': 'Serif', 'Sans': 'Sans', 'Mono': 'Mono',
            'Compacta': 'Compacta', 'Normal': 'Normal', 'Aireada': 'Arejada',
            'Círculo': 'Círculo', 'Cuadrado redondeado': 'Quadrado arredondado', 'Cuadrado': 'Quadrado',
            'A4': 'A4', 'Carta': 'Carta',
            'Alternar tema claro u oscuro': 'Alternar tema claro ou escuro',
            '☀️ Cambiar a tema claro': '☀️ Mudar para tema claro', '🌙 Cambiar a tema oscuro': '🌙 Mudar para tema escuro'
        })
    };
    const textosNuevos = {
        en: {
            '✉️ Carta de presentación': '✉️ Cover letter',
            'Genera una carta con tus datos y edítala libremente antes de guardar.': 'Generate a letter from your data and edit it freely before saving.',
            'Destinatario': 'Recipient', 'Ciudad': 'City', 'Fecha': 'Date',
            'Ej: Departamento de Recursos Humanos': 'E.g.: HR department', 'Ej: Madrid': 'E.g.: Madrid',
            'Plantilla de carta': 'Letter template', 'Formal (3 párrafos)': 'Formal (3 paragraphs)', 'Corta (1 párrafo)': 'Short (1 paragraph)',
            'Cuerpo de la carta': 'Letter body', '↻ Generar desde mi CV': '↻ Generate from my CV',
            '🖨️ Imprimir carta': '🖨️ Print letter', 'Vista previa de la carta': 'Letter preview',
            '📌 Secciones personalizadas': '📌 Custom sections',
            'Crea secciones propias y ordénalas en el panel de diseño.': 'Create your own sections and arrange them in the design panel.',
            '➕ Agregar sección': '➕ Add section', 'Título de la sección': 'Section title', 'Elementos (uno por línea)': 'Items (one per line)',
            'Subir sección': 'Move section up', 'Bajar sección': 'Move section down', 'Eliminar sección': 'Delete section',
            '⚠️ ¿Eliminar esta sección personalizada?': '⚠️ Delete this custom section?',
            '📮 Postulaciones': '📮 Applications',
            'Registra a qué empresas enviaste cada versión de tu CV.': 'Track which companies you sent each CV version to.',
            'Empresa': 'Company', 'Puesto': 'Position', 'Estado': 'Status', 'Enlace': 'Link', 'Notas': 'Notes',
            '➕ Agregar postulación': '➕ Add application', '✖ Cancelar': '✖ Cancel', '💾 Guardar cambios': '💾 Save changes',
            'Filtrar por estado': 'Filter by status', 'Todos': 'All', 'Total': 'Total', 'Ver oferta': 'View posting',
            'Editar': 'Edit', 'Eliminar': 'Delete', 'Ninguna postulación registrada.': 'No applications recorded.',
            '⚠️ ¿Eliminar esta postulación?': '⚠️ Delete this application?',
            'Enviada': 'Sent', 'Entrevista': 'Interview', 'Rechazada': 'Rejected', 'Aceptada': 'Accepted',
            '🔍 Comparador de CV': '🔍 CV comparison',
            'Compara dos CV guardados antes de decidir cuál enviar.': 'Compare two saved CVs before deciding which one to send.',
            'CV A': 'CV A', 'CV B': 'CV B', 'Completitud': 'Completeness', 'Habilidades': 'Skills', 'Idiomas': 'Languages',
            'Plantilla': 'Template', 'Postulaciones': 'Applications', 'Dato': 'Detail',
            'Las diferencias aparecen en negrita.': 'Differences are shown in bold.',
            'Selecciona dos CV válidos.': 'Select two valid CVs.',
            '💾 Exportar todos': '💾 Export all',
            'Modo de importación': 'Import mode', 'Reemplazar': 'Replace', 'Fusionar': 'Merge',
            '📇 Compartir contacto': '📇 Share contact',
            'Descarga tus datos de contacto como vCard o genera un QR en tu navegador.': 'Download your contact details as a vCard or generate a QR code in your browser.',
            'Texto del QR': 'QR text', 'Código QR de contacto': 'Contact QR code',
            '📇 Descargar vCard (.vcf)': '📇 Download vCard (.vcf)', '🔲 Descargar QR (SVG)': '🔲 Download QR (SVG)',
            '⚠️ Generador de QR no disponible. Puedes descargar el vCard.': '⚠️ QR generator unavailable. You can download the vCard.',
            '⚠️ El texto del QR es demasiado largo (máximo 271 bytes). Acórtalo para generarlo.': '⚠️ QR text is too long (271 bytes maximum). Shorten it to generate the QR.'
        },
        fr: {
            '✉️ Carta de presentación': '✉️ Lettre de motivation',
            'Genera una carta con tus datos y edítala libremente antes de guardar.': 'Générez une lettre à partir de vos données et modifiez-la librement avant de l’enregistrer.',
            'Destinatario': 'Destinataire', 'Ciudad': 'Ville', 'Fecha': 'Date',
            'Ej: Departamento de Recursos Humanos': 'Ex. : service des ressources humaines', 'Ej: Madrid': 'Ex. : Madrid',
            'Plantilla de carta': 'Modèle de lettre', 'Formal (3 párrafos)': 'Formel (3 paragraphes)', 'Corta (1 párrafo)': 'Court (1 paragraphe)',
            'Cuerpo de la carta': 'Corps de la lettre', '↻ Generar desde mi CV': '↻ Générer depuis mon CV',
            '🖨️ Imprimir carta': '🖨️ Imprimer la lettre', 'Vista previa de la carta': 'Aperçu de la lettre',
            '📌 Secciones personalizadas': '📌 Sections personnalisées',
            'Crea secciones propias y ordénalas en el panel de diseño.': 'Créez vos propres sections et organisez-les dans le panneau de conception.',
            '➕ Agregar sección': '➕ Ajouter une section', 'Título de la sección': 'Titre de la section', 'Elementos (uno por línea)': 'Éléments (un par ligne)',
            'Subir sección': 'Monter la section', 'Bajar sección': 'Descendre la section', 'Eliminar sección': 'Supprimer la section',
            '⚠️ ¿Eliminar esta sección personalizada?': '⚠️ Supprimer cette section personnalisée ?',
            '📮 Postulaciones': '📮 Candidatures',
            'Registra a qué empresas enviaste cada versión de tu CV.': 'Notez les entreprises auxquelles vous avez envoyé chaque version de votre CV.',
            'Empresa': 'Entreprise', 'Puesto': 'Poste', 'Estado': 'Statut', 'Enlace': 'Lien', 'Notas': 'Notes',
            '➕ Agregar postulación': '➕ Ajouter une candidature', '✖ Cancelar': '✖ Annuler', '💾 Guardar cambios': '💾 Enregistrer',
            'Filtrar por estado': 'Filtrer par statut', 'Todos': 'Tous', 'Total': 'Total', 'Ver oferta': 'Voir l’offre',
            'Editar': 'Modifier', 'Eliminar': 'Supprimer', 'Ninguna postulación registrada.': 'Aucune candidature enregistrée.',
            '⚠️ ¿Eliminar esta postulación?': '⚠️ Supprimer cette candidature ?',
            'Enviada': 'Envoyée', 'Entrevista': 'Entretien', 'Rechazada': 'Refusée', 'Aceptada': 'Acceptée',
            '🔍 Comparador de CV': '🔍 Comparateur de CV',
            'Compara dos CV guardados antes de decidir cuál enviar.': 'Comparez deux CV enregistrés avant de choisir lequel envoyer.',
            'CV A': 'CV A', 'CV B': 'CV B', 'Completitud': 'Complétude', 'Habilidades': 'Compétences', 'Idiomas': 'Langues',
            'Plantilla': 'Modèle', 'Postulaciones': 'Candidatures', 'Dato': 'Détail',
            'Las diferencias aparecen en negrita.': 'Les différences sont en gras.',
            'Selecciona dos CV válidos.': 'Sélectionnez deux CV valides.',
            '💾 Exportar todos': '💾 Tout exporter',
            'Modo de importación': 'Mode d’importation', 'Reemplazar': 'Remplacer', 'Fusionar': 'Fusionner',
            '📇 Compartir contacto': '📇 Partager le contact',
            'Descarga tus datos de contacto como vCard o genera un QR en tu navegador.': 'Téléchargez vos coordonnées au format vCard ou générez un QR code dans votre navigateur.',
            'Texto del QR': 'Texte du QR', 'Código QR de contacto': 'QR code de contact',
            '📇 Descargar vCard (.vcf)': '📇 Télécharger la vCard (.vcf)', '🔲 Descargar QR (SVG)': '🔲 Télécharger le QR (SVG)',
            '⚠️ Generador de QR no disponible. Puedes descargar el vCard.': '⚠️ Générateur de QR indisponible. Vous pouvez télécharger la vCard.',
            '⚠️ El texto del QR es demasiado largo (máximo 271 bytes). Acórtalo para generarlo.': '⚠️ Le texte du QR est trop long (271 octets maximum). Raccourcissez-le pour le générer.'
        },
        pt: {
            '✉️ Carta de presentación': '✉️ Carta de apresentação',
            'Genera una carta con tus datos y edítala libremente antes de guardar.': 'Gere uma carta com seus dados e edite-a livremente antes de salvar.',
            'Destinatario': 'Destinatário', 'Ciudad': 'Cidade', 'Fecha': 'Data',
            'Ej: Departamento de Recursos Humanos': 'Ex.: Departamento de Recursos Humanos', 'Ej: Madrid': 'Ex.: Madrid',
            'Plantilla de carta': 'Modelo da carta', 'Formal (3 párrafos)': 'Formal (3 parágrafos)', 'Corta (1 párrafo)': 'Curta (1 parágrafo)',
            'Cuerpo de la carta': 'Corpo da carta', '↻ Generar desde mi CV': '↻ Gerar a partir do meu CV',
            '🖨️ Imprimir carta': '🖨️ Imprimir carta', 'Vista previa de la carta': 'Pré-visualização da carta',
            '📌 Secciones personalizadas': '📌 Seções personalizadas',
            'Crea secciones propias y ordénalas en el panel de diseño.': 'Crie suas próprias seções e ordene-as no painel de design.',
            '➕ Agregar sección': '➕ Adicionar seção', 'Título de la sección': 'Título da seção', 'Elementos (uno por línea)': 'Itens (um por linha)',
            'Subir sección': 'Subir seção', 'Bajar sección': 'Descer seção', 'Eliminar sección': 'Excluir seção',
            '⚠️ ¿Eliminar esta sección personalizada?': '⚠️ Excluir esta seção personalizada?',
            '📮 Postulaciones': '📮 Candidaturas',
            'Registra a qué empresas enviaste cada versión de tu CV.': 'Registre para quais empresas enviou cada versão do seu CV.',
            'Empresa': 'Empresa', 'Puesto': 'Cargo', 'Estado': 'Status', 'Enlace': 'Link', 'Notas': 'Notas',
            '➕ Agregar postulación': '➕ Adicionar candidatura', '✖ Cancelar': '✖ Cancelar', '💾 Guardar cambios': '💾 Salvar alterações',
            'Filtrar por estado': 'Filtrar por status', 'Todos': 'Todos', 'Total': 'Total', 'Ver oferta': 'Ver vaga',
            'Editar': 'Editar', 'Eliminar': 'Excluir', 'Ninguna postulación registrada.': 'Nenhuma candidatura registrada.',
            '⚠️ ¿Eliminar esta postulación?': '⚠️ Excluir esta candidatura?',
            'Enviada': 'Enviada', 'Entrevista': 'Entrevista', 'Rechazada': 'Recusada', 'Aceptada': 'Aceita',
            '🔍 Comparador de CV': '🔍 Comparador de CV',
            'Compara dos CV guardados antes de decidir cuál enviar.': 'Compare dois CVs salvos antes de decidir qual enviar.',
            'CV A': 'CV A', 'CV B': 'CV B', 'Completitud': 'Completude', 'Habilidades': 'Habilidades', 'Idiomas': 'Idiomas',
            'Plantilla': 'Modelo', 'Postulaciones': 'Candidaturas', 'Dato': 'Detalhe',
            'Las diferencias aparecen en negrita.': 'As diferenças aparecem em negrito.',
            'Selecciona dos CV válidos.': 'Selecione dois CVs válidos.',
            '💾 Exportar todos': '💾 Exportar todos',
            'Modo de importación': 'Modo de importação', 'Reemplazar': 'Substituir', 'Fusionar': 'Mesclar',
            '📇 Compartir contacto': '📇 Compartir contato',
            'Descarga tus datos de contacto como vCard o genera un QR en tu navegador.': 'Baixe seus dados de contato como vCard ou gere um QR code no seu navegador.',
            'Texto del QR': 'Texto do QR', 'Código QR de contacto': 'QR code de contato',
            '📇 Descargar vCard (.vcf)': '📇 Baixar vCard (.vcf)', '🔲 Descargar QR (SVG)': '🔲 Baixar QR (SVG)',
            '⚠️ Generador de QR no disponible. Puedes descargar el vCard.': '⚠️ Gerador de QR indisponível. Você pode baixar o vCard.',
            '⚠️ El texto del QR es demasiado largo (máximo 271 bytes). Acórtalo para generarlo.': '⚠️ O texto do QR é muito longo (máximo 271 bytes). Encurte-o para gerar o QR.'
        }
    };
    Object.keys(textosNuevos).forEach(idioma => Object.assign(privadas[idioma], textosNuevos[idioma]));
    let lang = norm((function(){ try { return localStorage.getItem(LANG_KEY); } catch(e){ return ''; } })());
    function table(){
        const real = i18n[lang];
        return real && Object.getOwnPropertyNames(real).length ? real : (privadas[lang] || i18n.es || {});
    }
    window.tr = texto => {
        const t = table();
        if(Object.prototype.hasOwnProperty.call(t, texto)) return t[texto];
        const extra = privadas[lang];
        if(extra && Object.prototype.hasOwnProperty.call(extra, texto)) return extra[texto];
        return texto;
    };
    window.i18nLang = () => lang;
    window.setI18nLang = value => {
        lang = norm(value);
        try { localStorage.setItem(LANG_KEY, lang); } catch(e){ /* sin almacenamiento */ }
        const sel = document.getElementById('langSelector');
        const desdeSelector = !!(sel && document.activeElement === sel);
        if(sel && sel.value !== lang) sel.value = lang;
        const titulo = document.getElementById('appTitle');
        if(titulo) titulo.textContent = window.tr('📄 Generador Inteligente de CV');
        const volver = document.getElementById('backLink');
        if(volver) volver.textContent = window.tr('← Volver al inicio');
        const etiqueta = document.getElementById('langLabel');
        if(etiqueta) etiqueta.textContent = window.tr('Idioma');
        if(document.documentElement) document.documentElement.setAttribute('lang', lang);
        // Reaplica el tema para que el título de #themeToggle use el nuevo idioma.
        if(typeof window.getCvTheme === 'function') window.setCvTheme(window.getCvTheme());
        if(typeof window.i18nOnChange === 'function') window.i18nOnChange();
        if(desdeSelector && sel && typeof sel.focus === 'function') sel.focus();
        return lang;
    };
    const selector = document.getElementById('langSelector');
    if(selector && selector.parentNode){
        // Clonar descarta los listeners previos: evita que i18n.js vuelva a
        // normalizar fr/pt a es y sobrescriba cvGeneratorLang.
        const clon = selector.cloneNode(false);
        Array.prototype.forEach.call(selector.options, o => clon.appendChild(o.cloneNode(true)));
        ['fr','pt'].forEach(code => {
            if(!Array.prototype.some.call(clon.options, o => o.value === code)){
                const o = document.createElement('option'); o.value = code; o.textContent = code.toUpperCase(); clon.appendChild(o);
            }
        });
        selector.parentNode.replaceChild(clon, selector);
        clon.value = lang;
        clon.addEventListener('change', e => window.setI18nLang(e.target.value));
    }
    window.setI18nLang(lang);
})();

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
