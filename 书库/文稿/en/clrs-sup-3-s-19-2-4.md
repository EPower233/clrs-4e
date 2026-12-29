# Solution to Exercise 19.2-4

Source page 265 · [中文](../zh/clrs-sup-3-s-19-2-4.md) · [目录](../目录.md)

[Question](clrs-19-2.md#b22)

<a id="b0"></a>

The first argument in each of the `UNION` operations in [Figure 19.3](clrs-19-2.md#b7) is a singleton set, so that each of the n − 1 `UNION` operations takes constant time. Since each of the n `MAKE-SET` operations also takes constant time, the total running time of the entire sequence is Θ(n).
