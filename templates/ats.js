window.templateExports = window.templateExports || {};
window.templateExports["ats"] = {
    id: "ats",
    render: (data) => {
        const { personal, workExperiences, educationList, references, achievements, projects, skills, languages, certifications } = data;
        // reclutador). Se conservan teléfonos, correo, redes y disponibilidad.
        const profile = personal.profileSummary || "";

        const socialHtml = window.renderSocialLinks("ats", personal);
        const availabilityHtml = window.renderAvailability(personal);

        const workHtml = window.renderWorkExperiences(workExperiences);
        const eduHtml = window.renderEducation(educationList);
        const skillsHtml = window.renderSkills(skills);
        const languagesHtml = window.renderLanguages(languages);
        const certsHtml = window.renderCertifications(certifications);
        const refHtml = window.renderReferences('minimal', references); // variante sin el emoji 📞
        const achievementsHtml = window.renderAchievements(achievements);
        const projectsHtml = window.renderProjects(projects);

        return `
        <div class="cv-pad" style="font-family: var(--cv-font, 'Arial', 'Calibri', sans-serif); max-width: 1000px; margin: 0 auto; background: white; padding: calc(2rem * var(--cv-density, 1)); line-height: 1.4;">
            <section class="cv-section" style="text-align: center; margin-bottom: calc(1.5rem * var(--cv-density, 1));">
                ${window.renderNameAndTitle(personal, 'ats')}
                <p style="margin: 0.2rem 0;">
                    ${window.escapeHtml(personal.mobilePhone)}${personal.homePhone ? ` | ${window.escapeHtml(personal.homePhone)}` : ''}<br>
                    ${window.escapeHtml(personal.email)}
                </p>
                ${socialHtml}
                ${availabilityHtml}
            </section>
            ${window.renderCvSections(data, {
                profile: profile ? `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Perfil profesional</h2><p>${window.escapeHtml(profile)}</p></section>` : '',
                work: workHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Experiencia laboral</h2>${workHtml}</section>`,
                education: eduHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Educación</h2>${eduHtml}</section>`,
                achievements: achievementsHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Logros destacados</h2>${achievementsHtml}</section>`,
                projects: projectsHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Proyectos personales</h2>${projectsHtml}</section>`,
                skills: skillsHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Habilidades</h2>${skillsHtml}</section>`,
                languages: languagesHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Idiomas</h2>${languagesHtml}</section>`,
                certifications: certsHtml && `<section class="cv-section" style="margin-bottom: calc(1.5rem * var(--cv-density, 1));"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Certificaciones</h2>${certsHtml}</section>`,
                references: refHtml && `<section class="cv-section"><h2 style="border-bottom: 2px solid var(--cv-accent, #3b82f6);">Referencias</h2>${refHtml}</section>`
            })}
        </div>`;
    }
};
