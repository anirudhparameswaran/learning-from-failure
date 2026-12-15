/* All page content lives here; app.js renders it. Block types and their fields: README.md.
   An empty block shows as a dashed slot while `draft` is true, and is hidden when it is false. */
const SITE = {
  draft: true,
  title: "Counterfactual failure analysis", // working title
  subtitle: "",
  authors: [{ name: "Anirudh Parameswaran", url: "https://anirudhparameswaran.github.io/" }],
  affiliation: "",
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
  ],
};
