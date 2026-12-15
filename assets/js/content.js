/* All page content lives here; app.js renders it. Block types and their fields: BLOCKS in app.js.
   An empty block shows as a dashed slot while `draft` is true, and is hidden when it is false. */
const clip = (name) => ({ policy: `assets/media/demo/${name}-policy`, expert: `assets/media/demo/${name}-expert` }); // .mp4 + .jpg
const cite = (name, arxiv) => `<a href="https://arxiv.org/abs/${arxiv}">${name}</a>`;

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
      { type: "text", html: `<p>Robot policies that work well in familiar scenes often fail when the scene changes a
        little. Those failed attempts show exactly where a policy needs more training, yet most simulated
        data-collection pipelines throw them away.</p>
        <p>This thesis puts them to use. In simulation, a failed attempt can be rewound to an earlier moment and handed
        to an expert controller that finishes the task. The result is new training data from the situations the policy
        could not handle, and each recovery is checked by actually running it. The open question is which moment to
        rewind to.</p>` },
      { type: "quote", text: "When should an expert step in to teach a robot from its mistakes?" },
    ] },
    { id: "motivation", title: "Why it matters", nav: "Motivation", blocks: [
      { type: "text", html: `<h3>Good benchmark scores hide fragile policies</h3>
        <p>Vision-language-action (VLA) models turn camera images and an instruction such as “put the banana in the
        box” into robot actions. They do well on standard benchmarks, but a small change can break them: in the
        ${cite("LIBERO-Plus", "2510.13626")} study, success fell from 95% to below 30% under modest changes such as a
        different camera viewpoint or robot starting position.</p>
        <h3>Successful demonstrations leave a gap</h3>
        <p>These policies learn by imitating demonstrations, usually only successful ones. Once a small mistake takes
        the robot somewhere the demonstrations never went, nothing in its training shows how to get back, and the errors
        add up.</p>
        <h3>The missing data is being thrown away</h3>
        <p>A policy fails in the situations its training did not cover, so its failures point to the data it lacks.
        More demonstrations of what it already does well do not. A failure alone is not a lesson, though: the policy
        also has to see what it should have done instead.</p>` },
    ] },
    { id: "approach", title: "Why this approach", nav: "Approach", blocks: [
      { type: "text", html: `<p>To learn from a failure, you need to know when it could still have been prevented, and
        have a correct way out from there. On a real robot, the same moment cannot be replayed exactly. A simulator can
        do it as often as needed.</p>` },
      { type: "steps", items: [
        { title: "Rewind instead of guess", html: "The simulator restores a saved moment of the failed attempt. Whether it could still be saved is tested, not estimated from the video." },
        { title: "An expert that can start anywhere", html: "The expert reads exact object positions from the simulator and works out which step of the task it is in, so it can take over in the middle of an attempt." },
        { title: "Recoveries that are verified", html: "A recovery becomes training data only if the expert really completes the task from that moment." },
      ] },
      { type: "text", html: `<h3>Research questions</h3>
        <ol>
          <li>Do expert recoveries from the last possible moment before a failure improve the policy more than
          recoveries from other moments?</li>
          <li>Can a model learn to predict when a failure begins and what causes it?</li>
        </ol>
        <p>The first question matters because the moment decides what the policy gets to see. A takeover at the start
        shows the whole task done correctly. A takeover at the last moment shows how to
        rescue an attempt that is going wrong.</p>` },
      { type: "text", html: "<h3>How it relates to earlier work</h3>" },
      { type: "table", head: ["Work", "What it does", "What this thesis does differently"], rows: [
        [`${cite("DAgger", "1011.0686")}, ${cite("HG-DAgger", "1810.02890")}`, "An expert corrects the policy while it is being trained, so that small errors do not add up.", "Goes back to saved failures and tests several takeover moments for the same failure."],
        [cite("MimicGen", "2310.17596"), "Turns a few human demonstrations into many by adapting them to new scenes.", "Starts from the policy’s own failures, so the new data targets its weak spots."],
        [`${cite("REFLECT", "2306.15724")}, ${cite("RACER", "2409.14674")}, ${cite("SAFE", "2506.09937")}`, "Explain, correct or detect failures with learned models.", "Takes the start and the type of each failure from the simulator."],
        [`${cite("Kintsugi-VLA", "2609.31048")} (closest)`, "Also restores failed attempts in simulation and measures from where an expert can still recover.", "Uses an expert with explicit task phases instead of a learned one, and compares takeovers from the start, from random moments and from the last recoverable moment."],
      ] },
    ] },
    { id: "method", title: "How it works", nav: "Method", blocks: [
      { type: "text", html: `<p>The task is to pick up a banana and place it in a box, with a simulated Franka Panda arm
        in Isaac Lab. The policy is ${cite("SmolVLA", "2506.01844")}, a compact open VLA model. The task is simple to
        state but offers many ways to fail: the grasp, the path and the placement all have to be right.</p>` },
      { type: "figure", src: "assets/media/pipeline.webp", alt: "Pipeline in three rows. An expert demonstrates on the baseline layout and a nominal policy is fine-tuned on that data. The nominal policy runs on perturbed layouts, giving a failure dataset. Failure states are restored and the expert branches off from them, giving onset and cause labels and recovery data, which is used to fine-tune a robust policy." },
      { type: "steps", items: [
        { title: "Train a nominal policy", html: "The expert demonstrates the task on simple baseline layouts, and the policy is fine-tuned on those demonstrations." },
        { title: "Collect its failures", html: "The policy runs on harder layouts it was not trained on, and its failed attempts are saved." },
        { title: "Find the last way out", html: "The expert takes over at earlier and earlier moments, five times each. The last moment before the failure from which it succeeds at least four times is the last recoverable moment, t*." },
        { title: "Recover and retrain", html: "The expert finishes the failed attempts from the start (t=0), from a random moment before t* (uniform), or from t* itself. The policy is fine-tuned on each set of recoveries, and the resulting policies are compared." },
      ] },
      { type: "text", html: `<h3>Layouts that provoke failures</h3>
        <p>Three of the hard layouts each target one type of failure. The fourth combines them.</p>` },
      { type: "table", head: ["Layout", "Object positions", "Object angles", "Box", "Obstacle", "Targeted failure"], rows: [
        ["Baseline (training)", "Either side of the table", "Small", "Normal", "None", "–"],
        ["Obstacle", "Anywhere within reach", "As in training", "Normal", "Cylinder", "Collision"],
        ["Narrow box", "Anywhere within reach", "As in training", "Narrow", "None", "Banana left on the rim"],
        ["Unseen angle", "Anywhere within reach", "Outside the training range", "Normal", "None", "Missed grasp"],
        ["Everything combined", "Anywhere within reach", "Any", "Narrow", "Cylinder", "All of the above"],
      ] },
      { type: "text", html: `<h3>Why did it fail?</h3>
        <p>The simulator knows the exact position of every object and records contact with the obstacle. The first thing
        to go wrong can therefore be read off directly: a failed grasp, a collision or a dropped banana. Training a
        model to predict the start and the cause of a failure: coming soon.</p>` },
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
