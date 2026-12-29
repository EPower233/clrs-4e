# 练习 24.1-3 解答

原版第 611–613 页 · [English](../en/clrs-sup-2-s-24-1-3.md) · [目录](../目录.md)

[原题](clrs-24-1.md#b31)

<a id="b0"></a>

我们将证明，给定流网络 G = (V, E) 中的任意流 f′，都可以构造出练习中所述的流 f。当 f′ 是最大流时，就得到所需结果。思路是，即使存在从 s 到 u 所在强连通分量的路径，也不可能有流进入该分量，因为流没有路径可以到达 t。因此，这个强连通分量内部的所有流必定都是循环流，可以将其置零而不影响流的净值。

<a id="b1"></a>

有两种可能的情况：u 与 t 不连通，或 u 与 s 不连通。我们只分析前一种情况，后一种情况的分析类似。

<a id="b2"></a>

设 Y 是所有不存在到达 t 的路径的顶点组成的集合。我们的证明思路是，先证明没有流能流出 Y，再利用这一结果和流量守恒证明没有流能流入 Y。然后构造具有所需性质的流 f，并证明 |f | = |f′|。

<a id="b3"></a>

第一步是证明不可能有流从顶点 y ∈ Y 流向顶点 v ∈ V − Y，即 f′(y, v) = 0。原因是 E 中不存在边 (y, v)。若存在边 (y, v) ∈ E，就会有一条从 y 到 t 的路径，这与集合 Y 的定义矛盾。

<a id="b4"></a>

现在证明 f′(v, y) = 0 也成立。为此，对 Y 中的每个顶点应用流量守恒性质，并在 Y 上求和。由流量守恒，有

<a id="b5"></a>

$$
\sum_{y\in Y}\sum_{v\in V}f^{\prime}(y,v)=\sum_{y\in Y}\sum_{v\in V}f^{\prime}(v,y).
$$

<a id="b6"></a>

将 V 划分为 Y 和 V − Y，得到

<a id="b7"></a>

$$
\begin{aligned}&\sum_{y\in Y}\sum_{v\in V-Y}f'(y,v)+\sum_{y\in Y}\sum_{v\in Y}f'(y,v)\\ &\qquad=\sum_{y\in Y}\sum_{v\in V-Y}f'(v,y)+\sum_{y\in Y}\sum_{v\in Y}f'(v,y).\end{aligned}\tag{∗}
$$

<a id="b8"></a>

但我们还有

<a id="b9"></a>

$$
\sum_{y\in Y}\sum_{v\in Y}f^{\prime}(y,v)=\sum_{y\in Y}\sum_{v\in Y}f^{\prime}(v,y),
$$

<a id="b10"></a>

因为左边和右边完全相同，只是变量名 v 和 y 互换了。又有

<a id="b11"></a>

$$
\sum_{y\in Y}\sum_{v\in V-Y}f^{\prime}(y,v)=0,
$$

<a id="b12"></a>

因为对每个 y ∈ Y 和 v ∈ V − Y，都有 f′(y, v) = 0。因此，式（∗）简化为

<a id="b13"></a>

$$
\sum_{y\in Y}\sum_{v\in V-Y}f^{\prime}(v,y)=0.
$$

<a id="b14"></a>

由于流函数非负，对每个 v ∈ V 和 y ∈ Y，都有 f′(v, y) = 0。由此可知，Y 中的任意顶点与 V − Y 中的任意顶点之间都不可能有流。

<a id="b15"></a>

用同样的方法可以证明，若存在从 u 到 t 的路径，但不存在从 s 到 u 的路径，并将 Z 定义为不存在从 s 到 u 的路径的那些顶点组成的集合，则 Z 中的任意顶点与 V − Z 中的任意顶点之间都不可能有流。令 X = Y ∪ Z。于是，若 x ∈ X 且 v ∉ X，就有 f′(v, x) = f′(x, v) = 0。

<a id="b16"></a>

现在可以构造流 f 了：

<a id="b17"></a>

$$
f(u,v)=\begin{cases}f'(u,v)&\text{若 }u,v\notin X,\\0&\text{其他情形}.\end{cases}
$$

<a id="b18"></a>

注意，f 满足练习的要求。下面证明 f 也满足流函数的要求。

<a id="b19"></a><a id="b20"></a>

容量约束成立，因为当 f(u, v) = f′(u, v) 时有 f(u, v) = f′(u, v) ≤ c(u, v)，当 f(u, v) = 0 时有 $f(u,v)=0\le c(u,v)$。

<a id="b21"></a>

对于流量守恒，设 x 是不同于 s 和 t 的任一顶点。若 x ∈ X，则由 f 的构造，有

<a id="b22"></a>

$$
\sum_{v\in V}f(x,v)=\sum_{v\in V}f(v,x)=0.
$$

<a id="b23"></a>

否则，即若 x ∉ X，注意对所有顶点 v ∈ V 都有 f(x, v) = f′(x, v) 且 f(v, x) = f′(v, x)。因此，

<a id="b24"></a>

$$
\begin{aligned}\sum_{v\in V}f(x,v)&=\sum_{v\in V}f'(x,v)\\ &=\sum_{v\in V}f'(v,x)\quad\text{（因为 }f'\text{ 满足流量守恒）}\\ &=\sum_{v\in V}f(v,x).\end{aligned}
$$

<a id="b25"></a>

最后证明流的值保持不变。由于 s ∉ X，对所有顶点 v ∈ V 都有 f(s, v) = f′(s, v) 且 f(v, x) = f′(v, x)，因此

<a id="b26"></a>

$$
\begin{aligned}|f|&=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)\\&=\sum_{v\in V}f'(s,v)-\sum_{v\in V}f'(v,s)\\&=|f'|.\end{aligned}
$$
