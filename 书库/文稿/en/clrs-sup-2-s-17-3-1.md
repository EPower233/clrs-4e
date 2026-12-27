# Solution to Exercise 17.3-1

原版第 459 页 · [中文](../zh/clrs-sup-2-s-17-3-1.md) · [目录](../目录.md)

<a id="b0"></a>

To the end of `LEFT-ROTATE`, add the following two lines:

<a id="b1"></a>

x.max = max {x.int.high, x.left.max, x.right.max} y.max = max {y.int.high, x.max, y.right.max}
