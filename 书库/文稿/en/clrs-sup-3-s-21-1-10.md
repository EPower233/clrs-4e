# Solution to Exercise 21.1-10

Source page 308 · [中文](../zh/clrs-sup-3-s-21-1-10.md) · [目录](../目录.md)

[Question](clrs-21-1.md#b41)

<a id="b0"></a>

Let $w(T)=\sum_{(x,y)\in T}w(x,y)$. We have w′(T) = w(T) − k. Consider any other spanning tree T′, so that w(T) ≤ w(T′).

<a id="b1"></a>

If $(x,y)\notin T^{\prime}$, then w′(T′) = w(T′) ≥ w(T) &gt; w′(T).

<a id="b2"></a>

If (x, y) ∈ T′, then w′(T′) = w(T′) − k ≥ w(T) − k = w′(T).

<a id="b3"></a>

Either way, w′(T) ≤ w′(T′), and so T is a minimum spanning tree for weight function w′.
