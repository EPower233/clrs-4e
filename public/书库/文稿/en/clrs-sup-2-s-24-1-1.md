# Solution to Exercise 24.1-1

Source pages 610–611 · [中文](../zh/clrs-sup-2-s-24-1-1.md) · [目录](../目录.md)

[Question](clrs-24-1.md#b29)

<a id="b0"></a>

We will prove that for every flow in G = (V, E), we can construct a flow in G′ = (V′, E′) that has the same value as that of the flow in G. The required result follows since a maximum flow in G is also a flow. Let f be a flow in G. By construction, V′ = V ∪ {x} and E′ = (E − {(u, v)}) ∪ {(u, x), (x, v)}. Construct f′ in G′ as follows:

<a id="b1"></a>

$$
f'(y,z)=\begin{cases} f(y,z)&\text{if }(y,z)\ne(u,x)\text{ and }(y,z)\ne(x,v),\\ f(u,v)&\text{if }(y,z)=(u,x)\text{ or }(y,z)=(x,v). \end{cases}
$$

<a id="b2"></a>

Informally, f′ is the same as f, except that the flow f(u, v) now passes through an intermediate vertex x. The vertex x has incoming flow (if any) only from u, and has outgoing flow (if any) only to vertex v.

<a id="b3"></a>

We first prove that f′ satisfies the required properties of a flow. It is obvious that the capacity constraint is satisfied for every edge in E′ − {(u, x), (x, v)} and that every vertex in V′ − {u, v, x} obeys flow conservation.

<a id="b4"></a>

To show that edges (u, x) and (x, v) obey the capacity constraint, we have

<a id="b5"></a>

$$
\begin{aligned}f(u,x)&=f(u,v)\le c(u,v)=c(u,x),\\f(x,v)&=f(u,v)\le c(u,v)=c(x,v).\end{aligned}
$$

<a id="b6"></a>

We now prove flow conservation for u. Assuming that u ∉ {s, t}, we have

<a id="b7"></a>

$$
\begin{aligned}\sum_{y\in V'}f'(u,y)&=\sum_{y\in V'-\{x\}}f'(u,y)+f'(u,x)\\ &=\sum_{y\in V-\{v\}}f(u,y)+f(u,v)\\ &=\sum_{y\in V}f(u,y)\end{aligned}
$$

<a id="b8"></a>

$$
=\sum_{y\in V}f(y,u)
$$

(because f obeys flow conservation)

<a id="b9"></a>

$$
=\sum_{y\in V^{\prime}}f^{\prime}(y,u).
$$

<a id="b10"></a>

For vertex v, a symmetric argument proves flow conservation.

<a id="b11"></a>

For vertex x, we have

<a id="b12"></a>

$$
\begin{aligned}\sum_{y\in V'}f'(y,x)&=f'(u,x)\\&=f'(x,v)\\&=\sum_{y\in V'}f'(x,y).\end{aligned}
$$

<a id="b13"></a>

Thus, f′ is a valid flow in G′.

<a id="b14"></a>

We now prove that the values of the flow in both cases are equal. If the source s is neither u nor v, the proof is trivial, since our construction assigns the same flows to incoming and outgoing edges of s. If s = u, then

<a id="b15"></a>

$$
\begin{aligned}|f'|&=\sum_{y\in V'}f'(u,y)-\sum_{y\in V'}f'(y,u)\\ &=\sum_{y\in V'-\{x\}}f'(u,y)-\sum_{y\in V'}f'(y,u)+f'(u,x)\\ &=\sum_{y\in V-\{v\}}f(u,y)-\sum_{y\in V}f(y,u)+f(u,v)\\ &=\sum_{y\in V}f(u,y)-\sum_{y\in V}f(y,u)\\ &=|f|.\end{aligned}
$$

<a id="b16"></a><a id="b17"></a>

The case when s = v is symmetric. We conclude that f′ is a valid flow in G′ with $|f'| = |f |$.
