# 22.3 Dijkstra’s algorithm

Source pages 804–812 · [中文](../zh/clrs-22-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-22-4.md#b0) · [Manual](clrs-sup-2-l-22-4.md#b0)

参校 · 中文第 3 版 · 24.3 Dijkstra算法 · 第 397 页

<a id="b0"></a>

Dijkstra’s algorithm solves the single-source shortest-paths problem on a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>), but it requires nonnegative weights on all edges: <em>w</em>(<em>u</em>, <em>v</em>) ≥ 0 for each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. As we shall see, with a good implementation, the running time of Dijkstra’s algorithm is lower than that of the Bellman-Ford algorithm.

<a id="b1"></a>

You can think of Dijkstra’s algorithm as generalizing breadth-first search to weighted graphs. A wave emanates from the source, and the first time that a wave arrives at a vertex, a new wave emanates from that vertex. Whereas breadth-first search operates as if each wave takes unit time to traverse an edge, in a weighted graph, the time for a wave to traverse an edge is given by the edge’s weight. Because a shortest path in a weighted graph might not have the fewest edges, a simple, first-in, first-out queue won’t suffice for choosing the next vertex from which to send out a wave.

<a id="b2"></a>

Instead, Dijkstra’s algorithm maintains a set <em>S</em> of vertices whose final shortest-path weights from the source <em>s</em> have already been determined. The algorithm repeatedly selects the vertex <em>u</em> ∈ <em>V</em> – <em>S</em> with the minimum shortest-path estimate, adds <em>u</em> into <em>S</em>, and relaxes all edges leaving <em>u</em>. The procedure DIJKSTRA replaces the first-in, first-out queue of breadth-first search by a min-priority queue <em>Q</em> of vertices, keyed by their <em>d</em> values.

<a id="b3"></a>

```
DIJKSTRA(G, w, s)
 1  INITIALIZE-SINGLE-SOURCE(G, s)
 2  S = Ø
 3  Q = Ø
 4  for each vertex u ∈ G.V
 5      INSERT(Q, u)
 6  while Q ≠ Ø
 7      u = EXTRACT-MIN(Q)
 8      S = S ∪ {u}
 9      for each vertex v in G.Adj[u]
10          RELAX(u, v, w)
11          if the call of RELAX decreased v.d
12              DECREASE-KEY(Q, v, v.d)
```

<a id="b4"></a>

Dijkstra’s algorithm relaxes edges as shown in [Figure 22.6](clrs-22-3.md#b5). Line 1 initializes the <em>d</em> and π values in the usual way, and line 2 initializes the set <em>S</em> to the empty set. The algorithm maintains the invariant that <em>Q</em> = <em>V</em> − <em>S</em> at the start of each iteration of the <strong>while</strong> loop of lines 6–12. Lines 3–5 initialize the min-priority queue <em>Q</em> to contain all the vertices in <em>V</em>. Since <em>S</em> = Ø at that time, the invariant is true upon first reaching line 6. Each time through the <strong>while</strong> loop of lines 6–12, line 7 extracts a vertex <em>u</em> from <em>Q</em> = <em>V</em> − <em>S</em> and line 8 adds it to set <em>S</em>, thereby maintaining the invariant. (The first time through this loop, <em>u</em> = <em>s</em>.) Vertex <em>u</em>, therefore, has the smallest shortest-path estimate of any vertex in <em>V</em> − <em>S</em>. Then, lines 9–12 relax each edge (<em>u</em>, <em>v</em>) leaving <em>u</em>, thus updating the estimate <em>v</em><em>.</em><em>d</em> and the predecessor <em>v</em>.π if the shortest path to <em>v</em> found so far improves by going through <em>u</em>. Whenever a relaxation step changes the <em>d</em> and π values, the call to DECREASE-KEY in line 12 updates the min-priority queue. The algorithm never inserts vertices into <em>Q</em> after the <strong>for</strong> loop of lines 4–5, and each vertex is extracted from <em>Q</em> and added to <em>S</em> exactly once, so that the <strong>while</strong> loop of lines 6–12 iterates exactly |<em>V</em>| times.

<a id="b5"></a>

![Figure 22.6 The execution of Dijkstra’s algorithm. The source s is the leftmost vertex.…](../../assets/credA/i12349.svg)

<a id="b6"></a>

<strong>[Figure 22.6](clrs-22-3.md#b5)</strong> The execution of Dijkstra’s algorithm. The source <em>s</em> is the leftmost vertex. The shortest-path estimates appear within the vertices, and blue edges indicate predecessor values. Blue vertices belong to the set <em>S</em>, and tan vertices are in the min-priority queue <em>Q</em> = <em>V</em> − <em>S</em>. <strong>(a)</strong> The situation just before the first iteration of the <strong>while</strong> loop of lines 6–12. <strong>(b)–(f)</strong> The situation after each successive iteration of the <strong>while</strong> loop. In each part, the vertex highlighted in orange was chosen as vertex <em>u</em> in line 7, and each edge highlighted in orange caused a <em>d</em> value and a predecessor to change when the edge was relaxed. The <em>d</em> values and predecessors shown in part (f) are the final values.

<a id="b7"></a>

Because Dijkstra’s algorithm always chooses the “lightest” or “closest” vertex in <em>V</em> − <em>S</em> to add to set <em>S</em>, you can think of it as using a greedy strategy. [Chapter 15](clrs-15.md) explains greedy strategies in detail, but you need not have read that chapter to understand Dijkstra’s algorithm. Greedy strategies do not always yield optimal results in general, but as the following theorem and its corollary show, Dijkstra’s algorithm does indeed compute shortest paths. The key is to show that <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>) each time it adds a vertex <em>u</em> to set <em>S</em>.

<a id="b8"></a>

![22.7 · First vertex outside S](../../assets/art4/i12353-en.svg)

<a id="b9"></a>

<strong>[Figure 22.7](clrs-22-3.md#b8)</strong> The proof of [Theorem 22.6](clrs-22-3.md#b10). Vertex <em>u</em> is selected to be added into set <em>S</em> in line 7 of DIJKSTRA. Vertex <em>y</em> is the first vertex on a shortest path from the source <em>s</em> to vertex <em>u</em> that is not in set <em>S</em>, and <em>x</em> ∈ <em>S</em> is <em>y</em>’s predecessor on that shortest path. The subpath from <em>y</em> to <em>u</em> may or may not re-enter set <em>S</em>.

<a id="b10"></a>

> <strong><em>Theorem 22.6 (Correctness of Dijkstra’s algorithm)</em></strong>

<a id="b11"></a>

Dijkstra’s algorithm, run on a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with nonnegative weight function <em>w</em> and source vertex <em>s</em>, terminates with <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>) for all vertices <em>u</em> ∈ <em>V</em>.

<a id="b12"></a>

<strong><em>Proof</em></strong> We will show that at the start of each iteration of the <strong>while</strong> loop of lines 6–12, we have <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>S</em>. The algorithm terminates when <em>S</em> = <em>V</em>, so that <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>.

<a id="b13"></a>

The proof is by induction on the number of iterations of the <strong>while</strong> loop, which equals |<em>S</em>| at the start of each iteration. There are two bases: for |<em>S</em>| = 0, so that <em>S</em> = Ø and the claim is trivially true, and for |<em>S</em>| = 1, so that <em>S</em> = {<em>s</em>} and <em>s</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>s</em>) = 0.

<a id="b14"></a>

For the inductive step, the inductive hypothesis is that <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>S</em>. The algorithm extracts vertex <em>u</em> from <em>V</em> − <em>S</em>. Because the algorithm adds <em>u</em> into <em>S</em>, we need to show that <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>) at that time. If there is no path from <em>s</em> to <em>u</em>, then we are done, by the no-path property. If there is a path from <em>s</em> to <em>u</em>, then, as [Figure 22.7](clrs-22-3.md#b8) shows, let <em>y</em> be the first vertex on a shortest path from <em>s</em> to <em>u</em> that is not in <em>S</em>, and let <em>x</em> ∈ <em>S</em> be the predecessor of <em>y</em> on that shortest path. (We could have <em>y</em> = <em>u</em> or <em>x</em> = <em>s</em>.) Because <em>y</em> appears no later than <em>u</em> on the shortest path and all edge weights are nonnegative, we have δ(<em>s</em>, <em>y</em>) ≤ δ(<em>s</em>, <em>u</em>). Because the call of EXTRACT-MIN in line 7 returned <em>u</em> as having the minimum <em>d</em> value in <em>V</em> − <em>S</em>, we also have <em>u</em><em>.</em><em>d</em> ≤ <em>y</em><em>.</em><em>d</em>, and the upper-bound property gives δ(<em>s</em>, <em>u</em>) ≤ <em>u</em><em>.</em><em>d</em>.

<a id="b15"></a>

Since <em>x</em> ∈ <em>S</em>, the inductive hypothesis implies that <em>x</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>x</em>). During the iteration of the <strong>while</strong> loop that added <em>x</em> into <em>S</em>, edge (<em>x</em>, <em>y</em>) was relaxed. By the convergence property, <em>y</em><em>.</em><em>d</em> received the value of δ(<em>s</em>, <em>y</em>) at that time. Thus, we have

<a id="b16"></a>

$$
\delta(s,y)\le\delta(s,u)\le u.d\le y.d\quad\text{and}\quad y.d=\delta(s,y),
$$

<a id="b17"></a>

so that

<a id="b18"></a>

$$
δ(s,\allowbreak  y) = δ(s,\allowbreak  u) = u.d = y.d.
$$

<a id="b19"></a>

Hence, <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>), and by the upper-bound property, this value never changes again. ▪

<a id="b20"></a>

> <strong><em>Corollary 22.7</em></strong>

<a id="b21"></a>

After Dijkstra’s algorithm is run on a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with nonnegative weight function <em>w</em> and source vertex <em>s</em>, the predecessor subgraph <em>G</em><sub>π</sub> is a shortest-paths tree rooted at <em>s</em>.

<a id="b22"></a>

<strong><em>Proof</em></strong> Immediate from [Theorem 22.6](clrs-22-3.md#b10) and the predecessor-subgraph property. ▪

<a id="b23"></a>

### Analysis

<a id="b24"></a>

How fast is Dijkstra’s algorithm? It maintains the min-priority queue <em>Q</em> by calling three priority-queue operations: INSERT (in line 5), EXTRACT-MIN (in line 7), and DECREASE-KEY (in line 12). The algorithm calls both INSERT and EXTRACT-MIN once per vertex. Because each vertex <em>u</em> ∈ <em>V</em> is added to set <em>S</em> exactly once, each edge in the adjacency list <em>Adj</em>\[<em>u</em>\] is examined in the <strong>for</strong> loop of lines 9–12 exactly once during the course of the algorithm. Since the total number of edges in all the adjacency lists is |<em>E</em>|, this <strong>for</strong> loop iterates a total of |<em>E</em>| times, and thus the algorithm calls DECREASE-KEY at most |<em>E</em>| times overall. (Observe once again that we are using aggregate analysis.)

<a id="b25"></a>

Just as in Prim’s algorithm, the running time of Dijkstra’s algorithm depends on the specific implementation of the min-priority queue <em>Q</em>. A simple implementation takes advantage of the vertices being numbered 1 to |<em>V</em>|: simply store <em>v</em><em>.</em><em>d</em> in the <em>v</em>th entry of an array. Each INSERT and DECREASE-KEY operation takes <em>O</em>(1) time, and each EXTRACT-MIN operation takes <em>O</em>(<em>V</em>) time (since it has to search through the entire array), for a total time of <em>O</em>(<em>V</em><sup>2</sup> + <em>E</em>) = <em>O</em>(<em>V</em><sup>2</sup>).

<a id="b26"></a>

If the graph is sufficiently sparse—in particular, <em>E</em> = <em>o</em>(<em>V</em><sup>2</sup>/lg <em>V</em>)—you can improve the running time by implementing the min-priority queue with a binary min-heap that includes a way to map between vertices and their corresponding heap elements. Each EXTRACT-MIN operation then takes <em>O</em>(lg <em>V</em>) time. As before, there are |<em>V</em>| such operations. The time to build the binary min-heap is <em>O</em>(<em>V</em>). (As noted in [Section 21.2](clrs-21-2.md), you don’t even need to call BUILD-MIN-HEAP.) Each DECREASE-KEY operation takes <em>O</em>(lg <em>V</em>) time, and there are still at most |<em>E</em>| such operations. The total running time is therefore <em>O</em>((<em>V</em> + <em>E</em>) lg <em>V</em>), which is <em>O</em>(<em>E</em> lg <em>V</em>) in the typical case that |<em>E</em>| = Ω(<em>V</em>). This running time improves upon the straightforward <em>O</em>(<em>V</em><sup>2</sup>)-time implementation if <em>E</em> = <em>o</em>(<em>V</em><sup>2</sup>/lg <em>V</em>).

<a id="b27"></a>

By implementing the min-priority queue with a Fibonacci heap (see page 478), you can improve the running time to <em>O</em>(<em>V</em> lg <em>V</em> + <em>E</em>). The amortized cost of each of the |<em>V</em>| EXTRACT-MIN operations is <em>O</em>(lg <em>V</em>), and each DECREASE-KEY call, of which there are at most |<em>E</em>|, takes only <em>O</em>(1) amortized time. Historically, the development of Fibonacci heaps was motivated by the observation that Dijkstra’s algorithm typically makes many more DECREASE-KEY calls than EXTRACT-MIN calls, so that any method of reducing the amortized time of each DECREASE-KEY operation to <em>o</em>(lg <em>V</em>) without increasing the amortized time of EXTRACT-MIN would yield an asymptotically faster implementation than with binary heaps.

<a id="b28"></a>

Dijkstra’s algorithm resembles both breadth-first search (see [Section 20.2](clrs-20-2.md)) and Prim’s algorithm for computing minimum spanning trees (see [Section 21.2](clrs-21-2.md)). It is like breadth-first search in that set <em>S</em> corresponds to the set of black vertices in a breadth-first search. Just as vertices in <em>S</em> have their final shortest-path weights, so do black vertices in a breadth-first search have their correct breadth-first distances. Dijkstra’s algorithm is like Prim’s algorithm in that both algorithms use a min-priority queue to find the “lightest” vertex outside a given set (the set <em>S</em> in Dijkstra’s algorithm and the tree being grown in Prim’s algorithm), add this vertex into the set, and adjust the weights of the remaining vertices outside the set accordingly.

<a id="b29"></a>

### Exercises

<a id="b30"></a>

<strong>22.3-1</strong> Run Dijkstra’s algorithm on the directed graph of [Figure 22.2](clrs-22.md#b37), first using vertex <em>s</em> as the source and then using vertex <em>z</em> as the source. In the style of [Figure 22.6](clrs-22-3.md#b5), show the <em>d</em> and π values and the vertices in set <em>S</em> after each iteration of the <strong>while</strong> loop.

<a id="b31"></a>

<strong>22.3-2</strong> Give a simple example of a directed graph with negative-weight edges for which Dijkstra’s algorithm produces an incorrect answer. Why doesn’t the proof of [Theorem 22.6](clrs-22-3.md#b10) go through when negative-weight edges are allowed?

[Solution](clrs-sup-3-s-22-3-2.md#b0) · [Manual](clrs-sup-2-s-22-3-2.md#b0)

<a id="b32"></a>

<strong>22.3-3</strong> Suppose that you change line 6 of Dijkstra’s algorithm to read

[Solution](clrs-sup-3-s-22-3-3.md#b0) · [Manual](clrs-sup-2-s-22-3-3.md#b0)

<a id="b33"></a>

6 <strong>while</strong> |<em>Q</em>| &gt; 1

<a id="b34"></a>

This change causes the <strong>while</strong> loop to execute |<em>V</em>| − 1 times instead of |<em>V</em>| times. Is this proposed algorithm correct?

<a id="b35"></a>

<strong>22.3-4</strong> Modify the DIJKSTRA procedure so that the priority queue <em>Q</em> is more like the queue in the BFS procedure in that it contains only vertices that have been reached from source <em>s</em> so far: <em>Q</em> ⊆ <em>V</em> − <em>S</em> and <em>v</em> ∈ <em>Q</em> implies <em>v</em><em>.</em><em>d</em> ≠ ∞.

[Solution](clrs-sup-3-s-22-3-4.md#b0) · [Manual](clrs-sup-2-s-22-3-4.md#b0)

<a id="b36"></a>

<strong>22.3-5</strong> Professor Gaedel has written a program that he claims implements Dijkstra’s algorithm. The program produces <em>v</em><em>.</em><em>d</em> and <em>v</em>.π for each vertex <em>v</em> ∈ <em>V</em>. Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm to check the output of the professor’s program. It should determine whether the <em>d</em> and π attributes match those of some shortest-paths tree. You may assume that all edge weights are nonnegative.

[Solution](clrs-sup-3-s-22-3-5.md#b0) · [Manual](clrs-sup-2-s-22-3-5.md#b0)

<a id="b37"></a>

<strong>22.3-6</strong> Professor Newman thinks that he has worked out a simpler proof of correctness for Dijkstra’s algorithm. He claims that Dijkstra’s algorithm relaxes the edges of every shortest path in the graph in the order in which they appear on the path, and therefore the path-relaxation property applies to every vertex reachable from the source. Show that the professor is mistaken by constructing a directed graph for which Dijkstra’s algorithm relaxes the edges of a shortest path out of order.

[Solution](clrs-sup-3-s-22-3-6.md#b0) · [Manual](clrs-sup-2-s-22-3-6.md#b0)

<a id="b38"></a>

<strong>22.3-7</strong> Consider a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) on which each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> has an associated value <em>r</em>(<em>u</em>, <em>v</em>), which is a real number in the range 0 ≤ <em>r</em>(<em>u</em>, <em>v</em>) ≤ 1 that represents the reliability of a communication channel from vertex <em>u</em> to vertex <em>v</em>. Interpret <em>r</em>(<em>u</em>, <em>v</em>) as the probability that the channel from <em>u</em> to <em>v</em> will not fail, and assume that these probabilities are independent. Give an efficient algorithm to find the most reliable path between two given vertices.

[Solution](clrs-sup-3-s-22-3-7.md#b0) · [Manual](clrs-sup-2-s-22-3-7.md#b0)

<a id="b39"></a>

<strong>22.3-8</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with positive weight function <em>w</em> : <em>E</em> → {1, 2, … , <em>W</em>} for some positive integer <em>W</em>, and assume that no two vertices have the same shortest-path weights from source vertex <em>s</em>. Now define an unweighted, directed graph <em>G</em>′ = (<em>V</em> ∪ <em>V</em>′, <em>E</em>′) by replacing each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> with <em>w</em>(<em>u</em>, <em>v</em>) unit-weight edges in series. How many vertices does <em>G</em>′ have? Now suppose that you run a breadth-first search on <em>G</em>′. Show that the order in which the breadth-first search of <em>G</em>′ colors vertices in <em>V</em> black is the same as the order in which Dijkstra’s algorithm extracts the vertices of <em>V</em> from the priority queue when it runs on <em>G</em>.

<a id="b40"></a>

<strong>22.3-9</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a weighted, directed graph with nonnegative weight function <em>w</em> : <em>E</em> → {0, 1, … , <em>W</em>} for some nonnegative integer <em>W</em>. Modify Dijkstra’s algorithm to compute the shortest paths from a given source vertex <em>s</em> in <em>O</em>(<em>W V</em> + <em>E</em>) time.

[Solution](clrs-sup-3-s-22-3-9.md#b0) · [Manual](clrs-sup-2-s-22-3-9.md#b0)

<a id="b41"></a>

<strong>22.3-10</strong> Modify your algorithm from [Exercise 22.3-9](clrs-22-3.md#b40) to run in <em>O</em>((<em>V</em> + <em>E</em>) lg <em>W</em>) time. (<em>Hint:</em> How many distinct shortest-path estimates can <em>V</em> − <em>S</em> contain at any point in time?)

[Solution](clrs-sup-3-s-22-3-10.md#b0) · [Manual](clrs-sup-2-s-22-3-10.md#b0)

<a id="b42"></a>

<strong>22.3-11</strong> Suppose that you are given a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) in which edges that leave the source vertex <em>s</em> may have negative weights, all other edge weights are nonnegative, and there are no negative-weight cycles. Argue that Dijkstra’s algorithm correctly finds shortest paths from <em>s</em> in this graph.

[Solution](clrs-sup-3-s-22-3-11.md#b0) · [Manual](clrs-sup-2-s-22-3-11.md#b0)

<a id="b43"></a>

<strong>22.3-12</strong> Suppose that you have a weighted directed graph <em>G</em> = (<em>V</em>, <em>E</em>) in which all edge weights are positive real values in the range \[<em>C</em>, 2<em>C</em>\] for some positive constant <em>C</em>. Modify Dijkstra’s algorithm so that it runs in <em>O</em>(<em>V</em> + <em>E</em>) time.

[Solution](clrs-sup-3-s-22-3-12.md#b0) · [Manual](clrs-sup-2-s-22-3-12.md#b0)
