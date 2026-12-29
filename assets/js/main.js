/* Renders the lists from data.js and wires up the page interactions. Content lives in data.js. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const DEFAULT_IMG = "assets/img/projects/default.svg";
  const pad = (n) => String(n).padStart(2, "0");
  // data.js is written by hand, but escape anyway so a stray "<" can't break the page
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const chips = (list = []) => `<span class="toolChips">${list.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</span>`;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 01 Professional projects ---------- */
  $("#professional").innerHTML = professionalProjects
    .map(
      (p, i) => `
    <article class="feature reveal" role="button" tabindex="0" aria-label="${esc(p.title)}: view details" data-i="${i}" data-cursor="Details ↗">
      <div class="byline"><div class="bylineMeta"><span class="label">${esc(p.label)}</span><span class="folioNum mono">№ ${pad(i + 1)}</span></div><h3>${esc(p.title)}</h3></div>
      <div class="picture">
        <div class="frameBar"><span class="frameDots"><i></i><i></i><i></i></span><span class="frameUrl mono">${esc(p.url || p.org)}</span></div>
        <img class="photo" src="${esc(p.image || DEFAULT_IMG)}" alt="" loading="lazy" onerror="this.src='${DEFAULT_IMG}'" />
      </div>
      <div class="featureText">
        <p>${esc(p.summary)}</p>
        <div class="featureInfo"><strong>${esc(p.role)} · ${esc(p.org)} · ${esc(p.period)}</strong>${chips(p.tech)}</div>
        <span class="study">View details →</span>
      </div>
    </article>`
    )
    .join("");

  const dialog = $("#details");
  const openDetails = (e) => {
    const card = e.target.closest(".feature");
    if (!card || (e.type === "keydown" && e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    const p = professionalProjects[card.dataset.i];
    $("#detailsBody").innerHTML = `
      <span class="label">${esc(p.label)} · ${esc(p.period)}</span>
      <h3 id="detailsTitle">${esc(p.title)}<span class="dot">.</span></h3>
      <strong>${esc(p.role)} · ${esc(p.org)}</strong>
      <img src="${esc(p.image || DEFAULT_IMG)}" alt="" onerror="this.src='${DEFAULT_IMG}'" />
      <p>${esc(p.summary)}</p>
      ${p.details ? `<ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      ${p.parts ? `<div class="parts">${p.parts.map((x) => `<div><h4>${esc(x.name)}</h4><p>${esc(x.text)}</p></div>`).join("")}</div>` : ""}
      ${chips(p.tech)}`;
    dialog.showModal();
  };
  $("#professional").addEventListener("click", openDetails);
  $("#professional").addEventListener("keydown", openDetails);
  $(".close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => e.target === dialog && dialog.close()); // click on backdrop

  /* ---------- 02 Personal projects ---------- */
  $("#personal").innerHTML = personalProjects
    .map(
      (p, i) => `
    <article class="listing reveal" data-i="${i}" tabindex="0">
      <figure><img class="photo" src="${esc(p.image || DEFAULT_IMG)}" alt="" loading="lazy" onerror="this.src='${DEFAULT_IMG}'" /></figure>
      <div>
        <div class="listingMeta"><span class="listingNum mono">${pad(i + 1)}</span><span class="mono">${esc(p.label)}${p.period ? " · " + esc(p.period) : ""}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        ${chips(p.tech)}
        <div class="links">
          ${p.code ? `<a class="external" href="${esc(p.code)}" target="_blank" rel="noopener" data-cursor="Code ↗">Code ↗</a>` : ""}
          ${p.demo ? `<a class="external" href="${esc(p.demo)}" target="_blank" rel="noopener" data-cursor="Live ↗">Live ↗</a>` : ""}
        </div>
      </div>
    </article>`
    )
    .join("");

  const stageImg = $("#stageImg");
  $("#stageTotal").textContent = pad(personalProjects.length);
  const show = (i) => {
    const src = personalProjects[i].image || DEFAULT_IMG;
    $("#stageIndex").textContent = pad(+i + 1);
    if (stageImg.getAttribute("src") === src) return;
    stageImg.classList.add("swap");
    setTimeout(() => {
      stageImg.src = src;
      stageImg.classList.remove("swap");
    }, 150);
  };
  stageImg.src = personalProjects[0]?.image || DEFAULT_IMG;
  document.querySelectorAll(".listing").forEach((el) => {
    el.addEventListener("mouseenter", () => show(el.dataset.i));
    el.addEventListener("focusin", () => show(el.dataset.i));
  });

  /* ---------- 04 Skills ---------- */
  $("#skillCount").textContent = `${skills.reduce((n, g) => n + g.items.length, 0)} skills & tools`;
  $("#skillRows").innerHTML = skills
    .map(
      (g, i) => `
    <div class="stackRow">
      <div class="stackCat"><span class="mono">${pad(i + 1)}</span><span>${esc(g.category)}</span></div>
      <div class="stackPills">${g.items
        .map(
          (s) =>
            `<span class="stackPill mono" style="${s.color ? `--c:${esc(s.color)}` : ""}">${
              s.icon ? `<i class="logo" style="--icon:url('../img/icons/${esc(s.icon)}.svg')"></i>` : `<i class="bullet"></i>`
            }${esc(s.name)}</span>`
        )
        .join("")}</div>
    </div>`
    )
    .join("");

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  $("#theme").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  /* ---------- Mobile menu ---------- */
  const toggle = $(".toggle");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open);
    document.body.classList.toggle("menuOpen", open);
  });
  $("#nav").addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menuOpen");
    }
  });

  /* ---------- Scroll rail + header shadow ---------- */
  const rail = $(".scrollRail");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    rail.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    document.body.classList.toggle("scrolled", scrollY > 10);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Live Málaga clock ---------- */
  const clock = $("#clock");
  const tick = () => {
    clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit", timeZoneName: "short" }).format(new Date());
  };
  tick();
  setInterval(tick, 30000);

  /* ---------- Copy email ---------- */
  $("#copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("arefinsalman86@gmail.com");
      $("#feedback").textContent = "Copied!";
    } catch {
      $("#feedback").textContent = "Couldn't copy, select it instead";
    }
    setTimeout(() => ($("#feedback").textContent = ""), 2000);
  });

  $("#year").textContent = new Date().getFullYear();

  if (reduceMotion) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    return;
  }

  /* ---------- Reveal on scroll + count-up ---------- */
  const countUp = (b) => {
    const end = +b.dataset.count;
    const suffix = b.textContent.replace(/[0-9]/g, "");
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / 1200, 1);
      b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        en.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(en.target);
      }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Hero parallax ---------- */
  const layers = document.querySelectorAll(".landscape [data-depth]");
  $(".cover").addEventListener("pointermove", (e) => {
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    layers.forEach((l) => (l.style.transform = `translate(${-x * l.dataset.depth}px, ${-y * l.dataset.depth * 0.4}px)`));
  });

  /* ---------- Cursor label (mouse only) ---------- */
  if (matchMedia("(pointer: fine)").matches) {
    const cur = $(".cursor");
    addEventListener("pointermove", (e) => {
      const t = e.target.closest?.("[data-cursor]");
      cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cur.textContent = t ? t.dataset.cursor : "";
      cur.classList.toggle("on", !!t);
    });
  }
})();
