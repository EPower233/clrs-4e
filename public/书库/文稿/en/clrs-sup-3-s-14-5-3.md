# Solution to Exercise 14.5-3

Source page 191 · [中文](../zh/clrs-sup-3-s-14-5-3.md) · [目录](../目录.md)

[Question](clrs-14-5.md#b48)

<a id="b0"></a>

Computing w(i, j) directly in line 9 would not change the running time at all. The innermost <strong>for</strong> loop of lines 10–14 already runs from i to j, so that changing line 9 into <strong>for</strong> loops running from i to j and from i − 1 to j would not change the asymptotic running time of `OPTIMAL-BST`.
