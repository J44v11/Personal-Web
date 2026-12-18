(() => {
  const translations = {
    es: {
      "nav.about": "Sobre mí",
      "nav.stack": "Stack",
      "nav.projects": "Proyectos",
      "nav.contact": "Contacto",
      "hero.badge": "Desarrollando apps multiplataforma desde 2025",
      "hero.greeting": "Hola, soy",
      "hero.desc": "Diseño y construyo aplicaciones web y multiplataforma completas: desde interfaces rápidas y responsivas en Flutter y React hasta APIs seguras en Spring Boot con PostgreSQL, Open Banking, WebAuthn y despliegue en la nube.",
      "hero.ctaProjects": "Ver proyectos",
      "hero.ctaContact": "Contacto",
      "about.eyebrow": "Enfoque",
      "about.title": "Cómo construyo software",
      "about.p1Title": "Apps Multiplataforma",
      "about.p1Desc": "Interfaces limpias, rápidas y 100% responsivas para PC, tablet y móvil con Flutter Web/Desktop, React y PWAs instalables.",
      "about.p2Title": "Backend & Seguridad Real",
      "about.p2Desc": "APIs REST en Java 21 + Spring Boot y PostgreSQL con JWT, Face ID / Passkeys (WebAuthn), 2FA (TOTP/Email) e integraciones PSD2.",
      "about.p3Title": "Despliegue Cloud & CI/CD",
      "about.p3Desc": "Flujo de producción completo con Docker, Vercel, Render, Neon PostgreSQL, migraciones Flyway y monitorización continua.",
      "stack.eyebrow": "Tecnologías",
      "stack.title": "Core Tech & Herramientas",
      "stack.languages": "Lenguajes",
      "stack.frameworks": "Frameworks & UI",
      "stack.cloud": "Datos & Cloud",
      "projects.eyebrow": "Portfolio",
      "projects.title": "Proyectos destacados",
      "projects.nexocash": "App multiusuario de control mensual de gastos con sincronización bancaria real PSD2 (Enable Banking / ING), autocategorización inteligente, suscripciones, presupuestos, Passkeys (Face ID) y 2FA.",
      "projects.clasesTitle": "Gestión de Clases",
      "projects.clases": "Plataforma multiplataforma para organizar clases, alumnos, horarios, métricas visuales y copias de seguridad cifradas sincronizadas con backend REST.",
      "projects.amigo": "Aplicación web para crear grupos, gestionar participantes y realizar sorteos privados de amigo invisible con frontend ágil en React y API en Spring Boot.",
      "projects.copiloto": "Guía operativa interactiva 100% offline diseñada como PWA multiplataforma para consulta rápida de protocolos y procedimientos en campo.",
      "projects.windhawkTitle": "Mods Nativos para Windows (Windhawk)",
      "projects.windhawk": "Colección de utilidades nativas integradas en la barra de tareas de Windows: monitor de CPU/RAM/GPU/red y temperaturas en tiempo real, panel de uso de IA, ocultación inteligente de barra y topbar de Spotify estilo macOS.",
      "projects.live": "Ver app",
      "projects.viewGithub": "Explorar en GitHub",
      "contact.eyebrow": "Contacto",
      "contact.title": "¿Hablamos?",
      "contact.desc": "Puedes explorar mi código en GitHub o escribirme directamente por correo electrónico.",
      "contact.copy": "Copiar correo",
      "footer.rights": "Todos los derechos reservados.",
      "toast.copied": "Correo copiado al portapapeles"
    },
    en: {
      "nav.about": "About",
      "nav.stack": "Stack",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "hero.badge": "Building cross-platform apps since 2025",
      "hero.greeting": "Hi, I'm",
      "hero.desc": "I design and build end-to-end web and cross-platform applications: from fast, responsive interfaces in Flutter and React to secure Spring Boot APIs with PostgreSQL, Open Banking, WebAuthn and cloud deployments.",
      "hero.ctaProjects": "View projects",
      "hero.ctaContact": "Contact",
      "about.eyebrow": "Focus",
      "about.title": "How I build software",
      "about.p1Title": "Cross-Platform Apps",
      "about.p1Desc": "Clean, fast and fully responsive UIs for desktop, tablet and mobile using Flutter Web/Desktop, React and installable PWAs.",
      "about.p2Title": "Backend & Real Security",
      "about.p2Desc": "REST APIs with Java 21 + Spring Boot and PostgreSQL featuring JWT, Face ID / Passkeys (WebAuthn), 2FA (TOTP/Email) and PSD2 integrations.",
      "about.p3Title": "Cloud & CI/CD",
      "about.p3Desc": "Production workflows using Docker, Vercel, Render, Neon PostgreSQL, Flyway migrations and automated uptime monitoring.",
      "stack.eyebrow": "Technologies",
      "stack.title": "Core Tech & Tools",
      "stack.languages": "Languages",
      "stack.frameworks": "Frameworks & UI",
      "stack.cloud": "Data & Cloud",
      "projects.eyebrow": "Portfolio",
      "projects.title": "Featured projects",
      "projects.nexocash": "Multi-user personal expense tracker with live PSD2 bank sync (Enable Banking / ING), smart auto-categorization, subscriptions, budgets, Face ID Passkeys and 2FA.",
      "projects.clasesTitle": "Class Manager",
      "projects.clases": "Cross-platform app to manage classes, students, schedules, visual analytics and encrypted backups synced with a REST backend.",
      "projects.amigo": "Web app to create groups, manage participants and run private Secret Santa draws with a fast React frontend and Spring Boot API.",
      "projects.copiloto": "100% offline interactive operational guide built as a cross-platform PWA for fast field reference.",
      "projects.windhawkTitle": "Native Windows Mods (Windhawk)",
      "projects.windhawk": "Suite of native Windows taskbar utilities: real-time CPU/RAM/GPU/network & temperature monitor, AI subscription usage panel, smart taskbar auto-hide and macOS-style Spotify topbar.",
      "projects.live": "Open app",
      "projects.viewGithub": "Explore on GitHub",
      "contact.eyebrow": "Contact",
      "contact.title": "Let's talk",
      "contact.desc": "Explore my repositories on GitHub or reach out directly by email.",
      "contact.copy": "Copy email",
      "footer.rights": "All rights reserved.",
      "toast.copied": "Email copied to clipboard"
    }
  };

  // Dynamic year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Theme toggle
  const html = document.documentElement;
  const savedTheme = localStorage.getItem("jg_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("jg_theme", next);
    });
  }

  // Language toggle (ES / EN)
  let currentLang = localStorage.getItem("jg_lang") === "en" ? "en" : "es";
  const langBtn = document.getElementById("langToggle");

  function applyLang(lang) {
    currentLang = lang;
    html.setAttribute("lang", lang);
    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    if (langBtn) langBtn.textContent = lang === "es" ? "EN" : "ES";
    localStorage.setItem("jg_lang", lang);
  }

  applyLang(currentLang);
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLang(currentLang === "es" ? "en" : "es");
    });
  }

  // Mobile menu
  const menuBtn = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = !mobileMenu.hidden;
      mobileMenu.hidden = open;
      menuBtn.setAttribute("aria-expanded", String(!open));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copy email with toast
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("javiergarcialopez106@gmail.com");
        showToast(translations[currentLang]["toast.copied"]);
      } catch {
        showToast("javiergarcialopez106@gmail.com");
      }
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
