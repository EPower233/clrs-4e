# Depth-first search

Source pages 489–491 · [中文](../zh/clrs-sup-2-l-20-3.md) · [目录](../目录.md)

[Textbook](clrs-20-3.md#b0)

<a id="b0"></a>

<strong>Input:</strong> G = (V, E), directed or undirected. No source vertex given.

<a id="b1"></a>

### Output:

<a id="b2"></a>

- 2 <strong><em>timestamps</em></strong> on each vertex:

<a id="b3"></a>

- v.d = <strong><em>discovery time</em></strong>

<a id="b4"></a>

- v.f = <strong><em>finish time</em></strong>

<a id="b5"></a>

These will be useful for other algorithms later on.

<a id="b6"></a>

- v.π is v’s predecessor in the <strong><em>depth-first forest</em></strong> of ≥ 1 <strong><em>depth-first trees</em></strong>. If u = v.π, then (u, v) is a <strong><em>tree edge</em></strong>.

<a id="b7"></a>

Methodically explores <em>every</em> edge.

<a id="b8"></a>

- Start over from different vertices as necessary.

<a id="b9"></a>

As soon as a vertex is discovered, explore from it.

<a id="b10"></a>

- Unlike BFS, which puts a vertex on a queue so that it’s explored from later.

<a id="b11"></a>

As DFS progresses, every vertex has a <strong><em>color</em></strong>:

<a id="b12"></a>

- `WHITE` = undiscovered

<a id="b13"></a>

- `GRAY` = discovered, but not finished (not done exploring from it)

<a id="b14"></a>

- `BLACK` = finished (have found everything reachable from it)

<a id="b15"></a>

Discovery and finish times:

<a id="b16"></a>

- Unique integers from 1 to 2 |V |.

<a id="b17"></a>

- For all v, v.d &lt; v.f.

<a id="b18"></a>

In other words, 1 ≤ v.d &lt; v.f ≤ 2 |V |.

<a id="b19"></a>

#### Pseudocode

<a id="b20"></a>

Uses a global timestamp <em>time</em>.

<a id="b21"></a>

```
DFS(G)
  for each vertex u ∈ G.V
    u.color = WHITE
    u.π = NIL
  time = 0
  for each vertex u ∈ G.V
    if u.color == WHITE
      DFS-VISIT(G, u)
```

<a id="b22"></a>

```
DFS-VISIT(G, u)
  time = time + 1  // white vertex u has just been discovered
  u.d = time
  u.color = GRAY
  for each vertex v in G.Adj[u] // explore each edge (u, v)
    if v.color == WHITE
      v.π = u
      DFS-VISIT(G, v)
  time = time + 1
  u.f = time
  u.color = BLACK  // blacken u; it is finished
```

<a id="b23"></a>

#### Example

<a id="b24"></a>

> \[Go through this example of DFS on a directed graph, adding in the d and f values as they’re computed. Show colors as they change. Don’t put in the edge types yet, except that the tree edges are drawn with heavy lines.\]

<a id="b25"></a>

![Diagram from Depth-first search](../../assets/supfig/c090.svg)

<a id="b26"></a>

Time = Θ(V + E).

<a id="b27"></a>

- Similar to BFS analysis.

<a id="b28"></a>

- Θ, not just O, since guaranteed to examine every vertex and edge.

<a id="b29"></a>

Each depth-first tree is made of edges (u, v) such that u is gray and v is white when (u, v) is explored.

<a id="b30"></a>

#### Theorem (Parenthesis theorem)

<a id="b31"></a>

> \[Proof omitted.\]

<a id="b32"></a>

For all u, v, exactly one of the following holds:

<a id="b33"></a>

1\. u.d &lt; u.f &lt; v.d &lt; v.f or v.d &lt; v.f &lt; u.d &lt; u.f (i.e., the intervals \[u.d, u.f\] and \[v.d, v.f\] are disjoint) and neither of u and v is a descendant of the other.

<a id="b34"></a>

2\. u.d &lt; v.d &lt; v.f &lt; u.f and v is a descendant of u. (v is discovered after and finished before u.)

<a id="b35"></a>

3\. v.d &lt; u.d &lt; u.f &lt; v.f and u is a descendant of v. (u is discovered after and finished before v.)

<a id="b36"></a>

So u.d &lt; v.d &lt; u.f &lt; v.f (v is both discovered and finished after u) <em>cannot</em> happen.

<a id="b37"></a>

Like parentheses:

<a id="b38"></a>

- OK: () \[\] ( \[\]) \[ ()\]

<a id="b39"></a>

- Not OK: ( \[)\] \[ (\])

<a id="b40"></a>

#### Corollary

<a id="b41"></a>

v is a proper descendant of u if and only if u.d &lt; v.d &lt; v.f &lt; u.f.

<a id="b42"></a>

#### Theorem (White-path theorem)

<a id="b43"></a>

> \[Proof omitted.\]

<a id="b44"></a>

v is a descendant of u if and only if at time u.d, there is a path u ⇝ v consisting of only white vertices. (Except for u, which was <em>just</em> colored gray.)

<a id="b45"></a>

### Classification of edges

<a id="b46"></a>

- <strong><em>Tree edge:</em></strong> in the depth-first forest. Found by exploring (u, v).

<a id="b47"></a>

- <strong><em>Back edge:</em></strong> (u, v), where u is a descendant of v.

<a id="b48"></a>

- <strong><em>Forward edge:</em></strong> (u, v), where v is a descendant of u, but not a tree edge.

<a id="b49"></a>

- <strong><em>Cross edge:</em></strong> any other edge. Can go between vertices in same depth-first tree or in different depth-first trees.

<a id="b50"></a>

> \[Now label the example from above with edge types.\]

<a id="b51"></a>

In an undirected graph, there may be some ambiguity since (u, v) and (v, u) are the same edge. Classify by the first type above that matches.

<a id="b52"></a>

#### Theorem

<a id="b53"></a>

> \[Proof omitted.\]

<a id="b54"></a>

A DFS of an <em>undirected</em> graph yields only tree and back edges. No forward or cross edges.
