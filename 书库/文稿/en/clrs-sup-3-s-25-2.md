# Solution to Problem 25-2

Source page 378 · [中文](../zh/clrs-sup-3-s-25-2.md) · [目录](../目录.md)

[Question](clrs-25-problems.md#b4)

<a id="b0"></a>

<strong><em>a.</em></strong> Compute δ = min {r.σ: r ∈ R − F<sub>R</sub>}.

<a id="b1"></a>

<strong><em>b.</em></strong> Since δ is subtracted from l.h for all l ∈ F<sub>L</sub>, but r.h remains unchanged for all r ∈ R − F<sub>R</sub>, set r.σ = r.σ − δ for all r ∈ R − F<sub>R</sub>.

<a id="b2"></a>

<strong><em>c.</em></strong> When a vertex l ∈ L is discovered and enters F<sub>L</sub>, it can cause r.σ to decrease. Set r.σ = min {r.σ, l.h + r.h − w(l, r)} for all r ∈ R − F<sub>R</sub>, taking O(n) time per vertex in L. Since each vertex in L is added into F<sub>L</sub> at most once per call of `FIND-AUGMENTING-PATH`, the total time spent updating r.σ values is O(n<sup>2</sup>) per call.

<a id="b3"></a>

<strong><em>d.</em></strong> Because G<sub>M, h</sub> does not need to be explicitly computed, each growth step now takes O(n) time, and O(n<sup>2</sup>) is spent updating updating r.σ values per call as vertices are added into L, each call of `FIND-AUGMENTING-PATH` takes O(n<sup>2</sup>) time. Since there are at most n calls of `FIND-AUGMENTING-PATH`, the `HUNGARIAN` procedure can be implemented to run in O(n<sup>3</sup>) time.
