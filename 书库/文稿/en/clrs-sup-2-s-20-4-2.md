# Solution to Exercise 20.4-2

Source pages 514–515 · [中文](../zh/clrs-sup-2-s-20-4-2.md) · [目录](../目录.md)

[Question](clrs-20-4.md#b19)

<a id="b0"></a>

To count the number of simple paths from s to t in dag G, add an attribute <em>count</em> to each vertex and then execute the following procedure.

<a id="b1"></a>

```
COUNT-PATHS(G, s, t)
  for each vertex v ∈ G.V
    v.count = 0
  t.count = 1
  topologically sort G, and let the topologically sorted order be
    ⟨v₁, v₂, …, v_{n}⟩, where n = |G.V|
  let s = v_{i} and t = v_{j}, where i ≤ j
  for k = j downto i // process vertices in reverse topo order from t to s
    for each vertex u in G.Adj[v_{k}]
      v_{k}.count = v_{k}.count + u.count
  return v_{i}.count  // v_{i}.count is same as s.count
```

<a id="b2"></a>

We show that s.count is correct by the following loop invariant:

<a id="b3"></a>

> <strong>Loop invariant:</strong> After an iteration of the second <strong>for</strong> loop (the loop with the header “<strong>for</strong> k = j <strong>downto</strong> i”), each value v<sub>k</sub>.count, v<sub>k +1</sub>.count, …, v<sub>n</sub>.count contains the number of simple paths from v<sub>k</sub> to t.

<a id="b4"></a>

<strong>Initialization:</strong> Because vertices v<sub>j +1</sub>, v<sub>j +2</sub>, …, v<sub>n</sub> all follow v<sub>j</sub> = t in the topologically sorted order, their <em>count</em> values never change from their initial values of 0, which is correct because there are no paths to t from vertices following t in the topologically sorted order. The first iteration of the <strong>for</strong> loop sets t.count to 1, which is correct since there is just one simple path from t to itself: a path with no edges.

<a id="b5"></a>

<strong>Maintenance:</strong> An iteration for vertex v<sub>k</sub> sets v<sub>k</sub>.count to the sum of the <em>count</em> values for all vertices adjacent to v<sub>k</sub>. By the loop invariant, these <em>count</em> values are correct for these vertices. For each vertex u that is adjacent to v<sub>k</sub>, there are simple paths from v<sub>k</sub> to t going v<sub>k</sub> → u ⇝ t, so that for a fixed vertex u, the number of such paths is given by u.count. Summing the <em>count</em> values of the v<sub>k</sub>’s neighbors into v<sub>k</sub> gives the total number of simple paths from v<sub>k</sub> to t.

<a id="b6"></a>

<strong>Termination:</strong> The loop terminates because it visits vertices from t to s in reverse topologically sorted order. By the loop invariant, after the iteration for v<sub>k</sub> = v<sub>i</sub> = s, the value v<sub>i</sub>.count = s.count contains the number of simple paths from s to t.
