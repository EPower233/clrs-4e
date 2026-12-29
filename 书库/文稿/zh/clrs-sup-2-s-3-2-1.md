# 练习 3.2-1 解答

原版第 56 页 · [English](../en/clrs-sup-2-s-3-2-1.md) · [目录](../目录.md)

[原题](clrs-3-2.md#b91)

<a id="b0"></a>

首先明确函数 max {f(n), g(n)} 的含义。定义函数 h(n) = max {f(n), g(n)}，则

<a id="b1"></a>

$$
h(n)=\begin{cases}f(n)&\text{若 }f(n)\ge g(n),\\g(n)&\text{若 }f(n)<g(n).\end{cases}
$$

<a id="b2"></a>

由于 f(n) 和 g(n) 都是渐近非负的，所以存在 n<sub>0</sub>，使得对所有 n ≥ n<sub>0</sub> 都有 f(n) ≥ 0 和 g(n) ≥ 0。因此，当 n ≥ n<sub>0</sub> 时，f(n) + g(n) ≥ f(n) ≥ 0 且 f(n) + g(n) ≥ g(n) ≥ 0。对于任意给定的 n，h(n) 不是 f(n) 就是 g(n)，因此 f(n) + g(n) ≥ h(n) ≥ 0。这就表明，对所有 n ≥ n<sub>0</sub> 都有 h(n) = max {f(n), g(n)} ≤ c<sub>2</sub>(f(n) + g(n))（在 Θ 的定义中取 c<sub>2</sub> = 1）。

<a id="b3"></a>

类似地，对任意给定的 n，由于 h(n) 是 f(n) 和 g(n) 中较大的一个，因此对所有 n ≥ n<sub>0</sub> 都有 0 ≤ f(n) ≤ h(n) 且 0 ≤ g(n) ≤ h(n)。将这两个不等式相加得到 0 ≤ f(n) + g(n) ≤ 2h(n)，等价地，0 ≤ (f(n) + g(n))/2 ≤ h(n)。这就表明，对所有 n ≥ n<sub>0</sub> 都有 h(n) = max {f(n), g(n)} ≥ c<sub>1</sub>(f(n) + g(n))（在 Θ 的定义中取 c<sub>1</sub> = 1/2）。
