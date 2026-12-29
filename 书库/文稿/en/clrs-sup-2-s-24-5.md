# Solution to Problem 24-5

Source pages 630–632 · [中文](../zh/clrs-sup-2-s-24-5.md) · [目录](../目录.md)

[Question](clrs-24-problems.md#b24)

<a id="b0"></a>

<strong><em>a.</em></strong> The capacity of a cut is defined to be the sum of the capacities of the edges crossing it. Since the number of such edges is at most |E|, and the capacity of each edge is at most C, the capacity of <em>any</em> cut of G is at most C |E|.

<a id="b1"></a>

<strong><em>b.</em></strong> The capacity of an augmenting path is the minimum capacity of any edge on the path, so that we are looking for an augmenting path whose edges <em>all</em> have capacity at least K. Perform a breadth-first search or depth-first-search as usual to find the path, considering only edges with residual capacity at least K. (Treat lower-capacity edges as though they don’t exist.) This search takes O(V + E) = O(E) time. (Note that |V | = O(E) in a flow network.)

<a id="b2"></a>

<strong><em>c.</em></strong> `MAX-FLOW-BY-SCALING` uses the Ford-Fulkerson method. It repeatedly augments the flow along an augmenting path until there are no augmenting paths with capacity at least 1. Since all the capacities are integers, and the capacity of an augmenting path is positive, when there are no augmenting paths with capacity at least 1, there must be no augmenting paths whatsoever in the residual network. Thus, by the max-flow min-cut theorem, `MAX-FLOW-BY-SCALING` returns a maximum flow.

<a id="b3"></a>

<strong><em>d.</em></strong> • The first time line 4 is executed, the capacity of any edge in G<sub>f</sub> equals its capacity in G, and by part (a) the capacity of a minimum cut of G is at most C |E|. Initially K = 2<sup>⌊lgC⌋</sup>, and so 2K = 2 ⋅ 2<sup>⌊lgC⌋</sup> = 2<sup>⌊lgC⌋+1</sup> &gt; 2<sup>lgC</sup> = C. Thus, the capacity of a minimum cut of G<sub>f</sub> is initially less than 2K |E|.

<a id="b4"></a>

- The other times line 4 is executed, K has just been halved, and so the capacity of a cut of G<sub>f</sub> is at most 2K |E| at line 4 if and only if that capacity was at most K |E| when the <strong>while</strong> loop of lines 5–6 last terminated. Thus, we want to show that when line 7 is reached, the capacity of a minimum cut of G<sub>f</sub> is at most K |E|.

<a id="b5"></a>

Let G<sub>f</sub> be the residual network when line 7 is reached. Upon reaching line 7, G<sub>f</sub> contains no augmenting path with capacity at least K. Therefore, a maximum flow f′ in G<sub>f</sub> has value |f′| &lt; K |E|. Then, by the max-flow min-cut theorem, a minimum cut in G<sub>f</sub> has capacity less than K |E|.

<a id="b6"></a>

<strong><em>e.</em></strong> By part (d), when line 4 is reached, the capacity of a minimum cut of G<sub>f</sub> is at most 2K |E|, and thus the maximum flow in G<sub>f</sub> has value at most 2K |E|. The following lemma shows that the value of a maximum flow in G equals the value of the current flow f in G plus the value of a maximum flow in G<sub>f</sub>.

<a id="b7"></a>

#### Lemma

<a id="b8"></a>

Let f be a flow in flow network G, and f′ be a maximum flow in the residual network G<sub>f</sub>. Then f ↑ f′ is a maximum flow in G.

<a id="b9"></a>

<strong><em>Proof</em></strong> By the max-flow min-cut theorem, |f′| = c<sub>f</sub>(S, T) for some cut (S, T) of G<sub>f</sub>, which is also a cut of G. By [Lemma 24.4](clrs-24-2.md#b65), |f | = f(S, T). By [Lemma 24.1](clrs-24-2.md#b22), f ↑ f′ is a flow in G with value |f ↑ f′| = |f | + |f′|. We will show that |f | + |f′| = c(S, T) which, by the max-flow min-cut theorem, will prove that f ↑ f′ is a maximum flow in G.

<a id="b10"></a>

We have

<a id="b11"></a>

$$
\begin{aligned}|f|+|f'|&=f(S,T)+c_f(S,T)\\ &=\left(\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)\right)+\sum_{u\in S}\sum_{v\in T}c_f(u,v)\\ &=\left(\sum_{u\in S,v\in T}f(u,v)-\sum_{u\in S,v\in T}f(v,u)\right)\\ &\qquad{}+\left(\sum_{\substack{u\in S,v\in T,\\(u,v)\in E}}c(u,v)-\sum_{\substack{u\in S,v\in T,\\(u,v)\in E}}f(u,v)+\sum_{\substack{u\in S,v\in T,\\(v,u)\in E}}f(v,u)\right).\end{aligned}
$$

<a id="b12"></a>

Noting that (u, v) ∉ E implies f(u, v) = 0, we have that

<a id="b13"></a>

$$
\sum_{u\in S,v\in T}f(u,v)=\sum_{\substack{u\in S,v\in T,\\(u,v)\in E}}f(u,v).
$$

<a id="b14"></a>

Similarly,

<a id="b15"></a>

$$
\sum_{u\in S,v\in T}f(v,u)=\sum_{\substack{u\in S,v\in T,\\(v,u)\in E}}f(v,u).
$$

<a id="b16"></a>

Thus, the summations of f(u, v) cancel each other out, as do the summations of f(v, u). Therefore,

<a id="b17"></a>

$$
\begin{aligned}|f|+|f'|&=\sum_{\substack{u\in S,v\in T,\\(u,v)\in E}}c(u,v)\\&=\sum_{u\in S}\sum_{v\in T}c(u,v)\end{aligned}
$$

<a id="b18"></a>

$$
=c(S,T).
$$

(lemma) ∎

<a id="b19"></a>

By this lemma, we see that the value of a maximum flow in G is at most 2K |E| more than the value of the current flow f in G. Every time the inner <strong>while</strong> loop finds an augmenting path of capacity at least K, the flow in G increases by at least K. Since the flow cannot increase by more than 2K |E|, the loop executes at most (2K |E|)/K = 2 |E| times.

<a id="b20"></a>

<strong><em>f.</em></strong> The time complexity is dominated by the <strong>while</strong> loop of lines 4–7. (The lines outside the loop take O(E) time.) The outer <strong>while</strong> loop executes O(lg C) times, since K is initially O(C) and is halved on each iteration, until K &lt; 1. By part (e), the inner <strong>while</strong> loop executes O(E) times for each value of K, and by part (b), each iteration takes O(E) time. Thus, the total time is O(E<sup>2</sup> lg C).
