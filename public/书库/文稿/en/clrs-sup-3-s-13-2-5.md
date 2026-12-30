# Solution to Exercise 13.2-5

Source pages 167–168 · [中文](../zh/clrs-sup-3-s-13-2-5.md) · [目录](../目录.md)

[Question](clrs-13-2.md#b13)

<a id="b0"></a>

Let T<sub>1</sub> and T<sub>2</sub> each contain nodes x and y. In T<sub>1</sub>, x is the root and y is its right child. In T<sub>2</sub>, y is the root and x is its left child. Although T<sub>1</sub> can be converted into T<sub>2</sub> by a left rotation on x, no right rotation applies to T<sub>1</sub>.

<a id="b1"></a>

Here is how to see that O(n<sup>2</sup>) calls of `RIGHT-ROTATE` suffice to right-convert T<sub>1</sub> into T<sub>2</sub> if it is at all possible to do so. Let r be the root of T<sub>2</sub>. With at most n − 1 calls of `RIGHT-ROTATE`, transform T<sub>1</sub> to have r as the root. Root r now has two subtrees. Recursively call `RIGHT-ROTATE` to transform each of these subtrees into the subtrees of T<sub>2</sub>’s root.

<a id="b2"></a>

To see that the total number of calls of `RIGHT-ROTATE` is O(n<sup>2</sup>), let R(n) be the number of calls of `RIGHT-ROTATE`. After at most n − 1 calls to get r into the root position, let the left subtree of r contain k nodes and the right subtree of r contain n − k − 1 nodes, where k &lt; n. We get the recurrence

<a id="b3"></a>

$$
R(n) \le  R(k) + R(n - k - 1) + (n - 1).
$$

<a id="b4"></a>

To show that R(n) = O(n<sup>2</sup>), we show by substitution that R(n) ≤ n<sup>2</sup>. We have

<a id="b5"></a>

$$
\begin{aligned}R(n)&\le R(k)+R(n-k-1)+(n-1)\\ &\le k^2+(n-k-1)^2+(n-1)\\ &=k^2+(n^2-2kn-2n+k^2+k+1)+(n-1)\\ &=n^2-2kn-2n+2k^2+k+n-1,\end{aligned}
$$

> 校注　展开 (n − k − 1)² 时，一次项应为 2k，常数项 1 与后面的 −1 抵消。第二行可化为 n² − n − 2k(n − k − 1)，在 0 ≤ k ≤ n − 1 时至多为 n²。

<a id="b6"></a>

which is less than or equal to n<sup>2</sup> if −2kn − 2n + 2k<sup>2</sup> + k + n − 1 ≤ 0, or equivalently, if 2k<sup>2</sup> + k ≤ 2kn + n + 1. Since k &lt; n, we have that 2k<sup>2</sup> &lt; 2kn, and so the required condition holds.
