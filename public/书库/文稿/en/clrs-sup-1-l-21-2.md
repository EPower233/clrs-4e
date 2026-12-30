# Growing a minimum spanning tree

Source pages 232–234 · [中文](../zh/clrs-sup-1-l-21-2.md) · [目录](../目录.md)

[Textbook](clrs-21-1.md#b0)

<a id="b0"></a>

Some properties of an MST:

<a id="b1"></a>

- It has |V | − 1 edges.

<a id="b2"></a>

- It has no cycles.

<a id="b3"></a>

- It might not be unique.

<a id="b4"></a>

### Building up the solution

<a id="b5"></a>

- Build a set A of edges.

<a id="b6"></a>

- Initially, A has no edges.

<a id="b7"></a>

- As edges are added to A, maintain a loop invariant:

<a id="b8"></a>

> <strong>Loop invariant:</strong> A is a subset of some MST.

<a id="b9"></a>

- Add only edges that maintain the invariant. If A is a subset of some MST, an edge (u, v) is <strong><em>safe</em></strong> for A if and only if A ∪ {(u, v)} is also a subset of some MST. So add only safe edges.

<a id="b10"></a>

### Generic MST algorithm

<a id="b11"></a>

```
GENERIC-MST(G, w)
  A = ∅
  while A does not form a spanning tree
    find an edge (u, v) that is safe for A
    A = A ∪ {(u, v)}
  return A
```

<a id="b12"></a>

Use the loop invariant to show that this generic algorithm works.

<a id="b13"></a>

<strong>Initialization:</strong> The empty set trivially satisfies the loop invariant.

<a id="b14"></a>

<strong>Maintenance:</strong> Since only safe edges are added, A remains a subset of some MST.

<a id="b15"></a>

<strong>Termination:</strong> The loop must terminate by the time it considers all edges. All edges added to A are in an MST, so upon termination. A is a spanning tree that is also an MST.

<a id="b16"></a>

### Finding a safe edge

<a id="b17"></a>

How to find safe edges?

<a id="b18"></a>

Let’s look at the example. Edge (c, f) has the lowest weight of any edge in the graph. Is it safe for A = ∅?

<a id="b19"></a>

Intuitively: Let S ⊂ V be any proper subset of vertices that includes c but not f (so that f is in V − S). In any MST, there has to be one edge (at least) that connects S with V − S. Why not choose the edge with minimum weight? (Which would be (c, f) in this case.)

<a id="b20"></a>

Some definitions: Let S ⊂ V and A ⊆ E.

<a id="b21"></a>

- A <strong><em>cut</em></strong> (S, V − S) is a partition of vertices into disjoint sets S and V − S.

> 校注　原页在句末交换了 S 和 V。割 (S, V − S) 将顶点集 V 划分为两个不相交的集合 S 和 V − S。

<a id="b22"></a>

- Edge (u, v) ∈ E <strong><em>crosses</em></strong> cut (S, V − S) if one endpoint is in S and the other is in V − S.

<a id="b23"></a>

- A cut <strong><em>respects</em></strong> A if and only if no edge in A crosses the cut.

<a id="b24"></a>

- An edge is a <strong><em>light edge</em></strong> crossing a cut if and only if its weight is minimum over all edges crossing the cut. For a given cut, there can be &gt; 1 light edge crossing it.

<a id="b25"></a>

#### Theorem

<a id="b26"></a>

Let A be a subset of some MST, (S, V − S) be a cut that respects A, and (u, v) be a light edge crossing (S, V − S). Then (u, v) is safe for A.

<a id="b27"></a>

<strong><em>Proof</em></strong> Let T be an MST that includes A.

<a id="b28"></a>

If T contains (u, v), done.

<a id="b29"></a>

So now assume that T does not contain (u, v). Construct a different MST T′ that includes A ∪ {(u, v)}.

<a id="b30"></a>

Recall: a tree has unique path between each pair of vertices. Since T is an MST, it contains a unique path p between u and v. Path p must cross the cut(S, V − S) at least once. Let (x, y) be an edge of p that crosses the cut. From how we chose (u, v), must have w(u, v) ≤ w(x, y).

<a id="b31"></a>

![Diagram from Growing a minimum spanning tree](../../assets/supfig/c098.svg)

<a id="b32"></a>

> \[Except for the dashed edge (u, v), all edges shown are in T. A is some subset of the edges of T, but A cannot contain any edges that cross the cut (S, V − S), since this cut respects A. Edges with heavy lines are the path p.\]

<a id="b33"></a>

Since the cut respects A, edge (x, y) is not in A.

<a id="b34"></a>

To form T′ from T:

<a id="b35"></a>

- Remove (x, y). Breaks T into two components.

<a id="b36"></a>

- Add (u, v). Reconnects.

<a id="b37"></a>

So T′ = T − {(x, y)} ∪ {(u, v)}.

<a id="b38"></a>

T′ is a spanning tree.

<a id="b39"></a>

$$
\begin{aligned}w(T^{\prime})&=w(T)-w(x,y)+w(u,v)\\&\le w(T),\end{aligned}
$$

<a id="b40"></a>

since w(u, v) ≤ w(x, y). Since T′ is a spanning tree, w(T′) ≤ w(T), and T is an MST, then T′ must be an MST.

<a id="b41"></a>

Need to show that (u, v) is safe for A:

<a id="b42"></a>

- A ⊆ T and $(x,y)\notin A\Rightarrow A\subseteq T^{\prime}$.

<a id="b43"></a>

- A ∪ {(u, v)} ⊆ T′.

<a id="b44"></a>

- Since T′ is an MST, (u, v) is safe for A. (theorem) ∎

<a id="b45"></a>

So, in `GENERIC-MST`:

<a id="b46"></a>

- A is a forest containing connected components. Initially, each component is a single vertex.

<a id="b47"></a>

- Any safe edge merges two of these components into one. Each component is a tree.

<a id="b48"></a>

- Since an MST has exactly |V | − 1 edges, the <strong>for</strong> loop iterates |V | − 1 times. Equivalently, after adding |V |−1 safe edges, we’re down to just one component.

<a id="b49"></a>

#### Corollary

<a id="b50"></a>

If C = (V<sub>C</sub>, E<sub>C</sub>) is a connected component in the forest G<sub>A</sub> = (V, A) and (u, v) is a light edge connecting C to some other component in G<sub>A</sub> (i.e., (u, v) is a light edge crossing the cut (V<sub>C</sub>, V − V<sub>C</sub>)), then (u, v) is safe for A.

<a id="b51"></a>

<strong><em>Proof</em></strong> Set S = V<sub>C</sub> in the theorem. (corollary) ∎

<a id="b52"></a>

This idea naturally leads to the algorithm known as Kruskal’s algorithm to solve the minimum-spanning-tree problem.
