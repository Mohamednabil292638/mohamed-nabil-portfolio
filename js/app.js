/* ============================================================================
   Mohamed Nabil S. — Portfolio App Logic (Vanilla ES6+, Zero Bloat!)
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const D = window.PORTFOLIO_DATA;
  const ART = window.SVG_ART;
  const FX = window.PORTFOLIO_EFFECTS;

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  /* ---------------- Toast Helper ---------------- */
  const toastEl = $("#toast");
  let toastTimer = null;
  function showToast(msg, dur = 2400) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), dur);
  }

  /* ---------------- Copy Email Helper ---------------- */
  async function copyEmail(triggerEl) {
    const email = D.profile.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    FX.playSuccess();
    const rect = triggerEl ? triggerEl.getBoundingClientRect() : null;
    FX.fireConfetti(
      rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
      rect ? rect.top + rect.height / 2 : window.innerHeight * 0.4,
      46
    );
    showToast(`Copied! ${email} 🎉`);
    if (triggerEl) {
      const orig = triggerEl.innerHTML;
      triggerEl.innerHTML = "✅ Copied!";
      setTimeout(() => { triggerEl.innerHTML = orig; }, 1900);
    }
  }

  /* ---------------- Theme Switcher (Light Paper ↔ Dark Blueprint) ---------------- */
  const root = document.documentElement;
  const themeBtns = $$(".js-theme-toggle");
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#12151e" : "#f8f4ea");
    const cs = document.querySelector('meta[name="color-scheme"]');
    if (cs) cs.setAttribute("content", theme);
    themeBtns.forEach((b) => {
      b.innerHTML = theme === "dark" ? "☀️ <span>Paper</span>" : "🌙 <span>Night</span>";
      b.setAttribute("aria-label", theme === "dark" ? "Switch to light notebook paper mode" : "Switch to dark blueprint mode");
      b.setAttribute("aria-pressed", String(theme === "dark"));
    });
    try { localStorage.setItem("mn-theme", theme); } catch {}
  }
  const savedTheme = (() => { try { return localStorage.getItem("mn-theme"); } catch { return null; } })();
  applyTheme(savedTheme === "dark" ? "dark" : "light");
  themeBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      FX.playPop();
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
      showToast(root.getAttribute("data-theme") === "dark" ? "Night Shift Blueprint mode! 🌙" : "Notebook Paper mode! ☀️");
    })
  );

  /* ---------------- SFX Toggle ---------------- */
  const sfxBtns = $$(".js-sfx-toggle");
  function syncSfxUI(on) {
    sfxBtns.forEach((b) => {
      b.innerHTML = on ? "🔊 <span>SFX</span>" : "🔇 <span>SFX</span>";
      b.setAttribute("aria-pressed", String(on));
    });
  }
  syncSfxUI(false);
  sfxBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      const next = FX.setSfx(!FX.isSfxEnabled());
      syncSfxUI(next);
      showToast(next ? "Sound effects ON! Try honking the bike 📯" : "Sound effects muted 🔇");
    })
  );

  /* ---------------- Inject Inline SVG Stickers ---------------- */
  const stickerMap = {
    "s-sparkle": ART.sparkle,
    "s-coin": ART.rupeeCoin,
    "s-bot": ART.aiBot,
    "s-java": ART.javaCup,
    "s-pencil": ART.pencil,
    "s-auto": ART.autoRickshaw,
    "s-chai": ART.chaiCup,
    "s-code": ART.codeBadge
  };
  Object.entries(stickerMap).forEach(([id, svg]) => {
    const el = document.getElementById(id);
    if (el) {
      const inner = document.createElement("div");
      inner.className = "sticker-bob";
      inner.style.setProperty("--bd", `${(Math.random() * 1.4).toFixed(2)}s`);
      inner.innerHTML = svg;
      el.appendChild(inner);
    }
  });
  const footChai = $("#footChai");
  if (footChai) footChai.innerHTML = ART.chaiCup;

  /* ---------------- Hero Letter Drop + Cycling Greeting ---------------- */
  const heroName = $("#heroName");
  if (heroName) {
    heroName.innerHTML = D.profile.mainName
      .split("")
      .map((ch, i) => `<span class="letter" style="--i:${i}">${ch}</span>`)
      .join("");
  }

  const greetingEl = $("#greetingText");
  if (greetingEl) {
    let gi = 0;
    setInterval(() => {
      gi = (gi + 1) % D.profile.greetings.length;
      greetingEl.style.animation = "none";
      void greetingEl.offsetWidth;
      greetingEl.textContent = D.profile.greetings[gi];
      greetingEl.style.animation = "greetPop 0.42s cubic-bezier(0.2, 1.3, 0.3, 1)";
    }, 2800);
  }

  /* ---------------- Live IST Clock ---------------- */
  FX.startClock($("#istClock"));

  /* ---------------- Draggable Stickers (Pointer Capture + Reset!) ---------------- */
  const stickers = $$(".js-drag");
  let savedPos = {};
  try { savedPos = JSON.parse(localStorage.getItem("mn-stickers") || "{}"); } catch {}

  stickers.forEach((st) => {
    const id = st.id;
    let dx = savedPos[id]?.dx || 0;
    let dy = savedPos[id]?.dy || 0;
    st.style.setProperty("--dx", `${dx}px`);
    st.style.setProperty("--dy", `${dy}px`);

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let baseDx = dx;
    let baseDy = dy;

    st.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      baseDx = dx;
      baseDy = dy;
      st.dataset.dragMoved = "0";
      st.classList.add("dragging");
      st.setPointerCapture(e.pointerId);
    });

    st.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const mx = e.clientX - startX;
      const my = e.clientY - startY;
      if (Math.hypot(mx, my) > 5) moved = true;
      dx = baseDx + mx;
      dy = baseDy + my;
      st.style.setProperty("--dx", `${dx}px`);
      st.style.setProperty("--dy", `${dy}px`);
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      st.classList.remove("dragging");
      if (moved) {
        st.dataset.dragMoved = "1";
        FX.playPop();
        savedPos[id] = { dx, dy };
        try { localStorage.setItem("mn-stickers", JSON.stringify(savedPos)); } catch {}
      }
      try { st.releasePointerCapture(e.pointerId); } catch {}
    };
    st.addEventListener("pointerup", endDrag);
    st.addEventListener("pointercancel", endDrag);
  });

  function resetStickers() {
    savedPos = {};
    try { localStorage.removeItem("mn-stickers"); } catch {}
    stickers.forEach((st) => {
      st.style.setProperty("--dx", "0px");
      st.style.setProperty("--dy", "0px");
    });
    FX.playPop();
    showToast("Stickers snapped back home! ↺");
  }
  const resetBtn = $("#resetStickersBtn");
  if (resetBtn) resetBtn.addEventListener("click", resetStickers);

  /* ---------------- Cartoon Head Tracking + Funny Click Bubbles ---------------- */
  const headTiltEl = $("#headTiltInner");
  const headSticker = $("#s-head");
  const headBubble = $("#headBubble");
  FX.initHeadTracker(headTiltEl);

  let bubbleIdx = 0;
  let bubbleTimer = null;
  function popHeadBubble(msg) {
    if (!headBubble) return;
    headBubble.textContent = msg || D.profile.headBubbles[bubbleIdx % D.profile.headBubbles.length];
    if (!msg) bubbleIdx += 1;
    headBubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => headBubble.classList.remove("show"), 3200);
  }
  if (headSticker) {
    headSticker.addEventListener("click", () => {
      if (headSticker.dataset.dragMoved === "1") {
        headSticker.dataset.dragMoved = "0";
        return;
      }
      FX.playPop();
      popHeadBubble();
    });
    // Friendly first hello once after 1.6s!
    setTimeout(() => popHeadBubble("Hey! Tap me or drag stickers! 😄"), 1600);
  }

  /* ---------------- About Section (Serious ↔ Real Talk Toggle!) ---------------- */
  const aboutCopy = $("#aboutCopy");
  const modeBtns = $$(".js-about-mode");
  function renderAbout(mode) {
    if (!aboutCopy) return;
    const paras = mode === "funny" ? D.profile.aboutFunny : D.profile.aboutSerious;
    aboutCopy.innerHTML = paras.map((p) => `<p>${p}</p>`).join("");
    modeBtns.forEach((b) => {
      const on = b.dataset.mode === mode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }
  renderAbout("funny");
  modeBtns.forEach((b) =>
    b.addEventListener("click", () => {
      FX.playClick();
      renderAbout(b.dataset.mode);
    })
  );

  // Render approach list
  const approachList = $("#approachList");
  if (approachList) {
    approachList.innerHTML = D.profile.approaches
      .map((a) => `<div class="approach-pill"><span>${a.emoji}</span><span>${a.text}</span></div>`)
      .join("");
  }

  // Render sticky stats
  const stickyStats = $("#stickyStats");
  if (stickyStats) {
    stickyStats.innerHTML = D.profile.stats
      .map(
        (s) => `
        <div class="sticky s-${s.color} reveal" style="--srot:${s.rot};--rot:${s.rot}">
          <div class="sticky-num">${s.value}</div>
          <div class="sticky-label">${s.label}</div>
          <div class="sticky-note">${s.note}</div>
        </div>`
      )
      .join("");
  }

  // Render clickable places ticket strip
  const placesRow = $("#placesRow");
  if (placesRow) {
    placesRow.innerHTML = D.places
      .map((p) =>
        p.href
          ? `<a class="ticket" style="--tc:${p.color}" href="${p.href}" target="_blank" rel="noopener noreferrer"><span>${p.emoji}</span><span>${p.name} ↗</span></a>`
          : `<a class="ticket" style="--tc:${p.color}" href="${p.target}"><span>${p.emoji}</span><span>${p.name}</span></a>`
      )
      .join("");
  }

  /* ---------------- Scroll-Driven Motorcycle Rider ---------------- */
  const roadApi = FX.initRoadRider(
    $("#work"),
    $("#roadPath"),
    $("#roadRider"),
    $("#roadSvg"),
    $("#riderBubble")
  );
  const honkBtn = $("#honkBtn");
  const roadRider = $("#roadRider");
  if (honkBtn && roadApi) {
    honkBtn.addEventListener("click", () => {
      if (!FX.isSfxEnabled()) {
        showToast("NYOOOOM! 🏍️ (Turn on SFX for the real beep-beep!)");
      }
      roadApi.honk();
    });
  }
  if (roadRider && roadApi) {
    roadRider.addEventListener("click", () => roadApi.honk());
  }

  /* ---------------- 3D Coverflow Carousel (TOP 5 PROJECTS) ---------------- */
  const stage = $("#projectStage");
  const dotsWrap = $("#pagerDots");
  const pagerCount = $("#pagerCount");
  const projects = D.featuredProjects;
  let activeIdx = 0;

  if (stage) {
    stage.innerHTML = projects
      .map(
        (p, idx) => `
        <article class="p-card" data-idx="${idx}" style="--pc:${p.accent};--pc-soft:${p.accentSoft}" aria-label="Project ${p.num}: ${p.title}">
          <div class="p-card-art">
            ${ART.getProjectArt(p.id)}
          </div>
          <div class="p-card-body">
            <div class="p-meta-row">
              <div class="p-num">${p.num}</div>
              <span class="p-badge">${p.badge}</span>
            </div>
            <h3 class="p-title">${p.title}</h3>
            <p class="p-desc">${p.tagline}</p>
            <div class="p-metrics">
              ${p.metrics.map((m) => `<div class="p-metric"><strong>${m.val}</strong><span>${m.label}</span></div>`).join("")}
            </div>
            <div class="p-stack">
              ${p.stack.slice(0, 6).map((t) => `<span>${t}</span>`).join("")}
            </div>
            <div class="p-actions">
              <button type="button" class="btn btn-orange btn-sm js-case-study" data-id="${p.id}">Deep Dive →</button>
              <a class="btn btn-dark btn-sm" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              ${p.live ? `<a class="btn btn-green btn-sm" href="${p.live}" target="_blank" rel="noopener noreferrer">Live Site ↗</a>` : ""}
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  if (dotsWrap) {
    dotsWrap.innerHTML = projects
      .map((_, i) => `<button type="button" class="pager-dot" data-idx="${i}" aria-label="Go to project ${i + 1}"></button>`)
      .join("");
  }

  function renderCarousel() {
    const cards = $$(".p-card", stage);
    const total = projects.length;
    cards.forEach((card, i) => {
      let off = i - activeIdx;
      // Wrap shortest circular distance
      if (off > total / 2) off -= total;
      if (off < -total / 2) off += total;
      const abs = Math.abs(off);
      card.style.setProperty("--o", String(off));
      card.style.setProperty("--abs", String(abs));
      card.dataset.far = abs > 1 ? "true" : "false";
      card.setAttribute("aria-hidden", abs === 0 ? "false" : "true");
    });
    $$(".pager-dot", dotsWrap).forEach((d, i) => {
      d.classList.toggle("active", i === activeIdx);
      d.setAttribute("aria-current", i === activeIdx ? "true" : "false");
    });
    if (pagerCount) {
      const p = projects[activeIdx];
      pagerCount.textContent = `${p.num} / 0${total} · ${p.shortName}`;
    }
  }
  function goToSlide(idx) {
    activeIdx = ((idx % projects.length) + projects.length) % projects.length;
    FX.playClick();
    renderCarousel();
  }
  renderCarousel();

  $("#prevProject")?.addEventListener("click", () => goToSlide(activeIdx - 1));
  $("#nextProject")?.addEventListener("click", () => goToSlide(activeIdx + 1));
  dotsWrap?.addEventListener("click", (e) => {
    const dot = e.target.closest(".pager-dot");
    if (dot) goToSlide(Number(dot.dataset.idx));
  });
  stage?.addEventListener("click", (e) => {
    const deepBtn = e.target.closest(".js-case-study");
    if (deepBtn) {
      e.stopPropagation();
      openCaseStudy(deepBtn.dataset.id);
      return;
    }
    if (e.target.closest("a")) return;
    const card = e.target.closest(".p-card");
    if (!card) return;
    const i = Number(card.dataset.idx);
    if (i !== activeIdx) goToSlide(i);
  });

  // Swipe support
  let swipeX = null;
  const stageWrap = $("#stageWrap");
  stageWrap?.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    swipeX = e.clientX;
  });
  stageWrap?.addEventListener("pointerup", (e) => {
    if (swipeX === null) return;
    const diff = e.clientX - swipeX;
    swipeX = null;
    if (Math.abs(diff) > 55) goToSlide(activeIdx + (diff < 0 ? 1 : -1));
  });

  // Keyboard arrows when Work section is in view
  window.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]")) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const work = $("#work");
      if (!work) return;
      const r = work.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.3) {
        goToSlide(activeIdx + (e.key === "ArrowRight" ? 1 : -1));
      }
    }
  });

  /* ---------------- Bonus Projects with Category Filter ---------------- */
  const bonusGrid = $("#bonusGrid");
  const filterBtns = $$(".js-filter-btn");
  function renderBonus(cat) {
    if (!bonusGrid) return;
    const list = cat === "all" ? D.bonusProjects : D.bonusProjects.filter((b) => b.category === cat);
    bonusGrid.innerHTML = list
      .map(
        (b) => `
        <article class="b-card reveal in">
          <div class="b-top">
            <span class="b-emoji" aria-hidden="true">${b.emoji}</span>
            <span class="b-tag">${b.tag}</span>
          </div>
          <h4>${b.title}</h4>
          <p>${b.desc}</p>
          <div class="p-stack">${b.stack.map((s) => `<span>${s}</span>`).join("")}</div>
          <div class="b-links">
            <a class="b-link" href="${b.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            ${b.live ? `<a class="b-link" href="${b.live}" target="_blank" rel="noopener noreferrer" style="color:var(--green)">Live Demo ↗</a>` : ""}
          </div>
        </article>`
      )
      .join("");
    filterBtns.forEach((btn) => {
      const on = btn.dataset.cat === cat;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }
  renderBonus("all");
  filterBtns.forEach((b) =>
    b.addEventListener("click", () => {
      FX.playClick();
      renderBonus(b.dataset.cat);
    })
  );

  /* ---------------- Skills Toolbox (Logos + Emojis + Project Link Toast!) ---------------- */
  const toolboxGrid = $("#toolboxGrid");
  if (toolboxGrid) {
    toolboxGrid.innerHTML = D.skillGroups
      .map(
        (g) => `
        <section class="tool-card reveal" style="--tc:${g.accent}">
          <div class="tool-card-head">
            <h3><span>${g.emoji}</span> ${g.title}</h3>
            <span class="tool-card-sub">${g.sub}</span>
          </div>
          <div class="tool-body">
            <div class="skill-tiles">
              ${g.skills
                .map(
                  (sk) => `
                  <button type="button" class="skill-tile js-skill-chip" data-key="${sk.key}" data-name="${sk.name}">
                    ${
                      sk.icon
                        ? `<span class="skill-icon-box ${sk.lightBg ? "light-bg" : ""}"><img src="${sk.icon}" alt="${sk.name} logo" loading="lazy" width="22" height="22"></span>`
                        : `<span class="skill-badge-fallback">${sk.badgeText || "AI"}</span>`
                    }
                    <span class="skill-name-wrap">
                      <span>${sk.emoji} ${sk.name}</span>
                    </span>
                  </button>`
                )
                .join("")}
            </div>
            <div class="skill-extras">
              ${g.extras.map((ex) => `<span class="skill-extra-pill">${ex}</span>`).join("")}
            </div>
          </div>
        </section>`
      )
      .join("");

    toolboxGrid.addEventListener("click", (e) => {
      const chip = e.target.closest(".js-skill-chip");
      if (!chip) return;
      FX.playPop();
      const key = chip.dataset.key;
      const used = projects.filter((p) => p.skillKeys?.includes(key));
      if (used.length) {
        showToast(`${chip.dataset.name} → used in: ${used.map((u) => u.shortName).join(", ")} 🚀`);
      } else {
        showToast(`${chip.dataset.name} — ready to build with on Day 1! ✨`);
      }
    });
  }

  /* ---------------- Experience Timeline ---------------- */
  const xpList = $("#xpList");
  if (xpList) {
    xpList.innerHTML = D.experience
      .map(
        (x) => `
        <div class="xp-item reveal">
          <div class="stamp" style="--sc:${x.stampColor}">${x.stamp}</div>
          <div class="xp-card">
            <span class="xp-date">${x.date}</span>
            <h3>${x.role}</h3>
            <div class="xp-company">${x.company} · ${x.place}</div>
            <p>${x.summary}</p>
            <ul class="xp-points">
              ${x.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
          </div>
        </div>`
      )
      .join("");
  }

  /* ---------------- Certifications Shelf ---------------- */
  const certsGrid = $("#certsGrid");
  if (certsGrid) {
    certsGrid.innerHTML = D.certifications
      .map(
        (c) => `
        <div class="cert-card reveal" style="--cc:${c.color}">
          <span class="cert-emoji" aria-hidden="true">${c.emoji}</span>
          <div>
            <strong>${c.title}</strong>
            <span>${c.issuer}</span>
          </div>
        </div>`
      )
      .join("");
  }

  /* ---------------- Roles Seeking Mini-Tags ---------------- */
  const rolesWrap = $("#rolesWrap");
  if (rolesWrap) {
    rolesWrap.innerHTML = D.profile.rolesSeeking
      .map((r) => `<span class="mini-tag">${r}</span>`)
      .join("");
  }

  /* ---------------- Case Study Modal (<dialog>) ---------------- */
  const caseDialog = $("#caseDialog");
  const caseTitle = $("#caseTitle");
  const caseBody = $("#caseBody");

  function openCaseStudy(id) {
    const p = projects.find((x) => x.id === id);
    if (!p || !caseDialog) return;
    FX.playPop();
    caseTitle.textContent = `${p.num} · ${p.title}`;
    const benchHtml = p.benchmark
      ? `
        <div>
          <h4>📊 Model Comparison (6,815 Test Crops)</h4>
          <table class="bench-table">
            <thead><tr><th>Model</th><th>Params</th><th>Accuracy</th><th>F1 Score</th></tr></thead>
            <tbody>
              ${p.benchmark.map((r) => `<tr><td><strong>${r.model}</strong></td><td>${r.params}</td><td>${r.acc}</td><td>${r.f1}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>`
      : "";
    caseBody.innerHTML = `
      <div class="p-card-art">${ART.getProjectArt(p.id)}</div>
      <div class="p-metrics">${p.metrics.map((m) => `<div class="p-metric"><strong>${m.val}</strong><span>${m.label}</span></div>`).join("")}</div>
      <div>
        <h4>💡 Simple Overview</h4>
        <p style="margin-top:6px">${p.summary}</p>
        <p style="font-family:var(--f-mono);font-size:0.75rem;color:var(--text-muted);margin-top:6px">${p.statusNote}</p>
      </div>
      <div>
        <h4>🏗️ How It Flows</h4>
        <div class="arch-flow" style="margin-top:8px">
          ${p.architecture.map((st, i) => `<span class="arch-step">${st}</span>${i < p.architecture.length - 1 ? '<span class="arch-arrow">→</span>' : ""}`).join("")}
        </div>
      </div>
      <div>
        <h4>✅ Key Things I Built</h4>
        <ul class="xp-points" style="margin-top:8px">
          ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>
      ${benchHtml}
      <div class="p-stack">${p.stack.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="p-actions">
        <a class="btn btn-dark" href="${p.github}" target="_blank" rel="noopener noreferrer">View Source on GitHub ↗</a>
        ${p.live ? `<a class="btn btn-green" href="${p.live}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>` : ""}
        ${p.extraLink ? `<a class="btn btn-yellow" href="${p.extraLink.url}" target="_blank" rel="noopener noreferrer">${p.extraLink.label}</a>` : ""}
      </div>
    `;
    caseDialog.showModal();
  }

  /* ---------------- Recruiter Quick View Modal ---------------- */
  const recDialog = $("#recruiterDialog");
  $$(".js-open-recruiter").forEach((b) =>
    b.addEventListener("click", () => {
      FX.playPop();
      recDialog?.showModal();
    })
  );

  /* ---------------- Dialog Light-Dismiss & Close Buttons ---------------- */
  $$("dialog.neo-dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    $(".dialog-close", dlg)?.addEventListener("click", () => dlg.close());
  });

  /* ---------------- Command Palette (Ctrl + K) ---------------- */
  const cmdDialog = $("#cmdDialog");
  const cmdList = $("#cmdList");
  const commands = [
    { label: "🚀 Jump to Top 5 Projects", action: () => $("#work")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "🧰 Jump to Skills Toolbox", action: () => $("#skills")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "💼 Open 10-Sec Recruiter View", action: () => recDialog?.showModal() },
    { label: "📋 Copy Email Address", action: () => copyEmail(null) },
    { label: "🌙 Toggle Paper / Night Mode", action: () => applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark") },
    { label: "📯 Honk the Bike Horn!", action: () => { $("#work")?.scrollIntoView({ behavior: "smooth" }); setTimeout(() => roadApi?.honk(), 450); } },
    { label: "↺ Reset Hero Stickers", action: resetStickers },
    { label: "📄 Open Resume PDF", action: () => window.open(D.profile.resumeUrl, "_blank", "noopener") },
    { label: "🐙 Open GitHub Profile", action: () => window.open(D.profile.github, "_blank", "noopener") }
  ];
  if (cmdList) {
    cmdList.innerHTML = commands
      .map((c, i) => `<button type="button" class="cmd-item" data-i="${i}"><span>${c.label}</span><span>↵</span></button>`)
      .join("");
    cmdList.addEventListener("click", (e) => {
      const btn = e.target.closest(".cmd-item");
      if (!btn) return;
      FX.playClick();
      cmdDialog.close();
      commands[Number(btn.dataset.i)].action();
    });
  }
  $$(".js-open-cmd").forEach((b) =>
    b.addEventListener("click", () => {
      FX.playClick();
      cmdDialog?.showModal();
    })
  );
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog?.open) cmdDialog.close();
      else cmdDialog?.showModal();
    }
  });

  /* ---------------- Copy Email Buttons ---------------- */
  $$(".js-copy-email").forEach((btn) =>
    btn.addEventListener("click", () => copyEmail(btn))
  );

  /* ---------------- Mobile Drawer ---------------- */
  const burger = $("#burger");
  const drawer = $("#mobileDrawer");
  function toggleDrawer(force) {
    const open = typeof force === "boolean" ? force : !drawer.classList.contains("open");
    drawer.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.textContent = open ? "✕" : "☰";
  }
  burger?.addEventListener("click", () => toggleDrawer());
  $$("a", drawer).forEach((a) => a.addEventListener("click", () => toggleDrawer(false)));

  /* ---------------- Scroll Progress + Active Nav ScrollSpy ---------------- */
  const progressBar = $("#scrollProgress");
  const navLinks = $$(".nav-links .nav-link");
  const spySections = ["home", "about", "work", "skills", "experience", "contact"];
  function onScroll() {
    const sy = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.width = `${Math.min(100, (sy / max) * 100)}%`;

    let cur = "home";
    for (const id of spySections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 160) cur = id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${cur}`));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Scroll Reveal Observer (Failsafe!) ---------------- */
  const revealAllVisible = () => {
    $$(".reveal:not(.in)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 180) {
        el.classList.add("in");
      }
    });
  };
  const revObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 160px 0px" }
  );
  $$(".reveal").forEach((el) => revObserver.observe(el));
  revealAllVisible();
  window.addEventListener("scroll", revealAllVisible, { passive: true });
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href").slice(1);
      const sec = document.getElementById(targetId);
      if (sec) $$(".reveal", sec).forEach((el) => el.classList.add("in"));
      setTimeout(revealAllVisible, 350);
    });
  });
  setTimeout(() => $$(".reveal").forEach((el) => el.classList.add("in")), 2600);

  /* ---------------- Chai Easter Egg & Konami Code ---------------- */
  let chaiClicks = 0;
  footChai?.addEventListener("click", () => {
    chaiClicks += 1;
    FX.playPop();
    if (chaiClicks === 5) {
      FX.fireConfetti(window.innerWidth * 0.85, window.innerHeight * 0.85, 64);
      FX.playSuccess();
      showToast("☕ Secret Chai Break unlocked! Extra +100% coding energy!");
      chaiClicks = 0;
    } else {
      showToast(`Slurp! ${5 - chaiClicks} more taps for a surprise ☕`);
    }
  });

  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kBuf = [];
  window.addEventListener("keydown", (e) => {
    kBuf.push(e.key.length === 1 ? e.key.toLowerCase() : e.key);
    kBuf = kBuf.slice(-konami.length);
    if (kBuf.join(",") === konami.join(",")) {
      FX.fireConfetti(window.innerWidth / 2, window.innerHeight / 2, 90);
      FX.playSuccess();
      popHeadBubble("KONAMI CODE!! You found my secret! 🎮🎉");
      showToast("🎮 CHEAT ACTIVATED: Instant Interview Energy!");
    }
  });

  /* ---------------- Dynamic Year & Back To Top ---------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  $("#backToTop")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
