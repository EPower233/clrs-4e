# Solution to Exercise 6.2-2

Source page 139 · [中文](../zh/clrs-sup-2-s-6-2-2.md) · [目录](../目录.md)

[Question](clrs-6-2.md#b10)

<a id="b0"></a>

The greatest imbalance occurs when the left subtree of the root is a full binary tree with k levels and the right subtree of the root is a full binary tree with k − 1 levels. The left subtree then contains 2<sup>k</sup> − 1 nodes, and the right subtree contains 2<sup>k −1</sup> − 1 nodes. With the root, the total number of nodes is n = (2<sup>k</sup> − 1) +(2<sup>k −1</sup> − 1) + 1 = 2<sup>k</sup> + 2<sup>k −1</sup> − 1. Therefore, the ratio of nodes in the left subtree to the total number of nodes is

<a id="b1"></a>

$$
\frac{2^k-1}{2^k+2^{k-1}-1}=\frac{2\cdot2^{k-1}-1}{3\cdot2^{k-1}-1}
$$

<a id="b2"></a>

$$
<\frac{2\cdot2^{k-1}}{3\cdot2^{k-1}}
$$

(the numerator is smaller than the denominator)

<a id="b3"></a>

$$
= \frac{2}{3}.
$$

<a id="b4"></a>

The smallest constant α such that each subtree has at most αn nodes is 3/5, and it occurs in a heap with 5 nodes. As long as α is a constant strictly less than 1, the recurrence T(n) ≤ T(αn) + Θ(1) has the same solution of O(lg n).

> 校注　原页给出的 3/5 只对应 5 个结点的情形。例如有 11 个结点时，左子树有 7 个结点，7/11 已大于 3/5。上式中的比例随 k 增大从下方趋近 2/3，故最小的统一上界是 2/3。
