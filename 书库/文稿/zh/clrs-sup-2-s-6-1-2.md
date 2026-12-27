# 练习 6.1-2 解答

原版第 137 页 · [English](../en/clrs-sup-2-s-6-1-2.md) · [目录](../目录.md)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

给定一个高度为 h、含 n 个元素的堆，由[练习 6.1-1](clrs-6-1.md#b19) 可知

<a id="b2"></a>

2<sup>h</sup> ≤ n ≤ 2<sup>h+1</sup> − 1 &lt; 2<sup>h+1</sup>.

<a id="b3"></a>

所以 h ≤ lg n &lt; h + 1。由于 h 是整数，因此 h = ⌊lg n⌋（由 ⌊⌋ 的定义）。
