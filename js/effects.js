/* ============================================================================
   Playful Effects: Optional Web Audio SFX, Canvas Confetti, IST Clock,
   Head Cursor-Tracking, Scroll-Linked Bike Rider on Curved Highway!
   ============================================================================ */

window.PORTFOLIO_EFFECTS = (() => {
  let sfxEnabled = false;
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, endFreq, dur, type = "sine", vol = 0.09) {
    if (!sfxEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playPop() {
    playTone(420, 680, 0.08, "triangle", 0.08);
  }

  function playClick() {
    playTone(290, 210, 0.055, "square", 0.04);
  }

  function playHorn() {
    // Classic funny Indian scooter "beep-beep!"
    if (!sfxEnabled) return;
    playTone(540, 520, 0.11, "sawtooth", 0.06);
    setTimeout(() => playTone(640, 610, 0.14, "sawtooth", 0.06), 130);
  }

  function playSuccess() {
    if (!sfxEnabled) return;
    playTone(523, 523, 0.09, "triangle", 0.07);
    setTimeout(() => playTone(659, 659, 0.09, "triangle", 0.07), 90);
    setTimeout(() => playTone(784, 784, 0.18, "triangle", 0.08), 180);
  }

  function setSfx(val) {
    sfxEnabled = Boolean(val);
    if (sfxEnabled) {
      ensureAudio();
      playPop();
    }
    return sfxEnabled;
  }

  function isSfxEnabled() {
    return sfxEnabled;
  }

  /* ---------------- Pure-Canvas Confetti Burst ---------------- */
  function fireConfetti(originX, originY, count = 48) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.className = "confetti-canvas";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const colors = ["#f7c52b", "#f2542d", "#168a4d", "#2563eb", "#f7b2c4", "#c8b6ff"];
    const x0 = originX ?? window.innerWidth / 2;
    const y0 = originY ?? window.innerHeight * 0.45;
    const parts = Array.from({ length: count }, () => {
      const ang = Math.random() * Math.PI * 2;
      const spd = 4 + Math.random() * 9;
      return {
        x: x0,
        y: y0,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 4,
        w: 7 + Math.random() * 7,
        h: 5 + Math.random() * 5,
        rot: Math.random() * 360,
        vr: (Math.random() - 0.5) * 14,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1
      };
    });

    let frame = 0;
    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of parts) {
        p.vy += 0.28;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (frame > 45) p.alpha -= 0.025;
        if (p.alpha > 0 && p.y < canvas.height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.strokeStyle = "#141414";
          ctx.lineWidth = 1.5;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (alive && frame < 140) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
      }
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- Live IST Clock ---------------- */
  function startClock(el) {
    if (!el) return;
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
    const update = () => {
      el.textContent = `${fmt.format(new Date()).toUpperCase()} IST`;
    };
    update();
    setInterval(update, 15000);
  }

  /* ---------------- Cursor-Following Head Tilt ---------------- */
  function initHeadTracker(headEl) {
    if (!headEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    window.addEventListener("pointermove", (e) => {
      const rect = headEl.getBoundingClientRect();
      const hx = rect.left + rect.width / 2;
      const hy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - hx) / (window.innerWidth * 0.65)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - hy) / (window.innerHeight * 0.65)));
      tx = dx;
      ty = dy;
    });

    function animate() {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      const rotZ = cx * 10;
      const rotY = cx * 16;
      const rotX = -cy * 10;
      const shiftX = cx * 7;
      const shiftY = cy * 5;
      headEl.style.transform = `perspective(500px) translate(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px) rotateZ(${rotZ.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg)`;
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  /* ---------------- Scroll-Driven + Boostable Road Bike Rider ---------------- */
  function initRoadRider(sectionEl, pathEl, riderEl, svgEl, bubbleEl) {
    if (!sectionEl || !pathEl || !riderEl || !svgEl) return null;
    const total = pathEl.getTotalLength();
    let boostOffset = 0;
    let boostVel = 0;
    let autoCruise = 0;
    let currentT = 0.08;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function placeAt(t) {
      const clamped = ((t % 1) + 1) % 1;
      const pt = pathEl.getPointAtLength(clamped * total);
      const pt2 = pathEl.getPointAtLength(Math.min(total, clamped * total + 4));
      const angle = (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI;
      const vb = svgEl.viewBox.baseVal;
      const pctX = (pt.x / vb.width) * 100;
      const pctY = (pt.y / vb.height) * 100;
      riderEl.style.left = `${pctX}%`;
      riderEl.style.top = `${pctY}%`;
      riderEl.style.transform = `translate(-50%, -72%) rotate(${angle.toFixed(1)}deg)`;
    }

    function update() {
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const rawScroll = (vh - rect.top) / (vh + rect.height * 0.72);
      const scrollT = Math.max(0.06, Math.min(0.92, rawScroll * 0.92 + 0.05));

      if (!reduced) {
        autoCruise += 0.00045;
      }
      if (boostVel > 0.0001) {
        boostOffset += boostVel;
        boostVel *= 0.94;
      }
      const target = Math.max(0.05, Math.min(0.95, scrollT + (boostOffset % 0.85)));
      const mixed = reduced ? scrollT : (scrollT * 0.72 + ((autoCruise * 0.25 + boostOffset) % 0.9) * 0.28);
      currentT += (mixed - currentT) * 0.14;
      // Keep smoothly on road
      placeAt(Math.max(0.05, Math.min(0.95, currentT || target)));
      if (!reduced) requestAnimationFrame(update);
    }

    placeAt(0.24);
    if (reduced) {
      window.addEventListener("scroll", () => {
        const rect = sectionEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.max(0.08, Math.min(0.92, (vh - rect.top) / (vh + rect.height * 0.7)));
        placeAt(p);
      }, { passive: true });
    } else {
      requestAnimationFrame(update);
    }

    return {
      honk() {
        playHorn();
        boostVel = 0.032;
        riderEl.classList.remove("turbo");
        void riderEl.offsetWidth;
        riderEl.classList.add("turbo");
        setTimeout(() => riderEl.classList.remove("turbo"), 650);
        if (bubbleEl) {
          const quotes = window.PORTFOLIO_DATA.profile.bikeQuotes;
          bubbleEl.textContent = quotes[Math.floor(Math.random() * quotes.length)];
          bubbleEl.classList.add("show");
          clearTimeout(bubbleEl._t);
          bubbleEl._t = setTimeout(() => bubbleEl.classList.remove("show"), 2000);
        }
      }
    };
  }

  return {
    playPop,
    playClick,
    playHorn,
    playSuccess,
    setSfx,
    isSfxEnabled,
    fireConfetti,
    startClock,
    initHeadTracker,
    initRoadRider
  };
})();
