# Learning From Failure

**Learning from Failure: Fine-tuning VLA Policies against Physical Disturbances using Verified, Cause-Attributed
Recovery Data**

Thesis by [Anirudh Parameswaran](https://anirudhparameswaran.github.io/) ·
[Project page](https://anirudhparameswaran.github.io/learning-from-failure/)

## About the project

**Why it matters.** Vision-language-action (VLA) policies do well on standard benchmarks but break easily: in the
[LIBERO-Plus](https://arxiv.org/abs/2510.13626) study, success fell from 95% to below 30% under modest changes such as a
different camera viewpoint. These policies learn mostly from successful demonstrations, so they never see how to get
back on course after a mistake. Their failed attempts show exactly where they need more data, yet most simulated
data-collection pipelines throw them away.

**Why this approach.** To learn from a failure, you need to know when it could still have been prevented, and have a
correct way out from there. A simulator can restore a moment of a failed attempt and let an expert controller take over
from it, as often as needed. Whether a moment could still be saved is tested, not guessed, and a recovery becomes
training data only if the expert really completes the task.

**Research questions**

1. Do expert recoveries from the last possible moment before a failure improve the policy more than recoveries from
   other moments?
2. Can a model learn to predict when a failure begins and what causes it? (Coming soon.)

**Setup.** A simulated Franka Panda arm in Isaac Lab puts a banana in a box, controlled by
[SmolVLA](https://arxiv.org/abs/2506.01844). The policy is trained on simple layouts and fails on harder ones: an
obstacle, unseen object angles, a narrow box, and all of them combined. The expert then finishes the failed attempts from
the start, from random moments, or from the last recoverable moment, and the policy is fine-tuned on each set of
recoveries.

[Watch the demo clips](https://anirudhparameswaran.github.io/learning-from-failure/#demo)

## Results

Coming soon.

## Affiliation

This thesis was created as part of the “Zentrum für angewandte Künstliche Intelligenz Duisburg (ZaKI.D)” project.
ZaKI.D is funded under the 5-Site Program by the Federal Ministry for Economic Affairs and Energy (BMWi) and the
Ministry of Economic Affairs, Industry, Climate Protection, and Energy of the State of North Rhine-Westphalia (MWIKE
NRW) (funding number 11-09862).

<p>
  <img src="assets/media/logos/bmwe.png" height="150" alt="Gefördert durch: Bundesministerium für Wirtschaft und Energie, aufgrund eines Beschlusses des Deutschen Bundestages">
  &nbsp;&nbsp;
  <img src="assets/media/logos/5-standorte-programm.jpg" height="70" alt="5-StandorteProgramm">
  &nbsp;&nbsp;
  <img src="assets/media/logos/landesregierung-nrw.png" height="100" alt="Die Landesregierung Nordrhein-Westfalen">
</p>

## License

© 2026 Anirudh Parameswaran. All rights reserved. No open-source or open-content license has been granted yet.

The logos belong to their respective owners and are not covered by any license for this repository.
