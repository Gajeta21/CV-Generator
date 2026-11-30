window.templateExports = window.templateExports || {};
window.templateExports["classic"] = {
    id: "classic",
    render: (data) => {
        const { personal, workExperiences, educationList, references, achievements, projects, skills, languages, certifications } = data;
        const photoUrl = window.escapeHtml(personal.photoDataURL || window.defaultAvatarUrl(personal.fullName||'CV', '3b82f6'));
        const formattedBirth = window.formatDate(personal.birthDate);
        const profile = personal.profileSummary || "";
        const socialHtml = window.renderSocialLinks("classic", personal);
        const availabilityHtml = window.renderAvailability(personal);
        const workHtml = window.renderWorkExperiences(workExperiences);
        const eduHtml = window.renderEducation(educationList);
        const skillsHtml = window.renderSkills(skills);
        const languagesHtml = window.renderLanguages(languages);
        const certsHtml = window.renderCertifications(certifications);
        const refHtml = window.renderReferences("classic", references);
        const achievementsHtml = window.renderAchievements(achievements);
        const projectsHtml = window.renderProjects(projects);

        return `<div class="template-classic cv-pad" style="font-family:var(--cv-font, 'Georgia', serif); max-width:950px; margin:0 auto; background:#ffffff; padding:calc(2rem * var(--cv-density, 1)); border:1px solid #e5e7eb; border-top:8px solid var(--cv-accent, #1e3a5f); box-shadow:0 4px 12px rgba(0,0,0,0.05);">
            <!-- Cabecera -->
            <section class="cv-section" style="display:flex; gap:2rem; flex-wrap:wrap; border-bottom:2px solid #e5e7eb; padding-bottom:calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.8rem * var(--cv-density, 1));">
                <img src="${photoUrl}" alt="${window.photoAlt(personal.fullName)}" style="width:130px; height:130px; border-radius:var(--cv-photo-shape, 50%); object-fit:cover; border:3px solid var(--cv-accent, #1e3a5f);">
                <div style="flex:1;">
                    ${window.renderNameAndTitle(personal, 'classic')}
                    <p style="margin:0.5rem 0 0; line-height:1.5; color:#2d3748;">
                        <strong>📅 Fecha de nacimiento:</strong> ${formattedBirth || 'No especificada'}<br>
                        <strong>📍 Dirección:</strong> ${window.escapeHtml(personal.address)}<br>
                        <strong>📞 Teléfono celular:</strong> ${window.escapeHtml(personal.mobilePhone)}<br>
                        ${personal.homePhone ? `<strong>🏠 Teléfono casa:</strong> ${window.escapeHtml(personal.homePhone)}<br>` : ''}
                        <strong>✉️ Correo electrónico:</strong> ${window.escapeHtml(personal.email)}
                    </p>
                    ${socialHtml}
                    ${availabilityHtml}
                </div>
            </section>
            <!-- Secciones -->
            ${window.renderCvSections(data, {
                profile: profile ? `<section class="cv-section" style="margin-bottom:calc(1.8rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">💼 Perfil profesional</h3><p style="margin:0.5rem 0 0;">${window.escapeHtml(profile)}</p></section>` : '',
                work: workHtml && `<section class="cv-section" style="margin-bottom:calc(1.8rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">💼 Experiencia laboral</h3>${workHtml}</section>`,
                education: eduHtml && `<section class="cv-section" style="margin-bottom:calc(1.8rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">🎓 Educación</h3>${eduHtml}</section>`,
                achievements: achievementsHtml && `<section class="cv-section" style="margin-bottom:calc(1.8rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">🏆 Logros destacados</h3>${achievementsHtml}</section>`,
                projects: projectsHtml && `<section class="cv-section" style="margin-bottom:calc(1.8rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">💻 Proyectos personales</h3>${projectsHtml}</section>`,
                skills: skillsHtml && `<section class="cv-section" style="margin-bottom:calc(1.8rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">🛠️ Habilidades</h3>${skillsHtml}</section>`,
                languages: languagesHtml && `<section class="cv-section" style="margin-bottom:calc(1.8rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">🌐 Idiomas</h3>${languagesHtml}</section>`,
                certifications: certsHtml && `<section class="cv-section" style="margin-bottom:calc(1.8rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">📜 Certificaciones</h3>${certsHtml}</section>`,
                references: refHtml && `<section class="cv-section"><h3 style="color:var(--cv-accent, #1e3a5f); border-left:4px solid var(--cv-accent, #1e3a5f); padding-left:0.8rem;">📞 Referencias</h3>${refHtml}</section>`
            })}
        </div>`;
    }
};
