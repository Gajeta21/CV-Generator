// Lista de todas las plantillas disponibles (nombre, id, icono y miniatura)
(function () {
    const mini = (bg, body) => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="56" viewBox="0 0 80 56"><rect width="80" height="56" fill="#ffffff"/><rect width="80" height="56" fill="${bg}" fill-opacity="0.05"/>${body}</svg>`;
        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    };
    const ln = (x, y, w, c, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h || 2}" rx="1" fill="${c}"/>`;

    window.cvTemplatesList = [
        {
            id: "classic", nombre: "Clásico", icono: "📜",
            miniatura: mini('#1e3a5f', `<rect width="80" height="4" fill="#1e3a5f"/>${ln(8, 10, 14, '#1e3a5f', 14)}${ln(26, 12, 30, '#1e3a5f', 3)}${ln(26, 19, 20, '#94a3b8')}${ln(8, 32, 64, '#1e3a5f')}${ln(8, 37, 58, '#cbd5e1')}${ln(8, 41, 62, '#cbd5e1')}${ln(8, 48, 50, '#1e3a5f')}${ln(8, 52, 38, '#cbd5e1')}`)
        },
        {
            id: "modern", nombre: "Moderno", icono: "✨",
            miniatura: mini('#0f2b3d', `<rect x="3" y="3" width="74" height="50" rx="9" fill="#e2e8f0"/>${ln(10, 11, 28, '#0f2b3d', 4)}${ln(10, 19, 36, '#94a3b8')}<rect x="56" y="9" width="15" height="15" rx="5" fill="#0f2b3d"/><rect x="9" y="27" width="62" height="9" rx="4" fill="#ffffff"/><rect x="9" y="39" width="62" height="9" rx="4" fill="#ffffff"/>${ln(13, 31, 40, '#cbd5e1')}${ln(13, 43, 34, '#cbd5e1')}`)
        },
        {
            id: "minimal", nombre: "Minimalista", icono: "⚪",
            miniatura: mini('#2c5282', `<rect width="5" height="56" fill="#2c5282"/>${ln(11, 10, 30, '#2c5282', 4)}${ln(11, 18, 42, '#94a3b8')}${ln(11, 28, 56, '#2c5282')}${ln(11, 34, 50, '#cbd5e1')}${ln(11, 38, 54, '#cbd5e1')}${ln(11, 47, 44, '#2c5282')}${ln(11, 51, 32, '#cbd5e1')}`)
        },
        {
            id: "executive", nombre: "Ejecutivo", icono: "💼",
            miniatura: mini('#102a43', `<rect width="80" height="19" fill="#102a43"/>${ln(22, 7, 36, '#ffffff', 3)}<rect x="10" y="24" width="60" height="1" fill="#102a43"/>${ln(10, 30, 40, '#102a43', 3)}${ln(10, 37, 58, '#cbd5e1')}${ln(10, 41, 52, '#cbd5e1')}${ln(10, 48, 38, '#102a43')}${ln(10, 52, 46, '#cbd5e1')}`)
        },
        {
            id: "creative", nombre: "Creativo", icono: "🎨",
            miniatura: mini('#2c5530', `<rect width="80" height="22" fill="#2c5530"/><circle cx="40" cy="11" r="6" fill="#d4af37"/>${ln(26, 29, 28, '#2c5530', 3)}${ln(16, 37, 48, '#cbd5e1')}<rect x="10" y="43" width="27" height="8" rx="3" fill="#d4af37"/><rect x="43" y="43" width="27" height="8" rx="3" fill="#d4af37"/>`)
        },
        {
            id: "academic", nombre: "Académico", icono: "📚",
            miniatura: mini('#475569', `<rect width="80" height="56" fill="#fef9e8"/>${ln(24, 9, 32, '#475569', 4)}${ln(30, 17, 20, '#94a3b8')}<rect x="32" y="24" width="16" height="2" fill="#475569"/>${ln(10, 32, 60, '#475569')}${ln(10, 37, 54, '#cbd5e1')}${ln(10, 45, 60, '#475569')}${ln(10, 50, 44, '#cbd5e1')}`)
        },
        {
            id: "ats", nombre: "ATS Optimizado", icono: "🤖",
            miniatura: mini('#3b82f6', `${ln(8, 8, 30, '#111827', 4)}${ln(8, 16, 44, '#94a3b8')}${ln(8, 26, 18, '#3b82f6', 3)}<rect x="8" y="32" width="64" height="1" fill="#cbd5e1"/>${ln(8, 37, 58, '#cbd5e1')}${ln(8, 45, 18, '#3b82f6', 3)}<rect x="8" y="51" width="64" height="1" fill="#cbd5e1"/>${ln(8, 54, 48, '#cbd5e1')}`)
        },
        {
            id: "double", nombre: "Doble Columna", icono: "📄",
            miniatura: mini('#3b82f6', `<rect x="0" y="0" width="28" height="56" fill="#f1f5f9"/><circle cx="14" cy="11" r="5" fill="#cbd5e1"/>${ln(6, 21, 16, '#94a3b8')}${ln(6, 28, 18, '#cbd5e1')}${ln(6, 38, 14, '#94a3b8')}${ln(6, 44, 18, '#cbd5e1')}${ln(34, 9, 36, '#3b82f6', 4)}${ln(34, 18, 42, '#cbd5e1')}${ln(34, 27, 38, '#cbd5e1')}${ln(34, 36, 42, '#cbd5e1')}${ln(34, 45, 30, '#cbd5e1')}`)
        }
    ];
})();
