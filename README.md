# Learning From Failure

**Learning from Failure: Fine-tuning VLA Policies against Physical Disturbances using Verified, Cause-Attributed
Recovery Data**

Thesis by [Anirudh Parameswaran](https://anirudhparameswaran.github.io/) ·
[Project page](https://anirudhparameswaran.github.io/learning-from-failure/)

## About the project

Vision-language-action (VLA) policies learn robot tasks by imitating clean expert demonstrations. They rarely see the
off-course states that their own mistakes lead to, so they learn little about recovering and fail when conditions
differ from training.

This thesis studies how to turn those failures into useful training data. In simulation, any past moment of a failed
attempt can be restored exactly and replayed differently. For each failure, that makes it possible to ask:

- **When did it become unavoidable?** The *point of no return* is the last moment from which an expert controller can
  still complete the task.
- **Why did it happen?** The *cause* is the smallest single correction at that moment that turns the failure into a
  success. It is verified by replaying the attempt with the correction applied.

Expert recoveries that start just before the point of no return are then used to fine-tune the policy. The central
question is whether this targeted data improves a policy more than the same amount of additional clean demonstrations
or of corrections collected at arbitrary moments.

The work uses a simulated Franka Panda arm on a pick-and-place task.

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
