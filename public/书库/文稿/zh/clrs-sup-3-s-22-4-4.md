# 练习 22.4-4 解答

原版第 327 页 · [English](../en/clrs-sup-3-s-22-4-4.md) · [目录](../目录.md)

[原题](clrs-22-4.md#b49)

<a id="b0"></a>

设 δ(u) 是从 s 到 u 的最短路径权重。那么我们要找的是 δ(t)。

<a id="b1"></a>

δ 必须满足

<a id="b2"></a>

$$
δ(s) = 0
$$

<a id="b3"></a>

对所有 (u, v) ∈ E，δ(v) − δ(u) ≤ w(u, v)（[引理 22.10](clrs-22-5.md#b3)）,

<a id="b4"></a>

其中 w(u, v) 是边 (u, v) 的权重。

<a id="b5"></a>

因此，x<sub>v</sub> = δ(v) 是下列约束的一个解：

<a id="b6"></a>

$$
\begin{aligned}x_{s}&=0\\x_{v}-x_{u}&\le w(u,v).\end{aligned}
$$

<a id="b7"></a>

要将其化为具有所需形式的一组不等式，用 x<sub>s</sub> ≤ 0 和 −x<sub>s</sub> ≤ 0（即 x<sub>s</sub> ≥ 0）替换 x<sub>s</sub> = 0。现在的约束为

<a id="b8"></a>

$$
\begin{aligned}x_{s}&\le0,\\-x_{s}&\le0,\\x_{v}-x_{u}&\le w(u,v),\end{aligned}
$$

<a id="b9"></a>

这个不等式组仍以 x<sub>v</sub> = δ(v) 为一个解。

<a id="b10"></a>

不过，δ 并不是这个不等式组的唯一解。（例如，若所有边权都非负，则令所有 x<sub>i</sub> = 0 就得到一个解。）为了使 x<sub>t</sub> = δ(t) 按照最短路径问题的要求成立，再增加一项要求，即最大化目标函数 x<sub>t</sub>。这个额外的最大化要求能达到目的，理由如下。

<a id="b11"></a>

- max(x<sub>t</sub>) ≥ δ(t)，因为 x<sub>t</sub> = δ(t) 是该不等式组的一个解的一部分。

<a id="b12"></a>

- 可以采用与[定理 22.9](clrs-22-4.md#b29) 的证明类似的方法来证明 max(x<sub>t</sub>) ≤ δ(t)。

<a id="b13"></a>

设 p 为从 s 到 t 的一条最短路径。根据定义，

<a id="b14"></a>

$$
\delta(t)=\sum_{(u,v)\in p}w(u,v).
$$

<a id="b15"></a>

但对于每条边 (u, v)，都有不等式 x<sub>v</sub> − x<sub>u</sub> ≤ w(u, v)，因此

<a id="b16"></a>

$$
\delta(t)=\sum_{(u,v)\in p}w(u,v)\ge\sum_{(u,v)\in p}(x_{v}-x_{u})=x_{t}-x_{s}.
$$

<a id="b17"></a>

又因为 x<sub>s</sub> = 0，所以 x<sub>t</sub> ≤ δ(t)。

<a id="b18"></a>

注意，若从 s 可达 t 且图中没有负权环，那么在满足上述不等式的条件下最大化 x<sub>t</sub>，就能求解单对顶点最短路径问题。但若存在负权环，不等式组就没有可行解（[定理 22.9](clrs-22-4.md#b29) 的证明已说明这一点）。若从 s 不可达 t，则 x<sub>t</sub> 无上界。
