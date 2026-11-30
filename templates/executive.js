window.templateExports = window.templateExports || {};
window.templateExports["executive"] = {
    id: "executive",
    render: (data) => {
        const { personal, workExperiences, educationList, references, achievements, projects, skills, languages, certifications } = data;
        const photoUrl = window.escapeHtml(personal.photoDataURL || window.defaultAvatarUrl(personal.fullName||'CV', '102a43'));
        const formattedBirth = window.formatDate(personal.birthDate);
        const profile = personal.profileSummary || "";
        const socialHtml = window.renderSocialLinks("executive", personal);
        const availabilityHtml = window.renderAvailability(personal);
        const workHtml = window.renderWorkExperiences(workExperiences);
        const eduHtml = window.renderEducation(educationList);
        const skillsHtml = window.renderSkills(skills);
        const languagesHtml = window.renderLanguages(languages);
        const certsHtml = window.renderCertifications(certifications);
        const refHtml = window.renderReferences("executive", references);
        const achievementsHtml = window.renderAchievements(achievements);
        const projectsHtml = window.renderProjects(projects);

        return `<div class="template-executive cv-pad" style="font-family:var(--cv-font, 'Times New Roman', serif); max-width:1000px; margin:0 auto; background:white; padding:calc(2rem * var(--cv-density, 1)); box-shadow:0 4px 12px rgba(0,0,0,0.05);">
            <section class="cv-section" style="display:flex; flex-wrap:wrap; gap:2rem; align-items:center; margin-bottom:calc(2rem * var(--cv-density, 1)); border-bottom:3px solid var(--cv-accent, #102a43); padding-bottom:calc(1.5rem * var(--cv-density, 1));">
                <img src="${photoUrl}" alt="${window.photoAlt(personal.fullName)}" style="width:140px; height:140px; border-radius:var(--cv-photo-shape, 50%); object-fit:cover; border:3px solid var(--cv-accent, #102a43);">
                <div style="flex:1;">
                    ${window.renderNameAndTitle(personal, 'executive')}
                    <p style="margin:0.5rem 0 0; line-height:1.4;">
                        📅 <strong>Fecha de nacimiento:</strong> ${formattedBirth || 'No especificada'}<br>
                        📍 <strong>Dirección:</strong> ${window.escapeHtml(personal.address)}<br>
                        📞 <strong>Teléfono celular:</strong> ${window.escapeHtml(personal.mobilePhone)}<br>
                        ${personal.homePhone ? `🏠 <strong>Teléfono casa:</strong> ${window.escapeHtml(personal.homePhone)}<br>` : ''}
                        ✉️ <strong>Correo electrónico:</strong> ${window.escapeHtml(personal.email)}
                    </p>
                    ${socialHtml}
                    ${availabilityHtml}
                </div>
            </section>
            ${window.renderCvSections(data, {
                profile: profile ? `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:var(--cv-accent, #102a43); font-size:1.1rem; letter-spacing:0.08em; text-transform:uppercase;">Perfil de liderazgo</h2><blockquote style="margin:0.5rem 0 0; padding-left:1rem; border-left:3px solid #d4af37; font-style:italic;">${window.escapeHtml(profile)}</blockquote></section>` : '',
                work: workHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:var(--cv-accent, #102a43);">💼 Experiencia laboral</h2>${workHtml}</section>`,
                education: eduHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:var(--cv-accent, #102a43);">🎓 Formación académica</h2>${eduHtml}</section>`,
                achievements: achievementsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:var(--cv-accent, #102a43);">🏆 Logros destacados</h2>${achievementsHtml}</section>`,
                projects: projectsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:var(--cv-accent, #102a43);">💻 Proyectos personales</h2>${projectsHtml}</section>`,
                skills: skillsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:var(--cv-accent, #102a43);">🛠️ Habilidades</h2>${skillsHtml}</section>`,
                languages: languagesHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:var(--cv-accent, #102a43);">🌐 Idiomas</h2>${languagesHtml}</section>`,
                certifications: certsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:var(--cv-accent, #102a43);">📜 Certificaciones</h2>${certsHtml}</section>`,
                references: refHtml && `<section class="cv-section"><h2 style="color:var(--cv-accent, #102a43);">📞 Referencias</h2>${refHtml}</section>`
            })}
        </div>`;
    }
};
