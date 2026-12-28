# Solution to Problem 21-3

Source pages 544–546 · [中文](../zh/clrs-sup-2-s-21-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>a.</em></strong> The tree T that `MAYBE-MST-A` returns is a minimum spanning tree.

<a id="b1"></a>

To see that T is a spanning tree, note that it consists only of edges that, if not included, result in a disconnected graph. By [Theorem B.2](clrs-b-5.md#b4), T is a tree. Since no part of it disconnects any vertex in G, it must be a spanning tree.

<a id="b2"></a>

To see why T is a <em>minimum</em> spanning tree, consider each edge e ∈ T. At the time the <strong>for</strong> loop considers e, suppose that e had <em>not</em> been left in T. Then T would be disconnected, so that we could define a cut (S, V − S), where S consists of the vertices in one side of the disconnected T, and V − S consists of the vertices in the other side. All other edges in E with weights greater than or equal to w(e) and that cross the cut (S, V − S) have already been considered and removed from T, for otherwise T − {e} would be connected. Therefore, e is a light edge crossing the cut (S, V − S). Letting A be the edges within S and within V − S that are used in a minimum spanning tree, and e being a light edge crossing the cut, [Theorem 21.1](clrs-21-1.md#b13) says that e is safe to add to the minimum spanning tree.

<a id="b3"></a>

<strong><em>Implementation:</em></strong> Sort the edges by weight in O(E lg E) = O(E lg V) time. Represent T using adjacency lists, so that initially, T is a copy of G. To check whether T − {e} is connected, run breadth-first search and see whether any vertices have an infinite shortest-path distance, taking O(V + E) = O(E) time (O(E) because G being connected implies that |E| ≥ |V | − 1). Sorting happens just once, breadth-first search is run O(E) times, and edges are removed from T at total of O(E) times. Therefore, the total running time is

<a id="b4"></a>

$$
O(E\lg V+E^2+E)=O(E^2).
$$

<a id="b5"></a>

<strong><em>b.</em></strong> `MAYBE-MST-B` does not necessarily produce a minimum spanning tree. For a counterexample, let G = (V, E) be a complete graph on three vertices, where V = {x, y, z} and E = {(x, y), (y, z), (x, z)}. Let w(x, y) = w(y, z) = 1 and w(x, z) = 2. If `MAYBE-MST-B` takes edge (x, z) first, it adds it to T, and T will contain either {(x, y), (x, z)} or {(y, z), (x, z)}. Either way, w(T) = 3, which is more than the weight 2 of the minimum spanning tree, which has edges

<a id="b6"></a>

$$
\{ (x,\allowbreak  y),\allowbreak  (y,\allowbreak  z)\} .
$$

<a id="b7"></a>

<strong><em>Implementation:</em></strong> `MAYBE-MST-B` can be implemented in a similar manner to Kruskal’s algorithm. Maintain disjoint sets of vertices. To check for a cycle, check whether the endpoints of edge e are in the same set by calling `FIND-SET` on each endpoint and see whether the results are equal. When adding e to T, also perform a `UNION` on the sets containing e’s endpoints. There are |V | `MAKE-SET` operations, 2 |E| `FIND-SET` operations, and |V | − 1 `UNION` operations. Using the disjoint-set forest representation with the path-compression and union-by-rank heuristics, the running time is O(E α(V)).

<a id="b8"></a>

<strong><em>c.</em></strong> `MAYBE-MST-C` returns a minimum spanning tree. We will use a loop invariant to prove it. Note that as the algorithm progresses, the set T of edges is a forest and not necessarily a single tree. Suppose that the edges are considered in the order e<sub>1</sub>, e<sub>2</sub>, …, e<sub>|E|</sub>. Let E<sub>k</sub> = {e<sub>1</sub>, e<sub>2</sub>, …, e<sub>k</sub>} be the first k edges considered, where E<sub>0</sub> = ∅, and let V<sub>k</sub> be the set of vertices that any edge in E<sub>k</sub> is incident on, so that V<sub>0</sub> = ∅. Let G<sub>k</sub> = (V<sub>k</sub>, E<sub>k</sub>).

<a id="b9"></a>

### Loop invariant:

<a id="b10"></a>

After considering the first k edges, T is a minimum spanning forest for the graph G<sub>k</sub>.

<a id="b11"></a>

<strong>Initialization:</strong> Initially, G<sub>0</sub> has no edges and T is empty.

<a id="b12"></a>

<strong>Maintenance:</strong> Assume that after considering the first k edges, T is a minimum spanning forest for G<sub>k</sub>. The next edge considered is e<sub>k +1</sub> = (u, v) for some vertices u, v ∈ V. There are three cases to consider.

<a id="b13"></a>

- Case 1: $u,v\notin V_{k}$. Then e<sub>k</sub> forms its own tree in the forest T, spanning u and v, which have not been seen before. We have V<sub>k +1</sub> = V<sub>k</sub> ∪ {u, v} and E<sub>k +1</sub> = E<sub>k</sub> ∪ e<sub>k +1</sub>, and T is a minimum spanning forest for G<sub>k</sub> =

<a id="b14"></a>

$$
(V_{k},\allowbreak  E_{k}) .
$$

<a id="b15"></a>

- Case 2: Exactly one of u and v is in V<sub>k</sub>. Assume without loss of generality that u ∈ V<sub>k</sub> and $v\notin V_{k}$. Then, since edge e<sub>k +1</sub> newly connects v to some tree in T, this edge cannot cause a cycle to occur. We have V<sub>k +1</sub> = V<sub>k</sub> ∪ {v} and E<sub>k +1</sub> = E<sub>k</sub> ∪ e<sub>k +1</sub>, and T is a minimum spanning forest for G<sub>k</sub> = (V<sub>k</sub>, E<sub>k</sub>).

<a id="b16"></a>

- Case 3: u, v ∈ V<sub>k</sub>. Since T was a spanning forest before adding edge e<sub>k +1</sub>, either e<sub>k +1</sub> connects two distinct trees in T, or it creates a cycle. In the former case, e<sub>k +1</sub> must be the first edge considered that connects these two trees, for otherwise some other edge connecting them would have been considered and added to T. By [Corollary 21.2](clrs-21-1.md#b28), e<sub>k +1</sub> can be added to T. In the latter case, adding e<sub>k +1</sub> into T creates a cycle within some tree in T that was a minimum spanning tree for its component of G<sub>k</sub>. Removing any edge from that cycle will restore that tree being a spanning tree for that component, and by removing the maximum-weight edge, that tree is a minimum spanning tree for that component. Thus, T is a minimum spanning forest for G<sub>k</sub> = (V<sub>k</sub>, E<sub>k</sub>).

<a id="b17"></a>

<strong>Termination:</strong> The procedure terminates once all |E| edges have been examined. At that point, all vertices have been seen as endpoints of the edges, and so G<sub>|E|</sub> = G. Therefore, T is a minimum spanning tree for G<sub>|E|</sub> = G.

<a id="b18"></a>

<strong><em>Implementation:</em></strong> Represent T using adjacency lists. In each iteration, determine whether adding an edge causes a cycle by running breadth-first search from one of the endpoints of the edge. If we explore an edge (x, y) from vertex x and find that y.d ≠ ∞ and y.π ≠ x, then there is a cycle containing vertex y. The breadth-first searches will all be in T which, because it is a tree, has at most |V | − 1 edges. Thus, each breadth-first search runs in O(V) time. Adding an edge to T takes O(1) time. Since there are |E| edges considered, the running time is O(VE).
