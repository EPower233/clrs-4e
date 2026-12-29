# Solution to Exercise 20.5-3

Source page 518 · [中文](../zh/clrs-sup-2-s-20-5-3.md) · [目录](../目录.md)

[Question](clrs-20-5.md#b32)

<a id="b0"></a>

No, Professor Bacon’s algorithm can produce an incorrect result. In the graph below, the left side shows one possible result of the first depth-first search. Since vertex w has the lowest finish time, the second depth-first search, on the right, starts from w. But the second depth-first search puts all three vertices into the same depth-first tree. The result is that all three vertices are erroneously placed in the same connected component, instead of the correct answer of {u, w}, {u}.

<a id="b1"></a>

![Diagram from Solution to Exercise 20.5-3](../../assets/supfig/c181.svg)
