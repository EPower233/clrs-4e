# Solution to Exercise 15.3-4

Source pages 227–228 · [中文](../zh/clrs-sup-3-s-15-3-4.md) · [目录](../目录.md)

[Question](clrs-15-3.md#b65)

<a id="b0"></a>

The proof is by induction on the number of merge operations that created the tree. Note that the proof does not rely on the merge operations being performed in the order given by the `HUFFMAN` procedure, just that the full binary tree can be constructed by merge operations. For a tree T, let I(T) denote the set of internal nodes of T and C(T) denote the set of leaves of T. Then, the goal is to prove that $B(T)=\sum_{x\in I(T)}x.\mathit{freq}$, where B(T) is defined as $\sum_{c\in C(T)}c.\mathit{freq}\cdot d_{T}(c)$.

<a id="b1"></a>

The basis is a tree T with one internal node z. The children of this node are leaves, say l and r, with frequencies l.freq and r.freq and depth 1 in T. We have

<a id="b2"></a><a id="b3"></a><a id="b4"></a><a id="b5"></a>

$$
\begin{aligned}\sum_{x\in I(T)}x.\mathit{freq}&=z.\mathit{freq}\\&=l.\mathit{freq}+r.\mathit{freq}\\&= (l.\mathrm{freq} \cdot  d_{T}(l)) + (r.\mathrm{freq} \cdot  d_{T}(r))\\&=\sum_{c\in C(T)}c.\mathit{freq}\cdot d_{T}(c)\\&= B(T).\end{aligned}
$$

<a id="b6"></a>

Now consider a tree T with left and right subtrees L and R, respectively. The inductive hypothesis holds for both L and R: $B(L)=\sum_{x\in I(L)}x.\mathit{freq}$ and B(R) = $\sum_{x\in I(R)}x.\mathit{freq}$. Let T have root z, so that $z.\mathit{freq}=\sum_{c\in C(T)}c.\mathit{freq}$. Then, we have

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

$$
=\sum_{x\in I(L)}x.\mathit{freq}+\sum_{x\in I(R)}x.\mathit{freq}+z.\mathit{freq}
$$

(by the inductive hypothesis)

<a id="b12"></a>

$$
=\sum_{x\in I(T)}x.\mathit{freq}.
$$
