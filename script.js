const data = window.PORTFOLIO;
const byId = (id) => document.getElementById(id);

function render() {
  if (!data) return;
  document.title = `${data.person.name} — Junior Cloud Engineer Candidate`;
  byId("hero-intro").textContent = data.person.intro;
  byId("hero-location").textContent = data.person.location;
  byId("about-lead").textContent = data.person.aboutLead;
  byId("about-detail").textContent = data.person.aboutDetail;
  byId("hero-linkedin").href = data.person.linkedin;
  byId("contact-linkedin").href = data.person.linkedin;
  byId("contact-linkedin-link").href = data.person.linkedin;
  byId("contact-location").textContent = data.person.location;
  byId("contact-github").href = data.person.github;
  byId("copyright").textContent = `© ${new Date().getFullYear()} ${data.person.name}`;

  byId("highlights").innerHTML = data.highlights.map((item) => `
    <div class="proof-item"><span class="proof-value">${item.value}</span><span class="proof-label">${item.label}</span></div>
  `).join("");

  byId("experience-list").innerHTML = data.experience.map((item) => `
    <article class="timeline-item">
      <div class="timeline-date">${item.period}</div>
      <div class="timeline-main"><div class="timeline-role">${item.role}</div><div class="timeline-company">${item.company}</div><p class="timeline-description">${item.description}</p></div>
      <div class="timeline-meta">${item.type}</div>
    </article>
  `).join("");

  byId("project-list").innerHTML = data.projects.map((item, index) => `
    <article class="project-card">
      <div class="project-top"><span class="project-index">${String(index + 1).padStart(2, "0")} / PROJECT</span><span class="project-type">${item.type}</span></div>
      <h3>${item.title}</h3><p>${item.description}</p>
      <div class="tag-list">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <a class="project-link" href="${item.url}" target="_blank" rel="noreferrer">${item.linkLabel} <span aria-hidden="true">↗</span></a>
    </article>
  `).join("");

  byId("skills-list").innerHTML = data.skills.map((group) => `
    <article class="skill-group"><h3>${group.title}</h3><p>${group.items}</p></article>
  `).join("");
}

render();
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav.classList.toggle("is-open", !isOpen);
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});
