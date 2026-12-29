# Chapter 15 overview

Source page 175 · [中文](../zh/clrs-sup-1-l-15-1.md) · [目录](../目录.md)

[Textbook](clrs-15.md#b0)

<a id="b0"></a>

Similar to dynamic programming.

<a id="b1"></a>

Used for optimization problems.

<a id="b2"></a>

#### Idea

<a id="b3"></a>

When you have a choice to make, make the one that looks best <em>right now</em>. Make a <em>locally optimal choice</em> in hope of getting a <em>globally optimal solution</em>.

<a id="b4"></a>

Greedy algorithms don’t always yield an optimal solution. But sometimes they do. We’ll see a problem for which they do. Then we’ll look at some general characteristics of when greedy algorithms give optimal solutions. We then study two other applications of the greedy method: Huffman coding and offline caching.

<a id="b5"></a>

> \[Later chapters use the greedy method as well: minimum spanning tree, Dijkstra’s algorithm for single-source shortest paths, and a greedy set-covering heuristic.\]
