/* =====================================================================
   Cylinder Carousel (Outpace Studios style), no libraries, pure CSS 3D.
   Cards sit on the inside wall of a giant tilted cylinder; the camera
   is inside it, so side cards flare toward you. The ring loops forever:
   it drifts on its own, scrolling the page spins it faster, and you can
   drag it or use the arrow buttons / keys.

   Usage:
     CylinderCarousel(document.getElementById("cyl"), {
       items: [{ src: "a.jpg", alt: "..." }, ...],
       prevBtn, nextBtn,            // optional buttons
       cards: 18,                   // cards around the ring (desktop)
       cardsMobile: 16,             // cards around the ring (< 640px)
       tiltX: 12, tiltZ: -3,        // cylinder tilt in degrees
       autoSpeed: 5,                // drift, degrees per second (loop)
       scrollFactor: 0.06,          // degrees per scrolled pixel
       ease: 5,                     // higher = snappier follow
       gap: 0.9,                    // card width share of its slot
       aspect: 3 / 4,               // card width / height
     });
   Colours come from CSS variables on the root element:
     --cyl-border, --cyl-radius, --cyl-shadow
   ===================================================================== */
function CylinderCarousel(root, opts) {
  const o = Object.assign({
    items: [], cards: 18, cardsMobile: 16, tiltX: 12, tiltZ: -3,
    autoSpeed: 5, scrollFactor: 0.06, ease: 5, aspect: 3 / 4, visibleDeg: 72, gap: 0.9, maxStep: 120,
  }, opts);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  const stage = document.createElement("div");
  stage.className = "cyl-stage";
  const ring = document.createElement("div");
  ring.className = "cyl-ring";
  stage.append(ring);
  root.append(stage);

  let cards = [], N = 0, step = 0, R = 0;
  let angle = 0, target = 0;           // degrees; current eases toward target
  let lastScroll = scrollY, lastT = 0, raf = 0, inView = false;

  function build() {
    const w = root.clientWidth || innerWidth;
    const mobile = w < 640;
    // round to a multiple of the photo count so the pattern repeats evenly
    const want = mobile ? o.cardsMobile : o.cards, L = o.items.length || 1;
    const n = Math.max(L, Math.round(want / L) * L);
    R = Math.round(w * (mobile ? 0.85 : 0.56));
    const cardW = Math.round((2 * Math.PI * R / n) * o.gap);
    const cardH = Math.round(cardW / o.aspect);
    const P = Math.round(R * 1.35);   // camera sits just behind the axis
    root.style.setProperty("--cyl-w", cardW + "px");
    root.style.setProperty("--cyl-h", cardH + "px");
    stage.style.perspective = P + "px";
    stage.style.height = Math.round(cardH * 1.7) + "px";

    if (n !== N) {
      ring.textContent = "";
      cards = [];
      N = n; step = 360 / N;
      for (let i = 0; i < N; i++) {
        const it = o.items[i % o.items.length];
        const f = document.createElement("figure");
        f.className = "cyl-card";
        const img = document.createElement("img");
        img.src = it.src; img.alt = i < o.items.length ? it.alt : "";
        img.draggable = false; img.decoding = "async";
        if (i >= o.items.length) f.setAttribute("aria-hidden", "true");
        f.append(img);
        ring.append(f);
        cards.push({ el: f, deg: i * step, shown: true });
      }
    }
    for (const c of cards) c.el.style.transform = `rotateY(${c.deg}deg) translateZ(${-R}px)`;
    render();
  }

  function render() {
    ring.style.transform =
      `rotateX(${o.tiltX}deg) rotateZ(${o.tiltZ}deg) translateZ(${R}px) rotateY(${angle}deg)`;
    // Hide cards that would land behind/too close to the camera
    for (const c of cards) {
      let d = ((c.deg + angle) % 360 + 540) % 360 - 180;   // -180..180
      const show = Math.abs(d) < o.visibleDeg;
      if (show !== c.shown) { c.shown = show; c.el.style.visibility = show ? "" : "hidden"; }
    }
  }

  function frame(t) {
    raf = 0;
    const dt = lastT ? Math.min((t - lastT) / 1000, 0.05) : 0.016;
    lastT = t;
    if (!dragging) target -= o.autoSpeed * dt;          // the endless loop
    angle += (target - angle) * (1 - Math.exp(-o.ease * dt));
    // keep numbers small without a visible jump
    if (Math.abs(angle) > 3600) { const k = Math.trunc(angle / 360) * 360; angle -= k; target -= k; }
    render();
    if (inView && !reduce.matches) raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (!raf && inView && !reduce.matches) { lastT = 0; raf = requestAnimationFrame(frame); }
  }
  function nudge(dir) {
    // snap to the next card so one click = one photo
    const base = reduce.matches ? angle : target;
    target = Math.round(base / step) * step - dir * step;
    if (reduce.matches) { angle = target; render(); } else kick();
  }

  // Scroll spins the cylinder (both directions)
  addEventListener("scroll", () => {
    const y = scrollY;
    // clamp so anchor jumps / smooth-scroll links don't spin it 10 turns
    const dy = Math.max(-o.maxStep, Math.min(o.maxStep, y - lastScroll));
    lastScroll = y;
    if (reduce.matches) return;
    target -= dy * o.scrollFactor;
    kick();
  }, { passive: true });

  // Drag / swipe
  let dragging = false, dragX = 0, dragStart = 0, moved = 0;
  root.addEventListener("pointerdown", (e) => {
    dragging = true; dragX = e.clientX; dragStart = target; moved = 0;
    root.setPointerCapture(e.pointerId);
    root.classList.add("grab");
  });
  root.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragX;
    moved = Math.max(moved, Math.abs(dx));
    target = dragStart + dx * (90 / R) * 0.9;      // ~finger-follow
    if (reduce.matches) { angle = target; render(); } else kick();
  });
  const end = () => { dragging = false; root.classList.remove("grab"); };
  root.addEventListener("pointerup", end);
  root.addEventListener("pointercancel", end);

  root.tabIndex = 0;
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); nudge(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); nudge(1); }
  });
  if (o.prevBtn) o.prevBtn.addEventListener("click", () => nudge(-1));
  if (o.nextBtn) o.nextBtn.addEventListener("click", () => nudge(1));

  // Only animate while on screen (saves battery / keeps 60fps elsewhere)
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; kick(); },
    { rootMargin: "100px" }).observe(root);

  let rt = 0;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 120); });
  reduce.addEventListener?.("change", kick);
  build();
  // let the page give it a little spin, e.g. when it fades in
  return { spin(deg) { if (reduce.matches) return; target -= deg; kick(); } };
}
