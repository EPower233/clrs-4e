# 练习 15.3-1 解答

原版第 226 页 · [English](../en/clrs-sup-3-s-15-3-1.md) · [目录](../目录.md)

[原题](clrs-15-3.md#b60)

<a id="b0"></a>

已知按从小到大排列的两个最低频率满足 x.freq ≤ y.freq，且 a.freq ≤ b.freq。现在，

<a id="b1"></a>

$$
b.\mathrm{freq} = x.\mathrm{freq}
$$

<a id="b2"></a>

$$
⇒ a.\mathrm{freq} \le  x.\mathrm{freq}
$$

<a id="b3"></a>

$$
\Rightarrow a.\mathit{freq}=x.\mathit{freq}
$$

（因为 x.freq 是最低频率），

<a id="b4"></a>

又因为 y.freq ≤ b.freq，

<a id="b5"></a>

$$
b.\mathrm{freq} = x.\mathrm{freq}
$$

<a id="b6"></a>

$$
⇒ y.\mathrm{freq} \le  x.\mathrm{freq}
$$

<a id="b7"></a>

$$
\Rightarrow y.\mathit{freq}=x.\mathit{freq}
$$

（因为 x.freq 是最低频率）。

<a id="b8"></a>

因此，若假设 x.freq = b.freq，则 a.freq、b.freq 和 y.freq 各自都等于 x.freq，从而 a.freq = b.freq = x.freq = y.freq。
