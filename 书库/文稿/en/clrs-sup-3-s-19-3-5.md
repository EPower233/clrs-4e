# Solution to Exercise 19.3-5

Source page 268 · [中文](../zh/clrs-sup-3-s-19-3-5.md) · [目录](../目录.md)

[Question](clrs-19-3.md#b26)

<a id="b0"></a>

With the path-compression heuristic, the sequence of m `MAKE-SET`, `FIND-SET`, and `LINK` operations, where all the `LINK` operations take place before any of the `FIND-SET` operations, runs in O(m) time. The key observation is that once a node x appears on a find path, x will be either a root or a child of a root at all times thereafter.

<a id="b1"></a>

We use the accounting method to obtain the O(m) time bound. We charge a `MAKE-SET` operation two dollars. One dollar pays for the `MAKE-SET`, and one dollar remains on the node x that is created. The latter pays for the first time that x appears on a find path and is turned into a child of a root.

<a id="b2"></a>

We charge one dollar for a `LINK` operation. This dollar pays for the actual linking of one node to another.

<a id="b3"></a>

We charge one dollar for a `FIND-SET`. This dollar pays for visiting the root and its child, and for the path compression of these two nodes, during the `FIND-SET`. All other nodes on the find path use their stored dollar to pay for their visitation and path compression. As mentioned, after the `FIND-SET`, all nodes on the find path become children of a root (except for the root itself), and so whenever they are visited during a subsequent `FIND-SET`, the `FIND-SET` operation itself will pay for them.

<a id="b4"></a>

Since we charge each operation either one or two dollars, a sequence of m operations is charged at most 2m dollars, and so the total time is O(m).

<a id="b5"></a>

Observe that nothing in the above argument requires union by rank. Therefore, we get an O(m) time bound regardless of whether we use union by rank.
