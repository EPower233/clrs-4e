# 练习 24.1-1 解答

原版第 610–611 页 · [English](../en/clrs-sup-2-s-24-1-1.md) · [目录](../目录.md)

[原题](clrs-24-1.md#b29)

<a id="b0"></a>

我们将证明，对于 G = (V, E) 中的每个流，都可以在 G′ = (V′, E′) 中构造一个与 G 中该流的值相同的流。由于 G 中的最大流也是一个流，所要求的结论随即成立。设 f 为 G 中的一个流。根据构造，V′ = V ∪ {x} 且 E′ = (E − {(u, v)}) ∪ {(u, x), (x, v)}。按如下方法在 G′ 中构造 f′。

<a id="b1"></a>

$$
f'(y,z)=\begin{cases} f(y,z)&\text{若 }(y,z)\ne(u,x)\text{ 且 }(y,z)\ne(x,v),\\ f(u,v)&\text{若 }(y,z)=(u,x)\text{ 或 }(y,z)=(x,v). \end{cases}
$$

<a id="b2"></a>

直观地说，f′ 与 f 相同，只是现在流 f(u, v) 要经过一个中间顶点 x。顶点 x 的入流（若有）只来自 u，出流（若有）只流向顶点 v。

<a id="b3"></a>

首先证明 f′ 满足流所要求的各项性质。显然，E′ − {(u, x), (x, v)} 中的每条边都满足容量限制，V′ − {u, v, x} 中的每个顶点都满足流量守恒。

<a id="b4"></a>

要说明边 (u, x) 和 (x, v) 满足容量限制，有

<a id="b5"></a>

$$
\begin{aligned}f(u,x)&=f(u,v)\le c(u,v)=c(u,x),\\f(x,v)&=f(u,v)\le c(u,v)=c(x,v).\end{aligned}
$$

<a id="b6"></a>

现在证明 u 处的流量守恒。假设 u ∉ {s, t}，则有

<a id="b7"></a>

$$
\begin{aligned}\sum_{y\in V'}f'(u,y)&=\sum_{y\in V'-\{x\}}f'(u,y)+f'(u,x)\\ &=\sum_{y\in V-\{v\}}f(u,y)+f(u,v)\\ &=\sum_{y\in V}f(u,y)\end{aligned}
$$

<a id="b8"></a>

$$
=\sum_{y\in V}f(y,u)
$$

（因为 f 满足流量守恒）

<a id="b9"></a>

$$
=\sum_{y\in V^{\prime}}f^{\prime}(y,u).
$$

<a id="b10"></a>

对顶点 v，用对称的论证可以证明流量守恒。

<a id="b11"></a>

对于顶点 x，有

<a id="b12"></a>

$$
\begin{aligned}\sum_{y\in V'}f'(y,x)&=f'(u,x)\\&=f'(x,v)\\&=\sum_{y\in V'}f'(x,y).\end{aligned}
$$

<a id="b13"></a>

因此，f′ 是 G′ 中的一个合法流。

<a id="b14"></a>

下面证明两种情形下的流值相等。若源点 s 既不是 u 也不是 v，则结论显然成立，因为按我们的构造，s 的入边和出边上的流量都保持不变。若 s = u，则

<a id="b15"></a>

$$
\begin{aligned}|f'|&=\sum_{y\in V'}f'(u,y)-\sum_{y\in V'}f'(y,u)\\ &=\sum_{y\in V'-\{x\}}f'(u,y)-\sum_{y\in V'}f'(y,u)+f'(u,x)\\ &=\sum_{y\in V-\{v\}}f(u,y)-\sum_{y\in V}f(y,u)+f(u,v)\\ &=\sum_{y\in V}f(u,y)-\sum_{y\in V}f(y,u)\\ &=|f|.\end{aligned}
$$

<a id="b16"></a><a id="b17"></a>

s = v 的情况与此对称。由此断定，f′ 是 G′ 中的一个合法流，并且 $|f'| = |f |$。
