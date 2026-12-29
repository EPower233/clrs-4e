# Solution to Exercise 21.2-8

Source pages 540–541 · [中文](../zh/clrs-sup-2-s-21-2-8.md) · [目录](../目录.md)

[Question](clrs-21-2.md#b37)

<a id="b0"></a>

We start with the following lemma.

<a id="b1"></a>

#### Lemma

<a id="b2"></a>

Let T be a minimum spanning tree of G = (V, E), and consider a graph G′ = (V′, E′) for which G is a subgraph, i.e., V ⊆ V′ and E ⊆ E′. Let $\overline{T}=E-T$ be the edges of G that are not in T. Then there is a minimum spanning tree of G′ that includes no edges in $\overline{T}$.

<a id="b3"></a>

<strong><em>Proof</em></strong> By [Exercise 21.2-1](clrs-21-2.md#b29), there is a way to order the edges of E so that Kruskal’s algorithm, when run on G, produces the minimum spanning tree T. We will show that Kruskal’s algorithm, run on G′, produces a minimum spanning tree T′ that includes no edges in $\overline{T}$. We assume that the edges in E are considered in the same relative order when Kruskal’s algorithm is run on G and on G′. We first state and prove the following claim.

<a id="b4"></a>

#### Claim

<a id="b5"></a>

For any pair of vertices u, v ∈ V, if these vertices are in the same set after Kruskal’s algorithm run on G considers any edge (x, y) ∈ E, then they are in the same set after Kruskal’s algorithm run on G′ considers (x, y).

<a id="b6"></a>

<strong><em>Proof of claim</em></strong> Let us order the edges of E by nondecreasing weight as ⟨(x<sub>1</sub>, y<sub>1</sub>), (x<sub>2</sub>, y<sub>2</sub>), …, (x<sub>k</sub>, y<sub>k</sub>)⟩, where k = |E|. This sequence gives the order in which the edges of E are considered by Kruskal’s algorithm, whether it is run on G or on G′. We will use induction, with the inductive hypothesis that if u and v are in the same set after Kruskal’s algorithm run on G considers an edge (x<sub>i</sub>, y<sub>i</sub>), then they are in the same set after Kruskal’s algorithm run on G′ considers the same edge. We use induction on i.

<a id="b7"></a>

<strong>Basis:</strong> For the basis, i = 0. Kruskal’s algorithm run on G has not considered any edges, and so all vertices are in different sets. The inductive hypothesis holds trivially.

<a id="b8"></a>

<strong>Inductive step:</strong> We assume that any vertices that are in the same set after Kruskal’s algorithm run on G has considered edges ⟨(x<sub>1</sub>, y<sub>1</sub>), (x<sub>2</sub>, y<sub>2</sub>), …, (x<sub>i −1</sub>, y<sub>i −1</sub>)⟩ are in the same set after Kruskal’s algorithm run on G′ has considered the same edges. When Kruskal’s algorithm runs on G′, after it considers (x<sub>i −1</sub>, y<sub>i −1</sub>), it may consider some edges in E′ −E before considering (x<sub>i</sub>, y<sub>i</sub>). The edges in E′ −E may cause `UNION` operations to occur, but sets are never divided. Hence, any vertices that are in the same set after Kruskal’s algorithm run on G′ considers (x<sub>i −1</sub>, y<sub>i −1</sub>) are still in the same set when (x<sub>i</sub>, y<sub>i</sub>) is considered.

<a id="b9"></a>

When Kruskal’s algorithm run on G considers (x<sub>i</sub>, y<sub>i</sub>), either x<sub>i</sub> and y<sub>i</sub> are found to be in the same set or they are not.

<a id="b10"></a>

- If Kruskal’s algorithm run on G finds x<sub>i</sub> and y<sub>i</sub> to be in the same set, then no `UNION` operation occurs. The sets of vertices remain the same, and so the inductive hypothesis continues to hold after considering (x<sub>i</sub>, y<sub>i</sub>).

<a id="b11"></a>

- If Kruskal’s algorithm run on G finds x<sub>i</sub> and y<sub>i</sub> to be in different sets, then the operation `UNION`(x<sub>i</sub>, y<sub>i</sub>) will occur. Kruskal’s algorithm run on G′ will find that either x<sub>i</sub> and y<sub>i</sub> are in the same set or they are not. By the inductive hypothesis, when edge (x<sub>i</sub>, y<sub>i</sub>) is considered, all vertices in x<sub>i</sub>’s set when Kruskal’s algorithm runs on G are in x<sub>i</sub>’s set when Kruskal’s algorithm runs on G′, and the same holds for y<sub>i</sub>. Regardless of whether Kruskal’s algorithm run on G′ finds x<sub>i</sub> and y<sub>i</sub> to already be in the same set, their sets are united after considering (x<sub>i</sub>, y<sub>i</sub>), and so the inductive hypothesis continues to hold after considering (x<sub>i</sub>, y<sub>i</sub>). (claim) ∎

<a id="b12"></a>

With the claim in hand, we suppose that some edge $(u,v)\in\overline{T}$ is placed into T′. That means that Kruskal’s algorithm run on G found u and v to be in the same set (since $(u,v)\in\overline{T}$) but Kruskal’s algorithm run on G′ found u and v to be in different sets (since (u, v) is placed into T′). This fact contradicts the claim, and we conclude that no edge in $\overline{T}$ is placed into T′. Thus, by running Kruskal’s algorithm on G and G′, we demonstrate that there exists a minimum spanning tree of G′ that includes no edges in $\overline{T}$. (lemma) ∎

<a id="b13"></a>

We use this lemma as follows. Let G′ = (V′, E′) be the graph G = (V, E) with the one new vertex and its incident edges added. Suppose that we have a minimum spanning tree T for G. We compute a minimum spanning tree for G′ by creating the graph G′′ = (V′, E′′), where E′′ consists of the edges of T and the edges in E′ − E (i.e., the edges added to G that made G′), and then finding a minimum spanning tree T′ for G′′. By the lemma, there is a minimum spanning tree for G′ that includes no edges of E − T. In other words, G′ has a minimum spanning tree that includes only edges in T and E′ − E; these edges comprise exactly the set E′′. Thus, the the minimum spanning tree T′ of G′′ is also a minimum spanning tree of G′.

<a id="b14"></a>

Even though the proof of the lemma uses Kruskal’s algorithm, we are not required to use this algorithm to find T′. We can find a minimum spanning tree by any means we choose. Let us use Prim’s algorithm with a Fibonacci-heap min-priority queue. Since |V′| = |V | + 1 and |E′′| ≤ 2 |V | − 1 (E′′ contains the |V | − 1 edges of T and at most |V | edges in E′ − E), it takes O(V) time to construct G′′, and the run of Prim’s algorithm with a Fibonacci-heap min-priority queue takes time O(E′′ + V′ lg V′) = O(V lg V). Thus, if we are given a minimum spanning tree of G, we can compute a minimum spanning tree of G′ in O(V lg V) time.
