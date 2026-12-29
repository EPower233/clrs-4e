# Solution to Problem 22-3

Source pages 333–334 · [中文](../zh/clrs-sup-3-s-22-3.md) · [目录](../目录.md)

[Question](clrs-22-problems.md#b11)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> We can use the Bellman-Ford algorithm on a suitable weighted, directed graph G = (V, E), which we form as follows. There is one vertex in V for each currency, and for each pair of currencies c<sub>i</sub> and c<sub>j</sub>, there are directed edges (v<sub>i</sub>, v<sub>j</sub>) and (v<sub>j</sub>, v<sub>i</sub>). (Thus, |V | = n and |E| = n(n − 1).)

<a id="b2"></a>

We are looking for a cycle ⟨i<sub>1</sub>, i<sub>2</sub>, i<sub>3</sub>, …, i<sub>k</sub>, i<sub>1</sub>⟩ such that

<a id="b3"></a>

$$
R[i_{1},\allowbreak  i_{2}] \cdot  R[i_{2},\allowbreak  i_{3}] \cdots  R[i_{k -1},\allowbreak  i_{k}] \cdot  R[i_{k},\allowbreak  i_{1}] > 1.
$$

<a id="b4"></a>

Taking logarithms of both sides of this inequality gives

<a id="b5"></a>

$$
\lg  R[i_{1},\allowbreak  i_{2}] + \lg  R[i_{2},\allowbreak  i_{3}] + \cdots  + \lg  R[i_{k -1},\allowbreak  i_{k}] + \lg  R[i_{k},\allowbreak  i_{1}] > 0.
$$

<a id="b6"></a>

If we negate both sides, we get

<a id="b7"></a>

$$
\begin{aligned}&(-\lg R[i_{1},i_{2}])+(-\lg R[i_{2},i_{3}])+\cdots\\&+(-\lg R[i_{k-1},i_{k}])+(-\lg R[i_{k},i_{1}])<0,\end{aligned}
$$

<a id="b8"></a>

and so we want to determine whether G contains a negative-weight cycle with these edge weights.

<a id="b9"></a>

We can determine whether there exists a negative-weight cycle in G by adding an extra vertex v<sub>0</sub> with 0-weight edges (v<sub>0</sub>, v<sub>i</sub>) for all v<sub>i</sub> ∈ V, running `BELLMAN-FORD` from v<sub>0</sub>, and using the boolean result of `BELLMAN-FORD` (which is `TRUE` if there are no negative-weight cycles and `FALSE` if there is a negative-weight cycle) to guide our answer. That is, we invert the boolean result of `BELLMAN-FORD`.

<a id="b10"></a>

This method works because adding the new vertex v<sub>0</sub> with 0-weight edges from v<sub>0</sub> to all other vertices cannot introduce any new cycles, yet it ensures that all negative-weight cycles are reachable from v<sub>0</sub>.

<a id="b11"></a>

It takes Θ(n<sup>2</sup>) time to create G, which has Θ(n<sup>2</sup>) edges. Then it takes O(n<sup>3</sup>) time to run `BELLMAN-FORD`. Thus, the total time is O(n<sup>3</sup>).

<a id="b12"></a>

Another way to determine whether a negative-weight cycle exists is to create G and, without adding v<sub>0</sub> and its incident edges, run either of the all-pairs shortest-paths algorithms. If the resulting shortest-path distance matrix has any negative values on the diagonal, then there is a negative-weight cycle.

<a id="b13"></a>

<strong><em>b.</em></strong> Note: The solution to this part also serves as a solution to [Exercise 22.1-7](clrs-22-1.md#b35).

<a id="b14"></a>

Assuming that we ran `BELLMAN-FORD` to solve part (a), we only need to find the vertices of a negative-weight cycle. We can do so as follows. Go through the edges once again. Upon finding an edge (u, v) for which u.d + w(u, v) &lt; v.d, we know that either vertex v is on a negative-weight cycle or is reachable from one. We can find a vertex on the negative-weight cycle by tracing back the π values from v, keeping track of which vertices we’ve visited until we reach a vertex x that we’ve visited before. Then we can trace back π values from x until we get back to x, and all vertices in between, along with x, will constitute a negative-weight cycle. We can use the recursive method given by the `PRINT-PATH` procedure of [Section 20.2](clrs-20-2.md), but stop it when it returns to vertex x.

<a id="b15"></a>

The running time is O(n<sup>3</sup>) to run `BELLMAN-FORD`, plus O(m) to check all the edges and O(n) to print the vertices of the cycle, for a total of O(n<sup>3</sup>) time.
