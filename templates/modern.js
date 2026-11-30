window.templateExports = window.templateExports || {};
window.templateExports["modern"] = {
    id: "modern",
    render: (data) => {
        const { personal, workExperiences, educationList, references, achievements, projects, skills, languages, certifications } = data;
        const photoUrl = window.escapeHtml(personal.photoDataURL || window.defaultAvatarUrl(personal.fullName||'CV', '3b82f6'));
        const formattedBirth = window.formatDate(personal.birthDate);
        const profile = personal.profileSummary || "";
        const socialHtml = window.renderSocialLinks("modern", personal);
        const availabilityHtml = window.renderAvailability(personal);
        const workHtml = window.renderWorkExperiences(workExperiences);
        const eduHtml = window.renderEducation(educationList);
        const skillsHtml = window.renderSkills(skills);
        const languagesHtml = window.renderLanguages(languages);
        const certsHtml = window.renderCertifications(certifications);
        const refHtml = window.renderReferences("modern", references);
        const achievementsHtml = window.renderAchievements(achievements);
        const projectsHtml = window.renderProjects(projects);

        return `<div class="template-modern cv-pad" style="font-family:var(--cv-font, 'Inter', system-ui); max-width:950px; margin:0 auto; background:linear-gradient(145deg,#f8fafc 0%,#ffffff 100%); border-radius:32px; padding:calc(2rem * var(--cv-density, 1)); box-shadow:0 20px 35px -12px rgba(0,0,0,0.08);">
            <section class="cv-section" style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:1.5rem; margin-bottom:calc(2rem * var(--cv-density, 1)); align-items:flex-start;">
                <div>
                    ${window.renderNameAndTitle(personal, 'modern')}
                    <p style="margin:0.5rem 0 0; color:#475569;">
                        📅 ${formattedBirth || ''} · 📍 ${window.escapeHtml(personal.address)}<br>
                        📞 ${window.escapeHtml(personal.mobilePhone)} ${personal.homePhone ? `| 🏠 ${window.escapeHtml(personal.homePhone)}` : ''}<br>
                        ✉️ ${window.escapeHtml(personal.email)}
                    </p>
                    ${socialHtml}
                    ${availabilityHtml}
                </div>
                <img src="${photoUrl}" alt="${window.photoAlt(personal.fullName)}" style="width:140px; height:140px; border-radius:var(--cv-photo-shape, 30px); object-fit:cover; box-shadow:0 8px 20px rgba(0,0,0,0.1);">
            </section>
            ${window.renderCvSections(data, {
                profile: profile ? `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #0f2b3d); margin-top:0;">💼 Perfil profesional</h3><p>${window.escapeHtml(profile)}</p></section>` : '',
                work: workHtml && `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>💼 Experiencia laboral</h3>${workHtml}</section>`,
                education: eduHtml && `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>🎓 Educación</h3>${eduHtml}</section>`,
                achievements: achievementsHtml && `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>🏆 Logros destacados</h3>${achievementsHtml}</section>`,
                projects: projectsHtml && `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>💻 Proyectos personales</h3>${projectsHtml}</section>`,
                skills: skillsHtml && `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>🛠️ Habilidades</h3>${skillsHtml}</section>`,
                languages: languagesHtml && `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>🌐 Idiomas</h3>${languagesHtml}</section>`,
                certifications: certsHtml && `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1)); margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3>📜 Certificaciones</h3>${certsHtml}</section>`,
                references: refHtml && `<section class="cv-section" style="background:white; border-radius:24px; padding:calc(1.2rem * var(--cv-density, 1)) calc(1.5rem * var(--cv-density, 1));"><h3>📞 Referencias</h3>${refHtml}</section>`
            })}
        </div>`;
    }
};
