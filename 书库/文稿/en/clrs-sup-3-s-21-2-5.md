# Solution to Exercise 21.2-5

Source pages 309–310 · [中文](../zh/clrs-sup-3-s-21-2-5.md) · [目录](../目录.md)

[Question](clrs-21-2.md#b33)

<a id="b0"></a>

The time taken by Prim’s algorithm is determined by the speed of the queue operations. With the queue implemented as a Fibonacci heap, it takes O(E + V lg V) time.

<a id="b1"></a>

When the edge weights are integers in the range 1 to W, where W is a constant, the running time can be improved by implementing the queue as an array Q\[1: W + 1\]

<a id="b2"></a>

(using the W + 1 slot for keys with value ∞), where slot k holds a doubly linked list of vertices with key k. Then `EXTRACT-MIN` takes only O(W) = O(1) time (just scan for the first nonempty slot), and `DECREASE-KEY` takes only O(1) time (just remove the vertex from the list it’s in and insert it at the front of the list indexed by the new key). The total running time reduces to O(E).

<a id="b3"></a>

If the range of integer edge weights is instead 1 to |V |, then `EXTRACT-MIN` takes O(V) time with this data structure. The total time spent in `EXTRACT-MIN` calls becomes O(V<sup>2</sup>), slowing the algorithm to O(E + V<sup>2</sup>) = O(V<sup>2</sup>). In this case, it is better to use the Fibonacci-heap min-priority queue, which gave the O(E + V lg V) time.

<a id="b4"></a>

Other data structures yield better running times:

<a id="b5"></a>

- van Emde Boas trees (see the introduction to Part V) give an upper bound of O(E + V lg lg V) time for Prim’s algorithm.

<a id="b6"></a>

- A redistributive heap (used in the single-source shortest-paths algorithm of Ahuja, Mehlhorn, Orlin, and Tarjan, and mentioned in the chapter notes for [Chapter 22](clrs-22.md)) gives an upper bound of $O\left(E+V\sqrt{\lg V}\right)$ for Prim’s algorithm.
