# Solution to Exercise 22.4-4

Source page 327 · [中文](../zh/clrs-sup-3-s-22-4-4.md) · [目录](../目录.md)

[Question](clrs-22-4.md#b49)

<a id="b0"></a>

Let δ(u) be the shortest-path weight from s to u. Then we want to find δ(t).

<a id="b1"></a>

δ must satisfy

<a id="b2"></a>

$$
δ(s) = 0
$$

<a id="b3"></a>

δ(v) − δ(u) ≤ w(u, v) for all (u, v) ∈ E ([Lemma 22.10](clrs-22-5.md#b3)) ,

<a id="b4"></a>

where w(u, v) is the weight of edge (u, v).

<a id="b5"></a>

Thus x<sub>v</sub> = δ(v) is a solution to

<a id="b6"></a>

$$
\begin{aligned}x_{s}&=0\\x_{v}-x_{u}&\le w(u,v).\end{aligned}
$$

<a id="b7"></a>

To turn this into a set of inequalities of the required form, replace x<sub>s</sub> = 0 by x<sub>s</sub> ≤ 0 and −x<sub>s</sub> ≤ 0 (i.e., x<sub>s</sub> ≥ 0). The constraints are now

<a id="b8"></a>

$$
\begin{aligned}x_{s}&\le0,\\-x_{s}&\le0,\\x_{v}-x_{u}&\le w(u,v),\end{aligned}
$$

<a id="b9"></a>

which still has x<sub>v</sub> = δ(v) as a solution.

<a id="b10"></a>

However, δ isn’t the only solution to this set of inequalities. (For example, if all edge weights are nonnegative, all x<sub>i</sub> = 0 is a solution.) To force x<sub>t</sub> = δ(t) as required by the shortest-path problem, add the requirement to maximize (the objective function) x<sub>t</sub>. This additional maximization requirement does what we need because

<a id="b11"></a>

- max(x<sub>t</sub>) ≥ δ(t) because x<sub>t</sub> = δ(t) is part of one solution to the set of inequalities,

<a id="b12"></a>

- max(x<sub>t</sub>) ≤ δ(t) can be demonstrated by a technique similar to the proof of [Theorem 22.9](clrs-22-4.md#b29):

<a id="b13"></a>

Let p be a shortest path from s to t. Then by definition,

<a id="b14"></a>

$$
\delta(t)=\sum_{(u,v)\in p}w(u,v).
$$

<a id="b15"></a>

But for each edge (u, v) we have the inequality x<sub>v</sub> − x<sub>u</sub> ≤ w(u, v), so that

<a id="b16"></a>

$$
\delta(t)=\sum_{(u,v)\in p}w(u,v)\ge\sum_{(u,v)\in p}(x_{v}-x_{u})=x_{t}-x_{s}.
$$

<a id="b17"></a>

But x<sub>s</sub> = 0, so that x<sub>t</sub> ≤ δ(t).

<a id="b18"></a>

Note: Maximizing x<sub>t</sub> subject to the above inequalities solves the single-pair shortest-path problem when t is reachable from s and there are no negative-weight cycles. But if there is a negative-weight cycle, the inequalities have no feasible solution (as demonstrated in the proof of [Theorem 22.9](clrs-22-4.md#b29)); and if t is not reachable from s, then x<sub>t</sub> is unbounded.
