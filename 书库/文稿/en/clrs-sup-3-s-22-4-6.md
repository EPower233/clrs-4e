# Solution to Exercise 22.4-6

Source page 328 · [中文](../zh/clrs-sup-3-s-22-4-6.md) · [目录](../目录.md)

[Question](clrs-22-4.md#b51)

<a id="b0"></a>

For each equality constraint x<sub>j</sub> − x<sub>i</sub> = b<sub>k</sub>, add two difference constraints:

<a id="b1"></a>

$$
\begin{aligned}x_{j}-x_{i}&\le b_{k},\\x_{i}-x_{j}&\le-b_{k}.\end{aligned}
$$

<a id="b2"></a>

The latter difference constraint is equivalent to x<sub>j</sub> − x<sub>i</sub> ≥ b<sub>k</sub>.
