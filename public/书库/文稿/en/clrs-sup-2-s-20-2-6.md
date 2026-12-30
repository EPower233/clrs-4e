# Solution to Exercise 20.2-6

Source page 504 · [中文](../zh/clrs-sup-2-s-20-2-6.md) · [目录](../目录.md)

[Question](clrs-20-2.md#b71)

<a id="b0"></a>

The edges in E<sub>π</sub> are drawn with heavy lines in the following graph:

<a id="b1"></a>

![Diagram from Solution to Exercise 20.2-6](../../assets/supfig/c172.svg)

<a id="b2"></a>

To see that E<sub>π</sub> cannot be a breadth-first tree, let’s suppose that <em>Adj</em>\[s\] contains u before v. BFS adds edges (s, u) and (s, v) to the breadth-first tree. Since u is enqueued before v, BFS then adds edges (u, w) and (u, x). (The order of w and x in <em>Adj</em>\[u\] doesn’t matter.) Symmetrically, if <em>Adj</em>\[s\] contains v before u, then BFS adds edges (s, v) and (s, u) to the breadth-first tree, v is enqueued before u, and BFS adds edges (v, w) and (v, x). (Again, the order of w and x in <em>Adj</em>\[v\] doesn’t matter.) BFS will never put both edges (u, w) and (v, x) into the breadth-first tree. In fact, it will also never put both edges (u, x) and (v, w) into the breadth-first tree.
