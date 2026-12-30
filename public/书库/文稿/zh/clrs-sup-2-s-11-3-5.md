# 练习 11.3-5 解答

原版第 265–266 页 · [English](../en/clrs-sup-2-s-11-3-5.md) · [目录](../目录.md)

[原题](clrs-11-3.md#b108)

<a id="b0"></a>

令 q = |Q|，u = |U |。我们先证明，若散列函数将 U 中的元素映射到 Q 中的 q 个值上，使每个值都恰好有 u/q 个元素映射到它，则冲突总数最小。给定一个散列函数，令 u<sub>j</sub> 表示映射到 j ∈ Q 的元素个数。于是有 $u=\sum_{j\in Q}u_{j}$。对于给定的值 j ∈ Q，冲突次数为 $\binom{u_j}{2}=u_j(u_j-1)/2$。

<a id="b1"></a>

#### 引理

<a id="b2"></a>

当每个 j ∈ Q 都满足 u<sub>j</sub> = u/q 时，冲突总数最小。

<a id="b3"></a>

证明　如果 u<sub>j</sub> ≤ u/q，就称 j 负载不足，如果 u<sub>j</sub> ≥ u/q，就称 j 负载过重。考虑这样一种不均衡的情况，至少有一个值 j ∈ Q 满足 u<sub>j</sub> ≠ u/q。可以设想，从所有 u<sub>j</sub> 都等于 u/q 的均衡情况出发，反复将一个原本映射到负载不足的值的元素改为映射到负载过重的值，就能得到这种不均衡的情况。（若把 Q 中的值看作桶，这就相当于反复将元素从至多含有 u/q 个元素的桶移到至少含有 u/q 个元素的桶中。）

<a id="b4"></a>

下面证明，每次这样的移动都会增加冲突次数，因而所有移动合在一起必然会增加冲突次数。假设将一个元素从负载不足的值 j 移到负载过重的值 k，其余元素保持不动。由于 j 负载不足而 k 负载过重，有 u<sub>j</sub> ≤ u/q ≤ u<sub>k</sub>。只考虑值 j 和 k 上的冲突，移动前有 u<sub>j</sub>(u<sub>j</sub> − 1)/2 + u<sub>k</sub>(u<sub>k</sub> − 1)/2 次冲突，移动后有 (u<sub>j</sub> − 1)(u<sub>j</sub> − 2)/2 + (u<sub>k</sub> + 1)u<sub>k</sub>/2 次冲突。我们要证明 u<sub>j</sub>(u<sub>j</sub> − 1)/2 + u<sub>k</sub>(u<sub>k</sub> − 1)/2 &lt; (u<sub>j</sub> − 1)(u<sub>j</sub> − 2)/2 + (u<sub>k</sub> + 1)u<sub>k</sub>/2。以下各不等式等价：

<a id="b5"></a>

$$
\begin{aligned}u_j&<u_k+1\\ 2u_j&<2u_k+2\\ -u_k&<u_k-2u_j+2\\ u_j^2-u_j+u_k^2-u_k&<u_j^2-3u_j+2+u_k^2+u_k\\ u_j(u_j-1)+u_k(u_k-1)&<(u_j-1)(u_j-2)+(u_k+1)u_k\\ \frac{u_j(u_j-1)}{2}+\frac{u_k(u_k-1)}{2}&<\frac{(u_j-1)(u_j-2)}{2}+\frac{(u_k+1)u_k}{2}.\end{aligned}
$$

<a id="b6"></a>

因此，每次移动都会增加冲突次数。由此可知，当对每个 j ∈ Q 都有 u<sub>j</sub> = u/q 时，冲突次数最少。∎

<a id="b7"></a>

由上述引理，对任意散列函数，冲突总次数必定至少为 q(u/q)(u/q − 1)/2。由不同元素组成的无序对共有 $\binom{u}{2}=$ u(u − 1)/2 个。因此，平均每对不同元素的冲突次数至少为

<a id="b8"></a>

$$
\begin{aligned}\frac{\frac{q\left(\frac{u}{q}\right)\left(\frac{u}{q}-1\right)}{2}}{\frac{u(u-1)}{2}}&=\frac{\frac{u}{q}-1}{u-1}\\&>\frac{\frac{u}{q}-1}{u}\\&=\frac{1}{q}-\frac{1}{u}.\end{aligned}
$$

<a id="b9"></a>

所以，任意一对不同元素发生冲突的概率上界 ϵ 不可能小于 1/q − 1/u = 1/ |Q| − 1/ |U |。
