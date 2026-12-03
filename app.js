/* =====================================================================
   EDIT YOUR WEDDING DETAILS HERE
   Everything guests read is in this CONFIG block. Change the text
   between the quotes, save, and re-upload. You don't need to touch
   the code below it.
   ===================================================================== */
const CONFIG = {
  titleKm: "សិរីសួស្តីអាពាហ៍ពិពាហ៍",

  // Couple (full names on the card, first names in big script)
  groomKmFull: "ជា តុលា",
  brideKmFull: "សុខ រ៉ាន់ធារ៉ា",
  groomKm: "តុលា",
  brideKm: "រ៉ាន់ធារ៉ា",
  groomEn: "Chea Tola",
  brideEn: "Sok Rantheara",
  groomFirstEn: "Tola",
  brideFirstEn: "Rantheara",

  // Parents
  groomFatherKm: "លោក ឡាយ សាម៉ុន",
  groomMotherKm: "អ្នកស្រី ម៉ី លក្ខិណា",
  groomFatherEn: "Mr. Lay Samon",
  groomMotherEn: "Mrs. Mey Leakena",
  brideFatherKm: "លោក សុខ ចាន់ថន",
  brideMotherKm: "អ្នកស្រី ឆេង ចន្ធី",
  brideFatherEn: "Mr. Sok Chanthorn",
  brideMotherEn: "Mrs. Chheng Chanthy",

  // Invitation wording (from the printed card)
  inviteKm: "ឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា និងប្រិយមិត្តទាំងអស់ អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយសដើម្បីចម្រើនពរជ័យសិរីសួស្តី ជ័យមង្គល ដល់កូនប្រុស-កូនស្រីរបស់យើងខ្ញុំ ព្រមទាំងពិសាភោជនាហារ ក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍",
  inviteEn: "Request the pleasure of your presence on the auspicious occasion of the wedding of our children",
  whenKm: "និងពិសាភោជនាហារដែលនឹងប្រព្រឹត្តិទៅនៅ ថ្ងៃសុក្រ ៩កើត ខែមិគសិរ ឆ្នាំមមី អដ្ឋស័ក ព.ស ២៥៧០ ត្រូវនឹងថ្ងៃទី១៨ ខែធ្នូ ឆ្នាំ២០២៦ វេលាម៉ោង ៥:០០ នាទីល្ងាច ស្ថិតនៅគេហដ្ឋានខាងស្រី ភូមិសំរោងត្បូង សង្កាត់សំរោង ខណ្ឌព្រែកព្នៅ រាជធានីភ្នំពេញ ដោយមេត្រីភាព។",
  whenEn: "On Friday 18 December 2026, at 5:00 pm, at the Bride's House, Samraong Tbong Village, Sangkat Samraong, Khan Prek Pnov, Phnom Penh.",

  // Date
  dateKm: "ថ្ងៃសុក្រ ទី១៨ ខែធ្នូ ឆ្នាំ២០២៦",
  dateEn: "Friday, 18 December 2026",
  lunarKm: "៩កើត ខែមិគសិរ ឆ្នាំមមី អដ្ឋស័ក ព.ស ២៥៧០",
  dayNumber: "18",
  weekdayEn: "Friday",
  monthYearEn: "December 2026",
  timeEn: "5:00 PM",
  // Countdown target. Keep the +07:00 at the end (Cambodia time).
  countdownTo: "2026-12-18T17:00:00+07:00",

  // Program: leave the list empty [] to hide the section.
  // Example line: { time: "17:00", km: "ពិសាភោជនាហារ", en: "Wedding reception" },
  // icon: people · procession · fruit · rings · monk · hair · tie · lunch · toast
  program: [
    { time: "6:30", periodKm: "ព្រឹក", icon: "people", km: "ជួបជុំភ្ញៀវកិត្តិយសរៀបចំពិធីហែជំនូន", en: "Guests gather for the dowry procession" },
    { time: "7:00", periodKm: "ព្រឹក", icon: "procession", km: "ពិធីហែជំនូន", en: "Dowry procession" },
    { time: "7:30", periodKm: "ព្រឹក", icon: "fruit", km: "ពិធីរៀបរាប់ផ្លែឈើ", en: "Fruit offering ceremony" },
    { time: "8:00", periodKm: "ព្រឹក", icon: "rings", km: "ពិធីបំពាក់ចិញ្ចៀន", en: "Ring exchange" },
    { time: "8:40", periodKm: "ព្រឹក", icon: "monk", km: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត", en: "Monks' blessing" },
    { time: "9:30", periodKm: "ព្រឹក", icon: "hair", km: "ពិធីចម្រើនកេសាកេសី", en: "Hair-cutting ceremony" },
    { time: "10:40", periodKm: "ថ្ងៃត្រង់", icon: "tie", km: "ពិធីសំពះផ្ទឹម សែនចងដៃ", en: "Sampeah Phtem & knot-tying ceremony" },
    { time: "11:30", periodKm: "ថ្ងៃត្រង់", icon: "lunch", km: "អញ្ជើញភ្ញៀវកិត្តិយសពិសារអាហារថ្ងៃត្រង់", en: "Lunch for honoured guests" },
    { time: "5:00", periodKm: "ល្ងាច", icon: "toast", km: "អញ្ជើញភ្ញៀវកិត្តិយសពិសារភោជនាហារពេលល្ងាច", en: "Wedding dinner reception" },
  ],

  // Venue
  venueNameKm: "គេហដ្ឋានខាងស្រី",
  venueNameEn: "Bride's House",
  venueAddressKm: "ភូមិសំរោងត្បូង សង្កាត់សំរោង ខណ្ឌព្រែកព្នៅ រាជធានីភ្នំពេញ",
  venueAddressEn: "Samraong Tbong Village, Sangkat Samraong, Khan Prek Pnov, Phnom Penh",
  // Better: open Google Maps → find the house → Share → Copy link → paste here
  mapUrl: "https://maps.google.com/maps?q=11.686172,104.830679&ll=11.686172,104.830679&z=16",
  // "Directions" button. Put the house's coordinates or address after destination=
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=11.686172,104.830679",
  // Live map shown inside the page once the site is online.
  // Google Maps → the house → Share → Embed a map → copy only the link inside src="..."
  mapEmbedUrl: "https://maps.google.com/maps?q=11.686172,104.830679&ll=11.686172,104.830679&z=16&hl=en&output=embed",
  phone: "", // e.g. "012 345 678" — leave "" to hide the Call button

  // Gift
  qrImage: "images/gift-qr.png", // put your QR picture here
  bankName: "ABA Bank",
  accountName: "SOK RANN THEARA",
  accountNumber: "", // e.g. "000 000 000"

  // Default name on the cover when the link has no guest name
  defaultGuestKm: "ភ្ញៀវកិត្តិយស",
  defaultGuestEn: "Honored Guest",

  // Intro video length after tapping "Open invitation" (seconds)
  introSeconds: 3.8,

  // Optional extras — leave "" to switch them off
  music: "images/music.mp3",   // background song (volume is lowered inside the file itself)
  rsvpUrl: "", // your Google Apps Script link, see README
};
/* ======================= END OF EDITABLE PART ======================= */

{
  const $ = (id) => document.getElementById(id);

  // 1. Fill every element marked data-k="..." with its CONFIG text
  for (const el of document.querySelectorAll("[data-k]")) {
    el.textContent = CONFIG[el.dataset.k] ?? "";
  }

  // 2. Guest name from the link: yoursite.com/?to=Uncle%20Dara
  const params = new URLSearchParams(location.search);
  // The guest types their name on the cover before opening (pre-filled from ?to= or their last visit)
  let guest = (params.get("to") || "").trim().slice(0, 80);
  try { guest = guest || localStorage.getItem("guestName") || ""; } catch {}
  $("guestInput").value = guest;

  // 2b. Fit the cover on one screen with no scrolling: shrink the photo just enough
  const fitCover = () => {
    const cover = $("cover"), inner = cover.querySelector(".cover-in"), wrap = cover.querySelector(".aw-sm");
    if (cover.hidden) return;
    wrap.style.removeProperty("--aw");
    const cs = getComputedStyle(cover);
    const room = cover.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const over = inner.offsetHeight - room;
    if (over > 0) {
      const aw = wrap.offsetWidth - over * 0.75 - 2; // photo is 3:4, so height = width × 4/3
      wrap.style.setProperty("--aw", Math.max(110, Math.floor(aw)) + "px");
    }
  };
  let fitW = innerWidth;
  fitCover();
  document.fonts?.ready.then(fitCover);
  addEventListener("load", fitCover);
  addEventListener("resize", () => {
    // ignore the on-screen keyboard (height-only shrink while typing)
    if (innerWidth === fitW && document.activeElement === $("guestInput")) return;
    fitW = innerWidth;
    fitCover();
  });

  // 3. Program list (hidden when empty)
  const sched = $("sched");
  if (!CONFIG.program.length) $("programSec").hidden = true;
  const ICONS = {
    people: '<circle cx="8" cy="8" r="2.6"/><circle cx="16" cy="8" r="2.6"/><path d="M3.5 19c0-3 2-5 4.5-5s4.5 2 4.5 5M11.5 19c0-3 2-5 4.5-5s4.5 2 4.5 5"/>',
    procession: '<path d="M12 3v3M7 6h10l-1.5 4h-7Z"/><circle cx="12" cy="13" r="2.2"/><path d="M8 21c0-3 1.8-5 4-5s4 2 4 5M4 21v-6M20 21v-6"/>',
    fruit: '<path d="M3 13h18l-2 4H5Z"/><path d="M8 21h8M12 17v4"/><circle cx="8.5" cy="10" r="2.5"/><circle cx="15.5" cy="10" r="2.5"/><circle cx="12" cy="8" r="2.5"/><path d="M12 5.5V3"/>',
    rings: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="m10 5 2-2 2 2-2 2Z"/>',
    monk: '<circle cx="12" cy="6" r="2.6"/><path d="M6 21c0-5 2.5-10 6-10s6 5 6 10Z"/><path d="M9 21c1-2 5-2 6 0M12 11v4"/>',
    hair: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M8.2 15 18 4M15.8 15 6 4"/>',
    tie: '<path d="M4 12c4-4 12-4 16 0"/><path d="M4 12c4 4 12 4 16 0"/><circle cx="12" cy="12" r="1.8"/><path d="M12 14v6M10 20h4"/>',
    lunch: '<circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="3"/><path d="M3 4v5a1.5 1.5 0 0 0 3 0V4M4.5 9v11M19.5 4c-1.5 1-2 3-2 6h2v10"/>',
    toast: '<path d="M5 3h5l-.5 6a2 2 0 0 1-4 0ZM14 3h5l.5 6a2 2 0 0 1-4 0Z"/><path d="M7.5 11v8M5 19h5M16.5 11v8M14 19h5"/><path d="M11.5 5.5 12.5 4"/>',
  };
  for (const row of CONFIG.program) {
    const li = document.createElement("li");
    const ic = document.createElement("span");
    ic.className = "sched-ico";
    ic.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${ICONS[row.icon] || ICONS.people}</svg>`;
    const box = document.createElement("div");
    const t = document.createElement("p"); t.className = "sched-time";
    const tm = document.createElement("time"); tm.textContent = row.time;
    const pd = document.createElement("span"); pd.className = "km"; pd.textContent = row.periodKm || "";
    t.append(tm, " ", pd);
    const k = document.createElement("p"); k.className = "km"; k.textContent = row.km;
    const e = document.createElement("p"); e.className = "en"; e.textContent = row.en;
    box.append(t, k, e);
    li.append(ic, box);
    sched.append(li);
  }

  // 4. Map + phone buttons
  const okUrl = (u) => (/^https:\/\//.test(u || "") ? u : "#");
  $("mapBtn").href = $("mapOpen").href = okUrl(CONFIG.mapUrl);
  $("dirBtn").href = okUrl(CONFIG.directionsUrl || CONFIG.mapUrl);
  // Live, zoomable Google map inside the card
  if (/^https:\/\/(www\.|maps\.)?google\.[a-z.]+\/maps/.test(CONFIG.mapEmbedUrl || "")) $("mapEmbed").src = CONFIG.mapEmbedUrl;
  if (CONFIG.phone) {
    $("callBtn").href = "tel:" + CONFIG.phone.replace(/[^\d+]/g, "");
    $("phoneText").textContent = CONFIG.phone;
  } else {
    $("callBtn").hidden = true;
  }

  // 5. Photo gallery (add more file names here if you add photos)
  const photos = [
    ["images/photo-green-2.jpg", "In the garden"],
    ["images/photo-gold-1.jpg", "Under the banyan roots"],
    ["images/photo-green-1.jpg", "A heart for you"],
    ["images/photo-gold-2.jpg", "Together"],
  ];
  const cyl = CylinderCarousel($("cyl"), {
    items: photos.map(([src, alt]) => ({ src, alt })),
  });

  // Fade-in on enter: anything with class="reveal" fades up once when it
  // scrolls into view. The photo cylinder also gets a little spin as it appears.
  const revealIO = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      en.target.classList.add("in");
      revealIO.unobserve(en.target);
      if (en.target.id === "cyl") cyl.spin(70);
    }
  }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));

  // Smooth (gliding) page scroll — tune with SmoothScroll({ ease: 0.1 })
  SmoothScroll();

  // 6. Gift QR: show a placeholder box until the picture exists
  const qr = $("qrImg");
  qr.hidden = true;
  qr.onload = () => { qr.hidden = false; $("qrEmpty").hidden = true; };
  qr.onerror = () => { qr.hidden = true; $("qrEmpty").hidden = false; };
  qr.src = CONFIG.qrImage;

  // 7. Countdown
  const target = new Date(CONFIG.countdownTo).getTime();
  const count = $("count");
  let timer = 0;
  const tick = () => {
    const ms = target - Date.now();
    if (!(ms > 0)) {
      count.className = "count done";
      count.textContent = "ថ្ងៃមង្គលបានមកដល់ហើយ · The big day is here!";
      clearInterval(timer);
      return;
    }
    const s = Math.floor(ms / 1000);
    $("cD").textContent = Math.floor(s / 86400);
    $("cH").textContent = String(Math.floor(s / 3600) % 24).padStart(2, "0");
    $("cM").textContent = String(Math.floor(s / 60) % 60).padStart(2, "0");
    $("cS").textContent = String(s % 60).padStart(2, "0");
  };
  timer = setInterval(tick, 1000);
  tick();

  // 8a. Falling petals on the cover (white, yellow, soft green)
  const petalColors = ["#fffdf3", "#fff6d6", "#f5d36a", "#f9e7a3", "#b9cb7a", "#fffdf3"];
  for (const fall of document.querySelectorAll(".falling"))
  for (let i = 0; i < (fall.parentElement.id === "pageBg" ? 12 : 16); i++) {
    const petal = document.createElement("i");
    petal.style.left = Math.random() * 100 + "%";
    petal.style.setProperty("--c", petalColors[i % petalColors.length]);
    petal.style.setProperty("--dx", (Math.random() * 140 - 70) + "px");
    petal.style.animationDuration = 9 + Math.random() * 9 + "s";
    petal.style.animationDelay = -Math.random() * 16 + "s";
    petal.style.width = petal.style.height = 7 + Math.random() * 8 + "px";
    fall.append(petal);
  }

  // 8b. Glitter: fine gold dust + a few twinkling sparkles on dark areas
  for (const sec of document.querySelectorAll(".glitter")) {
    const big = sec.id === "cover" || sec.id === "pageBg";
    for (let i = 0; i < (big ? 60 : 30); i++) {
      const d = document.createElement("span");
      d.className = "dust";
      d.style.left = Math.random() * 100 + "%";
      d.style.top = Math.random() * 100 + "%";
      d.style.setProperty("--s", (1 + Math.random() * 2.2).toFixed(1) + "px");
      d.style.setProperty("--o", (0.3 + Math.random() * 0.6).toFixed(2));
      sec.append(d);
    }
    for (let i = 0; i < (big ? 20 : 10); i++) {
      const sp = document.createElement("span");
      sp.className = "sp";
      sp.style.left = Math.random() * 100 + "%";
      sp.style.top = Math.random() * 100 + "%";
      sp.style.setProperty("--s", 6 + Math.random() * 12 + "px");
      sp.style.setProperty("--d", 2.4 + Math.random() * 3 + "s");
      sp.style.setProperty("--dl", -Math.random() * 5 + "s");
      sec.append(sp);
    }
  }

  // 9. Music (optional)
  const audio = $("music");
  const mBtn = $("musicBtn");
  if (CONFIG.music) audio.src = CONFIG.music;
  const setMusic = (on) => {
    if (!CONFIG.music) return;
    if (on) audio.play().then(() => mBtn.classList.add("on")).catch(() => mBtn.classList.remove("on"));
    else { audio.pause(); mBtn.classList.remove("on"); }
  };
  let mutedByGuest = false;
  mBtn.addEventListener("click", () => { mutedByGuest = !audio.paused; setMusic(audio.paused); });
  if (CONFIG.music) {
    // Play from the very first screen. Browsers block sound until the visitor touches the page,
    // so try right away, then start on the first tap/key anywhere (e.g. tapping the name box).
    mBtn.hidden = false;
    audio.preload = "auto";
    setMusic(true);
    const kick = (ev) => {
      if (mBtn.contains(ev.target)) return; // the ♪ button handles its own tap
      if (!mutedByGuest && audio.paused) setMusic(true);
      for (const t of ["pointerdown", "touchend", "keydown"]) removeEventListener(t, kick, true);
    };
    for (const t of ["pointerdown", "touchend", "keydown"]) addEventListener(t, kick, true);
  }

  // 10. Intro text: names rise in letter by letter
  $("introKm").textContent = `${CONFIG.groomKm} & ${CONFIG.brideKm}`;
  const introNames = $("introNames");
  let n = 0;
  const addWord = (word) => {
    const w = document.createElement("span");
    w.className = "sp-word";
    for (const ch of word) {
      const s = document.createElement("span");
      s.className = "ch";
      s.style.setProperty("--i", n++);
      s.textContent = ch;
      w.append(s);
    }
    introNames.append(w);
  };
  addWord(CONFIG.groomFirstEn);
  const amp = document.createElement("span");
  amp.className = "ch amp";
  amp.style.setProperty("--i", n++);
  amp.textContent = "&";
  introNames.append(" ", amp, " ");
  addWord(CONFIG.brideFirstEn);
  introNames.parentElement.setAttribute("aria-label", `${CONFIG.groomFirstEn} and ${CONFIG.brideFirstEn}`);

  // 11. Open: cover → intro video (3–4 s) → invitation
  const intro = $("intro");
  const vid = $("introVid");
  let introDone = false;
  const endIntro = () => {
    if (introDone) return;
    introDone = true;
    intro.classList.add("out");
    setTimeout(() => { intro.hidden = true; vid.pause(); }, 850);
    startBirds();
  };

  // Birds: a flock (images/birds.webp, plays once) flies across the screen every ~12–20 s
  let birdsStarted = false;
  function startBirds() {
    if (birdsStarted || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    birdsStarted = true;
    const layer = $("birdsLayer");
    fetch("images/birds.webp").then((r) => r.blob()).then((blob) => {
      const fly = () => {
        if (!document.hidden) {
          const url = URL.createObjectURL(blob); // fresh URL = animation restarts from the first frame
          const img = new Image();
          img.className = "flock";
          img.alt = "";
          img.style.top = (6 + Math.random() * 40) + "vh";
          img.style.left = (Math.random() * 20 - 10) + "vw";
          img.onload = () => layer.append(img);
          img.src = url;
          setTimeout(() => { img.remove(); URL.revokeObjectURL(url); }, 4200);
        }
        setTimeout(fly, 12000 + Math.random() * 8000);
      };
      setTimeout(fly, 1500);
    }).catch(() => {});
  }
  $("guestInput").addEventListener("input", () => { $("guestErr").hidden = true; $("guestInput").classList.remove("bad"); });
  $("guestForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const name = $("guestInput").value.replace(/\s+/g, " ").trim();
    if (!name) {
      $("guestErr").hidden = false;
      fitCover();
      const inp = $("guestInput");
      inp.classList.remove("bad"); void inp.offsetWidth; inp.classList.add("bad");
      inp.focus();
      return;
    }
    guest = name;
    try { localStorage.setItem("guestName", name); } catch {}
    $("welcomeName").textContent = name;
    $("welcome").hidden = false;
    if ($("rName")) $("rName").value = name;
    $("guestInput").blur();
    if (CONFIG.music && !mutedByGuest && audio.paused) setMusic(true);
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    const secs = Number(CONFIG.introSeconds) || 0;
    if (secs > 0) {
      intro.style.setProperty("--dur", secs + "s");
      intro.hidden = false;
      vid.currentTime = 0;
      vid.play().catch(() => {}); // if the video can't play, the still picture shows
      setTimeout(endIntro, secs * 1000);
    } else startBirds();
    $("cover").classList.add("out");
    setTimeout(() => { $("cover").hidden = true; }, 750);
  });
  intro.addEventListener("click", endIntro);

  // 12. RSVP (only when CONFIG.rsvpUrl is filled in)
  if (/^https:\/\/script\.google\.com\//.test(CONFIG.rsvpUrl)) {
    $("rsvp").hidden = false;
    if (guest) $("rName").value = guest;
    $("rsvpForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.target;
      const data = new URLSearchParams(new FormData(form));
      data.set("guestLink", guest);
      $("rBtn").disabled = true;
      $("rStatus").textContent = "កំពុងផ្ញើ… Sending…";
      try {
        await fetch(CONFIG.rsvpUrl, { method: "POST", mode: "no-cors", body: data });
        $("rStatus").textContent = "អរគុណ! បានទទួល · Thank you, we got it!";
        form.reset();
      } catch {
        $("rStatus").textContent = "មិនអាចផ្ញើបាន សូមព្យាយាមម្តងទៀត · Couldn't send, please try again.";
      } finally {
        $("rBtn").disabled = false;
      }
    });
  }
}
