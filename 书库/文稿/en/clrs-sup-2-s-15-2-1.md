# Solution to Exercise 15.2-1

Source page 402 · [中文](../zh/clrs-sup-2-s-15-2-1.md) · [目录](../目录.md)

[Question](clrs-15-2.md#b33)

<a id="b0"></a>

To show that the fractional knapsack problem has the greedy-choice property, suppose that some choice is not the greedy choice. Suppose that the greedy choice at that point is item m with value per pound v<sub>m</sub>/w<sub>m</sub>, but that the choice made is p pounds of item q, where v<sub>q</sub>/w<sub>q</sub> &lt; v<sub>m</sub>/w<sub>m</sub>. Let r = min {p, w<sub>m</sub>} be the amount of item m that can replace item q as the choice. The value taken decreases by rv<sub>q</sub>/w<sub>q</sub> and increases by rv<sub>m</sub>/w<sub>m</sub>. Since v<sub>q</sub>/w<sub>q</sub> &lt; v<sub>m</sub>/w<sub>m</sub>, we have that rv<sub>q</sub>/w<sub>q</sub> &lt; rv<sub>m</sub>/w<sub>m</sub> and the overall value increases.
