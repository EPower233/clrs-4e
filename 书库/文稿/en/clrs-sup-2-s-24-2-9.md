# Solution to Exercise 24.2-9

Source page 618 · [中文](../zh/clrs-sup-2-s-24-2-9.md) · [目录](../目录.md)

[Question](clrs-24-2.md#b144)

<a id="b0"></a>

The augmented flow f ↑ f′ satisfies the flow conservation property but not the capacity constraint property.

<a id="b1"></a>

First, we prove that f ↑ f′ satisfies the flow conservation property. We note that if edge (u, v) ∈ E, then (v, u) ∉ E and f′(v, u) = 0. Thus, we can rewrite the definition of flow augmentation (equation (24.4)), when applied to two flows, as

<a id="b2"></a>

$$
(f\uparrow f')(u,v)=\begin{cases}f(u,v)+f'(u,v)&\text{if }(u,v)\in E,\\0&\text{otherwise}.\end{cases}
$$

<a id="b3"></a>

The definition implies that the new flow on each edge is simply the sum of the two flows on that edge. We now prove that in f ↑ f′, the net incoming flow for each vertex equals the net outgoing flow. Let u ∉ {s, t} be any vertex of G. We have

<a id="b4"></a>

$$
\begin{aligned}&\sum_{v\in V}(f\uparrow f')(v,u)\\&\qquad=\sum_{v\in V}(f(v,u)+f'(v,u))\\&\qquad=\sum_{v\in V}f(v,u)+\sum_{v\in V}f'(v,u)\end{aligned}
$$

<a id="b5"></a>

$$
=\sum_{v\in V}f(u,v)+\sum_{v\in V}f^{\prime}(u,v)
$$

(because f, f′ obey flow conservation)

<a id="b6"></a>

$$
\begin{aligned}&=\sum_{v\in V}(f(u,v)+f'(u,v))\\&=\sum_{v\in V}(f\uparrow f')(u,v).\end{aligned}
$$

<a id="b7"></a>

We conclude that f ↑ f′ satisfies flow conservation.

<a id="b8"></a>

We now show that f ↑ f′ need not satisfy the capacity constraint by giving a simple counterexample. Let the flow network G have just a source and a target vertex, with a single edge (s, t) having c(s, t) = 1. Define the flows f and f′ to have f(s, t) = f′(s, t) = 1. Then, we have (f ↑ f′)(s, t) = 2 &gt; c(s, t). We conclude that f ↑ f′ need not satisfy the capacity constraint.
