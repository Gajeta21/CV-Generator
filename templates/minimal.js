window.templateExports = window.templateExports || {};
window.templateExports["minimal"] = {
    id: "minimal",
    render: (data) => {
        const { personal, workExperiences, educationList, references, achievements, projects, skills, languages, certifications } = data;
        const photoUrl = window.escapeHtml(personal.photoDataURL || window.defaultAvatarUrl(personal.fullName||'CV', '3b82f6'));
        const formattedBirth = window.formatDate(personal.birthDate);
        const profile = personal.profileSummary || "";
        const socialHtml = window.renderSocialLinks("minimal", personal);
        const availabilityHtml = window.renderAvailability(personal);
        const workHtml = window.renderWorkExperiences(workExperiences);
        const eduHtml = window.renderEducation(educationList);
        const skillsHtml = window.renderSkills(skills);
        const languagesHtml = window.renderLanguages(languages);
        const certsHtml = window.renderCertifications(certifications);
        const refHtml = window.renderReferences("minimal", references);
        const achievementsHtml = window.renderAchievements(achievements);
        const projectsHtml = window.renderProjects(projects);

        return `<div class="template-minimal cv-pad" style="font-family:var(--cv-font, 'Courier New', monospace); max-width:950px; margin:0 auto; background:white; padding:calc(2rem * var(--cv-density, 1)); border-left:8px solid var(--cv-accent, #2c5282); box-shadow:0 2px 4px rgba(0,0,0,0.02);">
            <section class="cv-section" style="display:flex; gap:1.5rem; align-items:center; border-bottom:1px solid #e2e8f0; padding-bottom:calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));">
                <img src="${photoUrl}" alt="${window.photoAlt(personal.fullName)}" style="width:100px; height:100px; border-radius:var(--cv-photo-shape, 50%); object-fit:cover;">
                <div>
                    ${window.renderNameAndTitle(personal, 'minimal')}
                    <p style="margin:0.5rem 0 0; font-size:0.9rem; color:#1a202c;">
                        <strong>Fecha de nacimiento:</strong> ${formattedBirth || 'No especificada'} | <strong>Dirección:</strong> ${window.escapeHtml(personal.address)}<br>
                        <strong>Teléfono celular:</strong> ${window.escapeHtml(personal.mobilePhone)}${personal.homePhone ? ` | <strong>Teléfono casa:</strong> ${window.escapeHtml(personal.homePhone)}` : ''}<br>
                        <strong>Correo electrónico:</strong> ${window.escapeHtml(personal.email)}
                    </p>
                    ${socialHtml}
                    ${availabilityHtml}
                </div>
            </section>
            ${window.renderCvSections(data, {
                profile: profile ? `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>Perfil profesional</h3><p>${window.escapeHtml(profile)}</p></section>` : '',
                work: workHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>Experiencia laboral</h3>${workHtml}</section>`,
                education: eduHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>Educación</h3>${eduHtml}</section>`,
                achievements: achievementsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>Logros destacados</h3>${achievementsHtml}</section>`,
                projects: projectsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>Proyectos personales</h3>${projectsHtml}</section>`,
                skills: skillsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>Habilidades</h3>${skillsHtml}</section>`,
                languages: languagesHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>Idiomas</h3>${languagesHtml}</section>`,
                certifications: certsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>Certificaciones</h3>${certsHtml}</section>`,
                references: refHtml && `<section class="cv-section"><h3>Referencias</h3>${refHtml}</section>`
            })}
        </div>`;
    }
};
