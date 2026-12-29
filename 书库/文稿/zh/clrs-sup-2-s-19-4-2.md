# 练习 19.4-2 解答

原版第 477–478 页 · [English](../en/clrs-sup-2-s-19-4-2.md) · [目录](../目录.md)

[原题](clrs-19-4.md#b120)

<a id="b0"></a>

定义 x.size 为以结点 x 为根的树中的结点数，包括 x 本身。

<a id="b1"></a>

#### 断言

<a id="b2"></a>

对所有树根 x，都有 x.size ≥ 2<sup>x.rank</sup>。

<a id="b3"></a>

断言的证明　由于 `FIND-SET` 操作既不改变秩也不改变树的大小，我们对 `LINK` 操作的次数使用归纳法。基本情况是第一次 `LINK` 之前，此时对每个结点 x，都有 x.size = 1 且 x.rank = 0。

<a id="b4"></a>

现在假设执行操作 `LINK`(x, y) 之前断言成立。分别用 rank 和 rank′ 表示 `LINK` 前后的秩。类似地定义 size 和 size′。

<a id="b5"></a>

若 x.rank ≠ y.rank，不失一般性，假设 x.rank &lt; y.rank。由于 y 是 `LINK` 所生成的树的根，有

<a id="b6"></a>

$$
y.\mathrm{size}' = x.\mathrm{size} + y.\mathrm{size}
$$

<a id="b7"></a>

$$
\begin{aligned}&\ge2^{x.\mathit{rank}}+2^{y.\mathit{rank}}\\&\ge2^{y.\mathit{rank}}\\&=2^{y.\mathit{rank}^{\prime}}.\end{aligned}
$$

<a id="b8"></a>

除 y 外，其他结点的秩和大小均不变。

<a id="b9"></a>

若 x.rank = y.rank，则 y 同样成为新树的根，且有

<a id="b10"></a>

$$
y.\mathrm{size}' = x.\mathrm{size} + y.\mathrm{size}
$$

<a id="b11"></a>

$$
\begin{aligned}&\ge2^{x.\mathit{rank}}+2^{y.\mathit{rank}}\\&=2^{y.\mathit{rank}+1}\end{aligned}
$$

<a id="b12"></a>

= 2<sup>y.rank</sup>′.（断言证毕）∎

<a id="b13"></a>

#### 断言

<a id="b14"></a>

对任意整数 r ≥ 0，秩为 r 的结点至多有 n/2<sup>r</sup> 个。

<a id="b15"></a>

断言的证明　固定 r 的一个取值。假设每当 `MAKE-SET` 或 `LINK` 赋予一个结点 x 秩 r 时，就给以 x 为根的树中的每个结点都加上标记 x。由上一个断言，每次至少有 2<sup>r</sup> 个结点被标记。假设包含结点 x 的树更换了根。[引理 19.4](clrs-19-4.md#b28) 保证，新根（或 x 的任意真祖先）的秩至少为 r + 1。由于只有根被赋予秩 r（这个固定值）时才会添加标记，这棵新树中的结点此后都不会再被标记。因此，每个结点至多被标记一次，即在其根首次被赋予秩 r 时。由于共有 n 个结点，至多有 n 个结点被标记，而每个秩为 r 的结点至少对应 2<sup>r</sup> 个标记。若秩为 r 的结点超过 n/2<sup>r</sup> 个，则由秩为 r 的结点所标记的结点数将超过 2<sup>r</sup> ⋅ (n/2<sup>r</sup>) = n，产生矛盾。因此，曾被赋予秩 r 的结点至多有 n/2<sup>r</sup> 个。（断言证毕）∎

<a id="b16"></a>

#### 断言

<a id="b17"></a>

每个结点的秩至多为 ⌊lg n⌋。

<a id="b18"></a>

断言的证明　设 r &gt; lg n。由上一个断言，秩为 r 的结点至多有 n/2<sup>r</sup> &lt; 1 个。由于秩是自然数，断言成立。∎（断言证毕）
