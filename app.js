(function () {
  const d = window.portfolioData;
  if (!d) {
    console.error("portfolioData missing. Check data.js loads before app.js");
    return;
  }

  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => { const e = $(id); if (e) e.textContent = value ?? ""; };
  const setHTML = (id, value) => { const e = $(id); if (e) e.innerHTML = value ?? ""; };
  const setHref = (id, value) => { const e = $(id); if (e && value) e.href = value; };

  const el = (tag, cls) => {
    const x = document.createElement(tag);
    if (cls) x.className = cls;
    return x;
  };

  // Mobile menu
  const menuBtn = $("menuBtn");
  const mobileMenu = $("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("on");
      menuBtn.textContent = mobileMenu.classList.contains("on") ? "✕" : "☰";
    });
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileMenu.classList.remove("on");
        menuBtn.textContent = "☰";
      });
    });
  }

  // Smooth reveal
  const observeReveals = () => {
    const all = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    if (!all.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const section = entry.target.closest("section") || document.body;
          const siblings = [...section.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")];
          const idx = Math.max(0, siblings.indexOf(entry.target));
          entry.target.style.transitionDelay = `${Math.min(idx * 0.07, 0.35)}s`;

          entry.target.classList.add("on");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -80px 0px" }
    );

    all.forEach((node) => io.observe(node));
  };

  // Header/footer basics
  setText("navName", d.name);
  setText("footName", d.name);

  setText("sideName", d.name);
  setText("sideLocation", d.location);
  setText("sideEmail", d.email);
  setText("sidePhone", d.phone);

  // Links
  setHref("footGithub", d.links?.github);
  setHref("footLinkedin", d.links?.linkedin);
  setHref("heroGitHub", d.links?.github);
  setHref("heroLinkedIn", d.links?.linkedin);

  // Hero summary (shorter)
  const shortHero =
  "Software Engineer with hands-on experience across AWS cloud infrastructure, DevOps automation, backend/API development, data analytics, and security-focused systems. I build scalable applications, monitor reliability with clear metrics, and optimize performance, cost, and security in real-world environments.";

  setText("heroSummary", shortHero);

  // About (detailed)
  const aboutLong =
  "<b>Sri Vennela Alugupalli</b> is an Information Technology graduate student at Northern Arizona University with experience across " +
  "AWS cloud infrastructure, DevOps automation, backend API development, and data analytics. " +
  "Previously, he supported cloud environments for payment systems and contributed to measurable improvements including <b>99.9%+</b> availability, " +
  "<b>~40%</b> faster incident response through centralized monitoring and logging, <b>~30%</b> lower latency via REST API integration, " +
  "and <b>~25%</b> cloud cost reduction through infrastructure optimization. " +
  "He is comfortable working end-to-end—designing infrastructure, automating workflows with CI/CD, troubleshooting Linux-based systems, and delivering " +
  "maintainable solutions with clear documentation and reliability-focused practices.";



  setHTML("aboutText", aboutLong);


  // Impact badges
  const badges = $("impactBadges");
  if (badges) {
    badges.innerHTML = "";
    (d.impact || []).forEach((x) => {
      const pill = el("span", "pill");
      pill.textContent = `${x.label}: ${x.value}`;
      badges.appendChild(pill);
    });
  }

  // Top skill chips (professional set: 10–15)
const topChips = $("topSkillChips");
if (topChips) {
  topChips.innerHTML = "";

  const professionalTopSkills = [
    "AWS (EC2, S3, IAM, VPC)",
    "Cloud Architecture",
    "DevOps & CI/CD",
    "Docker",
    "Linux",
    "Monitoring & Logging",
    "CloudWatch",
    "Backend APIs",
    "Node.js & Express",
    "Python",
    "MongoDB",
    "Data Analytics",
    "Performance Optimization",
    "Cost Optimization",
    "Security Fundamentals"
  ];

  professionalTopSkills.forEach(skill => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = skill;
    topChips.appendChild(chip);
  });
}


  // Skills grid
  const skillsGrid = $("skillsGrid");
  if (skillsGrid) {
    skillsGrid.innerHTML = "";

    const groups = [
      { title: "Cloud (AWS)", items: d.skills?.aws || [], tags: ["EC2", "S3", "IAM", "VPC", "CloudWatch"] },
      { title: "DevOps", items: d.skills?.devops || [], tags: ["CI/CD", "Docker", "Jenkins"] },
      { title: "Backend / APIs", items: d.skills?.web || [], tags: ["REST", "Node.js", "Express"] },
      { title: "Programming", items: d.skills?.programming || [], tags: ["Python", "SQL", "JavaScript"] },
      { title: "Data / BI", items: d.skills?.data || [], tags: ["Power BI", "Dashboards", "ETL"] },
      { title: "Soft Skills", items: d.skills?.soft || [], tags: ["Communication", "Problem Solving"] }
    ];

    groups.forEach((g) => {
      const card = el("div", "tile reveal-scale");
      const h3 = el("h3"); h3.textContent = g.title;

      const p = el("p", "p");
      p.textContent = (g.items || []).slice(0, 14).join(" • ");

      const tags = el("div", "tags");
      (g.tags || []).forEach((t) => {
        const tag = el("span", "tag");
        tag.textContent = t;
        tags.appendChild(tag);
      });

      card.appendChild(h3);
      card.appendChild(p);
      card.appendChild(tags);
      skillsGrid.appendChild(card);
    });
  }

  // Experience
  const expList = $("experienceList");
  if (expList) {
    expList.innerHTML = "";

    (d.experience || []).forEach((e) => {
      const card = el("div", "tile reveal-scale item");
      const top = el("div", "top");

      const left = el("b");
      left.textContent = `${e.role} — ${e.company}`;

      const right = el("span");
      right.textContent = `${e.location} • ${e.dates}`;

      top.appendChild(left);
      top.appendChild(right);

      const ul = el("ul");
      (e.bullets || []).forEach((b) => {
        const li = el("li");
        li.textContent = b;
        ul.appendChild(li);
      });

      card.appendChild(top);
      card.appendChild(ul);

      if (e.technologies?.length) {
        const tech = el("div", "tags");
        e.technologies.forEach((t) => {
          const tag = el("span", "tag");
          tag.textContent = t;
          tech.appendChild(tag);
        });
        card.appendChild(tech);
      }

      expList.appendChild(card);
    });
  }

  // Projects
  const projGrid = $("projectsGrid");
  if (projGrid) {
    projGrid.innerHTML = "";

    (d.projects || []).forEach((pj) => {
      const card = el("article", "tile reveal-scale");

      const h3 = el("h3");
      h3.textContent = `${pj.name} (${pj.year})`;

      const p = el("p", "p");
      p.textContent = pj.description;

      const ul = el("ul");
      ul.style.marginTop = "10px";
      (pj.bullets || []).forEach((b) => {
        const li = el("li");
        li.textContent = b;
        ul.appendChild(li);
      });

      const tags = el("div", "tags");
      (pj.tags || []).forEach((t) => {
        const tag = el("span", "tag");
        tag.textContent = t;
        tags.appendChild(tag);
      });

      card.appendChild(h3);
      card.appendChild(p);
      card.appendChild(ul);
      card.appendChild(tags);

      projGrid.appendChild(card);
    });
  }

  // Education
  const edu = $("educationList");
  if (edu) {
    edu.innerHTML = "";
    (d.education || []).forEach((x) => {
      const row = el("div", "item");
      row.innerHTML = `<div class="top"><b>${x.school}</b><span>${x.dates}</span></div><div class="small">${x.degree}</div>`;
      edu.appendChild(row);
    });
  }

  // Certifications
  const cert = $("certList");
  if (cert) {
    cert.innerHTML = "";
    (d.certifications || []).forEach((c) => {
      const row = el("div", "item");
      row.innerHTML = `<b>${c}</b>`;
      cert.appendChild(row);
    });
  }

  // Contact tags
  const contactTags = $("contactTags");
  if (contactTags) {
    contactTags.innerHTML = "";
    ["AWS", "DevOps", "Backend APIs", "Data Analytics"].forEach((t) => {
      const tag = el("span", "tag");
      tag.textContent = t;
      contactTags.appendChild(tag);
    });
  }

  // Contact form
  const form = $("contactForm");
  if (form) {
    const MY_EMAIL = d.email;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("name")?.value?.trim() || "";
      const email = $("email")?.value?.trim() || "";
      const message = $("message")?.value?.trim() || "";

      const subject = encodeURIComponent(`Portfolio Contact — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
    });

    const copyBtn = $("copyEmail");
    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(MY_EMAIL);
        alert("Email copied!");
      } catch {
        alert("Copy failed. Please copy manually: " + MY_EMAIL);
      }
    });
  }

  setText("year", new Date().getFullYear());

  // Start reveals after content created
  observeReveals();
})();
