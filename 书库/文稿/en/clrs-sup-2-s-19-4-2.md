# Solution to Exercise 19.4-2

Source pages 477–478 · [中文](../zh/clrs-sup-2-s-19-4-2.md) · [目录](../目录.md)

[Question](clrs-19-4.md#b120)

<a id="b0"></a>

Define x.size to be the number of nodes in the tree rooted at node x, including x itself.

<a id="b1"></a>

#### Claim

<a id="b2"></a>

For all tree roots x, we have x.size ≥ 2<sup>x.rank</sup>.

<a id="b3"></a>

<strong><em>Proof of claim</em></strong> The proof is by induction on the number of `LINK` operations, since `FIND-SET` operations do not change ranks or tree sizes. The basis is before the first `LINK`, when x.size = 1 and x.rank = 0 for each node x.

<a id="b4"></a>

Now assume that the claim holds before performing the operation `LINK`(x, y). Let <em>rank</em> and rank′ denote ranks before and after the `LINK`, respectively. Define <em>size</em> and size′ similarly.

<a id="b5"></a>

If x.rank ≠ y.rank, assume without loss of generality that x.rank &lt; y.rank. Because y is the root of the tree formed by the `LINK`, we have

<a id="b6"></a>

$$
y.\mathrm{size}' = x.\mathrm{size} + y.\mathrm{size}
$$

<a id="b7"></a>

$$
\begin{aligned}&\ge2^{x.\mathit{rank}}+2^{y.\mathit{rank}}\\&\ge2^{y.\mathit{rank}}\\&=2^{y.\mathit{rank}^{\prime}}.\end{aligned}
$$

<a id="b8"></a>

No ranks or sizes change for any nodes other than y.

<a id="b9"></a>

If x.rank = y.rank, then again y becomes the root of the new tree, and

<a id="b10"></a>

$$
y.\mathrm{size}' = x.\mathrm{size} + y.\mathrm{size}
$$

<a id="b11"></a>

$$
\begin{aligned}&\ge2^{x.\mathit{rank}}+2^{y.\mathit{rank}}\\&=2^{y.\mathit{rank}+1}\end{aligned}
$$

<a id="b12"></a>

= 2<sup>y.rank</sup>′. (claim) ∎

<a id="b13"></a>

#### Claim

<a id="b14"></a>

For any integer r ≥ 0, there are at most n/2<sup>r</sup> nodes of rank r.

<a id="b15"></a>

<strong><em>Proof of claim</em></strong> Fix a particular value of r. Suppose that upon assigning a rank r to a node x in either `MAKE-SET` or `LINK`, each node in the tree rooted at x gets the label x attached to it. By the previous claim, at least 2<sup>r</sup> nodes are labeled each time. Suppose that the root of the tree containing node x changes. [Lemma 19.4](clrs-19-4.md#b28) assures us that the rank of the new root (or of any proper ancestor of x) is at least r + 1. Since labels are assigned only when a root is assigned rank r (the fixed value), no node is this new tree will ever again be labeled. Thus, each node is labeled at most once, when its root is first assigned rank r. Since there are n nodes altogether, there are at most n labeled nodes, with at least 2<sup>r</sup> labels assigned for each node of rank r. If there were more than n/2<sup>r</sup> nodes of rank r, then more than 2<sup>r</sup> ⋅ (n/2<sup>r</sup>) = n nodes would be labeled by a node of rank r, a contradiction. Therefore, at most n/2<sup>r</sup> nodes are ever assigned rank r. (claim) ∎

<a id="b16"></a>

#### Claim

<a id="b17"></a>

Every node has rank at most ⌊lg n⌋.

<a id="b18"></a>

<strong><em>Proof of claim</em></strong> Let r &gt; lg n. Then by the previous claim, there are at most n/2<sup>r</sup> &lt; 1 nodes of rank r. Since ranks are natural numbers, the claim follows. ∎ (claim)
