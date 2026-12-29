# Solution to Exercise 24.2-10

Source pages 618–619 · [中文](../zh/clrs-sup-2-s-24-2-10.md) · [目录](../目录.md)

[Question](clrs-24-2.md#b145)

<a id="b0"></a>

> \[This solution is identical to the solution to [Problem 24-6](clrs-24-problems.md#b34), part (b).\]

<a id="b1"></a>

Imagine the flow augmentation process in reverse. Start with a maximum flow, and create a flow network G′ = (V, E′), where E′ comprises only the edges carrying a positive flow. Find a path p from s to t in G′, and reduce the flow on every edge in p by the minimum capacity of any edge in p. At least one edge in p will then have a flow of 0. Repeat this process, starting with G′, until all edges have a flow of 0. Since each step removes at least one edge, at most |E| steps suffice to reduce all flows to 0. These augmenting paths, at most |E| of them, produce the original maximum flow.
