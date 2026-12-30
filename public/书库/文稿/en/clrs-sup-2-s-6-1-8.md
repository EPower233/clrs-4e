# Solution to Exercise 6.1-8

Source page 138 · [中文](../zh/clrs-sup-2-s-6-1-8.md) · [目录](../目录.md)

[Question](clrs-6-1.md#b26)

<a id="b0"></a>

To show that the leaves of an n-element heap stored in the array representation are indexed by ⌊n/2⌋ + 1, ⌊n/2⌋ + 2, …, n, it suffices to show that node ⌊n/2⌋ is not a leaf and that node ⌊n/2⌋ + 1 is a leaf.

<a id="b1"></a>

To show that node ⌊n/2⌋ is not leaf, we just need to show that it has a left child, i.e., that the index of its left child is at most n. The left child has index

<a id="b2"></a>

$$
2\left\lfloor\frac n2\right\rfloor\le 2\left(\frac n2\right)=n.
$$

<a id="b3"></a>

To show that node ⌊n/2⌋ + 1 is a leaf, we need to show that it has no left child, i.e., that the index of the node that would be its left child is greater than n. The index of the would-be left child is 2(⌊n/2⌋ + 1) &gt; 2((n/2 − 1) + 1) = n.

<a id="b4"></a>

Thus, the leaves are indexed by ⌊n/2⌋ + 1, ⌊n/2⌋ + 2, …, n.
