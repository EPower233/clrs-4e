# Solution to Exercise 24.1-3

Source pages 611–613 · [中文](../zh/clrs-sup-2-s-24-1-3.md) · [目录](../目录.md)

[Question](clrs-24-1.md#b31)

<a id="b0"></a>

We show that, given any flow f′ in the flow network G = (V, E), we can construct a flow f as stated in the exercise. The result will follow when f′ is a maximum flow. The idea is that even if there is a path from s to the strongly connected component of u, no flow can enter the component, since the flow has no path to reach t. Thus, all the flow inside the strongly connected component must be cyclic, which can be made zero without affecting the net value of the flow.

<a id="b1"></a>

Two cases are possible: where u is not connected to t, and where u is not connected to s. We only analyze the former case. The analysis for the latter case is similar.

<a id="b2"></a>

Let Y be the set of all vertices that have no path to t. Our roadmap will be to first prove that no flow can leave Y. We use this result and flow conservation to prove that no flow can enter Y. We shall then constuct the flow f, which has the required properties, and prove that |f | = |f′|.

<a id="b3"></a>

The first step is to prove that there can be no flow from a vertex y ∈ Y to a vertex v ∈ V − Y. That is, f′(y, v) = 0. This is so, because there are no edges (y, v) in E. If there were an edge (y, v) ∈ E, then there would be a path from y to t, which contradicts how we defined the set Y.

<a id="b4"></a>

We will now prove that f′(v, y) = 0, too. We will do so by applying flow conservation to each vertex in Y and taking the sum over Y. By flow conservation, we have

<a id="b5"></a>

$$
\sum_{y\in Y}\sum_{v\in V}f^{\prime}(y,v)=\sum_{y\in Y}\sum_{v\in V}f^{\prime}(v,y).
$$

<a id="b6"></a>

Partitioning V into Y and V − Y gives

<a id="b7"></a>

$$
\begin{aligned}&\sum_{y\in Y}\sum_{v\in V-Y}f'(y,v)+\sum_{y\in Y}\sum_{v\in Y}f'(y,v)\\ &\qquad=\sum_{y\in Y}\sum_{v\in V-Y}f'(v,y)+\sum_{y\in Y}\sum_{v\in Y}f'(v,y).\end{aligned}\tag{∗}
$$

<a id="b8"></a>

But we also have

<a id="b9"></a>

$$
\sum_{y\in Y}\sum_{v\in Y}f^{\prime}(y,v)=\sum_{y\in Y}\sum_{v\in Y}f^{\prime}(v,y),
$$

<a id="b10"></a>

since the left-hand side is the same as the right-hand side, except for a change of variable names v and y. We also have

<a id="b11"></a>

$$
\sum_{y\in Y}\sum_{v\in V-Y}f^{\prime}(y,v)=0,
$$

<a id="b12"></a>

since f′(y, v) = 0 for each y ∈ Y and v ∈ V − Y. Thus, equation (∗) simplifies to

<a id="b13"></a>

$$
\sum_{y\in Y}\sum_{v\in V-Y}f^{\prime}(v,y)=0.
$$

<a id="b14"></a>

Because the flow function is nonnegative, f′(v, y) = 0 for each v ∈ V and y ∈ Y. We conclude that there can be no flow between any vertex in Y and any vertex in V − Y.

<a id="b15"></a>

The same technique can show that if there is a path from u to t but not from s to u, and we define Z as the set of vertices that do not have have a path from s to u, then there can be no flow between any vertex in Z and any vertex in V − Z. Let X = Y ∪ Z. We thus have f′(v, x) = f′(x, v) = 0 if x ∈ X and v ∉ X.

<a id="b16"></a>

We are now ready to construct flow f:

<a id="b17"></a>

$$
f(u,v)=\begin{cases}f'(u,v)&\text{if }u,v\notin X,\\0&\text{otherwise}.\end{cases}
$$

<a id="b18"></a>

We note that f satisfies the requirements of the exercise. We now prove that f also satisfies the requirements of a flow function.

<a id="b19"></a><a id="b20"></a>

The capacity constraint is satisfied, since whenever f(u, v) = f′(u, v), we have f(u, v) = f′(u, v) ≤ c(u, v) and whenever f(u, v) = 0, we have $f(u,v)=0\le c(u,v)$.

<a id="b21"></a>

For flow conservation, let x be some vertex other than s or t. If x ∈ X, then from the construction of f, we have

<a id="b22"></a>

$$
\sum_{v\in V}f(x,v)=\sum_{v\in V}f(v,x)=0.
$$

<a id="b23"></a>

Otherwise, if x ∉ X, note that f(x, v) = f′(x, v) and f(v, x) = f′(v, x) for all vertices v ∈ V. Thus,

<a id="b24"></a>

$$
\begin{aligned}\sum_{v\in V}f(x,v)&=\sum_{v\in V}f'(x,v)\\ &=\sum_{v\in V}f'(v,x)\quad\text{(because }f'\text{ obeys flow conservation)}\\ &=\sum_{v\in V}f(v,x).\end{aligned}
$$

<a id="b25"></a>

Finally, we prove that the value of the flow remains the same. Since s ∉ X, we have f(s, v) = f′(s, v) and f(v, x) = f′(v, x) for all vertices v ∈ V, and so

<a id="b26"></a>

$$
\begin{aligned}|f|&=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)\\&=\sum_{v\in V}f'(s,v)-\sum_{v\in V}f'(v,s)\\&=|f'|.\end{aligned}
$$
