# Strongly connected components

Source pages 493–497 · [中文](../zh/clrs-sup-2-l-20-5.md) · [目录](../目录.md)

[Textbook](clrs-20-5.md#b0)

<a id="b0"></a>

Given directed graph G = (V, E).

<a id="b1"></a>

A <strong><em>strongly connected component</em></strong> (<strong><em>SCC</em></strong>) of G is a maximal set of vertices C ⊆ V such that for all u, v ∈ C, both u ⇝ v and v ⇝ u.

<a id="b2"></a>

#### Example

<a id="b3"></a>

> \[Don’t show discovery/finish times yet.\]

<a id="b4"></a>

![Diagram from Strongly connected components](../../assets/supfig/c093.svg)

<a id="b5"></a>

Algorithm uses G<sup>T</sup> = <strong><em>transpose</em></strong> of G.

<a id="b6"></a>

- G<sup>T</sup> = (V, E<sup>T</sup>), E<sup>T</sup> = {(u, v): (v, u) ∈ E}.

<a id="b7"></a>

- G<sup>T</sup> is G with all edges reversed.

<a id="b8"></a>

Can create G<sup>T</sup> in Θ(V + E) time if using adjacency lists.

<a id="b9"></a>

#### Observation

<a id="b10"></a>

G and G<sup>T</sup> have the <em>same</em> SCC’s. (u and v are reachable from each other in G if and only if reachable from each other in G<sup>T</sup>.)

<a id="b11"></a>

### Component graph

<a id="b12"></a>

- G<sup>SCC</sup> = (V<sup>SCC</sup>, E<sup>SCC</sup>).

<a id="b13"></a>

- V<sup>SCC</sup> has one vertex for each SCC in G.

<a id="b14"></a>

- E<sup>SCC</sup> has an edge if there’s an edge between the corresponding SCC’s in G.

<a id="b15"></a>

For our example:

<a id="b16"></a>

![Diagram from Strongly connected components](../../assets/supfig/c094.svg)

<a id="b17"></a>

#### Lemma

<a id="b18"></a>

G<sup>SCC</sup> is a dag. More formally, let C and C′ be distinct SCC’s in G, let u, v ∈ C, u′, v′ ∈ C′, and suppose there is a path u ⇝ u′ in G. Then there cannot also be a path v′ ⇝ v in G.

<a id="b19"></a>

<strong><em>Proof</em></strong> Suppose there is a path v′ ⇝ v in G. Then there are paths u ⇝ u′ ⇝ v′ and v′ ⇝ v ⇝ u in G. Therefore, u and v′ are reachable from each other, so they are not in separate SCC’s. (lemma) ∎

<a id="b20"></a>

```
SCC(G)
  call DFS(G) to compute finish times u.f for each vertex u
  create G^{T}
  call DFS(G^{T}), but in the main loop, consider vertices in order of decreasing u.f
    (as computed in first DFS)
  output the vertices in each tree of the depth-first forest formed in second DFS
    as a separate SCC
```

<a id="b21"></a>

Example:

<a id="b22"></a>

1\. Do DFS in G. \[Now show discovery and finish times in G.\]

<a id="b23"></a>

2\. G<sup>T</sup>.

<a id="b24"></a>

3\. DFS in G<sup>T</sup>. \[Discovery and finish times are from first DFS in G. Roots in second DFS in G<sup>T</sup> are drawn with heavy outlines, tree edges in second DFS are drawn with heavy lines.\]

<a id="b25"></a>

![Diagram from Strongly connected components](../../assets/supfig/c095.svg)

<a id="b26"></a>

Time: Θ(V + E).

<a id="b27"></a>

How can this possibly work?

<a id="b28"></a>

#### Idea

<a id="b29"></a>

By considering vertices in second DFS in decreasing order of finish times from first DFS, visiting vertices of the component graph in topological sort order.

<a id="b30"></a>

To prove that it works, first deal with 2 notational issues:

<a id="b31"></a>

- Will be discussing u.d and u.f. These always refer to <em>first</em> DFS.

<a id="b32"></a>

- Extend notation for d and f to sets of vertices U ⊆ V:

<a id="b33"></a>

- d(U) = min {u.d: u ∈ U} (earliest discovery time in U)

<a id="b34"></a>

- f(U) = max {u.f: u ∈ U} (latest finish time in U)

<a id="b35"></a>

#### Lemma

<a id="b36"></a>

Let C and C′ be distinct SCC’s in G = (V, E). Suppose that there is an edge (u, v) ∈ E such that u ∈ C and v ∈ C′.

<a id="b37"></a>

![Diagram from Strongly connected components](../../assets/supfig/c096.svg)

<a id="b38"></a>

Then f(C) &gt; f(C′).

<a id="b39"></a>

<strong><em>Proof</em></strong> Two cases, depending on which SCC had the first discovered vertex during the first DFS.

<a id="b40"></a>

- If d(C) &lt; d(C′), let x be the first vertex discovered in C. At time x.d, all vertices in C and C′ are white. Thus, there exist paths of white vertices from x to all vertices in C and C′.

<a id="b41"></a>

By the white-path theorem, all vertices in C and C′ are descendants of x in depth-first tree.

<a id="b42"></a>

By the parenthesis theorem, x.f = f(C) &gt; f(C′).

<a id="b43"></a>

- If d(C) &gt; d(C′), let y be the first vertex discovered in C′. At time y.d, all vertices in C′ are white and there is a white path from y to each vertex in C′ ⇒ all vertices in C′ become descendants of y. Again, y.f = f(C′).

<a id="b44"></a>

At time y.d, all vertices in C are white.

<a id="b45"></a>

By earlier lemma, since there is an edge (u, v), we cannot have a path from C′ to C.

<a id="b46"></a>

So no vertex in C is reachable from y.

<a id="b47"></a>

Therefore, at time y.f, all vertices in C are still white.

<a id="b48"></a>

Therefore, for all w ∈ C, w.f &gt; y.f, which implies that f(C) &gt; f(C′). (lemma) ∎

<a id="b49"></a>

#### Corollary

<a id="b50"></a>

Let C and C′ be distinct SCC’s in G = (V, E). Suppose there is an edge (u, v) ∈ E<sup>T</sup>, where u ∈ C and v ∈ C′. Then f(C) &lt; f(C′).

<a id="b51"></a>

<strong><em>Proof</em></strong> (u, v) ∈ E<sup>T</sup> ⇒ (v, u) ∈ E. Since SCC’s of G and G<sup>T</sup> are the same, f(C′) &gt; f(C). (corollary) ∎

<a id="b52"></a>

#### Corollary

<a id="b53"></a>

Let C and C′ be distinct SCC’s in G = (V, E), and suppose that f(C) &gt; f(C′). Then there cannot be an edge from C to C′ in G<sup>T</sup>.

<a id="b54"></a>

<strong><em>Proof</em></strong> It’s the contrapositive of the previous corollary. ∎

<a id="b55"></a>

Now we have the intuition to understand why the SCC procedure works.

<a id="b56"></a>

The second DFS, on G<sup>T</sup>, starts with an SCC C such that f(C) is maximum. The second DFS starts from some x ∈ C, and it visits all vertices in C. The corollary says that since f(C) &gt; f(C′) for all C′ ≠ C, there are no edges from C to C′ in G<sup>T</sup>.

<a id="b57"></a>

Therefore, the second DFS visits <em>only</em> vertices in C.

<a id="b58"></a>

Which means that the depth-first tree rooted at x contains <em>exactly</em> the vertices of C.

<a id="b59"></a>

The next root chosen in the second DFS is in SCC C′ such that f(C′) is maximum over all SCC’s other than C. DFS visits all vertices in C′, but the only edges out of C′ go to C, <em>which we’ve already visited</em>.

<a id="b60"></a>

Therefore, the only tree edges will be to vertices in C′.

<a id="b61"></a>

The process continues.

<a id="b62"></a>

Each root chosen for the second DFS can reach only

<a id="b63"></a>

- vertices in its SCC—get tree edges to these,

<a id="b64"></a>

- vertices in SCC’s <em>already visited</em> in second DFS—get <em>no</em> tree edges to these.

<a id="b65"></a>

Visiting vertices of (G<sup>T</sup>)<sup>SCC</sup> in reverse of topologically sorted order.

<a id="b66"></a>

> \[The book has a formal proof.\]
