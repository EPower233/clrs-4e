# 练习 13.2-5 解答

原版第 309–310 页 · [English](../en/clrs-sup-2-s-13-2-5.md) · [目录](../目录.md)

[原题](clrs-13-2.md#b13)

<a id="b0"></a>

设 T<sub>1</sub> 和 T<sub>2</sub> 各自都包含结点 x 和 y。在 T<sub>1</sub> 中，x 是根，y 是其右孩子。在 T<sub>2</sub> 中，y 是根，x 是其左孩子。虽然对 x 做一次左旋可以把 T<sub>1</sub> 变成 T<sub>2</sub>，但无法对 T<sub>1</sub> 做任何右旋。

<a id="b1"></a>

下面说明，如果仅用右旋就能把 T<sub>1</sub> 变成 T<sub>2</sub>，那么调用 O(n<sup>2</sup>) 次 `RIGHT-ROTATE` 就足够了。设 r 为 T<sub>2</sub> 的根。至多调用 n − 1 次 `RIGHT-ROTATE`，将 T<sub>1</sub> 变成以 r 为根的树。现在根 r 有两棵子树。递归调用 `RIGHT-ROTATE`，将它们分别变为 T<sub>2</sub> 的根的两棵对应子树。

<a id="b2"></a>

要说明调用 `RIGHT-ROTATE` 的总次数为 O(n<sup>2</sup>)，设 R(n) 为调用 `RIGHT-ROTATE` 的次数。经过至多 n − 1 次调用将 r 移到根的位置后，设 r 的左子树有 k 个结点，r 的右子树有 n − k − 1 个结点，其中 k &lt; n。得到递归式

<a id="b3"></a>

$$
R(n) \le  R(k) + R(n - k - 1) + (n - 1).
$$

<a id="b4"></a>

为了证明 R(n) = O(n<sup>2</sup>)，我们用代入法证明 R(n) ≤ n<sup>2</sup>。有

<a id="b5"></a>

$$
\begin{aligned}R(n)&\le R(k)+R(n-k-1)+(n-1)\\ &\le k^2+(n-k-1)^2+(n-1)\\ &=k^2+(n^2-2kn-2n+k^2+k+1)+(n-1)\\ &=n^2-2kn-2n+2k^2+k+n-1,\end{aligned}
$$

> 校注　展开 (n − k − 1)² 时，一次项应为 2k，常数项 1 与后面的 −1 抵消。第二行可化为 n² − n − 2k(n − k − 1)，在 0 ≤ k ≤ n − 1 时至多为 n²。

<a id="b6"></a>

当 −2kn − 2n + 2k<sup>2</sup> + k + n − 1 ≤ 0，或等价地当 2k<sup>2</sup> + k ≤ 2kn + n + 1 时，这个式子小于或等于 n<sup>2</sup>。由于 k &lt; n，有 2k<sup>2</sup> &lt; 2kn，所以所需条件成立。
