# Solution to Exercise 24.2-12

Source pages 620–621 · [中文](../zh/clrs-sup-2-s-24-2-12.md) · [目录](../目录.md)

<a id="b0"></a>

The idea of the proof is that if f(v, s) = 1, then there must exist a cycle containing the edge (v, s) and for which each edge carries one unit of flow. If we reduce the flow on each edge in the cycle by one unit, we can reduce f(v, s) to 0 without affecting the value of the flow.

<a id="b1"></a>

Given the flow network G and the flow f, we say that vertex y is <em>flow-connected</em> to vertex z if there exists a path p from y to z such that each edge of p has a positive flow on it. We also define y to be flow-connected to itself. In particular, s is flow-connected to s.

<a id="b2"></a>

We start by proving the following lemma:

<a id="b3"></a>

#### Lemma

<a id="b4"></a>

Let G = (V, E) be a flow network and f be a flow in G. If s is not flow-connected

<a id="b5"></a>

to v, then f(v, s) = 0.

<a id="b6"></a>

<strong><em>Proof</em></strong> The idea is that since s is not flow-connected to v, there cannot be any flow from s to v. By using flow conservation, we will prove that there cannot be any flow from v to s either, and thus that f(v, s) = 0.

<a id="b7"></a>

Let Y be the set of all vertices y such that s is flow-connected to y. By applying flow conservation to vertices in V − Y and taking the sum, we obtain

<a id="b8"></a>

$$
\sum_{z\in V-Y}\sum_{x\in V}f(x,z)=\sum_{z\in V-Y}\sum_{x\in V}f(z,x).
$$

<a id="b9"></a>

Partitioning V into Y and V − Y gives

<a id="b10"></a>

$$
\begin{aligned}&\sum_{z\in V-Y}\sum_{x\in V-Y}f(x,z)+\sum_{z\in V-Y}\sum_{x\in Y}f(x,z)\\ &\qquad\qquad=\sum_{z\in V-Y}\sum_{x\in V-Y}f(z,x)+\sum_{z\in V-Y}\sum_{x\in Y}f(z,x).\end{aligned}\tag{†}
$$

<a id="b11"></a>

But we have

<a id="b12"></a>

$$
\sum_{z\in V-Y}\sum_{x\in V-Y}f(x,z)=\sum_{z\in V-Y}\sum_{x\in V-Y}f(z,x),
$$

<a id="b13"></a>

since the left-hand side is the same as the right-hand side, except for a change of variable names x and z. We also have

<a id="b14"></a>

$$
\sum_{z\in V-Y}\sum_{x\in Y}f(x,z)=0,
$$

<a id="b15"></a>

since the flow from any vertex in Y to any vertex in V − Y must be 0. Thus, equation (†) simplifies to

<a id="b16"></a>

$$
\sum_{z\in V-Y}\sum_{x\in Y}f(z,x)=0.
$$

<a id="b17"></a>

The above equation implies that f(z, x) = 0 for each z ∈ V − Y and x ∈ Y. In particular, since v ∈ V − Y and s ∈ Y, we have that f(v, s) = 0. ∎

<a id="b18"></a>

Now, we show how to construct the required flow f′. By the contrapositive of the lemma, f(v, s) &gt; 0 implies that s is flow-connected to v through some path p.

<a id="b19"></a>

Let path p′ be the path s<sup>p</sup>⇝ v → s. Path p′ is a cycle that has positive flow on each edge. Because we assume that all edge capacities are integers, the flow on each edge of p′ is at least 1. If we subtract 1 from each edge of the cycle to obtain a flow f′, then f′ still satisfies the properties of a flow network and has the same value as |f |. Because edge (v, s) is in the cycle, we have that f′(v, s) =

<a id="b20"></a>

$$
f(v,\allowbreak  s) - 1 = 0 .
$$

<a id="b21"></a>

The algorithm, therefore, is to find a path p from s to v in which each edge carries positive flow, using either breadth-first search or depth-first search. Assuming that each vertex has at least one entering edge or one leaving edge, the undirected version of the residual graph G<sub>f</sub> is connected, and so |E<sub>f</sub> | ≥ |V | − 1. The search for

<a id="b22"></a>

path p then takes O(E) time. Since the cycle s<sup>p</sup>⇝ v → s has at most |E| edges, we can reduce the flow on all edges in the cycle in O(E) time.
