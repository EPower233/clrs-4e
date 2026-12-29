# 思考题 24-5 解答

原版第 370–372 页 · [English](../en/clrs-sup-3-s-24-5.md) · [目录](../目录.md)

[原题](clrs-24-problems.md#b24)

<a id="b0"></a>

a. 割的容量定义为穿过该割的各条边的容量之和。由于这样的边至多有 |E| 条，每条边的容量至多为 C，因此 G 的任意一个割的容量至多为 C |E|。

<a id="b1"></a>

b. 增广路径的容量是路径上各条边容量的最小值，因此要找的增广路径上，每条边的容量都至少为 K。照常执行广度优先搜索或深度优先搜索来寻找这条路径，只考虑剩余容量至少为 K 的边。（把容量更小的边视为不存在。）这次搜索需要 O(V + E) = O(E) 时间。（注意，在流网络中有 |V | = O(E)。）

<a id="b2"></a>

c. `MAX-FLOW-BY-SCALING` 采用 Ford–Fulkerson 方法。它反复沿增广路径增广流，直到不存在容量至少为 1 的增广路径。由于所有容量都是整数，且增广路径的容量为正，因此当不存在容量至少为 1 的增广路径时，残量网络中必定已经没有任何增广路径。所以，由最大流最小割定理可知，`MAX-FLOW-BY-SCALING` 返回的是最大流。

<a id="b3"></a>

d. • 首次执行第 4 行时，G<sub>f</sub> 中每条边的容量都等于它在 G 中的容量。由 (a) 问可知，G 的最小割的容量至多为 C |E|。初始时 K = 2<sup>⌊lgC⌋</sup>，所以 2K = 2 ⋅ 2<sup>⌊lgC⌋</sup> = 2<sup>⌊lgC⌋+1</sup> &gt; 2<sup>lgC</sup> = C。因此，G<sub>f</sub> 的最小割的初始容量小于 2K |E|。

<a id="b4"></a>

- 此后每次执行第 4 行时，K 都刚刚减半。因此，第 4 行处 G<sub>f</sub> 中某个割的容量至多为 2K |E|，当且仅当上一次第 5～6 行的 <strong>while</strong> 循环终止时该割的容量至多为 K |E|。于是我们要证明，在到达第 7 行时，G<sub>f</sub> 的最小割的容量至多为 K |E|。

<a id="b5"></a>

设 G<sub>f</sub> 为到达第 7 行时的残量网络。到达第 7 行时，G<sub>f</sub> 中没有容量至少为 K 的增广路径。因此，G<sub>f</sub> 中的最大流 f′ 的值满足 |f′| &lt; K |E|。再由最大流最小割定理可知，G<sub>f</sub> 的最小割的容量小于 K |E|。

<a id="b6"></a>

e. 由 (d) 问，执行到第 4 行时，G<sub>f</sub> 的最小割的容量至多为 2K |E|，因此 G<sub>f</sub> 的最大流的值至多为 2K |E|。以下引理表明，G 中最大流的值等于 G 中当前流 f 的值加上 G<sub>f</sub> 中最大流的值。

<a id="b7"></a>

#### 引理

<a id="b8"></a>

设 f 是流网络 G 中的一个流，f′ 是残量网络 G<sub>f</sub> 中的一个最大流。那么，f ↑ f′ 是 G 中的一个最大流。

<a id="b9"></a>

证明　根据最大流最小割定理，G<sub>f</sub> 的某个割 (S, T) 满足 |f′| = c<sub>f</sub>(S, T)，该割也是 G 的一个割。由[引理 24.4](clrs-24-2.md#b65)，|f | = f(S, T)。由[引理 24.1](clrs-24-2.md#b22)，f ↑ f′ 是 G 中的一个流，其值为 |f ↑ f′| = |f | + |f′|。我们将证明 |f | + |f′| = c(S, T)，进而由最大流最小割定理证明 f ↑ f′ 是 G 中的一个最大流。

<a id="b10"></a>

有

<a id="b11"></a>

$$
\begin{aligned}|f|+|f'|&=f(S,T)+c_f(S,T)\\ &=\left(\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)\right)+\sum_{u\in S}\sum_{v\in T}c_f(u,v)\\ &=\left(\sum_{u\in S,v\in T}f(u,v)-\sum_{u\in S,v\in T}f(v,u)\right)\\ &\qquad{}+\left(\sum_{\substack{u\in S,v\in T,\\(u,v)\in E}}c(u,v)-\sum_{\substack{u\in S,v\in T,\\(u,v)\in E}}f(u,v)+\sum_{\substack{u\in S,v\in T,\\(v,u)\in E}}f(v,u)\right).\end{aligned}
$$

<a id="b12"></a>

注意到 (u, v) ∉ E 意味着 f(u, v) = 0，我们有

<a id="b13"></a>

$$
\sum_{u\in S,v\in T}f(u,v)=\sum_{\substack{u\in S,v\in T,\\(u,v)\in E}}f(u,v).
$$

<a id="b14"></a>

类似地，

<a id="b15"></a>

$$
\sum_{u\in S,v\in T}f(v,u)=\sum_{\substack{u\in S,v\in T,\\(v,u)\in E}}f(v,u).
$$

<a id="b16"></a>

因此，关于 f(u, v) 的两个和式相互抵消，关于 f(v, u) 的两个和式也相互抵消。所以，

<a id="b17"></a>

$$
\begin{aligned}|f|+|f'|&=\sum_{\substack{u\in S,v\in T,\\(u,v)\in E}}c(u,v)\\&=\sum_{u\in S}\sum_{v\in T}c(u,v)\end{aligned}
$$

<a id="b18"></a>

$$
=c(S,T).
$$

（引理证毕）∎

<a id="b19"></a>

根据这个引理，G 中最大流的值比 G 中当前流 f 的值至多大 2K |E|。内层 <strong>while</strong> 循环每找到一条容量至少为 K 的增广路径，G 中流的值就至少增加 K。由于流的值不可能增加超过 2K |E|，循环至多执行 (2K |E|)/K = 2 |E| 次。

<a id="b20"></a>

f. 时间复杂度主要由第 4～7 行的 <strong>while</strong> 循环决定。（循环外的语句需要 O(E) 时间。）外层 <strong>while</strong> 循环执行 O(lg C) 次，因为 K 的初值为 O(C)，每次迭代减半，直到 K &lt; 1。由 (e) 问，对 K 的每个值，内层 <strong>while</strong> 循环执行 O(E) 次。由 (b) 问，每次迭代需要 O(E) 时间。因此，总时间为 O(E<sup>2</sup> lg C)。
