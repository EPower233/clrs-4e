# 练习 15.3-4 解答

原版第 227–228 页 · [English](../en/clrs-sup-3-s-15-3-4.md) · [目录](../目录.md)

<a id="b0"></a>

对构造这棵树所做的合并操作次数用归纳法证明。注意，该证明不依赖于按照 `HUFFMAN` 过程给出的顺序执行合并操作，只要求这棵严格二叉树可以通过合并操作构造出来。对于树 T，用 I(T) 表示 T 的内部结点集合，用 C(T) 表示 T 的叶结点集合。于是，目标是证明 $B(T)=\sum_{x\in I(T)}x.\mathit{freq}$，其中 B(T) 定义为 $\sum_{c\in C(T)}c.\mathit{freq}\cdot d_{T}(c)$。

<a id="b1"></a>

基本情况是一棵只有一个内部结点 z 的树 T。该结点的两个孩子都是叶结点，记为 l 和 r，其频率分别为 l.freq 和 r.freq，在 T 中的深度均为 1。于是有

<a id="b2"></a>

$$
\begin{aligned}\sum_{x\in I(T)}x.\mathit{freq}&=z.\mathit{freq}\\&=l.\mathit{freq}+r.\mathit{freq}\end{aligned}
$$

<a id="b3"></a>

$$
= (l.\mathrm{freq} \cdot  d_{T}(l)) + (r.\mathrm{freq} \cdot  d_{T}(r))
$$

<a id="b4"></a>

$$
=\sum_{c\in C(T)}c.\mathit{freq}\cdot d_{T}(c)
$$

<a id="b5"></a>

$$
= B(T).
$$

<a id="b6"></a>

现在考虑一棵树 T，其左右子树分别为 L 和 R。归纳假设对 L 和 R 均成立，即 $B(L)=\sum_{x\in I(L)}x.\mathit{freq}$ 且 B(R) = $\sum_{x\in I(R)}x.\mathit{freq}$。设 T 的根为 z，于是 $z.\mathit{freq}=\sum_{c\in C(T)}c.\mathit{freq}$。那么有

<a id="b7"></a>

$$
B(T)=\sum_{c\in C(L)}c.\mathit{freq}\cdot d_{T}(c)+\sum_{c\in C(R)}c.\mathit{freq}\cdot d_{T}(c)
$$

<a id="b8"></a>

$$
\displaystyle =\sum_{c\in C(L)}c.\mathit{freq}\cdot(d_{L}(c)+1)+\sum_{c\in C(R)}c.\mathit{freq}\cdot(d_{R}(c)+1)
$$

<a id="b9"></a>

$$
\displaystyle =\sum_{c\in C(L)}c.\mathit{freq}\cdot d_{L}(c)+\sum_{c\in C(R)}c.\mathit{freq}\cdot d_{R}(c)+\sum_{c\in C(L)}c.\mathit{freq}+\sum_{c\in C(R)}c.\mathit{freq}
$$

<a id="b10"></a>

$$
=B(L)+B(R)+\sum_{c\in C(T)}c.\mathit{freq}
$$

<a id="b11"></a>

$\displaystyle =\sum_{x\in I(L)}x.\mathit{freq}+\sum_{x\in I(R)}x.\mathit{freq}+z.\mathit{freq}$（由归纳假设）

<a id="b12"></a>

$$
=\sum_{x\in I(T)}x.\mathit{freq}.
$$
