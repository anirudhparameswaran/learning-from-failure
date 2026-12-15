/* All page content lives here; app.js renders it. Block types and their fields: BLOCKS in app.js.
   An empty block shows as a dashed slot while `draft` is true, and is hidden when it is false. */
const clip = (name) => ({ policy: `assets/media/demo/${name}-policy`, expert: `assets/media/demo/${name}-expert` }); // .mp4 + .jpg

const SITE = {
  draft: false,
  title: "Learning From Failure",
  subtitle: "Fine-tuning VLA Policies against Physical Disturbances using Verified, Cause-Attributed Recovery Data",
  authors: [{ name: "Anirudh Parameswaran", url: "https://anirudhparameswaran.github.io/" }],
  affiliation: 'Thesis within the <a href="#affiliation">ZaKI.D</a> project',
  links: [ // a link without a url shows as "coming soon"
    { label: "Watch the demo", url: "#demo" },
    { label: "Thesis", url: "" },
    { label: "Code", url: "" },
  ],
  hero: { type: "pair", ...clip("obstacle"), caption: "Same scene, two attempts. The policy hits the blue cylinder; the expert lifts the banana over it. Simulation, 2× speed." },

  sections: [
    { id: "overview", title: "Overview", blocks: [
      { type: "text", html: `<p>Vision-language-action (VLA) policies learn robot tasks by imitating clean expert
        demonstrations. They rarely see the off-course states that their own mistakes lead to, so they learn little
        about recovering from them.</p>
        <p>In simulation, a failed attempt can be rewound to any saved moment and handed to an expert controller. This
        thesis uses that to turn a policy’s own failures into new training data, and asks which moment is the right one
        to start from.</p>` },
      { type: "quote", text: "When should an expert step in to teach a robot from its mistakes?" },
    ] },
    { id: "method", title: "How it works", blocks: [
      { type: "steps", items: [
        { title: "Fail", html: "A policy trained on easy scenes is run on harder ones, and its failures are saved." },
        { title: "Rewind", html: "The simulator restores earlier moments of each failed attempt." },
        { title: "Find the point of no return", html: "The expert is tested from these moments to find the last one before the failure from which it still reliably succeeds." },
        { title: "Take over", html: "The expert finishes the task from a chosen moment, and the recovery is recorded." },
        { title: "Retrain", html: "The policy is fine-tuned on the recoveries. Different takeover moments are compared." },
      ] },
      { type: "text", html: "<p><strong>Why did it fail?</strong> Attributing each failure to a verified cause: coming soon.</p>" },
    ] },
    { id: "demo", title: "Demo", blocks: [
      { type: "text", html: "<p>The task: put the banana in the box. In each pair, the policy and the expert start from the same layout. All clips are simulated and shown at 2× speed.</p>" },
      { type: "pair", title: "Unseen angle", ...clip("unseen-angle"), caption: "The banana lies at an angle the policy was not trained on. It stops short and never grasps it." },
      { type: "pair", title: "Narrow box", ...clip("narrow-box"), caption: "The box is narrower than in training. The policy drops the banana beside it." },
      { type: "pair", title: "Everything combined", ...clip("combined"), caption: "An obstacle, a new angle and a narrow box. The policy gets the banana to the box but leaves it on the rim." },
    ] },
    { id: "results", title: "Results", blocks: [
      { type: "text", html: "<p>Coming soon.</p>" },
    ] },
    { id: "citation", title: "Citation", blocks: [
      { type: "text", html: "<p>Coming soon.</p>" },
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
