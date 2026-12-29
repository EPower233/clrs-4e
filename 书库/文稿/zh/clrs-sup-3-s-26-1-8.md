# 练习 26.1-8 解答

原版第 382–383 页 · [English](../en/clrs-sup-3-s-26-1-8.md) · [目录](../目录.md)

[原题](clrs-26-1.md#b134)

<a id="b0"></a>

照例通过计算 `P-TRANSPOSE` 的串行化版本的运行时间来分析其工作量，即把两个并行 for 循环都替换为普通的 <strong>for</strong> 循环。可以用以下和式计算 `P-TRANSPOSE` 的工作量：

<a id="b1"></a>

$$
\begin{aligned}T_1(n)&=\Theta\left(\sum_{j=2}^n(j-1)\right)\\&=\Theta\left(\sum_{j=1}^{n-1}j\right)\\&=\Theta(n^2).\end{aligned}
$$

<a id="b2"></a>

`P-TRANSPOSE` 的跨度由两重嵌套的并行 for 循环的跨度决定。虽然内层循环的迭代次数取决于外层循环变量 j 的值，但内层循环每次迭代的工作量都是常数。用 iter<sub>∞</sub>(j) 表示外层循环第 j 次迭代的跨度，用 iter′<sub>∞</sub>(i) 表示内层循环第 i 次迭代的跨度。`P-TRANSPOSE` 的跨度 T<sub>∞</sub>(n) 可表示为

<a id="b3"></a>

T<sub>∞</sub>(n) = Θ(lg n) + max { iter<sub>∞</sub>(j): 2 ≤ j ≤ n}.

<a id="b4"></a>

当 j = n 时取得最大值，此时

<a id="b5"></a>

iter<sub>∞</sub>(n) = Θ(lg n) + max { iter′<sub>∞</sub>(i): 1 ≤ i ≤ n − 1}.

<a id="b6"></a>

如前所述，内层循环每次迭代的工作量都是常数，因此对所有 i 都有 iter′<sub>∞</sub>(i) = Θ(1)。于是有

<a id="b7"></a>

$$
\begin{aligned}T_{\infty}(n)&=\Theta(\lg n)+\Theta(\lg n)+\Theta(1)\\&=\Theta(\lg n).\end{aligned}
$$

<a id="b8"></a>

由于 `P-TRANSPOSE` 的工作量为 Θ(n<sup>2</sup>)，跨度为 Θ(lg n)，因此 `P-TRANSPOSE` 的并行度为 Θ(n<sup>2</sup>/ lg n)。
