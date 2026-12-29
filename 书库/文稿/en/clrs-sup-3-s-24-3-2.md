# Solution to Exercise 24.3-2

Source page 362 · [中文](../zh/clrs-sup-3-s-24-3-2.md) · [目录](../目录.md)

[Question](clrs-24-3.md#b32)

<a id="b0"></a>

The proof is by inducation on the number of iterations of the Ford-Fulkerson method.

<a id="b1"></a>

<strong>Basis:</strong> The initial flow f equals 0 in all edges, so that |f | = 0.

<a id="b2"></a>

<strong>Inductive step:</strong> By the inductive hypothesis, at the start of each iteration, f(u, v) is an integer for all u, v ∈ V, so that $|f|=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)$ is also an integer. Moreover, all residual capacities are integer as well, since they are either f(u, v) for some u, v ∈ V or c(u, v) − f(u, v) for some u, v ∈ V and c(u, v) is an integer. Each iteration of the Ford-Fulkerson method updates the flow on each edge by c<sub>f</sub>(p), where p is the augmenting path found. Since c<sub>f</sub>(p) equals the residual capacity of some edge in p, it is an integer. Therefore, the change in f(u, v) for each u, v ∈ V is plus or minus an integer value, so that it remains an integer value.
