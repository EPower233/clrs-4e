# Solution to Exercise 21.1-7

Source page 307 · [中文](../zh/clrs-sup-3-s-21-1-7.md) · [目录](../目录.md)

[Question](clrs-21-1.md#b38)

<a id="b0"></a>

Let A ⊆ E be a minimum-weight set of edges that connects all the vertices, but is not a tree. Then, A contains a cycle. Choose some edge e on the cycle and consider the set A′ = A − {e}. Since w(e) &gt; 0, we have w(A′) &lt; w(A). But A′ still connects all the vertices and has weight less than A, contradicting the assumption that A is a minimum-weight set of edges that connects all the vertices.

<a id="b1"></a>

If weights may be nonpositive, consider the following graph, where all three edges have weight −1:

<a id="b2"></a>

![Diagram from Solution to Exercise 21.1-7](../../assets/supfig/c183.svg)

<a id="b3"></a>

Then E is the minimum-weight set of edges that connects all the vertices, but it is not a tree.
