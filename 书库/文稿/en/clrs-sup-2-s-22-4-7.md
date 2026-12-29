# Solution to Exercise 22.4-7

Source page 569 · [中文](../zh/clrs-sup-2-s-22-4-7.md) · [目录](../目录.md)

[Question](clrs-22-4.md#b52)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Observe that after the first pass, all d values are at most 0, and that relaxing edges (v<sub>0</sub>, v<sub>i</sub>) will never again change a d value. Therefore, we can eliminate v<sub>0</sub> by running the Bellman-Ford algorithm on the constraint graph without the v<sub>0</sub> vertex but initializing all shortest path estimates to 0 instead of ∞.
