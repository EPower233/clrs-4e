# 练习 21.1-10 解答

原版第 537 页 · [English](../en/clrs-sup-2-s-21-1-10.md) · [目录](../目录.md)

[原题](clrs-21-1.md#b41)

<a id="b0"></a>

令 $w(T)=\sum_{(x,y)\in T}w(x,y)$。于是有 w′(T) = w(T) − k。考虑任意另一棵生成树 T′，则 w(T) ≤ w(T′)。

<a id="b1"></a>

若 $(x,y)\notin T^{\prime}$，则 w′(T′) = w(T′) ≥ w(T) &gt; w′(T)。

<a id="b2"></a>

若 (x, y) ∈ T′，则 w′(T′) = w(T′) − k ≥ w(T) − k = w′(T)。

<a id="b3"></a>

无论哪种情况，都有 w′(T) ≤ w′(T′)，因此 T 是权重函数 w′ 下的最小生成树。
