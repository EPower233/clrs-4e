# Chapter 23 overview

Source page 250 · [中文](../zh/clrs-sup-1-l-23-1.md) · [目录](../目录.md)

[Textbook](clrs-23.md#b0)

<a id="b0"></a>

Given a directed graph G = (V, E), weight function w: E → ℝ, |V | = n. Assume that the vertices are numbered 1, 2, …, n.

<a id="b1"></a>

Goal: create an n × n matrix D = (d<sub>ij</sub>) of shortest-path distances, so that d<sub>ij</sub> = δ(i, j) for all vertices i and j.

<a id="b2"></a>

Could run `BELLMAN-FORD` once from each vertex:

<a id="b3"></a>

- O(V<sup>2</sup>E)—which is O(V<sup>4</sup>) if the graph is <strong><em>dense</em></strong> (E = Θ(V<sup>2</sup>)).

<a id="b4"></a>

If no negative-weight edges, could run Dijkstra’s algorithm once from each vertex:

<a id="b5"></a>

- O(VE lg V) with binary heap—O(V<sup>3</sup> lg V) if dense,

<a id="b6"></a>

- O(V<sup>2</sup> lg V + VE) with Fibonacci heap—O(V<sup>3</sup>) if dense.

<a id="b7"></a>

We’ll see how to do in O(V<sup>3</sup>) in all cases, with no fancy data structure.
