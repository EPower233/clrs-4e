# 练习 4.2-3 解答

原版第 82–83 页 · [English](../en/clrs-sup-2-s-4-2-3.md) · [目录](../目录.md)

[原题](clrs-4-2.md#b41)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

如果可以用 k 次乘法将两个 3 × 3 矩阵相乘，那么通过递归地将 n/3 × n/3 矩阵相乘，就能完成两个 n × n 矩阵的乘法，所需时间为

<a id="b2"></a>

$$
T(n)=kT\left(\frac n3\right)+\Theta(n^2).
$$

<a id="b3"></a>

为用主方法求解此递归式，考虑 $n^{\log_{3}k}$ 与 n<sup>2</sup> 的比值：

<a id="b4"></a><a id="b5"></a>

- 若 log<sub>3</sub> k = 2，则适用情形 2，且 T(n) = Θ(n<sup>2</sup> lg n)。此时 k = 9，且 $T(n) = o(n^{\lg 7})$。

<a id="b6"></a>

- 若 log<sub>3</sub> k &lt; 2，则适用情形 3，且 T(n) = Θ(n<sup>2</sup>)。此时 k &lt; 9，且

<a id="b7"></a>

$$
T(n) = o(n^{\lg 7}) .
$$

<a id="b8"></a>

- 若 log<sub>3</sub> k &gt; 2，则适用情形 1，且 $T(n)=\Theta(n^{\log_{3}k})$。此时 k &gt; 9。当 log<sub>3</sub> k &lt; lg 7，即 k &lt; 3<sup>lg7</sup> ≈ 21.85 时，有 T(n) = o(n<sup>lg7</sup>)。满足该条件的最大整数 k 是 21。

<a id="b9"></a><a id="b10"></a>

因此，k = 21，运行时间为 $\Theta(n^{\log_{3}k})=\Theta(n^{\log_{3}21})=O(n^{2.80})$（因为 log<sub>3</sub> 21 ≈ 2.77）。
