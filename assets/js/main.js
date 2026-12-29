// ADS website draft: menu, hero carousel, project filter, accordions, reveal on scroll.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header: transparent over a photo, white after it
const header = $(".header");
const photo = $(".hero, .phero");
if (header && photo) {
  const update = () => header.classList.toggle("solid", scrollY > photo.offsetHeight - 89);
  addEventListener("scroll", update, { passive: true });
  update();
}

// Phone menu and language menu
const menuBtn = $(".menu-btn");
if (menuBtn) menuBtn.onclick = () => {
  const open = document.body.classList.toggle("menu-open");
  menuBtn.setAttribute("aria-expanded", open);
};
const lang = $(".lang");
if (lang) {
  const btn = $("button", lang);
  const set = open => { lang.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  btn.onclick = () => set(!lang.classList.contains("open"));
  addEventListener("click", e => { if (!lang.contains(e.target)) set(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
}

// Home carousel
const hero = $(".hero");
if (hero) {
  const slides = $$(".slide", hero), captions = $$(".captions > div", hero), dots = $$(".dots button", hero), link = $(".hero-link", hero);
  let current = 0, timer;
  const show = i => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("on", n === current));
    captions.forEach((c, n) => c.classList.toggle("on", n === current));
    dots.forEach((d, n) => d.setAttribute("aria-current", n === current));
    link.href = slides[current].dataset.href;
  };
  const play = () => { clearInterval(timer); if (!calm) timer = setInterval(() => show(current + 1), 6000); };
  dots.forEach((d, n) => d.onclick = () => { show(n); play(); });
  document.addEventListener("visibilitychange", () => document.hidden ? clearInterval(timer) : play());
  play();
}

// Projects: filter by type, first 12 shown
const grid = $(".pgrid");
if (grid) {
  const cards = $$(".pcard", grid), more = $(".more"), filters = $$(".filters button");
  let type = "all", all = false;
  const draw = animate => {
    grid.classList.toggle("filtered", type !== "all");
    cards.forEach((c, i) => {
      const was = !c.hidden;
      const on = type === "all" ? all || i < 12 : c.dataset.type.split(" ").includes(type);
      c.hidden = !on;
      c.classList.toggle("in", animate && on && (type !== "all" || !was));
    });
    more.hidden = type !== "all" || all;
    filters.forEach(f => f.setAttribute("aria-pressed", f.dataset.type === type));
  };
  filters.forEach(f => f.onclick = () => { type = f.dataset.type; draw(true); });
  $("button", more).onclick = () => { all = true; draw(true); };
  draw(false);
}

// Accordions
$$(".acc-item button").forEach(b => b.onclick = () => b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true"));

// The newsletter form is not connected to anything in this draft
$$("form.news-form").forEach(f => f.onsubmit = e => {
  e.preventDefault();
  $(".note", f).textContent = "საცდელი ვერსია: ფორმა ჯერ არ მუშაობს.";
});

// Reveal on scroll
const reveal = $$(".rv");
if (calm || !("IntersectionObserver" in window)) reveal.forEach(el => el.classList.add("seen"));
else {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  reveal.forEach(el => io.observe(el));
}
