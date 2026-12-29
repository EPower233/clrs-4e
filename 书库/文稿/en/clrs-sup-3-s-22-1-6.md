# Solution to Exercise 22.1-6

Source page 320 · [中文](../zh/clrs-sup-3-s-22-1-6.md) · [目录](../目录.md)

[Question](clrs-22-1.md#b34)

<a id="b0"></a>

Since there is always a path of weight 0 from every vertex to itself, we have δ<sup>∗</sup>(v) ≤ 0 for all v ∈ V. Strictly speaking, the only change we need to make to the Bellman-Ford algorithm is to change the initial values in line 2 of `INITIALIZE-SINGLE-SOURCE` from ∞ to 0. At the completion of `BELLMAN-FORD`, we have v.d = δ<sup>∗</sup>(v) for all v ∈ V. After the ith iteration of the <strong>for</strong> loop of lines 2–4 of `BELLMAN-FORD`, all paths of at most i edges into each vertex have been relaxed. Since all simple paths have at most |V | − 1 edges, |V | − 1 iterations suffice to relax all the edges on every path into every vertex. Since we’re not building a shortest-paths tree in this instance, the π attributes are meaningless.
