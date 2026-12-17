const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ICONS = {
  code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
  box:'<path d="M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10"/>',
  net:'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M12 12l-6 5M12 12l6 5"/>',
  cam:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
  cloud:'<path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 1117 18z"/>',
  sky:'<circle cx="8" cy="8" r="3"/><path d="M8 2v1M2 8h1M3.8 3.8l.7.7M12.2 3.8l-.7.7M6 20a4 4 0 010-8 5 5 0 019.5-.5A4 4 0 0117 20z"/>'
};
const art = (icon, label) => `<div class="art"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]||ICONS.cloud}</svg><small>${esc(label)}</small></div>`;
const img = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">`;

document.title = SITE.name + " | " + SITE.tourTitle;
$("brandName").textContent = SITE.name;
$("loc").textContent = SITE.location + "  |  " + SITE.tourDates;
$("heroTitle").textContent = SITE.tourTitle;
$("heroIntro").textContent = SITE.intro;
if (SITE.photo) { const p = $("profile"); p.innerHTML = img(SITE.photo, SITE.name); p.hidden = false; p.querySelector("img").addEventListener("error", () => p.hidden = true); }
$("facts").innerHTML = [["Student", SITE.name], ["Course", SITE.course], ["School", SITE.school]].map(([k,v]) => `<li><span>${k}</span><strong>${esc(v)}</strong></li>`).join("");
$("counters").innerHTML = [[COMPANIES.length,"companies visited"],[JOURNAL.length,"journal entries"],[CERTIFICATES.length,"certificates"]].map(([n,l]) => `<div><b data-n="${n}">0</b><span>${l}</span></div>`).join("");
const names = COMPANIES.map(c => `<span>${esc(c.name)}</span>`).join("");
$("track").innerHTML = names + names;

$("companyList").innerHTML = COMPANIES.map((c, ci) => {
  const list = (c.photos && c.photos.length)
    ? c.photos.map(p => typeof p === "string" ? p : p.file)
    : Array.from({length: PHOTOS_PER_COMPANY}, (_, i) => `images/${c.folder}-${i+1}.jpg`);
  const slides = list.map((src, i) => {
    const cap = `${c.name}, photo ${i+1}`;
    return `<button type="button" class="slide" data-src="${esc(src)}" data-cap="${esc(cap)}">${art(c.icon, "Add " + src)}${img(src, cap)}</button>`;
  }).join("");
  const dots = list.map((_, i) => `<i class="${i===0?"on":""}"></i>`).join("");
  return `<article class="company reveal" id="c${ci}">
    <div class="media"><div class="slides">${slides}</div>
      <button class="arrow prev" type="button" aria-label="Previous photo">&#8249;</button>
      <button class="arrow next" type="button" aria-label="Next photo">&#8250;</button>
      <div class="dots">${dots}</div></div>
    <div class="info"><span class="tag">${esc(c.type)}</span><h3>${esc(c.name)}</h3>
      <p>${esc(c.about)}</p>
      <p class="learned"><b>What I learned:</b> ${esc(c.learned)}</p>
      ${c.site ? `<a class="site" href="${esc(c.site)}" target="_blank" rel="noopener">Visit website</a>` : ""}</div>
  </article>`;
}).join("");

$("journalList").innerHTML = JOURNAL.map((j, i) => `<details${i===0?" open":""}><summary>${esc(j.title)}</summary><div class="entry"><small>${esc(j.date)}</small><p>${esc(j.text)}</p></div></details>`).join("");
const thumbs = items => items.map(it => `<button class="thumb" type="button" data-src="${esc(it.file)}" data-cap="${esc(it.caption)}">${art("cam", it.caption)}${img(it.file, it.caption)}<span class="cap">${esc(it.caption)}</span></button>`).join("");
$("certGrid").innerHTML = thumbs(CERTIFICATES);
$("galleryGrid").innerHTML = thumbs(GALLERY);
$("footerText").textContent = SITE.name + ", " + SITE.course + ", " + SITE.school + ".";

/* carousels */
document.querySelectorAll(".media").forEach(m => {
  const s = m.querySelector(".slides"), dots = m.querySelectorAll(".dots i");
  const go = d => s.scrollBy({left: d * s.clientWidth, behavior: "smooth"});
  m.querySelector(".prev").onclick = () => go(-1);
  m.querySelector(".next").onclick = () => go(1);
  s.addEventListener("scroll", () => { const i = Math.round(s.scrollLeft / s.clientWidth); dots.forEach((d, k) => d.classList.toggle("on", k === i)); });
});

/* lightbox */
const lb = $("lightbox");
document.addEventListener("click", e => {
  const t = e.target.closest(".thumb,.slide");
  if (t) {
    if (!t.querySelector("img")) return;
    $("lbImg").src = t.dataset.src; $("lbImg").alt = t.dataset.cap; $("lbCap").textContent = t.dataset.cap;
    lb.classList.add("open"); $("lbClose").focus();
  } else if (e.target === lb || e.target.id === "lbClose") lb.classList.remove("open");
});
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });

/* scroll reveal, counters, progress bar */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold: .12});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
document.querySelectorAll("[data-n]").forEach(el => {
  const n = +el.dataset.n; let v = 0;
  const t = setInterval(() => { v++; el.textContent = v; if (v >= n) clearInterval(t); }, 220);
});
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
}, {passive: true});