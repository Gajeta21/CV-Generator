window.templateExports = window.templateExports || {};
window.templateExports["creative"] = {
    id: "creative",
    render: (data) => {
        const { personal, workExperiences, educationList, references, achievements, projects, skills, languages, certifications } = data;
        const photoUrl = window.escapeHtml(personal.photoDataURL || window.defaultAvatarUrl(personal.fullName||'CV', '2c5530'));
        const formattedBirth = window.formatDate(personal.birthDate);
        const profile = personal.profileSummary || "";
        const socialHtml = window.renderSocialLinks("creative", personal);
        const availabilityHtml = window.renderAvailability(personal);
        const workHtml = window.renderWorkExperiences(workExperiences);
        const eduHtml = window.renderEducation(educationList);
        const skillsHtml = window.renderSkills(skills);
        const languagesHtml = window.renderLanguages(languages);
        const certsHtml = window.renderCertifications(certifications);
        const refHtml = window.renderReferences("creative", references);
        const achievementsHtml = window.renderAchievements(achievements);
        const projectsHtml = window.renderPortfolioProjects(projects);

        return `<div class="template-creative" style="font-family:var(--cv-font, 'Trebuchet MS', sans-serif); max-width:950px; margin:0 auto; background:white; border-radius:24px; box-shadow:0 12px 24px rgba(0,0,0,0.05); overflow:hidden;">
            <section class="cv-section cv-pad" style="background:linear-gradient(135deg, var(--cv-accent, #2c5530), #1e3a2a); color:white; padding:calc(2rem * var(--cv-density, 1)); text-align:center;">
                <img src="${photoUrl}" alt="${window.photoAlt(personal.fullName)}" style="width:140px; height:140px; border-radius:var(--cv-photo-shape, 50%); object-fit:cover; border:4px solid #d4af37; margin-bottom:1rem;">
                ${window.renderNameAndTitle(personal, 'creative')}
                <p style="margin:0.5rem 0 0; font-size:1rem;">
                    📅 ${formattedBirth || 'No especificada'} &nbsp;|&nbsp; 📍 ${window.escapeHtml(personal.address)} &nbsp;|&nbsp;
                    📞 ${window.escapeHtml(personal.mobilePhone)} ${personal.homePhone ? `&nbsp;|&nbsp; 🏠 ${window.escapeHtml(personal.homePhone)}` : ''}<br>
                    ✉️ ${window.escapeHtml(personal.email)}
                </p>
                ${socialHtml}
                ${availabilityHtml}
            </section>
            <section class="cv-section cv-pad" style="padding:calc(2rem * var(--cv-density, 1));">
                ${window.renderCvSections(data, {
                    profile: profile ? `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">Declaración personal</h3><p>${window.escapeHtml(profile)}</p></section>` : '',
                    work: workHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">💼 Experiencia profesional</h3>${workHtml}</section>`,
                    education: eduHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">🎓 Formación</h3>${eduHtml}</section>`,
                    achievements: achievementsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">🏆 Logros destacados</h3>${achievementsHtml}</section>`,
                    projects: projectsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">🎨 Portafolio</h3>${projectsHtml}</section>`,
                    skills: skillsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">🛠️ Habilidades</h3>${skillsHtml}</section>`,
                    languages: languagesHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">🌐 Idiomas</h3>${languagesHtml}</section>`,
                    certifications: certsHtml && `<section class="cv-section" style="margin-bottom:calc(1.5rem * var(--cv-density, 1));"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">📜 Certificaciones</h3>${certsHtml}</section>`,
                    references: refHtml && `<section class="cv-section"><h3 style="color:var(--cv-accent, #2c5530); border-left:4px solid #d4af37; padding-left:0.8rem;">📞 Referencias</h3>${refHtml}</section>`
                })}
            </section>
        </div>`;
    }
};
