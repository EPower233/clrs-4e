# Solution to Exercise 21.1-6

Source pages 535–536 · [中文](../zh/clrs-sup-2-s-21-1-6.md) · [目录](../目录.md)

[Question](clrs-21-1.md#b37)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Suppose that for every cut of G, there is a unique light edge crossing the cut. Let us consider two distinct minimum spanning trees, T and T′, of G. Because T and T′ are distinct, T contains some edge (u, v) that is not in T′. If (u, v) is removed from T, then T becomes disconnected, resulting in a cut (S, V − S). The edge (u, v) is a light edge crossing the cut (S, V − S) (by [Exercise 21.1-3](clrs-21-1.md#b34)) and, by our assumption, it’s the only light edge crossing this cut. Because (u, v) is the only light edge crossing (S, V − S) and (u, v) is not in T′, each edge in T′ that crosses (S, V − S) must have weight strictly greater than w(u, v). As in the proof of [Theorem 21.1](clrs-21-1.md#b13), we can identify the unique edge (x, y) in T′ that crosses (S, V − S) and lies on the cycle that results if we add (u, v) to T′. By our assumption, we know that w(u, v) &lt; w(x, y). Then, we can then remove (x, y) from T′ and replace it by (u, v), giving a spanning tree with weight strictly less than w(T′). Thus, T′ was not a minimum spanning tree, contradicting the assumption that the graph had two unique minimum spanning trees.

<a id="b2"></a>

Here’s a counterexample for the converse:

<a id="b3"></a>

![Diagram from Solution to Exercise 21.1-6](../../assets/supfig/c182.svg)

<a id="b4"></a>

Here, the graph is its own minimum spanning tree, and so the minimum spanning tree is unique. Consider the cut ({x}, {y, z}). Both of the edges (x, y) and (x, z) are light edges crossing the cut, and they are both light edges.
