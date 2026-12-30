# 20.2 Breadth-first search

Source pages 724–735 · [中文](../zh/clrs-20-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-20-2.md#b0) · [Manual](clrs-sup-2-l-20-2.md#b0)

参校 · 中文第 3 版 · 22.2 广度优先搜索 · 第 357 页

<a id="b0"></a>

<strong><em>Breadth-first search</em></strong> is one of the simplest algorithms for searching a graph and the archetype for many important graph algorithms. Prim’s minimum-spanning-tree algorithm ([Section 21.2](clrs-21-2.md)) and Dijkstra’s single-source shortest-paths algorithm ([Section 22.3](clrs-22-3.md)) use ideas similar to those in breadth-first search.

<a id="b1"></a>

Given a graph <em>G</em> = (<em>V</em>, <em>E</em>) and a distinguished <strong><em>source</em></strong> vertex <em>s</em>, breadth-first search systematically explores the edges of <em>G</em> to “discover” every vertex that is reachable from <em>s</em>. It computes the distance from <em>s</em> to each reachable vertex, where the distance to a vertex <em>v</em> equals the smallest number of edges needed to go from <em>s</em> to <em>v</em>. Breadth-first search also produces a “breadth-first tree” with root <em>s</em> that contains all reachable vertices. For any vertex <em>v</em> reachable from <em>s</em>, the simple path in the breadth-first tree from <em>s</em> to <em>v</em> corresponds to a shortest path from <em>s</em> to <em>v</em> in <em>G</em>, that is, a path containing the smallest number of edges. The algorithm works on both directed and undirected graphs.

<a id="b2"></a>

Breadth-first search is so named because it expands the frontier between discovered and undiscovered vertices uniformly across the breadth of the frontier. You can think of it as discovering vertices in waves emanating from the source vertex. That is, starting from <em>s</em>, the algorithm first discovers all neighbors of <em>s</em>, which have distance 1. Then it discovers all vertices with distance 2, then all vertices with distance 3, and so on, until it has discovered every vertex reachable from <em>s</em>.

<a id="b3"></a>

In order to keep track of the waves of vertices, breadth-first search could maintain separate arrays or lists of the vertices at each distance from the source vertex. Instead, it uses a single first-in, first-out queue (see [Section 10.1.3](clrs-10-1.md#b16)) containing some vertices at a distance <em>k</em>, possibly followed by some vertices at distance <em>k</em> + 1. The queue, therefore, contains portions of two consecutive waves at any time.

<a id="b4"></a>

To keep track of progress, breadth-first search colors each vertex white, gray, or black. All vertices start out white, and vertices not reachable from the source vertex <em>s</em> stay white the entire time. A vertex that is reachable from <em>s</em> is <strong><em>discovered</em></strong> the first time it is encountered during the search, at which time it becomes gray, indicating that is now on the frontier of the search: the boundary between discovered and undiscovered vertices. The queue contains all the gray vertices. Eventually, all the edges of a gray vertex will be explored, so that all of its neighbors will be discovered. Once all of a vertex’s edges have been explored, the vertex is behind the frontier of the search, and it goes from gray to black.[<sup>1</sup>](clrs-20-notes.md#b4)

<a id="b5"></a>

Breadth-first search constructs a breadth-first tree, initially containing only its root, which is the source vertex <em>s</em>. Whenever the search discovers a white vertex <em>v</em> in the course of scanning the adjacency list of a gray vertex <em>u</em>, the vertex <em>v</em> and the edge (<em>u</em>, <em>v</em>) are added to the tree. We say that <em>u</em> is the <strong><em>predecessor</em></strong> or <strong><em>parent</em></strong> of <em>v</em> in the breadth-first tree. Since every vertex reachable from <em>s</em> is discovered at most once, each vertex reachable from <em>s</em> has exactly one parent. (There is one exception: because <em>s</em> is the root of the breadth-first tree, it has no parent.) Ancestor and descendant relationships in the breadth-first tree are defined relative to the root <em>s</em> as usual: if <em>u</em> is on the simple path in the tree from the root <em>s</em> to vertex <em>v</em>, then <em>u</em> is an ancestor of <em>v</em> and <em>v</em> is a descendant of <em>u</em>.

<a id="b6"></a>

The breadth-first-search procedure [BFS](clrs-20-2.md#b15) assumes that the graph <em>G</em> = (<em>V</em>, <em>E</em>) is represented using adjacency lists. It denotes the queue by <em>Q</em>, and it attaches three additional attributes to each vertex <em>v</em> in the graph:

<a id="b7"></a>

- <em>v</em><em>.</em><em>color</em> is the color of <em>v</em>: WHITE, GRAY, or BLACK.

<a id="b8"></a>

- <em>v</em><em>.</em><em>d</em> holds the distance from the source vertex <em>s</em> to <em>v</em>, as computed by the algorithm.

<a id="b9"></a>

- <em>v</em>.<em>π</em> is <em>v</em>’s predecessor in the breadth-first tree. If <em>v</em> has no predecessor because it is the source vertex or is undiscovered, then <em>v</em>.<em>π</em> = NIL.

> 校注　第二句末的 v.π 和 NIL 之间没有比较符号。对照 BFS 的初始化步骤，此处表示 v.π = NIL。

<a id="b10"></a>

[Figure 20.3](clrs-20-2.md#b18) illustrates the progress of BFS on an undirected graph.

<a id="b11"></a>

The procedure BFS works as follows. With the exception of the source vertex <em>s</em>, lines 1–4 paint every vertex white, set <em>u</em><em>.</em><em>d</em> = ∞ for each vertex <em>u</em>, and set the parent of every vertex to be NIL. Because the source vertex <em>s</em> is always the first vertex discovered, lines 5–7 paint <em>s</em> gray, set <em>s</em><em>.</em><em>d</em> to 0, and set the predecessor of <em>s</em> to NIL. Lines 8–9 create the queue <em>Q</em>, initially containing just the source vertex.

<a id="b12"></a>

The <strong>while</strong> loop of lines 10–18 iterates as long as there remain gray vertices, which are on the frontier: discovered vertices that have not yet had their adjacency lists fully examined. This <strong>while</strong> loop maintains the following invariant:

<a id="b13"></a>

> At the test in line 10, the queue <em>Q</em> consists of the set of gray vertices.

<a id="b14"></a>

Although we won’t use this loop invariant to prove correctness, it is easy to see that it holds prior to the first iteration and that each iteration of the loop maintains the invariant. Prior to the first iteration, the only gray vertex, and the only vertex in <em>Q</em>, is the source vertex <em>s</em>. Line 11 determines the gray vertex <em>u</em> at the head of the queue <em>Q</em> and removes it from <em>Q</em>. The <strong>for</strong> loop of lines 12–17 considers each vertex <em>v</em> in the adjacency list of <em>u</em>. If <em>v</em> is white, then it has not yet been discovered, and the procedure discovers it by executing lines 14–17. These lines paint vertex <em>v</em> gray, set <em>v</em>’s distance <em>v</em><em>.</em><em>d</em> to <em>u</em><em>.</em><em>d</em> + 1, record <em>u</em> as <em>v</em>’s parent <em>v</em><em>.</em><em>π</em>, and place <em>v</em> at the tail of the queue <em>Q</em>. Once the procedure has examined all the vertices on <em>u</em>’s adjacency list, it blackens <em>u</em> in line 18, indicating that <em>u</em> is now behind the frontier. The loop invariant is maintained because whenever a vertex is painted gray (in line 14) it is also enqueued (in line 17), and whenever a vertex is dequeued (in line 11) it is also painted black (in line 18).

<a id="b15"></a>

```
BFS(G, s)
 1  for each vertex u ∈ G.V – {s}
 2      u.color = WHITE
 3      u.d = ∞
 4      u.π = NIL
 5  s.color = GRAY
 6  s.d = 0
 7  s.π = NIL
 8  Q = Ø
 9  ENQUEUE(Q, s)
10  while Q ≠ Ø
11      u = DEQUEUE(Q)
12      for each vertex v in G.Adj[u]   // search the neighbors of u
13          if v.color == WHITE   // is v being discovered now?
14              v.color = GRAY
15              v.d = u.d + 1
16              v.π = u
17              ENQUEUE(Q, v)   // v is now on the frontier
18      u.color = BLACK   // u is now behind the frontier
```

<a id="b16"></a>

The results of breadth-first search may depend upon the order in which the neighbors of a given vertex are visited in line 12: the breadth-first tree may vary, but the distances <em>d</em> computed by the algorithm do not. (See [Exercise 20.2-5](clrs-20-2.md#b70).)

<a id="b17"></a>

A simple change allows the BFS procedure to terminate in many cases before the queue <em>Q</em> becomes empty. Because each vertex is discovered at most once and receives a finite <em>d</em> value only when it is discovered, the algorithm can terminate once every vertex has a finite <em>d</em> value. If BFS keeps count of how many vertices have been discovered, it can terminate once either the queue <em>Q</em> is empty or all |<em>V</em>| vertices are discovered.

<a id="b18"></a>

![Figure 20.3 The operation of BFS on an undirected graph. Each part shows the graph and …](../../assets/credB1/fig-20-3.svg)

<a id="b19"></a>

<strong>[Figure 20.3](clrs-20-2.md#b18)</strong> The operation of BFS on an undirected graph. Each part shows the graph and the queue <em>Q</em> at the beginning of each iteration of the <strong>while</strong> loop of lines 10–18. Vertex distances appear within each vertex and below vertices in the queue. The tan region surrounds the frontier of the search, consisting of the vertices in the queue. The light blue region surrounds the vertices behind the frontier, which have been dequeued. Each part highlights in orange the vertex dequeued and the breadth-first tree edges added, if any, in the previous iteration. Blue edges belong to the breadth-first tree constructed so far.

<a id="b20"></a>

### Analysis

<a id="b21"></a>

Before proving the various properties of breadth-first search, let’s take on the easier job of analyzing its running time on an input graph <em>G</em> = (<em>V</em>, <em>E</em>). We use aggregate analysis, as we saw in [Section 16.1](clrs-16-1.md). After initialization, breadth-first search never whitens a vertex, and thus the test in line 13 ensures that each vertex is enqueued at most once, and hence dequeued at most once. The operations of enqueuing and dequeuing take <em>O</em>(1) time, and so the total time devoted to queue operations is <em>O</em>(<em>V</em>). Because the procedure scans the adjacency list of each vertex only when the vertex is dequeued, it scans each adjacency list at most once. Since the sum of the lengths of all |<em>V</em>| adjacency lists is Θ(<em>E</em>), the total time spent in scanning adjacency lists is <em>O</em>(<em>V</em> + <em>E</em>). The overhead for initialization is <em>O</em>(<em>V</em>), and thus the total running time of the BFS procedure is <em>O</em>(<em>V</em> + <em>E</em>). Thus, breadth-first search runs in time linear in the size of the adjacency-list representation of <em>G</em>.

<a id="b22"></a>

### Shortest paths

<a id="b23"></a>

Now, let’s see why breadth-first search finds the shortest distance from a given source vertex <em>s</em> to each vertex in a graph. Define the <strong><em>shortest-path distance</em></strong> δ(<em>s</em>, <em>v</em>) from <em>s</em> to <em>v</em> as the minimum number of edges in any path from vertex <em>s</em> to vertex <em>v</em>. If there is no path from <em>s</em> to <em>v</em>, then δ(<em>s</em>, <em>v</em>) = ∞. We call a path of length δ(<em>s</em>, <em>v</em>) from <em>s</em> to <em>v</em> a <strong><em>shortest path</em></strong>[<sup>2</sup>](clrs-20-notes.md#b5) from <em>s</em> to <em>v</em>. Before showing that breadth-first search correctly computes shortest-path distances, we investigate an important property of shortest-path distances.

<a id="b24"></a>

> <strong><em>Lemma 20.1</em></strong>

<a id="b25"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a directed or undirected graph, and let <em>s</em> ∈ <em>V</em> be an arbitrary vertex. Then, for any edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>,

<a id="b26"></a>

$$
δ(s,\allowbreak  v) \le  δ(s,\allowbreak  u) + 1.
$$

<a id="b27"></a>

<strong><em>Proof</em></strong> If <em>u</em> is reachable from <em>s</em>, then so is <em>v</em>. In this case, the shortest path from <em>s</em> to <em>v</em> cannot be longer than the shortest path from <em>s</em> to <em>u</em> followed by the edge (<em>u</em>, <em>v</em>), and thus the inequality holds. If <em>u</em> is not reachable from <em>s</em>, then δ(<em>s</em>, <em>u</em>) = ∞, and again, the inequality holds. ▪

<a id="b28"></a>

Our goal is to show that the BFS procedure properly computes <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for each vertex <em>v</em> ∈ <em>V</em>. We first show that <em>v</em><em>.</em><em>d</em> bounds δ(<em>s</em>, <em>v</em>) from above.

<a id="b29"></a>

> <strong><em>Lemma 20.2</em></strong>

<a id="b30"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a directed or undirected graph, and suppose that BFS is run on <em>G</em> from a given source vertex <em>s</em> ∈ <em>V</em>. Then, for each vertex <em>v</em> ∈ <em>V</em>, the value <em>v</em><em>.</em><em>d</em> computed by BFS satisfies <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>) at all times, including at termination.

<a id="b31"></a>

<strong><em>Proof</em></strong> The lemma is true intuitively, because any finite value assigned to <em>v</em><em>.</em><em>d</em> equals the number of edges on some path from <em>s</em> to <em>v</em>. The formal proof is by induction on the number of ENQUEUE operations. The inductive hypothesis is that <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>.

<a id="b32"></a>

The base case of the induction is the situation immediately after enqueuing <em>s</em> in line 9 of BFS. The inductive hypothesis holds here, because <em>s</em><em>.</em><em>d</em> = 0 = δ(<em>s</em>, <em>s</em>) and <em>v</em><em>.</em><em>d</em> = ∞ ≥ δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em> – {<em>s</em>}.

> 校注　原页将距离关系排成了“1 ∞ δ(s, v)”。在源点刚入队时，其他顶点的距离估计均为无穷大，应按 v.d = ∞ ≥ δ(s, v) 理解。

<a id="b33"></a>

For the inductive step, consider a white vertex <em>v</em> that is discovered during the search from a vertex <em>u</em>. The inductive hypothesis implies that <em>u</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>u</em>). The assignment performed by line 15 and [Lemma 20.1](clrs-20-2.md#b24) give

<a id="b34"></a>

$$
\begin{aligned}v.d &= u.d + 1\\&\ge  δ(s,\allowbreak  u) + 1\\&\ge  δ(s,\allowbreak  v).\end{aligned}
$$

<a id="b35"></a>

Vertex <em>v</em> is then enqueued, and it is never enqueued again because it is also grayed and lines 14–17 execute only for white vertices. Thus, the value of <em>v</em><em>.</em><em>d</em> never changes again, and the inductive hypothesis is maintained. ▪

<a id="b36"></a>

To prove that <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>), we first show more precisely how the queue <em>Q</em> operates during the course of BFS. The next lemma shows that at all times, the <em>d</em> values of vertices in the queue either are all the same or form a sequence 〈<em>k</em>, <em>k</em>, … , <em>k</em>, <em>k</em> + 1, <em>k</em> + 1, … , <em>k</em> + 1〉 for some integer <em>k</em> ≥ 0.

<a id="b37"></a>

> <strong><em>Lemma 20.3</em></strong>

<a id="b38"></a>

Suppose that during the execution of BFS on a graph <em>G</em> = (<em>V</em>, <em>E</em>), the queue <em>Q</em> contains the vertices 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>r</em></sub>〉, where <em>v</em><sub>1</sub> is the head of <em>Q</em> and <em>v</em><sub><em>r</em></sub> is the tail. Then, <em>v</em><sub><em>r</em></sub><em>.</em><em>d</em> ≤ <em>v</em><sub>1</sub>.<em>d</em> + 1 and <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> ≤ <em>v</em><sub><em>i</em>+1</sub>.<em>d</em> for <em>i</em> = 1, 2, … , <em>r</em> – 1.

<a id="b39"></a>

<strong><em>Proof</em></strong> The proof is by induction on the number of queue operations. Initially, when the queue contains only <em>s</em>, the lemma trivially holds.

<a id="b40"></a>

For the inductive step, we must prove that the lemma holds after both dequeuing and enqueuing a vertex. First, we examine dequeuing. When the head <em>v</em><sub>1</sub> of the queue is dequeued, <em>v</em><sub>2</sub> becomes the new head. (If the queue becomes empty, then the lemma holds vacuously.) By the inductive hypothesis, <em>v</em><sub>1</sub>.<em>d</em> ≤ <em>v</em><sub>2</sub>.<em>d</em>. But then we have <em>v</em><sub><em>r</em></sub><em>.</em><em>d</em> ≤ <em>v</em><sub>1</sub>.<em>d</em>+1 ≤ <em>v</em><sub>2</sub>.<em>d</em> + 1, and the remaining inequalities are unaffected. Thus, the lemma follows with <em>v</em><sub>2</sub> as the new head.

<a id="b41"></a>

Now, we examine enqueuing. When line 17 of BFS enqueues a vertex <em>v</em> onto a queue containing vertices 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>r</em></sub>〉, the enqueued vertex becomes <em>v</em><sub><em>r</em>+1</sub>. If the queue was empty before <em>v</em> was enqueued, then after enqueuing <em>v</em>, we have <em>r</em> = 1 and the lemma trivially holds. Now suppose that the queue was nonempty when <em>v</em> was enqueued. At that time, the procedure has most recently removed vertex <em>u</em>, whose adjacency list is currently being scanned, from the queue <em>Q</em>. Just before <em>u</em> was removed, we had <em>u</em> = <em>v</em><sub>1</sub> and the inductive hypothesis held, so that <em>u</em><em>.</em><em>d</em> ≤ <em>v</em><sub>2</sub>.<em>d</em> and <em>v</em><sub><em>r</em></sub><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + 1. After <em>u</em> is removed from the queue, the vertex that had been <em>v</em><sub>2</sub> becomes the new head <em>v</em><sub>1</sub> of the queue, so that now <em>u</em><em>.</em><em>d</em> ≤ <em>v</em><sub>1</sub>.<em>d</em>. Thus, <em>v</em><sub><em>r</em>+1</sub>.<em>d</em> = <em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> + 1 ≤ <em>v</em><sub>1</sub>.<em>d</em> + 1. Since <em>v</em><sub><em>r</em></sub><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + 1, we have <em>v</em><sub><em>r</em></sub><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + 1 = <em>v</em><em>.</em><em>d</em> = <em>v</em><sub><em>r</em>+1</sub>.<em>d</em>, and the remaining inequalities are unaffected. Thus, the lemma follows when <em>v</em> is enqueued. ▪

<a id="b42"></a>

The following corollary shows that the <em>d</em> values at the time that vertices are enqueued monotonically increase over time.

<a id="b43"></a>

> <strong><em>Corollary 20.4</em></strong>

<a id="b44"></a>

Suppose that vertices <em>v</em><sub><em>i</em></sub> and <em>v</em><sub><em>j</em></sub> are enqueued during the execution of BFS, and that <em>v</em><sub><em>i</em></sub> is enqueued before <em>v</em><sub><em>j</em></sub>. Then <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> ≤ <em>v</em><sub><em>j</em></sub><em>.</em><em>d</em> at the time that <em>v</em><sub><em>j</em></sub> is enqueued.

<a id="b45"></a>

<strong><em>Proof</em></strong> Immediate from [Lemma 20.3](clrs-20-2.md#b37) and the property that each vertex receives a finite <em>d</em> value at most once during the course of BFS. ▪

<a id="b46"></a>

We can now prove that breadth-first search correctly finds shortest-path distances.

<a id="b47"></a>

> <strong><em>Theorem 20.5 (Correctness of breadth-first search)</em></strong>

<a id="b48"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a directed or undirected graph, and suppose that BFS is run on <em>G</em> from a given source vertex <em>s</em> ∈ <em>V</em>. Then, during its execution, BFS discovers every vertex <em>v</em> ∈ <em>V</em> that is reachable from the source <em>s</em>, and upon termination, <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>. Moreover, for any vertex <em>v</em> ≠ <em>s</em> that is reachable from <em>s</em>, one of the shortest paths from <em>s</em> to <em>v</em> is a shortest path from <em>s</em> to <em>v</em>.<em>π</em> followed by the edge (<em>v</em>.<em>π</em>, <em>v</em>).

<a id="b49"></a>

<strong><em>Proof</em></strong> Assume for the purpose of contradiction that some vertex receives a <em>d</em> value not equal to its shortest-path distance. Of all such vertices, let <em>v</em> be a vertex that has the minimum δ(<em>s</em>, <em>v</em>). By [Lemma 20.2](clrs-20-2.md#b29), we have <em>v</em><em>.</em><em>d</em> ≥ δ(<em>s</em>, <em>v</em>), and thus <em>v</em><em>.</em><em>d</em> &gt; δ(<em>s</em>, <em>v</em>). We cannot have <em>v</em> = <em>s</em>, because <em>s</em><em>.</em><em>d</em> = 0 and δ(<em>s</em>, <em>s</em>) = 0. Vertex <em>v</em> must be reachable from <em>s</em>, for otherwise we would have δ(<em>s</em>, <em>v</em>) = ∞ ≥ <em>v</em><em>.</em><em>d</em>. Let <em>u</em> be the vertex immediately preceding <em>v</em> on some shortest path from <em>s</em> to <em>v</em> (since <em>v</em> ≠ <em>s</em>, vertex <em>u</em> must exist), so that δ(<em>s</em>, <em>v</em>) = δ(<em>s</em>, <em>u</em>)+1. Because δ(<em>s</em>, <em>u</em>) &lt; δ(<em>s</em>, <em>v</em>), and because of how we chose <em>v</em>, we have <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>). Putting these properties together gives

<a id="b50"></a>

$$
v.d > δ(s,\allowbreak  v) = δ(s,\allowbreak  u) + 1 = u.d + 1.\tag{20.1}
$$

<a id="b51"></a>

Now consider the time when BFS chooses to dequeue vertex <em>u</em> from <em>Q</em> in line 11. At this time, vertex <em>v</em> is either white, gray, or black. We shall show that each of these cases leads to a contradiction of inequality (20.1). If <em>v</em> is white, then line 15 sets <em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> + 1, contradicting inequality (20.1). If <em>v</em> is black, then it was already removed from the queue and, by [Corollary 20.4](clrs-20-2.md#b43), we have <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em>, again contradicting inequality (20.1). If <em>v</em> is gray, then it was painted gray upon dequeuing some vertex <em>w</em>, which was removed from <em>Q</em> earlier than <em>u</em> and for which <em>v</em><em>.</em><em>d</em> = <em>w</em><em>.</em><em>d</em> + 1. By [Corollary 20.4](clrs-20-2.md#b43), however, <em>w</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em>, and so <em>v</em><em>.</em><em>d</em> = <em>w</em><em>.</em><em>d</em> + 1 ≤ <em>u</em><em>.</em><em>d</em> + 1, once again contradicting inequality (20.1).

<a id="b52"></a>

Thus we conclude that <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>. All vertices <em>v</em> reachable from <em>s</em> must be discovered, for otherwise they would have ∞ = <em>v</em><em>.</em><em>d</em> &gt; δ(<em>s</em>, <em>v</em>). To conclude the proof of the theorem, observe from lines 15–16 that if <em>v</em>.<em>π</em> = <em>u</em>, then <em>v</em><em>.</em><em>d</em> = <em>u</em><em>.</em><em>d</em> + 1. Thus, to form a shortest path from <em>s</em> to <em>v</em>, take a shortest path from <em>s</em> to <em>v</em>.<em>π</em> and then traverse the edge (<em>v</em>.<em>π v</em>). ▪

<a id="b53"></a>

### Breadth-first trees

<a id="b54"></a>

The blue edges in [Figure 20.3](clrs-20-2.md#b18) show the breadth-first tree built by the BFS procedure as it searches the graph. The tree corresponds to the <em>π</em> attributes. More formally, for a graph <em>G</em> = (<em>V</em>, <em>E</em>) with source <em>s</em>, we define the <strong><em>predecessor subgraph</em></strong> of <em>G</em> as <em>G</em><sub><em>π</em></sub> = (<em>V</em><sub><em>π</em></sub>, <em>E</em><sub><em>π</em></sub>), where

<a id="b55"></a>

$$
V_{\pi } = \{ v \in  V : v.\pi  \ne  \mathrm{NIL}\}  ∪ \{ s\} \tag{20.2}
$$

<a id="b56"></a>

and

<a id="b57"></a>

$$
E_{\pi } = \{ (v.\pi ,\allowbreak  v) : v \in  V_{\pi } - \{ s\} \} .\tag{20.3}
$$

<a id="b58"></a>

The predecessor subgraph <em>G</em><sub><em>π</em></sub> is a <strong><em>breadth-first tree</em></strong> if <em>V</em><sub><em>π</em></sub> consists of the vertices reachable from <em>s</em> and, for all <em>v</em> ∈ <em>V</em><sub><em>π</em></sub>, the subgraph <em>G</em><sub><em>π</em></sub> contains a unique simple path from <em>s</em> to <em>v</em> that is also a shortest path from <em>s</em> to <em>v</em> in <em>G</em>. A breadth-first tree is in fact a tree, since it is connected and |<em>E</em><sub><em>π</em></sub>| = |<em>V</em><sub><em>π</em></sub>| − 1 (see [Theorem B.2](clrs-b-5.md#b4) on page 1169). We call the edges in <em>E</em><sub><em>π</em></sub><strong><em>tree edges</em></strong>.

<a id="b59"></a>

The following lemma shows that the predecessor subgraph produced by the BFS procedure is a breadth-first tree.

<a id="b60"></a>

> <strong><em>Lemma 20.6</em></strong>

<a id="b61"></a>

When applied to a directed or undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), procedure BFS constructs <em>π</em> so that the predecessor subgraph <em>G</em><sub><em>π</em></sub> = (<em>V</em><sub><em>π</em></sub>, <em>E</em><sub><em>π</em></sub>) is a breadth-first tree.

<a id="b62"></a>

<strong><em>Proof</em></strong> Line 16 of BFS sets <em>v</em>.<em>π</em> = <em>u</em> exactly when scanning the edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> first discovers <em>v</em>. Every vertex <em>v</em> ≠ <em>s</em> with δ(<em>s</em>, <em>v</em>) &lt; ∞ is discovered this way, and no unreachable vertex is discovered. Thus <em>V</em><sub><em>π</em></sub> consists of the vertices in <em>V</em> reachable from <em>s</em>. Since the predecessor subgraph <em>G</em><sub><em>π</em></sub> forms a tree, by [Theorem B.2](clrs-b-5.md#b4), it contains a unique simple path from <em>s</em> to each vertex in <em>V</em><sub><em>π</em></sub>. Applying [Theorem 20.5](clrs-20-2.md#b47) inductively yields that every such path is a shortest path in <em>G</em>.

> 校注　原页写成了 (u, v) = E。这里描述的是一条边属于边集，应读作 (u, v) ∈ E。

<a id="b63"></a>

The PRINT-PATH procedure prints out the vertices on a shortest path from <em>s</em> to <em>v</em>, assuming that BFS has already computed a breadth-first tree. This procedure runs in time linear in the number of vertices in the path printed, since each recursive call is for a path one vertex shorter.

<a id="b64"></a>

```
PRINT-PATH(G, s, v)
1  if v == s
2      print s
3  elseif v.π == NIL
4      print “no path from” s “to” v “exists”
5  else PRINT-PATH(G, s, v.π)
6      print v
```

<a id="b65"></a>

### Exercises

<a id="b66"></a>

<strong>20.2-1</strong> Show the <em>d</em> and <em>π</em> values that result from running breadth-first search on the directed graph of [Figure 20.2](clrs-20-1.md#b3)(a), using vertex 3 as the source.

[Solution](clrs-sup-3-s-20-2-1.md#b0) · [Manual](clrs-sup-2-s-20-2-1.md#b0)

<a id="b67"></a>

<strong>20.2-2</strong> Show the <em>d</em> and <em>π</em> values that result from running breadth-first search on the undirected graph of [Figure 20.3](clrs-20-2.md#b18), using vertex <em>u</em> as the source. Assume that neighbors of a vertex are visited in alphabetical order.

[Solution](clrs-sup-3-s-20-2-2.md#b0) · [Manual](clrs-sup-2-s-20-2-2.md#b0)

<a id="b68"></a>

<strong>20.2-3</strong> Show that using a single bit to store each vertex color suffices by arguing that the BFS procedure produces the same result if line 18 is removed. Then show how to obviate the need for vertex colors altogether.

[Solution](clrs-sup-3-s-20-2-3.md#b0) · [Manual](clrs-sup-2-s-20-2-3.md#b0)

<a id="b69"></a>

<strong>20.2-4</strong> What is the running time of BFS if we represent its input graph by an adjacency matrix and modify the algorithm to handle this form of input?

[Solution](clrs-sup-3-s-20-2-4.md#b0) · [Manual](clrs-sup-2-s-20-2-4.md#b0)

<a id="b70"></a>

<strong>20.2-5</strong> Argue that in a breadth-first search, the value <em>u</em><em>.</em><em>d</em> assigned to a vertex <em>u</em> is independent of the order in which the vertices appear in each adjacency list. Using [Figure 20.3](clrs-20-2.md#b18) as an example, show that the breadth-first tree computed by BFS can depend on the ordering within adjacency lists.

[Solution](clrs-sup-3-s-20-2-5.md#b0) · [Manual](clrs-sup-2-s-20-2-5.md#b0)

<a id="b71"></a>

<strong>20.2-6</strong> Give an example of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>), a source vertex <em>s</em> ∈ <em>V</em>, and a set of tree edges <em>E</em><sub><em>π</em></sub> ⊆ <em>E</em> such that for each vertex <em>v</em> ∈ <em>V</em>, the unique simple path in the graph (<em>V</em>, <em>E</em><sub><em>π</em></sub>) from <em>s</em> to <em>v</em> is a shortest path in <em>G</em>, yet the set of edges <em>E</em><sub><em>π</em></sub> cannot be produced by running BFS on <em>G</em>, no matter how the vertices are ordered in each adjacency list.

[Solution](clrs-sup-3-s-20-2-6.md#b0) · [Manual](clrs-sup-2-s-20-2-6.md#b0)

<a id="b72"></a>

<strong>20.2-7</strong> There are two types of professional wrestlers: “faces” (short for “babyfaces,” i.e., “good guys”) and “heels” (“bad guys”). Between any pair of professional wrestlers, there may or may not be a rivalry. You are given the names of <em>n</em> professional wrestlers and a list of <em>r</em> pairs of wrestlers for which there are rivalries. Give an <em>O</em>(<em>n</em> + <em>r</em>)-time algorithm that determines whether it is possible to designate some of the wrestlers as faces and the remainder as heels such that each rivalry is between a face and a heel. If it is possible to perform such a designation, your algorithm should produce it.

[Solution](clrs-sup-3-s-20-2-7.md#b0) · [Manual](clrs-sup-2-s-20-2-7.md#b0)

<a id="b73"></a>

<strong>★ 20.2-8</strong> The <strong><em>diameter</em></strong> of a tree <em>T</em> = (<em>V</em>, <em>E</em>) is defined as max {δ(<em>u</em>, <em>v</em>) : <em>u</em>, <em>v</em> ∈ <em>V</em>}, that is, the largest of all shortest-path distances in the tree. Give an efficient algorithm to compute the diameter of a tree, and analyze the running time of your algorithm.

[Solution](clrs-sup-3-s-20-2-8.md#b0) · [Manual](clrs-sup-2-s-20-2-8.md#b0)
