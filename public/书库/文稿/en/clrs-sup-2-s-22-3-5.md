# Solution to Exercise 22.3-5

Source page 563 · [中文](../zh/clrs-sup-2-s-22-3-5.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b36)

<a id="b0"></a>

1\. Verify that s.d = 0 and s.π = `NIL`.

<a id="b1"></a>

2\. Verify that v.d = v.π.d + w(v.π, v) for all v ≠ s.

<a id="b2"></a>

3\. Verify that v.d = ∞ if and only if v.π = `NIL` for all v ≠ s.

<a id="b3"></a>

4\. If any of the above verification tests fail, declare the output to be incorrect. Otherwise, run one pass of Bellman-Ford, i.e., relax each edge (u, v) ∈ E one time. If any values of v.d change, then declare the output to be incorrect; otherwise, declare the output to be correct.
