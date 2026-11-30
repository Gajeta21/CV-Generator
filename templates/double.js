window.templateExports = window.templateExports || {};
window.templateExports["double"] = {
    id: "double",
    render: (data) => {
        const { personal, workExperiences, educationList, references, achievements, projects, skills, languages, certifications } = data;
        const photoUrl = window.escapeHtml(personal.photoDataURL || window.defaultAvatarUrl(personal.fullName||'CV', '3b82f6'));
        const formattedBirth = window.formatDate(personal.birthDate);
        const profile = personal.profileSummary || "";

        const socialHtml = window.renderSocialLinks("double", personal);
        const availabilityHtml = window.renderAvailability(personal);

        const skillsHtml = window.renderSkills(skills);
        const languagesHtml = window.renderLanguages(languages);
        const certsHtml = window.renderCertifications(certifications);
        const workHtml = window.renderWorkExperiences(workExperiences);
        const eduHtml = window.renderEducation(educationList);
        const achievementsHtml = window.renderAchievements(achievements);
        const projectsHtml = window.renderProjects(projects);
        const refHtml = window.renderReferences("double", references);
        const leftColumnData = Object.assign({}, data, { customSections: [] });

        return `
        <div style="display: flex; flex-wrap: wrap; max-width: 1100px; margin: 0 auto; background: white; font-family: var(--cv-font, 'Segoe UI', Arial, sans-serif); box-shadow: 0 0 8px rgba(0,0,0,0.05);">
            <!-- Columna izquierda -->
            <div class="cv-pad" style="flex: 1; min-width: 240px; background: #f8fafc; padding: calc(1.5rem * var(--cv-density, 1));">
                <section class="cv-section" style="text-align: center; margin-bottom: calc(1.5rem * var(--cv-density, 1));">
                    <img src="${photoUrl}" alt="${window.photoAlt(personal.fullName)}" style="width: 110px; height: 110px; border-radius: var(--cv-photo-shape, 50%); object-fit: cover; border: 3px solid #cbd5e1;">
                    <h1 style="margin: 0.5rem 0 0.2rem;">${window.escapeHtml(personal.fullName)}</h1>
                    ${personal.jobTitle ? `<p style="color: var(--cv-accent, #3b82f6); font-weight: bold;">${window.escapeHtml(personal.jobTitle)}</p>` : ''}
                </section>
                <section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));">
                    <h2 style="font-size: 1.1rem; border-bottom: 1px solid #d1d5db; padding-bottom: 0.2rem;">Contacto</h2>
                    <p>📞 ${window.escapeHtml(personal.mobilePhone)}<br>
                    ${personal.homePhone ? `🏠 ${window.escapeHtml(personal.homePhone)}<br>` : ''}
                    ✉️ ${window.escapeHtml(personal.email)}<br>
                    📍 ${window.escapeHtml(personal.address)}<br>
                    📅 ${formattedBirth || 'No especificada'}</p>
                    ${socialHtml}
                    ${availabilityHtml}
                </section>
                ${window.renderCvSections(leftColumnData, {
                    skills: skillsHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="font-size: 1.1rem; border-bottom: 1px solid #d1d5db; padding-bottom: 0.2rem;">Habilidades</h2>${skillsHtml}</section>`,
                    languages: languagesHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="font-size: 1.1rem; border-bottom: 1px solid #d1d5db; padding-bottom: 0.2rem;">Idiomas</h2>${languagesHtml}</section>`,
                    certifications: certsHtml && `<section class="cv-section"><h2 style="font-size: 1.1rem; border-bottom: 1px solid #d1d5db; padding-bottom: 0.2rem;">Certificaciones</h2>${certsHtml}</section>`
                })}
            </div>
            <!-- Columna derecha -->
            <div class="cv-pad" style="flex: 2; min-width: 300px; padding: calc(1.5rem * var(--cv-density, 1));">
                ${window.renderCvSections(data, {
                    profile: profile ? `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-left: 4px solid var(--cv-accent, #3b82f6); padding-left: 0.5rem;">Resumen profesional</h2><p>${window.escapeHtml(profile)}</p></section>` : '',
                    work: workHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-left: 4px solid var(--cv-accent, #3b82f6); padding-left: 0.5rem;">Experiencia laboral</h2>${workHtml}</section>`,
                    education: eduHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-left: 4px solid var(--cv-accent, #3b82f6); padding-left: 0.5rem;">Educación</h2>${eduHtml}</section>`,
                    achievements: achievementsHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-left: 4px solid var(--cv-accent, #3b82f6); padding-left: 0.5rem;">Logros destacados</h2>${achievementsHtml}</section>`,
                    projects: projectsHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-left: 4px solid var(--cv-accent, #3b82f6); padding-left: 0.5rem;">Proyectos personales</h2>${projectsHtml}</section>`,
                    references: refHtml && `<section class="cv-section"><h2 style="border-left: 4px solid var(--cv-accent, #3b82f6); padding-left: 0.5rem;">Referencias</h2>${refHtml}</section>`
                })}
            </div>
        </div>`;
    }
};
