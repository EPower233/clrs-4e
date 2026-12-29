# 练习 9.3-7 解答

原版第 207–208 页 · [English](../en/clrs-sup-2-s-9-3-7.md) · [目录](../目录.md)

[原题](clrs-9-3.md#b42)

<a id="b0"></a>

主管道的 y 坐标应为 n 口油井的 y 坐标的中位数。也就是说，管道北侧和南侧的油井数应相等。若 n 为奇数，则管道应穿过某口 y 坐标为中位数的油井。若 n 为偶数，则管道应从中间两口油井之间通过，或穿过其中一口。

<a id="b1"></a>

为说明原因，设 m 为 y 坐标的中位数，N 和 S 分别为位于 m 以北和以南的油井集合。若 n 为偶数，且位置 m 穿过某口油井，则当它是中间两口油井中偏北的那口时，将它归入 N，偏南时则归入 S。由于 m 是 y 坐标的中位数，有 |N | = |S|。对于每口油井 w，用 w<sub>y</sub> 表示其 y 坐标。由于 N 中油井的 y 坐标至少为 m，而 S 中油井的 y 坐标至多为 m，所以当主管道的 y 坐标为 m 时，各支管的总长度 l 为

<a id="b2"></a>

$$
l=\sum_{w\in N}(w_{y}-m)+\sum_{w\in S}(m-w_{y}).
$$

<a id="b3"></a>

现在设 m′ &gt; m 为主管道另一个位置的 y 坐标，使得油井的某个非空子集 N′ ⊆ N 位于 m′ 以南，而 N − N′ 中的其余油井全在 m′ 以北。可以把 l 的公式改写为

<a id="b4"></a>

$$
\begin{aligned}l&=\sum_{w\in N}(w_y-m)+\sum_{w\in S}(m-w_y)\\ &=\sum_{w\in N-N'}(w_y-m)+\sum_{w\in N'}(w_y-m)+\sum_{w\in S}(m-w_y)\\ &=\sum_{w\in N-N'}w_y-\sum_{w\in S}w_y+(|S|-(|N-N'|+|N'|))m+\sum_{w\in N'}w_y\\ &=\sum_{w\in N-N'}w_y-\sum_{w\in S}w_y+\sum_{w\in N'}w_y\end{aligned}
$$

<a id="b5"></a>

因为 |N − N′| + |N′| = |N | = |S|。

<a id="b6"></a>

现在假设主管道移到 y 坐标为 m′ 的位置，这样每口油井 w ∈ N′ 的支管长度就等于 m′ − w<sub>y</sub> &gt; 0。对于每口油井 w ∈ S，有 m′ − w<sub>y</sub> &gt; m − w<sub>y</sub> &gt; 0，对于每口油井 w ∈ N − N′，有 w<sub>y</sub> − m′ &gt; 0。当主管道的 y 坐标为 m′ 时，支管总长度 l′ 为

<a id="b7"></a>

$$
\begin{aligned}l'&=\sum_{w\in N-N'}(w_y-m')+\sum_{w\in N'}(m'-w_y)+\sum_{w\in S}(m'-w_y)\\ &=\sum_{w\in N-N'}w_y-\sum_{w\in S}w_y+(|S|+|N'|-|N-N'|)m'-\sum_{w\in N'}w_y\\ &=\sum_{w\in N-N'}w_y-\sum_{w\in S}w_y+2\,|N'|\,m'-\sum_{w\in N'}w_y\end{aligned}
$$

<a id="b8"></a>

$$
>\sum_{w\in N-N^{\prime}}w_{y}-\sum_{w\in S}w_{y}+2\sum_{w\in N^{\prime}}w_{y}-\sum_{w\in N^{\prime}}w_{y}
$$

（对所有 w<sub>y</sub> ∈ N′ 都有 m′ &gt; w<sub>y</sub>）

<a id="b9"></a>

$$
=\sum_{w\in N-N^{\prime}}w_{y}-\sum_{w\in S}w_{y}+\sum_{w\in N^{\prime}}w_{y}
$$

<a id="b10"></a>

$$
= l.
$$

<a id="b11"></a>

因此，若增大主管道的 y 坐标，使原先在主管道以北的一些油井变到它的南侧，则支管总长度将增加。用对称的论证可知，若将主管道向南移动，使原先在它以南的一些油井变到它的北侧，支管总长度也会增加。因此，取 y 坐标的中位数可使支管总长度最小。

<a id="b12"></a>

要在线性时间内找出最优位置，只需对 n 口油井的 y 坐标使用 `SELECT`。
