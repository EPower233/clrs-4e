# Solution to Problem 23-1

Source pages 347–349 · [中文](../zh/clrs-sup-3-s-23-1.md) · [目录](../目录.md)

[Question](clrs-23-problems.md#b0)

<a id="b0"></a>

<strong><em>a.</em></strong> Let T = (t<sub>ij</sub>) be the |V | × |V | matrix representing the transitive closure, such that t<sub>ij</sub> is 1 if there is a path from i to j, and 0 otherwise.

<a id="b1"></a>

Initialize T (when there are no edges in G) as follows:

<a id="b2"></a>

$$
t_{ij}=\begin{cases}1&\text{if }i=j,\\0&\text{otherwise}.\end{cases}
$$

<a id="b3"></a>

Update T as follows when an edge (u, v) is added to G:

<a id="b4"></a>

```
TRANSITIVE-CLOSURE-UPDATE(T, u, v)
  let T be |V | × |V |
  for i = 1 to |V |
    for j = 1 to |V |
      if t_{iu} == 1 and t_{vj} == 1
        t_{ij} = 1
```

<a id="b5"></a>

- With this procedure, the effect of adding edge (u, v) is to create a path (via the new edge) from every vertex that could already reach u to every vertex that could already be reached from v.

<a id="b6"></a>

- Note that the procedure sets t<sub>uv</sub> = 1, because both t<sub>uu</sub> and t<sub>vv</sub> are initialized to 1.

<a id="b7"></a>

- This procedure takes Θ(V<sup>2</sup>) time because of the two nested loops.

<a id="b8"></a><a id="b9"></a>

<strong><em>b.</em></strong> Consider inserting the edge (v<sub>|V|</sub>, v<sub>1</sub>) into the straight-line graph $v_1\to v_2\to\cdots\to v_{|V|}$.

<a id="b10"></a>

Before this edge is inserted, only |V |(|V | + 1)/2 entries in T are 1 (the entries on and above the main diagonal). After the edge is inserted, the graph is a cycle in which every vertex can reach every other vertex, so that all |V |<sup>2</sup> entries in T are 1. Hence |V |<sup>2</sup> −(|V |(|V | + 1)/2) = Θ(V<sup>2</sup>) entries must be changed in T, so that any algorithm to update the transitive closure must take Ω(V<sup>2</sup>) time on this graph.

<a id="b11"></a>

<strong><em>c.</em></strong> The algorithm in part (a) would take Θ(V<sup>4</sup>) time to insert all possible Θ(V<sup>2</sup>) edges, and so we need a more efficient algorithm in order for any sequence of insertions to take only O(V<sup>3</sup>) total time.

<a id="b12"></a>

To improve the algorithm, notice that the loop over j is pointless when t<sub>iv</sub> = 1. That is, if there is already a path i ⇝ v, then adding the edge (u, v) cannot make any new vertices reachable from i. The loop to set t<sub>ij</sub> to 1 for j such that there exists a path v ⇝ j is just setting entries that are already 1. Eliminate this redundant processing as follows:

<a id="b13"></a>

```
TRANSITIVE-CLOSURE-UPDATE(T, u, v)
  let T be |V | × |V |
  for i = 1 to |V |
    if t_{iu} == 1 and t_{iv} == 0
      for j = 1 to |V |
        if t_{vj} == 1
          t_{ij} = 1
```

<a id="b14"></a>

We show that this procedure takes O(V<sup>3</sup>) time to update the transitive closure for any sequence of m insertions:

<a id="b15"></a>

- There cannot be more than |V |<sup>2</sup> edges in G, so that m ≤ |V |<sup>2</sup>.

<a id="b16"></a>

- Summed over m insertions, the time for the outer <strong>for</strong> loop header and the test for t<sub>iu</sub> `==` 1 and t<sub>iv</sub> `==` 0 is O(mV) = O(V<sup>3</sup>).

<a id="b17"></a>

- The last three lines, which take Θ(V) time, are executed only O(V<sup>2</sup>) times for m insertions. To see why, notice that the last three lines are executed only when t<sub>iv</sub> equals 0, and in that case, the last line sets t<sub>iv</sub> = 1. Thus, the number of 0 entries in T is reduced by at least 1 each time the last three lines run. Since there are only |V |<sup>2</sup> entries in T, these lines can run at most |V |<sup>2</sup> times.

<a id="b18"></a>

- Hence, the total running time over m insertions is O(V<sup>3</sup>).
