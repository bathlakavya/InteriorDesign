/* =====================================================================
   EMPHASIS INTERIOR — Interactive Choreography & Prototype Engine
   Zero build step. Graceful fallback if CDN scripts are offline.
   ===================================================================== */

const PROJECTS = [
  {
    id: "quiet-timber",
    title: "Quiet Timber Residence",
    category: "Residential",
    location: "Boring Road, Patna",
    area: "2,400 sq ft (Indicative)",
    estimate: "₹20L – ₹35L (Demo Band)",
    image: "images/living-hero.jpg",
    short: "A serene living and dining volume shaped by fluted walnut, honed travertine, and warm afternoon light.",
    concept: "Designed around Patna's bright western daylight, pairing matte fluted walnut panelling with cool honed travertine floors so the living volume remains calm and glare-free.",
    materials: ["Fluted walnut veneer", "Honed travertine slab", "Brushed champagne brass", "Textured limewash plaster"],
    finishes: ["Open-pore matte PU", "Honed mineral sealer", "Satin brushed metal"]
  },
  {
    id: "monolith-kitchen",
    title: "Monolith Stone Kitchen",
    category: "Modular Kitchen",
    location: "Kankarbagh, Patna",
    area: "280 sq ft (Indicative)",
    estimate: "₹5L – ₹10L (Demo Band)",
    image: "images/kitchen-detail.jpg",
    short: "Matte charcoal cabinetry and a veined quartz waterfall island engineered for daily Indian cooking.",
    concept: "Clutter-free utility featuring pocket pantry doors, moisture-resistant BWR carcasses, and warm recessed under-cabinet lighting.",
    materials: ["Anti-fingerprint matte charcoal", "Veined quartz monolith", "Smoked fluted glass", "Concealed soft-close hardware"],
    finishes: ["Anti-fingerprint matte", "Bevelled stone edge", "Anodised bronze profile"]
  },
  {
    id: "warm-ivory-suite",
    title: "Warm Ivory Sanctuary",
    category: "Bedroom",
    location: "Bailey Road, Patna",
    area: "420 sq ft (Indicative)",
    estimate: "₹5L – ₹10L (Demo Band)",
    image: "images/bedroom-suite.jpg",
    short: "Restorative master suite layered with fluted oak, breathable limewash walls, and soft brass sconces.",
    concept: "Built around evening calm—indirect cove lighting, concealed bedside wiring, acoustic drapery, and seamless floor-to-ceiling wardrobes.",
    materials: ["White oak veneer", "Natural linen upholstery", "Breathable limewash", "Warm brushed brass"],
    finishes: ["Low-sheen matte timber", "Mineral lime paint", "Soft satin metal"]
  },
  {
    id: "atelier-office",
    title: "Atelier Executive Studio",
    category: "Office",
    location: "Fraser Road, Patna",
    area: "1,850 sq ft (Indicative)",
    estimate: "₹10L – ₹20L (Demo Band)",
    image: "images/office-commercial.jpg",
    short: "A composed executive workspace defined by acoustic charcoal oak slats and a monolithic stone desk.",
    concept: "Balances quiet executive focus with warm client hospitality through bronzed acoustic glass, linear grazing light, and restrained dark timber.",
    materials: ["Charcoal oak slats", "Dark honed granite", "Bronzed acoustic glass", "Travertine console"],
    finishes: ["Matte lacquer", "Brushed dark bronze", "Acoustic felt backing"]
  },
  {
    id: "travertine-dining",
    title: "Travertine Dining Salon",
    category: "Commercial",
    location: "Patliputra Colony, Patna",
    area: "950 sq ft (Indicative)",
    estimate: "₹10L – ₹20L (Demo Band)",
    image: "images/dining-arch.jpg",
    short: "A sculptural gathering space anchored by a honed travertine table and linear champagne brass lighting.",
    concept: "Celebrates evening hospitality with soft wall grazing, warm walnut credenzas, and durable stone surfaces built for decades of use.",
    materials: ["Honed ivory travertine", "Fluted dark walnut", "Champagne brass chandelier", "Dark oak seating"],
    finishes: ["Honed matte stone", "Open-pore wood seal", "Brushed hairline brass"]
  },
  {
    id: "material-atelier",
    title: "Emphasis Material Library",
    category: "Residential",
    location: "Patna Studio",
    area: "Curated by Rahul Kumar Sinha",
    estimate: "Consultation Included",
    image: "images/studio-atelier.jpg",
    short: "Physical stone, timber, brass, and textile boards reviewed together before execution begins.",
    concept: "Every client reviews full-size physical samples under natural and warm evening light with Rahul Kumar Sinha so there are zero surprises on site.",
    materials: ["Natural stone slabs", "Timber veneer swatches", "Architectural hardware", "Woven linen textiles"],
    finishes: ["Sample-verified matte", "Moisture-tested coatings", "Client-approved joinery"]
  }
];

const STORY_STAGES = [
  {
    eyebrow: "Stage 01 • Discovery",
    title: "Listening to the Light",
    body: "Before sketching a line, Rahul walks your space in Patna—noting morning glare, cross-ventilation, and the quiet corners where your family naturally gathers."
  },
  {
    eyebrow: "Stage 02 • Spatial Concept",
    title: "Drawing the Silence",
    body: "Floor plans, circulation axes, and elevation studies eliminate visual noise—leaving calm, generous proportions where every piece has room to breathe."
  },
  {
    eyebrow: "Stage 03 • Materiality",
    title: "Touching the Earth",
    body: "Together at the material table, we pair stone, fluted walnut, linen, and matte brass chosen specifically for Bihar’s climate and everyday living."
  },
  {
    eyebrow: "Stage 04 • Execution",
    title: "Craft to the Millimetre",
    body: "Detailed drawings, disciplined site visits, and careful attention to shadow gaps, lighting warmth, and joinery bring the calm vision cleanly to handover."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const yearNow = document.getElementById("yearNow");
  if (yearNow) yearNow.textContent = new Date().getFullYear();

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------- OPENING CURTAIN ----------------
  const intro = document.getElementById("intro");
  const skipIntro = document.getElementById("skipIntro");
  const replayIntro = document.getElementById("replayIntro");
  let introTimer;

  function playIntro(force = false) {
    if (!intro || prefersReduced) return;
    if (!force && sessionStorage.getItem("ei_rks_intro") === "1") {
      intro.classList.add("is-done");
      return;
    }
    sessionStorage.setItem("ei_rks_intro", "1");
    intro.classList.remove("is-done");
    requestAnimationFrame(() => intro.classList.add("is-playing"));
    clearTimeout(introTimer);
    introTimer = setTimeout(() => intro.classList.add("is-done"), 2350);
  }
  playIntro(false);
  skipIntro?.addEventListener("click", () => { clearTimeout(introTimer); intro?.classList.add("is-done"); });
  replayIntro?.addEventListener("click", () => {
    intro?.classList.remove("is-playing");
    void intro?.offsetWidth;
    playIntro(true);
  });

  // ---------------- HEADER & SCROLL PROGRESS ----------------
  const header = document.getElementById("siteHeader");
  const progressFill = document.getElementById("progressFill");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressFill && max > 0) progressFill.style.width = `${(window.scrollY / max) * 100}%`;
  }, { passive: true });

  // ---------------- FULL-SCREEN MENU ----------------
  const fsMenu = document.getElementById("fsMenu");
  const toggleMenu = (open) => {
    fsMenu?.classList.toggle("is-open", open);
    fsMenu?.setAttribute("aria-hidden", String(!open));
  };
  document.getElementById("menuToggle")?.addEventListener("click", () => toggleMenu(true));
  document.getElementById("menuClose")?.addEventListener("click", () => toggleMenu(false));
  document.querySelectorAll("[data-menu-link]").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  // ---------------- CUSTOM CURSOR ----------------
  if (!prefersReduced && window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024) {
    document.body.classList.add("has-cursor");
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    const label = document.getElementById("cursorLabel");
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot) { dot.style.left = mx + "px"; dot.style.top = my + "px"; }
      const t = e.target;
      const viewEl = t?.closest("[data-cursor='VIEW']");
      if (viewEl) {
        ring?.classList.add("is-view"); ring?.classList.remove("is-link");
        dot?.classList.add("is-hidden");
        if (label) label.textContent = "VIEW";
      } else if (t?.closest("a, button, .srv-row")) {
        ring?.classList.add("is-link"); ring?.classList.remove("is-view");
        dot?.classList.remove("is-hidden");
        if (label) label.textContent = "";
      } else {
        ring?.classList.remove("is-link", "is-view");
        dot?.classList.remove("is-hidden");
        if (label) label.textContent = "";
      }
    }, { passive: true });
    const tick = () => {
      rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
      if (ring) { ring.style.left = rx + "px"; ring.style.top = ry + "px"; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    // Magnetic buttons
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.14;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
  }

  // ---------------- PINNED STORY CONTROLS ----------------
  const storySteps = document.querySelectorAll(".story-step");
  const stageImgs = document.querySelectorAll(".stage-img");
  const stageCaption = document.getElementById("stageCaption");
  const storyProgressBar = document.getElementById("storyProgressBar");

  function setStoryStage(idx) {
    storySteps.forEach((b, i) => b.classList.toggle("is-active", i === idx));
    stageImgs.forEach((img, i) => img.classList.toggle("is-active", i === idx));
    if (storyProgressBar) storyProgressBar.style.width = `${((idx + 1) / STORY_STAGES.length) * 100}%`;
    const s = STORY_STAGES[idx];
    if (stageCaption && s) {
      stageCaption.innerHTML = `<p class="eyebrow">${s.eyebrow}</p><h3>${s.title}</h3><p>${s.body}</p>`;
    }
  }
  storySteps.forEach((btn) => btn.addEventListener("click", () => setStoryStage(Number(btn.dataset.step))));

  // ---------------- INTERACTIVE SERVICES ----------------
  const srvRows = document.querySelectorAll(".srv-row");
  const srvBgs = document.querySelectorAll(".srv-bg-img");
  function setService(idx) {
    srvRows.forEach((r, i) => r.classList.toggle("is-active", i === idx));
    srvBgs.forEach((bg, i) => bg.classList.toggle("is-active", i === idx));
  }
  srvRows.forEach((row) => {
    const idx = Number(row.dataset.srv);
    row.addEventListener("mouseenter", () => setService(idx));
    row.addEventListener("click", () => setService(idx));
  });

  // ---------------- PROJECT ARCHIVE & DOSSIER ----------------
  const projectGrid = document.getElementById("projectGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  function renderProjects(cat = "All") {
    if (!projectGrid) return;
    const list = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    projectGrid.innerHTML = list.map((p) => `
      <article class="prj-card">
        <div class="prj-media" data-cursor="VIEW" data-open-dossier="${p.id}">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="prj-badge">${p.category}</span>
        </div>
        <div class="prj-info">
          <div>
            <h3>${p.title}</h3>
            <p class="prj-loc">${p.location}</p>
          </div>
          <button type="button" class="prj-open" data-open-dossier="${p.id}">Open Dossier →</button>
        </div>
        <p class="prj-desc">${p.short}</p>
      </article>
    `).join("");
    projectGrid.querySelectorAll("[data-open-dossier]").forEach((el) => {
      el.addEventListener("click", () => openDossier(el.dataset.openDossier));
    });
  }
  renderProjects("All");
  filterBtns.forEach((btn) => btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderProjects(btn.dataset.filter);
  }));

  const dossierBackdrop = document.getElementById("dossierBackdrop");
  const dossierContent = document.getElementById("dossierContent");
  function openDossier(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !dossierContent || !dossierBackdrop) return;
    dossierContent.innerHTML = `
      <p class="eyebrow">${p.category} • ${p.location}</p>
      <h2 class="modal-title">${p.title}</h2>
      <img src="${p.image}" alt="${p.title}" class="dossier-img" />
      <p class="muted">${p.concept}</p>
      <p class="eyebrow" style="margin-top:1.4rem;">Details</p>
      <ul class="dossier-list">
        <li>Area: <strong style="color:var(--ivory)">${p.area}</strong></li>
        <li>Indicative Band: <strong style="color:var(--gold)">${p.estimate}</strong></li>
      </ul>
      <p class="eyebrow" style="margin-top:1.4rem;">Materials Palette</p>
      <ul class="dossier-list">${p.materials.map((m) => `<li>${m}</li>`).join("")}</ul>
      <p class="eyebrow" style="margin-top:1.4rem;">Finishes</p>
      <ul class="dossier-list">${p.finishes.map((f) => `<li>${f}</li>`).join("")}</ul>
      <button type="button" class="btn-gold" style="width:100%;margin-top:1.6rem;" id="dossierConsultBtn">Book a Consultation Like This</button>
    `;
    dossierBackdrop.classList.add("is-open");
    dossierBackdrop.setAttribute("aria-hidden", "false");
    document.getElementById("dossierConsultBtn")?.addEventListener("click", () => {
      closeDossier(); openConsult();
    });
  }
  function closeDossier() {
    dossierBackdrop?.classList.remove("is-open");
    dossierBackdrop?.setAttribute("aria-hidden", "true");
  }
  document.getElementById("dossierClose")?.addEventListener("click", closeDossier);
  dossierBackdrop?.addEventListener("click", (e) => { if (e.target === dossierBackdrop) closeDossier(); });

  // ---------------- LIGHTBOX ----------------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      if (lightboxImg) lightboxImg.src = el.dataset.lightbox;
      if (lightboxCap) lightboxCap.textContent = el.dataset.caption || "";
      lightbox?.classList.add("is-open");
      lightbox?.setAttribute("aria-hidden", "false");
    });
  });
  const closeLightbox = () => {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
  };
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  // ---------------- 5-STEP CONSULTATION MODAL ----------------
  const consultBackdrop = document.getElementById("consultBackdrop");
  const consultForm = document.getElementById("consultForm");
  const consultProgress = document.getElementById("consultProgress");
  let cStep = 0;
  const cData = { type: "Full Home Residential", locality: "Boring Road", budget: "₹10L – ₹20L", date: "", name: "", phone: "", consent: false };

  function openConsult() {
    cStep = 0; renderConsult();
    consultBackdrop?.classList.add("is-open");
    consultBackdrop?.setAttribute("aria-hidden", "false");
  }
  function closeConsult() {
    consultBackdrop?.classList.remove("is-open");
    consultBackdrop?.setAttribute("aria-hidden", "true");
  }
  document.querySelectorAll("[data-open-consult]").forEach((b) => b.addEventListener("click", () => { toggleMenu(false); openConsult(); }));
  document.getElementById("consultClose")?.addEventListener("click", closeConsult);
  consultBackdrop?.addEventListener("click", (e) => { if (e.target === consultBackdrop) closeConsult(); });

  function renderConsult(errMsg = "") {
    if (!consultForm) return;
    if (consultProgress) consultProgress.style.width = `${Math.min(100, ((cStep + 1) / 5) * 100)}%`;
    const err = errMsg ? `<p class="form-err">${errMsg}</p>` : "";

    if (cStep === 0) {
      const types = ["Full Home Residential", "Modular Kitchen", "Bedroom Suite", "Commercial / Office"];
      consultForm.innerHTML = `
        <label class="field-label">Step 01 • Project Type</label>
        <div class="card-grid">${types.map((t) => `<button type="button" class="choice-card ${cData.type === t ? "is-selected" : ""}" data-type="${t}">${t}</button>`).join("")}</div>
        ${err}
        <div class="form-nav"><span></span><button type="button" class="btn-gold" id="cNext">Next →</button></div>
      `;
      consultForm.querySelectorAll("[data-type]").forEach((b) => b.addEventListener("click", () => { cData.type = b.dataset.type; renderConsult(); }));
    } else if (cStep === 1) {
      const locs = ["Boring Road", "Bailey Road", "Kankarbagh", "Patliputra Colony", "Fraser Road", "Rajendra Nagar", "Other Patna Locality"];
      consultForm.innerHTML = `
        <label class="field-label">Step 02 • Patna Locality</label>
        <select class="field" id="cLoc">${locs.map((l) => `<option ${cData.locality === l ? "selected" : ""}>${l}</option>`).join("")}</select>
        ${err}
        <div class="form-nav"><button type="button" class="link-quiet" id="cPrev">← Back</button><button type="button" class="btn-gold" id="cNext">Next →</button></div>
      `;
    } else if (cStep === 2) {
      const buds = ["₹5L – ₹10L", "₹10L – ₹20L", "₹20L – ₹35L", "₹35L – ₹60L", "₹60L+", "To be discussed"];
      consultForm.innerHTML = `
        <label class="field-label">Step 03 • Indicative Budget</label>
        <div class="card-grid">${buds.map((b) => `<button type="button" class="choice-card ${cData.budget === b ? "is-selected" : ""}" data-bud="${b}">${b}</button>`).join("")}</div>
        ${err}
        <div class="form-nav"><button type="button" class="link-quiet" id="cPrev">← Back</button><button type="button" class="btn-gold" id="cNext">Next →</button></div>
      `;
      consultForm.querySelectorAll("[data-bud]").forEach((b) => b.addEventListener("click", () => { cData.budget = b.dataset.bud; renderConsult(); }));
    } else if (cStep === 3) {
      consultForm.innerHTML = `
        <label class="field-label">Step 04 • Preferred Date</label>
        <input class="field" type="date" id="cDate" value="${cData.date}" />
        ${err}
        <div class="form-nav"><button type="button" class="link-quiet" id="cPrev">← Back</button><button type="button" class="btn-gold" id="cNext">Next →</button></div>
      `;
    } else if (cStep === 4) {
      consultForm.innerHTML = `
        <label class="field-label">Step 05 • Your Contact Details</label>
        <input class="field" type="text" id="cName" placeholder="Full Name *" value="${cData.name}" />
        <input class="field" type="tel" id="cPhone" placeholder="Phone / WhatsApp (10 digits) *" value="${cData.phone}" />
        <label class="consent-row">
          <input type="checkbox" id="cConsent" ${cData.consent ? "checked" : ""} />
          <span>Emphasis Interior may contact me regarding this consultation enquiry (DPDP Act compliant).</span>
        </label>
        ${err}
        <div class="form-nav"><button type="button" class="link-quiet" id="cPrev">← Back</button><button type="button" class="btn-gold" id="cNext">Confirm Consultation</button></div>
      `;
    } else {
      const ref = "EI-" + new Date().getFullYear() + "-" + Math.random().toString(36).substring(2, 8).toUpperCase();
      consultForm.innerHTML = `
        <div class="ref-box">
          <p class="eyebrow">Demo Consultation Confirmed</p>
          <strong>${ref}</strong>
        </div>
        <p class="muted">Thank you, <strong style="color:var(--ivory)">${cData.name}</strong>. Rahul Kumar Sinha’s team has noted your <strong>${cData.type}</strong> brief in <strong>${cData.locality}</strong> (${cData.budget}) for <strong>${cData.date}</strong>.</p>
        <p class="muted" style="margin-top:.7rem;font-size:.78rem;">Prototype note: Connect Supabase + Resend in the full-stack build to save leads to a database and send email alerts.</p>
        <div class="form-nav"><span></span><button type="button" class="btn-outline" id="cDone">Close</button></div>
      `;
      document.getElementById("cDone")?.addEventListener("click", closeConsult);
      return;
    }

    document.getElementById("cPrev")?.addEventListener("click", () => { cStep--; renderConsult(); });
    document.getElementById("cNext")?.addEventListener("click", () => {
      if (cStep === 1) cData.locality = document.getElementById("cLoc").value;
      if (cStep === 3) {
        cData.date = document.getElementById("cDate").value;
        if (!cData.date) return renderConsult("Please choose a preferred date.");
      }
      if (cStep === 4) {
        cData.name = document.getElementById("cName").value.trim();
        cData.phone = document.getElementById("cPhone").value.trim();
        cData.consent = document.getElementById("cConsent").checked;
        if (cData.name.length < 2) return renderConsult("Please enter your full name.");
        if (cData.phone.replace(/\D/g, "").length < 10) return renderConsult("Please enter a valid 10-digit phone number.");
        if (!cData.consent) return renderConsult("Please tick the consent checkbox to proceed.");
      }
      cStep++;
      renderConsult();
    });
  }

  // ---------------- GSAP + LENIS SCROLL CHOREOGRAPHY ----------------
  if (!prefersReduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Lenis smooth scroll
    if (window.Lenis) {
      const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Hero word-by-word reveal
    gsap.from(".hero-title .word", { y: "110%", opacity: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", delay: 0.25 });

    // Hero parallax zoom
    gsap.to("#heroMedia", {
      scale: 1.12, yPercent: 10, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 }
    });

    // Animated architectural dividers
    document.querySelectorAll(".reveal-line").forEach((line) => {
      gsap.from(line, {
        scaleX: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: line, start: "top 88%", once: true }
      });
    });

    // Staggered editorial reveals
    document.querySelectorAll(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 26, opacity: 0, duration: 0.85, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true }
      });
    });

    // Pinned 4-chapter story (desktop)
    if (window.innerWidth >= 1024) {
      ScrollTrigger.create({
        trigger: "#chapters",
        start: "top top",
        end: "+=240%",
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const idx = Math.min(STORY_STAGES.length - 1, Math.floor(self.progress * STORY_STAGES.length));
          setStoryStage(idx);
        }
      });

      // Opposing-column Lookbook parallax
      gsap.fromTo("#lookbookLeft", { y: 26 }, {
        y: -36, ease: "none",
        scrollTrigger: { trigger: "#lookbook", start: "top bottom", end: "bottom top", scrub: 0.7 }
      });
      gsap.fromTo("#lookbookRight", { y: -26 }, {
        y: 36, ease: "none",
        scrollTrigger: { trigger: "#lookbook", start: "top bottom", end: "bottom top", scrub: 0.7 }
      });
    }
  }
});
