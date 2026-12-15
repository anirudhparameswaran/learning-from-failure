/* Renders SITE (content.js). Content is our own, so strings may contain HTML. */
{
  const $ = (id) => document.getElementById(id);
  const media = (b) => (b.caption ? `<figcaption>${b.caption}</figcaption>` : "");
  const figure = (b) => `<figure><a href="${b.src}" title="Open full size"><img src="${b.src}" alt="${b.alt || ""}" loading="lazy"></a>${media(b)}</figure>`;

  // type: [is it filled?, how to draw it, slots to show while it is empty]
  const BLOCKS = {
    text: [(b) => b.html, (b) => `<div class="prose${b.columns ? " columns" : ""}">${b.html}</div>`, ["Text"]],
    figure: [(b) => b.src, figure, ["Figure"]],
    video: [(b) => b.src, (b) => `<figure><video src="${b.src}" ${b.poster ? `poster="${b.poster}"` : ""} controls muted loop playsinline></video>${media(b)}</figure>`, ["Video"]],
    pair: [(b) => b.policy, (b) => `<figure class="pair">${b.title ? `<h3>${b.title}</h3>` : ""}<div class="two">${["policy", "expert"].map((w) => `<div class="clip"><video src="${b[w]}.mp4" poster="${b[w]}.jpg" aria-label="${w === "policy" ? "Policy: fails" : "Expert: succeeds"}" muted loop playsinline controls preload="none"></video><span class="${w}">${w === "policy" ? "Policy fails" : "Expert succeeds"}</span></div>`).join("")}</div>${media(b)}</figure>`, ["Policy video", "Expert video"]],
    quote: [(b) => b.text, (b) => `<blockquote>${b.text}</blockquote>`, ["Quote"]],
    gallery: [(b) => b.items.length, (b) => `<div class="grid">${b.items.map(figure).join("")}</div>`, ["Figure", "Figure"]],
    logos: [(b) => b.items.length, (b) => `<div class="logos">${b.items.map((l) => `<img src="${l.src}" alt="${l.alt}">`).join("")}</div>`, ["Logos"]],
    stats: [(b) => b.items.length, (b) => `<dl class="grid">${b.items.map((s) => `<div class="stat"><dd>${s.value}</dd><dt>${s.label}</dt></div>`).join("")}</dl>`, ["Key number", "Key number", "Key number"]],
    steps: [(b) => b.items.length, (b) => `<ol class="grid">${b.items.map((s) => `<li class="step"><h3>${s.title}</h3><p>${s.html}</p></li>`).join("")}</ol>`, ["Step", "Step", "Step", "Step"]],
    table: [(b) => b.rows.length, (b) => `<figure><div class="scroll"><table><thead><tr>${b.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${media(b)}</figure>`, ["Table"]],
    code: [(b) => b.text, (b) => `<pre><code>${b.text.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</code></pre>`, ["Code or BibTeX"]],
  };

  const block = (b) => {
    const [filled, draw, slots] = BLOCKS[b.type];
    if (filled(b)) return draw(b);
    if (!SITE.draft) return "";
    return `<div class="grid">${slots.map((s) => `<div class="slot ${b.type}">${s}</div>`).join("")}</div>`;
  };

  const sections = SITE.sections
    .map((s) => ({ ...s, body: s.blocks.map(block).join("") }))
    .filter((s) => s.body);
  const line = (text, cls, hint) =>
    text ? `<p class="${cls}">${text}</p>` : SITE.draft ? `<p class="${cls} empty">${hint}</p>` : "";

  document.title = SITE.title;
  $("nav").innerHTML = `<a class="home" href="#"><img src="assets/media/icon.svg?v=4" alt="" width="28" height="28">${SITE.title}</a>
    <div class="links">${sections.map((s) => `<a href="#${s.id}">${s.title}</a>`).join("")}</div>
    <button id="theme" type="button">Theme</button>`;
  $("hero").innerHTML = `<div class="intro"><h1>${SITE.title}</h1>
    ${line(SITE.subtitle, "subtitle", "One-sentence summary")}
    <p class="authors">${SITE.authors.map((a) => `<a href="${a.url}">${a.name}</a>`).join(", ")}</p>
    ${line(SITE.affiliation, "affiliation", "Affiliation")}
    <p class="buttons">${SITE.links.map((l) => (l.url ? `<a class="button" href="${l.url}">${l.label}</a>` : `<span class="button empty">${l.label}: coming soon</span>`)).join("")}</p></div>
    ${block(SITE.hero)}`;
  $("sections").innerHTML = sections
    .map((s) => `<section id="${s.id}"><div class="wrap"><h2>${s.title}</h2><div class="blocks">${s.body}</div></div></section>`)
    .join("");
  $("footer").innerHTML = SITE.authors.map((a) => `<a href="${a.url}">${a.name}</a>`).join(", ");

  // Both clips of a pair start together, and play only while on screen.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) =>
      target.querySelectorAll("video").forEach((v) => {
        if (!isIntersecting) return v.pause();
        v.currentTime = 0;
        v.play().catch(() => {});
      })), { threshold: 0.25 });
    document.querySelectorAll(".pair").forEach((p) => seen.observe(p));
  }

  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  root.dataset.theme = saved || root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  $("theme").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  };
}
