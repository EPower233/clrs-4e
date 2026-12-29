# 22.2 Single-source shortest paths in directed acyclic graphs

Source pages 800–804 · [中文](../zh/clrs-22-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-22-3.md#b0) · [Manual](clrs-sup-2-l-22-3.md#b0)

参校 · 中文第 3 版 · 24.2 有向无环图中的单源最短路径问题 · 第 395 页

<a id="b0"></a>

In this section, we introduce one further restriction on weighted, directed graphs: they are acyclic. That is, we are concerned with weighted dags. Shortest paths are always well defined in a dag, since even if there are negative-weight edges, no negative-weight cycles can exist. We’ll see that if the edges of a weighted dag <em>G</em> = (<em>V</em>, <em>E</em>) are relaxed according to a topological sort of its vertices, it takes only Θ(<em>V</em> + <em>E</em>) time to compute shortest paths from a single source.

<a id="b1"></a>

The algorithm starts by topologically sorting the dag (see [Section 20.4](clrs-20-4.md)) to impose a linear ordering on the vertices. If the dag contains a path from vertex <em>u</em> to vertex <em>v</em>, then <em>u</em> precedes <em>v</em> in the topological sort. The DAG-SHORTEST-PATHS procedure makes just one pass over the vertices in the topologically sorted order. As it processes each vertex, it relaxes each edge that leaves the vertex. [Figure 22.5](clrs-22-2.md#b11) shows the execution of this algorithm.

<a id="b2"></a>

```
DAG-SHORTEST-PATHS(G, w, s)
1  topologically sort the vertices of G
2  INITIALIZE-SINGLE-SOURCE(G, s)
3  for each vertex u ∈ G.V, taken in topologically sorted order
4      for each vertex v in G.Adj[u]
5          RELAX(u, v, w)
```

<a id="b3"></a>

Let’s analyze the running time of this algorithm. As shown in [Section 20.4](clrs-20-4.md), the topological sort of line 1 takes Θ(<em>V</em> + <em>E</em>) time. The call of INITIALIZE-SINGLE-SOURCE in line 2 takes Θ(<em>V</em>) time. The <strong>for</strong> loop of lines 3–5 makes one iteration per vertex. Altogether, the <strong>for</strong> loop of lines 4–5 relaxes each edge exactly once. (We have used an aggregate analysis here.) Because each iteration of the inner <strong>for</strong> loop takes Θ(1) time, the total running time is Θ(<em>V</em> + <em>E</em>), which is linear in the size of an adjacency-list representation of the graph.

<a id="b4"></a>

The following theorem shows that the DAG-SHORTEST-PATHS procedure correctly computes the shortest paths.

<a id="b5"></a>

> <strong><em>Theorem 22.5</em></strong>

<a id="b6"></a>

If a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) has source vertex <em>s</em> and no cycles, then at the termination of the DAG-SHORTEST-PATHS procedure, <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all vertices <em>v</em> ∈ <em>V</em>, and the predecessor subgraph <em>G</em><sub>π</sub> is a shortest-paths tree.

<a id="b7"></a>

<strong><em>Proof</em></strong> We first show that <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all vertices <em>v</em> ∈ <em>V</em> at termination. If <em>v</em> is not reachable from <em>s</em>, then <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) = 1 by the no-path property. Now, suppose that <em>v</em> is reachable from <em>s</em>, so that there is a shortest path <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉, where <em>v</em><sub>0</sub> = <em>s</em> and <em>v</em><sub><em>k</em></sub> = <em>v</em>. Because DAG-SHORTEST-PATHS processes the vertices in topologically sorted order, it relaxes the edges on <em>p</em> in the order (<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), … , (<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>). The path-relaxation property implies that <em>v</em><sub><em>i</em></sub><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>) at termination for <em>i</em> = 0, 1, … , <em>k</em>. Finally, by the predecessor-subgraph property, <em>G</em><sub>π</sub> is a shortest-paths tree. ▪

> 校注　原页将不可达时的距离写成 1。同章的无路径性质规定这个距离为 ∞。

<a id="b8"></a>

A useful application of this algorithm arises in determining critical paths in <strong><em>PERT chart</em></strong>[<sup>2</sup>](clrs-22-notes.md#b6) analysis. A job consists of several tasks. Each task takes a certain amount of time, and some tasks must be completed before others can be started. For example, if the job is to build a house, then the foundation must be completed before starting to frame the exterior walls, which must be completed before starting on the roof. Some tasks require more than one other task to be completed before they can be started: before the drywall can be installed over the wall framing, both the electrical system and plumbing must be installed. A dag models the tasks and dependencies. Edges represent tasks, with the weight of an edge indicating the time required to perform the task. Vertices represent “milestones,” which are achieved when all the tasks represented by the edges entering the vertex have been completed. If edge (<em>u</em>, <em>v</em>) enters vertex <em>v</em> and edge (<em>v</em>, <em>x</em>) leaves <em>v</em>, then task (<em>u</em>, <em>v</em>) must be completed before task (<em>v</em>, <em>x</em>) is started. A path through this dag represents a sequence of tasks that must be performed in a particular order. A <strong><em>critical path</em></strong> is a <em>longest</em> path through the dag, corresponding to the longest time to perform any sequence of tasks. Thus, the weight of a critical path provides a lower bound on the total time to perform all the tasks, even if as many tasks as possible are performed simultaneously. You can find a critical path by either

<a id="b9"></a>

- negating the edge weights and running DAG-SHORTEST-PATHS, or

<a id="b10"></a>

- running DAG-SHORTEST-PATHS, but replacing “∞” by “−∞” in line 2 of INITIALIZE-SINGLE-SOURCE and “&gt;” by “&lt;” in the RELAX procedure.

<a id="b11"></a>

![Figure 22.5 The execution of the algorithm for shortest paths in a directed acyclic gra…](../../assets/credA/i12338.svg)

<a id="b12"></a>

<strong>[Figure 22.5](clrs-22-2.md#b11)</strong> The execution of the algorithm for shortest paths in a directed acyclic graph. The vertices are topologically sorted from left to right. The source vertex is <em>s</em>. The <em>d</em> values appear within the vertices, and blue edges indicate the π values. <strong>(a)</strong> The situation before the first iteration of the <strong>for</strong> loop of lines 3–5. <strong>(b)–(g)</strong> The situation after each iteration of the <strong>for</strong> loop of lines 3–5. Blue vertices have had their outgoing edges relaxed. The vertex highlighted in orange was used as <em>u</em> in that iteration. Each edge highlighted in orange caused a <em>d</em> value to change when it was relaxed in that iteration. The values shown in part (g) are the final values.

<a id="b13"></a>

### Exercises

<a id="b14"></a>

<strong>22.2-1</strong> Show the result of running DAG-SHORTEST-PATHS on the directed acyclic graph of [Figure 22.5](clrs-22-2.md#b11), using vertex <em>r</em> as the source.

<a id="b15"></a>

<strong>22.2-2</strong> Suppose that you change line 3 of DAG-SHORTEST-PATHS to read

[Solution](clrs-sup-3-s-22-2-2.md#b0) · [Manual](clrs-sup-2-s-22-2-2.md#b0)

<a id="b16"></a>

```
3  for the first |V| − 1 vertices, taken in topologically sorted order
```

<a id="b17"></a>

Show that the procedure remains correct.

<a id="b18"></a>

<strong>22.2-3</strong> An alternative way to represent a PERT chart looks more like the dag of [Figure 20.7](clrs-20-4.md#b8) on page 574. Vertices represent tasks and edges represent sequencing constraints, that is, edge (<em>u</em>, <em>v</em>) indicates that task <em>u</em> must be performed before task <em>v</em>. Vertices, not edges, have weights. Modify the DAG-SHORTEST-PATHS procedure so that it finds a longest path in a directed acyclic graph with weighted vertices in linear time.

[Solution](clrs-sup-3-s-22-2-3.md#b0) · [Manual](clrs-sup-2-s-22-2-3.md#b0)

<a id="b19"></a>

<strong>★ 22.2-4</strong> Give an efficient algorithm to count the total number of paths in a directed acyclic graph. The count should include all paths between all pairs of vertices and all paths with 0 edges. Analyze your algorithm.

[Solution](clrs-sup-3-s-22-2-4.md#b0) · [Manual](clrs-sup-2-s-22-2-4.md#b0)
