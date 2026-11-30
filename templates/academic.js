window.templateExports = window.templateExports || {};
window.templateExports["academic"] = {
    id: "academic",
    render: (data) => {
        const { personal, workExperiences, educationList, references, achievements, projects, publications, skills, languages, certifications } = data;
        const photoUrl = window.escapeHtml(personal.photoDataURL || window.defaultAvatarUrl(personal.fullName||'CV', '475569'));
        const formattedBirth = window.formatDate(personal.birthDate);
        const profile = personal.profileSummary || "";
        const socialHtml = window.renderSocialLinks("academic", personal);
        const availabilityHtml = window.renderAvailability(personal);
        const workHtml = window.renderWorkExperiences(workExperiences);
        const eduHtml = window.renderEducation(educationList);
        const skillsHtml = window.renderSkills(skills);
        const languagesHtml = window.renderLanguages(languages);
        const certsHtml = window.renderCertifications(certifications);
        const refHtml = window.renderReferences("academic", references);
        const achievementsHtml = window.renderAchievements(achievements);
        const projectsHtml = window.renderProjects(projects);
        const publicationsHtml = window.renderPublications(publications);

        return `<div class="template-academic cv-pad" style="font-family:var(--cv-font, 'Garamond', serif); max-width:950px; margin:0 auto; background:#fef9e8; padding:calc(2rem * var(--cv-density, 1)); border:1px solid #d1d5db; box-shadow:0 4px 8px rgba(0,0,0,0.02);">
            <section class="cv-section" style="text-align:center; margin-bottom:calc(1.5rem * var(--cv-density, 1));">
                <img src="${photoUrl}" alt="${window.photoAlt(personal.fullName)}" style="width:120px; height:120px; border-radius:var(--cv-photo-shape, 50%); object-fit:cover; border:2px solid var(--cv-accent, #475569);">
                ${window.renderNameAndTitle(personal, 'academic')}
                <p style="margin:0.5rem 0; color:#475569; font-size:0.95rem;">
                    📧 ${window.escapeHtml(personal.email)} | 📞 ${window.escapeHtml(personal.mobilePhone)} | 📍 ${window.escapeHtml(personal.address)}<br>
                    ${formattedBirth ? `🎂 Nacimiento: ${formattedBirth}` : ''}
                </p>
                ${socialHtml}
                ${availabilityHtml}
                <hr style="border-top:2px solid #cbd5e1; width:80px; margin:0.5rem auto;">
            </section>
            ${window.renderCvSections(data, {
                profile: profile ? `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">📄 Resumen profesional</h2><p>${window.escapeHtml(profile)}</p></section>` : '',
                work: workHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">💼 Trayectoria profesional</h2>${workHtml}</section>`,
                education: (eduHtml || publicationsHtml) && `${eduHtml ? `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">🎓 Formación académica</h2>${eduHtml}</section>` : ''}${publicationsHtml ? `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">📚 Publicaciones</h2>${publicationsHtml}</section>` : ''}`,
                achievements: achievementsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">🏆 Logros destacados</h2>${achievementsHtml}</section>`,
                projects: projectsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">💻 Proyectos personales</h2>${projectsHtml}</section>`,
                skills: skillsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">🛠️ Habilidades</h2>${skillsHtml}</section>`,
                languages: languagesHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">🌐 Idiomas</h2>${languagesHtml}</section>`,
                certifications: certsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">📜 Certificaciones</h2>${certsHtml}</section>`,
                references: refHtml && `<section class="cv-section"><h2 style="color:#1e293b; border-left:4px solid var(--cv-accent, #475569); padding-left:0.8rem;">📞 Referencias</h2>${refHtml}</section>`
            })}
        </div>`;
    }
};
