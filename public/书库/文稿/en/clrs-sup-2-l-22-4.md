# Dijkstra’s algorithm

Source pages 553–555 · [中文](../zh/clrs-sup-2-l-22-4.md) · [目录](../目录.md)

[Textbook](clrs-22-3.md#b0)

<a id="b0"></a>

No negative-weight <em>edges</em>.

<a id="b1"></a>

Essentially a weighted version of breadth-first search.

<a id="b2"></a>

- Instead of a FIFO queue, uses a priority queue.

<a id="b3"></a>

- Keys are shortest-path weights (v.d).

<a id="b4"></a>

- Can think of waves, like BFS.

<a id="b5"></a>

- A wave emanates from the source.

<a id="b6"></a>

- The first time that a wave arrives at a vertex, a new wave emanates from that vertex.

<a id="b7"></a>

- The time it takes for the wave to arrive at a neighboring vertex equals the weight of the edge. (In BFS, each wave takes unit time to arrive at each neighbor.)

<a id="b8"></a>

Have two sets of vertices:

<a id="b9"></a>

- S = vertices whose final shortest-path weights are determined,

<a id="b10"></a>

- Q = priority queue = V − S.

<a id="b11"></a>

```
DIJKSTRA(G, w, s)
  INITIALIZE-SINGLE-SOURCE(G, s)
  S = ∅
  Q = ∅
  for each vertex u ∈ G.V
    INSERT(Q, u)
  while Q ≠ ∅
    u = EXTRACT-MIN(Q)
    S = S ∪ {u}
    for each vertex v in G.Adj[u]
      RELAX(u, v, w)
      if the call of RELAX decreased v.d
        DECREASE-KEY(Q, v, v.d)
```

<a id="b12"></a>

- Looks a lot like Prim’s algorithm, but computing v.d, and using shortest-path weights as keys.

<a id="b13"></a>

- Dijkstra’s algorithm can be viewed as greedy, since it always chooses the “lightest” (“closest”?) vertex in V − S to add to S.

<a id="b14"></a>

![Diagram from Dijkstra’s algorithm](../../assets/supfig/c106.svg)

<a id="b15"></a>

Order of adding to S: s, y, z, x.

<a id="b16"></a>

#### Correctness

<a id="b17"></a>

We will show that at the start of each iteration of the <strong>while</strong> loop, v.d = δ(s, v) for all v ∈ S. The algorithm terminates when S = V, so that v.d = δ(s, v) for all v ∈ V.

<a id="b18"></a>

The proof is by induction on the number of iterations of the <strong>while</strong> loop, i.e., on |S|. The bases are for |S| = 0, so that S = ∅ and the claim is trivially true, and for |S| = 1, so that S = {s} and s.d = δ(s, s) = 0.

<a id="b19"></a>

<strong><em>Inductive hypothesis:</em></strong> v.d = δ(s, v) for all v ∈ S.

<a id="b20"></a>

<strong><em>Inductive step:</em></strong> The algorithm extracts vertex u from V − S. Because the algorithm adds u into S, we need to show that u.d = δ(s, u) at that time. If there is no path from s to u, then we are done, by the no-path property.

<a id="b21"></a>

If there is a path from s to u:

<a id="b22"></a>

- Let y be the first vertex on a shortest path from s to u that is <em>not</em> in S.

<a id="b23"></a>

- Let x ∈ S be the predecessor of y on that shortest path.

<a id="b24"></a>

- Could have y = u or x = s.

<a id="b25"></a>

![Diagram from Dijkstra’s algorithm](../../assets/supfig/c107.svg)

<a id="b26"></a>

- y appears no later than u on the shortest path and all edge weights are nonnegative ⇒ δ(s, y) ≤ δ(s, u).

<a id="b27"></a>

- How we chose u ⇒ u.d ≤ y.d at the time u is extracted from V − S.

<a id="b28"></a>

- Upper-bound property ⇒ δ(s, u) ≤ u.d.

<a id="b29"></a>

- x ∈ S ⇒ x.d = δ(s, x). Edge (x, y) was relaxed when x was added into S. Convergence property ⇒ set y.d = δ(s, y) at that time.

<a id="b30"></a><a id="b31"></a>

- Thus, we have δ(s, y) ≤ δ(s, u) ≤ u.d ≤ y.d and $y.d=\delta(s,y)\Rightarrow\delta(s,y)=\delta(s,u)=u.d=y.d$.

<a id="b32"></a>

- Hence, u.d = δ(s, u). Upper-bound property ⇒ u.d doesn’t change afterward. ∎

<a id="b33"></a>

#### Analysis

<a id="b34"></a>

|V | `INSERT` and `EXTRACT-MIN` operations. ≤ |E| `DECREASE-KEY` operations.

<a id="b35"></a>

Like Prim’s algorithm, depends on implementation of priority queue.

<a id="b36"></a>

- If binary heap, each operation takes O(lg V) time ⇒ O(E lg V).

<a id="b37"></a>

- If a Fibonacci heap:

<a id="b38"></a>

- Each `DECREASE-KEY` takes O(1) amortized time.

> 校注　本项的操作名应为 DECREASE-KEY。斐波那契堆中，减小键和插入的摊还时间为 O(1)，抽取最小值的摊还时间为 O(lg V)。下一项对插入采用了较宽松的上界。

<a id="b39"></a>

- There are Θ(V) `INSERT` and `EXTRACT-MIN` operations, taking O(lg V) amortized time each.

<a id="b40"></a>

- Therefore, time is O(V lg V + E).
