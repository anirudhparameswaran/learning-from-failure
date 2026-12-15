/* All page content lives here; app.js renders it. Block types and their fields: BLOCKS in app.js.
   An empty block shows as a dashed slot while `draft` is true, and is hidden when it is false. */
const SITE = {
  draft: true,
  title: "Learning From Failure",
  subtitle: "Fine-tuning VLA Policies against Physical Disturbances using Verified, Cause-Attributed Recovery Data",
  authors: [{ name: "Anirudh Parameswaran", url: "https://anirudhparameswaran.github.io/" }],
  affiliation: 'Thesis within the <a href="#affiliation">ZaKI.D</a> project',
  links: [ // a link without a url shows only in draft
    { label: "Paper", url: "" },
    { label: "Code", url: "" },
    { label: "Video", url: "" },
  ],
  hero: { type: "video", src: "", caption: "" },

  sections: [
    { id: "overview", title: "Overview", blocks: [
      { type: "text", html: "" },
      { type: "stats", items: [] },
    ] },
    { id: "method", title: "Method", blocks: [
      { type: "text", html: "" },
      { type: "steps", items: [] },
    ] },
    { id: "results", title: "Results", blocks: [
      { type: "text", html: "" },
      { type: "gallery", items: [] },
      { type: "table", head: [], rows: [], caption: "" },
    ] },
    { id: "demo", title: "Demo", blocks: [
      { type: "video", src: "", caption: "" },
    ] },
    { id: "citation", title: "Citation", blocks: [
      { type: "code", text: "" },
    ] },
    { id: "affiliation", title: "Affiliation", blocks: [
      { type: "text", html: `<p>This thesis was created as part of the “Zentrum für angewandte Künstliche Intelligenz
        Duisburg (ZaKI.D)” project. ZaKI.D is funded under the 5-Site Program by the Federal Ministry for Economic
        Affairs and Energy (BMWi) and the Ministry of Economic Affairs, Industry, Climate Protection, and Energy of
        the State of North Rhine-Westphalia (MWIKE NRW) (funding number 11-09862).</p>` },
      { type: "logos", items: [
        { src: "assets/media/logos/bmwe.png", alt: "Gefördert durch: Bundesministerium für Wirtschaft und Energie, aufgrund eines Beschlusses des Deutschen Bundestages" },
        { src: "assets/media/logos/5-standorte-programm.jpg", alt: "5-StandorteProgramm" },
        { src: "assets/media/logos/landesregierung-nrw.png", alt: "Die Landesregierung Nordrhein-Westfalen" },
      ] },
    ] },
  ],
};
