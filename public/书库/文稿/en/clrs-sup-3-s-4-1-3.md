# Solution to Exercise 4.1-3

Source page 34 · [中文](../zh/clrs-sup-3-s-4-1-3.md) · [目录](../目录.md)

[Question](clrs-4-1.md#b34)

<a id="b0"></a>

The recurrence becomes T(n) = 8T(n/2) + Θ(n<sup>2</sup>). You can use the master method in [Section 4.5](clrs-4-5.md) to show that the solution is T(n) = Θ(n<sup>3</sup>).
