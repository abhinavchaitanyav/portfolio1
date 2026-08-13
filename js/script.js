// =====================================================================
// CONFIG — edit these two lines to personalize
// =====================================================================
const GITHUB_USERNAME = "your-github-username"; // <-- set your real GitHub handle
const GITHUB_REPO_LIMIT = 6;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isCoarsePointer = window.matchMedia("(hover: none), (pointer: coarse)").matches;
const hasGSAP = typeof gsap !== "undefined";
if (hasGSAP && typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);

// =====================================================================
// PRELOADER
// =====================================================================
(function initPreloader() {
  const preloader = document.getElementById("preloader");
  const fill = document.getElementById("preloaderFill");
  document.body.classList.add("no-scroll");

  let progress = 0;
  const tick = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) progress = 100;
    fill.style.width = progress + "%";
    if (progress === 100) clearInterval(tick);
  }, 120);

  window.addEventListener("load", () => {
    setTimeout(() => {
      fill.style.width = "100%";
      setTimeout(() => {
        preloader.classList.add("is-hidden");
        document.body.classList.remove("no-scroll");
        runHeroIntro();
      }, 250);
    }, 300);
  });

  // Safety net in case 'load' is slow/blocked
  setTimeout(() => {
    if (!preloader.classList.contains("is-hidden")) {
      preloader.classList.add("is-hidden");
      document.body.classList.remove("no-scroll");
      runHeroIntro();
    }
  }, 3200);
})();

// =====================================================================
// HERO INTRO ANIMATION
// =====================================================================
let heroIntroPlayed = false;
function runHeroIntro() {
  if (heroIntroPlayed) return;
  heroIntroPlayed = true;
  const els = document.querySelectorAll(".split-in");

  if (!hasGSAP || prefersReducedMotion) {
    els.forEach((el) => { el.style.opacity = 1; el.style.transform = "none"; });
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  els.forEach((el) => {
    const delay = parseFloat(el.dataset.delay || 0) * 0.09;
    tl.to(el, { opacity: 1, y: 0, duration: 0.7 }, delay);
  });
  tl.fromTo("#dossierCard", { opacity: 0, x: 30, rotateY: -8 }, { opacity: 1, x: 0, rotateY: 0, duration: 0.9 }, 0.15);
}

// =====================================================================
// THEME TOGGLE (dark / light, persisted)
// =====================================================================
(function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("portfolio-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const theme = saved || (prefersLight ? "light" : "dark");
  root.setAttribute("data-theme", theme);

  const toggle = document.getElementById("themeToggle");
  toggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    if (hasGSAP && !prefersReducedMotion) {
      gsap.fromTo("body", { filter: "brightness(1.15)" }, { filter: "brightness(1)", duration: 0.4 });
    }
  });
})();

// =====================================================================
// MOBILE NAV
// =====================================================================
(function initMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );
})();

// =====================================================================
// CUSTOM CURSOR (desktop only)
// =====================================================================
(function initCursor() {
  if (isCoarsePointer || prefersReducedMotion) return;
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  document.body.classList.add("has-cursor");

  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.opacity = 1; ring.style.opacity = 1;
    dot.style.left = mx + "px"; dot.style.top = my + "px";
  });

  function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = rx + "px"; ring.style.top = ry + "px";
    requestAnimationFrame(loop);
  }
  loop();

  document.querySelectorAll("a, button, .tilt-card, .tilt-card-soft, .chip").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-active"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-active"));
  });
})();

// =====================================================================
// MAGNETIC BUTTONS
// =====================================================================
(function initMagnetic() {
  if (isCoarsePointer || prefersReducedMotion) return;
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = "translate(0,0)"; });
  });
})();

// =====================================================================
// TILT CARDS (3D)
// =====================================================================
(function initTilt() {
  if (isCoarsePointer || prefersReducedMotion) return;
  document.querySelectorAll(".tilt-card, .tilt-card-soft").forEach((card) => {
    const strength = card.classList.contains("tilt-card") ? 10 : 5;
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotateY = (px - 0.5) * strength;
      const rotateX = (0.5 - py) * strength;
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(700px) rotateX(0) rotateY(0) translateY(0)";
    });
  });
})();

// =====================================================================
// HERO PARTICLE CANVAS
// =====================================================================
(function initParticles() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  let w, h, particles;

  function resize() {
    const hero = document.getElementById("hero");
    w = canvas.width = hero.offsetWidth;
    h = canvas.height = hero.offsetHeight;
  }

  function makeParticles() {
    const count = Math.min(60, Math.floor((w * h) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  }

  function getAccent() {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    return light ? "184,134,11" : "242,183,5";
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const accent = getAccent();
    particles.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${accent},0.5)`;
      ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${accent},${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  makeParticles();
  draw();
  window.addEventListener("resize", () => { resize(); makeParticles(); });
})();

// =====================================================================
// SCROLL PROGRESS BAR
// =====================================================================
(function initScrollProgress() {
  const bar = document.querySelector(".scroll-progress span");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
    bar.style.width = Math.min(100, Math.max(0, scrolled * 100)) + "%";
  }, { passive: true });
})();

// =====================================================================
// ROLE CYCLING TEXT
// =====================================================================
(function initRoleCycle() {
  const el = document.getElementById("roleText");
  if (!el) return;
  const roles = ["Full-Stack Developer", "Data Science Student", "Product Builder", "Problem Solver"];
  let idx = 0;

  if (prefersReducedMotion) return;

  function typeOut(text, cb) {
    let i = text.length;
    (function erase() {
      el.textContent = text.slice(0, i);
      i--;
      if (i >= 0) setTimeout(erase, 25);
      else cb();
    })();
  }
  function typeIn(text, cb) {
    let i = 0;
    (function write() {
      el.textContent = text.slice(0, i);
      i++;
      if (i <= text.length) setTimeout(write, 45);
      else cb();
    })();
  }
  function cycle() {
    setTimeout(() => {
      typeOut(roles[idx], () => {
        idx = (idx + 1) % roles.length;
        typeIn(roles[idx], cycle);
      });
    }, 2200);
  }
  cycle();
})();

// =====================================================================
// SCROLL REVEALS (GSAP if available, IO fallback)
// =====================================================================
(function initReveal() {
  const items = document.querySelectorAll(".reveal");

  if (hasGSAP && typeof ScrollTrigger !== "undefined" && !prefersReducedMotion) {
    items.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 26 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
    });
    return;
  }

  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
})();

// =====================================================================
// ANIMATED STAT COUNTERS
// =====================================================================
(function initCounters() {
  const nums = document.querySelectorAll(".stat-number");
  if (!nums.length) return;

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    if (prefersReducedMotion) { el.textContent = target; return; }
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  nums.forEach((el) => io.observe(el));
})();

// =====================================================================
// PROJECT FILTERING (animated)
// =====================================================================
(function initFilters() {
  const bar = document.getElementById("filterBar");
  const grid = document.getElementById("caseGrid");
  const empty = document.getElementById("caseEmpty");
  if (!bar || !grid) return;

  const cards = Array.from(grid.querySelectorAll(".case-card"));
  const tabs = Array.from(bar.querySelectorAll(".filter-tab"));

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-tab");
    if (!btn) return;

    tabs.forEach((t) => t.classList.remove("is-active"));
    btn.classList.add("is-active");

    const filter = btn.dataset.filter;
    let visibleCount = 0;

    cards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      const show = filter === "all" || tags.includes(filter);

      if (show) {
        card.hidden = false;
        visibleCount++;
        if (!prefersReducedMotion) {
          card.classList.remove("filtering-out");
          card.classList.add("filtering-in");
        }
      } else {
        if (!prefersReducedMotion) {
          card.classList.add("filtering-out");
          setTimeout(() => { card.hidden = true; }, 220);
        } else {
          card.hidden = true;
        }
      }
    });

    empty.hidden = visibleCount !== 0;
  });
})();

// =====================================================================
// GITHUB API INTEGRATION — pulls latest public repos live
// =====================================================================
(function initGithub() {
  const ghGrid = document.getElementById("ghGrid");
  const ghStatus = document.getElementById("ghStatus");
  if (!ghGrid) return;

  if (!GITHUB_USERNAME || GITHUB_USERNAME === "your-github-username") {
    ghStatus.textContent =
      "Set GITHUB_USERNAME in js/script.js to load your live repos here.";
    return;
  }

  fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=${GITHUB_REPO_LIMIT}`
  )
    .then((res) => {
      if (!res.ok) throw new Error("GitHub API request failed");
      return res.json();
    })
    .then((repos) => {
      if (!Array.isArray(repos) || repos.length === 0) {
        ghStatus.textContent = "No public repositories found.";
        return;
      }
      ghStatus.remove();
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      repos.forEach((repo, i) => {
        const card = document.createElement("a");
        card.href = repo.html_url;
        card.target = "_blank";
        card.rel = "noopener";
        card.className = "gh-repo";
        card.style.transitionDelay = (i * 0.06) + "s";
        card.innerHTML = `
          <h4>${escapeHTML(repo.name)}</h4>
          <p>${escapeHTML(repo.description || "No description provided.")}</p>
          <div class="gh-meta">
            <span>★ ${repo.stargazers_count}</span>
            <span>${escapeHTML(repo.language || "—")}</span>
          </div>
        `;
        ghGrid.appendChild(card);
        io.observe(card);
      });
    })
    .catch(() => {
      ghStatus.textContent =
        "Couldn't reach the GitHub API right now — check back later.";
    });

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
})();

// =====================================================================
// CONTACT FORM (Formspree-ready; falls back to a mailto draft)
// =====================================================================
(function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    const action = form.getAttribute("action") || "";
    const isConfigured = action.includes("formspree.io") && !action.includes("yourFormId");

    if (!isConfigured) {
      e.preventDefault();
      const name = form.name.value;
      const email = form.email.value;
      const message = form.message.value;
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;
      status.textContent = "Opening your email client…";
      return;
    }

    e.preventDefault();
    status.textContent = "Sending…";
    try {
      const res = await fetch(action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        status.textContent = "Message sent — thanks for reaching out.";
        form.reset();
      } else {
        status.textContent = "Something went wrong. Try emailing directly instead.";
      }
    } catch {
      status.textContent = "Network error. Try emailing directly instead.";
    }
  });
})();

// =====================================================================
// FOOTER YEAR
// =====================================================================
document.getElementById("year").textContent = new Date().getFullYear();
