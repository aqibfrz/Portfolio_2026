function savedTheme() {
  try {
    return localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

document.documentElement.dataset.theme = savedTheme();

document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu-button"),
    nav = document.getElementById("nav");
  function closeMenu() {
    nav.hidden = true;
    menu.setAttribute("aria-expanded", "false");
  }
  menu.addEventListener("click", () => {
    nav.hidden = !nav.hidden;
    menu.setAttribute("aria-expanded", String(!nav.hidden));
  });
  nav
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (!e.target.closest("header")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  const skills = [
    ["AI", "AI agents, Claude, Codex, Ollama, Groq, Gemini, LangChain, LangGraph, retrieval-augmented generation (RAG), and large language models (LLMs)"],
    [
      "Machine Learning",
      "Python, TensorFlow, scikit-learn, NumPy, Matplotlib, NLTK",
    ],
    ["Frontend", "HTML5, CSS3, JavaScript (ES6+), Tailwind CSS"],
    ["Backend", "Node.js, Express, MongoDB, REST APIs"],
    [
      "Tools & Other Skills",
      "Git, GitHub, Webpack, UI/UX design, Jupyter Notebook, Power BI",
    ],
  ];
  const tabs = [...document.querySelectorAll("[role=tab]")];
  const stepTrack = document.querySelector(".steps");
  const processPanel = document.getElementById("process-panel");

  function selectSkill(index) {
    tabs.forEach((tab, position) => {
      tab.setAttribute("aria-selected", String(index === position));
      tab.tabIndex = index === position ? 0 : -1;
    });
    document.getElementById("step-title").textContent = skills[index][0];
    document.getElementById("step-copy").textContent = skills[index][1];
    processPanel.setAttribute("aria-labelledby", tabs[index].id);
    stepTrack.style.setProperty("--active", index);
    processPanel.classList.remove("changing");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => processPanel.classList.add("changing")),
    );
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectSkill(index));
    tab.addEventListener("keydown", (event) => {
      const nextIndex = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (nextIndex === undefined) return;
      event.preventDefault();
      selectSkill(nextIndex);
      tabs[nextIndex].focus();
    });
  });

  const projects = {
    "ping-pong": {
      title: "Ping Pong Game",
      description:
        "A Python game built with Pygame using object-oriented programming.",
      repo: "https://github.com/aqibfrz/Ping-Pong-Game",
    },
    spam: {
      title: "Email Spam Classifier",
      description:
        "A machine learning project that classifies emails as spam or legitimate. It uses scikit-learn and NumPy, with Seaborn and Matplotlib for visualization.",
      repo: "https://github.com/aqibfrz/Email-spam-classifier",
    },
    wine: {
      title: "Wine Quality Detection",
      description:
        "A machine learning model that estimates wine quality from chemical measurements such as acidity, sugar, pH, and alcohol content. The analysis uses scikit-learn, NumPy, Seaborn, and Matplotlib.",
      repo: "https://github.com/aqibfrz/wine_quality_detection",
    },
    gemmify: {
      title: "Gemmify",
      description:
        "A jewelry e-commerce project for browsing, purchasing, and personalizing pieces, built with HTML, Tailwind CSS, Node.js, Express, and MongoDB.",
    },
  };

  const dialog = document.getElementById("info");
  const repoLink = document.getElementById("project-repo");
  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = projects[button.dataset.project];
      document.getElementById("dialog-title").textContent = project.title;
      document.getElementById("dialog-copy").textContent = project.description;
      if (project.repo) repoLink.href = project.repo;
      else repoLink.removeAttribute("href");
      repoLink.hidden = !project.repo;
      dialog.showModal();
    });
  });
  dialog
    .querySelector(".close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      dialog.close();
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !motion.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(".card,.work,.about,.certifications,.contact")
      .forEach((el) => {
        el.classList.add("reveal");
        observer.observe(el);
      });
  }
  document.body.insertAdjacentHTML(
    "afterbegin",
    '<div class="scroll-meter" aria-hidden="true"></div><div class="cursor-light" aria-hidden="true"></div>',
  );
  const meter = document.querySelector(".scroll-meter");
  let scrollFrame = 0;
  function updateProgress() {
    const range = document.documentElement.scrollHeight - innerHeight;
    meter.style.transform = "scaleX(" + (range > 0 ? scrollY / range : 0) + ")";
    scrollFrame = 0;
  }
  addEventListener(
    "scroll",
    () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
    },
    { passive: true },
  );
  addEventListener("resize", updateProgress);
  updateProgress();
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)"),
    light = document.querySelector(".cursor-light");
  if (finePointer.matches) {
    let pointerFrame = 0,
      lastX = 0,
      lastY = 0;
    document.addEventListener(
      "pointermove",
      (e) => {
        if (motion.matches) return;
        lastX = e.clientX;
        lastY = e.clientY;
        if (!pointerFrame)
          pointerFrame = requestAnimationFrame(() => {
            light.style.transform =
              "translate(" + (lastX - 230) + "px," + (lastY - 230) + "px)";
            light.style.opacity = "1";
            pointerFrame = 0;
          });
      },
      { passive: true },
    );
    document.documentElement.addEventListener(
      "pointerleave",
      () => (light.style.opacity = "0"),
    );
    document.querySelectorAll(".card").forEach((card) => {
      let frame = 0,
        px = 0,
        py = 0;
      card.addEventListener(
        "pointermove",
        (e) => {
          if (motion.matches) return;
          const r = card.getBoundingClientRect();
          px = (e.clientX - r.left) / r.width;
          py = (e.clientY - r.top) / r.height;
          if (!frame)
            frame = requestAnimationFrame(() => {
              card.classList.add("pointer-active");
              card.style.setProperty("--rx", (0.5 - py) * 5 + "deg");
              card.style.setProperty("--ry", (px - 0.5) * 5 + "deg");
              card.style.setProperty("--spot-x", px * 100 + "%");
              card.style.setProperty("--spot-y", py * 100 + "%");
              frame = 0;
            });
        },
        { passive: true },
      );
      card.addEventListener("pointerleave", () => {
        cancelAnimationFrame(frame);
        frame = 0;
        card.classList.remove("pointer-active");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
    document.querySelectorAll(".pill").forEach((button) => {
      button.addEventListener(
        "pointermove",
        (e) => {
          if (motion.matches) return;
          const r = button.getBoundingClientRect();
          button.style.translate =
            (e.clientX - r.left - r.width / 2) * 0.15 +
            "px " +
            (e.clientY - r.top - r.height / 2) * 0.2 +
            "px";
        },
        { passive: true },
      );
      button.addEventListener(
        "pointerleave",
        () => (button.style.translate = "0 0"),
      );
    });
  }
  motion.addEventListener("change", () => {
    if (motion.matches) {
      document
        .querySelectorAll(".reveal")
        .forEach((el) => el.classList.add("visible"));
      light.style.opacity = "0";
      document
        .querySelectorAll(".pill")
        .forEach((b) => (b.style.translate = "0 0"));
    }
  });

  const themeToggle = document.querySelector(".theme-toggle");
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
  }
  applyTheme(document.documentElement.dataset.theme);
  themeToggle.addEventListener("click", () => {
    const theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (e) {}
  });
  addEventListener("storage", (e) => {
    if (e.key === "portfolio-theme" || e.key === null) {
      applyTheme(savedTheme());
    }
  });
});
