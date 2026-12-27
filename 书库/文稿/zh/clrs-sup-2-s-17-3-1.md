# 练习 17.3-1 解答

原版第 459 页 · [English](../en/clrs-sup-2-s-17-3-1.md) · [目录](../目录.md)

<a id="b0"></a>

在 `LEFT-ROTATE` 末尾增加以下两行。

<a id="b1"></a>

x.max = max {x.int.high, x.left.max, x.right.max} y.max = max {y.int.high, x.max, y.right.max}
