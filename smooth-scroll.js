/* =====================================================================
   Smooth scrolling (Lenis-style), no libraries.
   Mouse-wheel / touchpad scrolling glides to a stop instead of jumping,
   and "#section" links glide too. Phones keep their own native
   momentum scroll. Turned off when the guest prefers reduced motion.
     SmoothScroll({ ease: 0.1 })   // 0.05 = floaty, 0.2 = snappy
   ===================================================================== */
function SmoothScroll(opts) {
  const o = Object.assign({ ease: 0.1, wheelMultiplier: 1 }, opts);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  let target = scrollY, current = scrollY, raf = 0;

  const maxY = () => root.scrollHeight - innerHeight;
  const clamp = (y) => Math.max(0, Math.min(maxY(), y));

  function frame() {
    current += (target - current) * o.ease;
    if (Math.abs(target - current) < 0.5) current = target;
    scrollTo({ top: current, behavior: "instant" });
    raf = current === target ? 0 : requestAnimationFrame(frame);
  }
  function go(y) {
    target = clamp(y);
    if (!raf) { current = scrollY; raf = requestAnimationFrame(frame); }
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; target = current = scrollY; }

  // Is the wheel over something that should scroll itself (e.g. a popup)?
  function innerScroller(el, dy) {
    for (; el && el !== document.body && el !== root; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) {
        if ((dy < 0 && el.scrollTop > 0) || (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1)) return true;
      }
    }
    return false;
  }

  addEventListener("wheel", (e) => {
    if (!e.cancelable || reduce.matches || e.ctrlKey || document.body.classList.contains("locked")) return;
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 40; else if (e.deltaMode === 2) dy *= innerHeight;
    if (!dy || innerScroller(e.target, dy)) return;
    e.preventDefault();
    go((raf ? target : scrollY) + dy * o.wheelMultiplier);
  }, { passive: false });

  // Keyboard, scrollbar drag, touch or code jumps: follow them, don't fight
  addEventListener("scroll", () => {
    if (!raf) target = current = scrollY;
  }, { passive: true });
  ["pointerdown", "keydown", "touchstart"].forEach((t) =>
    addEventListener(t, (e) => { if (t !== "pointerdown" || e.pointerType !== "mouse" || e.target === root) stop(); }, { passive: true }));

  // In-page links (#map etc.) glide to their section
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || reduce.matches || e.defaultPrevented) return;
    const id = a.getAttribute("href").slice(1);
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    go(el.getBoundingClientRect().top + scrollY);
    history.replaceState(null, "", "#" + id);
  });

  addEventListener("resize", () => { target = clamp(target); });
}
