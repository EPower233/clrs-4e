# Solution to Exercise 35.3-2

Source page 408 · [中文](../zh/clrs-sup-3-s-35-3-2.md) · [目录](../目录.md)

[Question](clrs-35-3.md#b33)

<a id="b0"></a>

Verifying that the set-covering problem is in NP is straightforward, since it is easy in polynomial time to verify whether a proposed covering indeed covers all of the elements in X. We can then use a reduction from the vertex-cover problem (see [Section 35.1](clrs-35-1.md)) to complete the proof. Given an instance of the vertex-cover problem as a graph G = (V, E), we let X = E and let 𝓕 = {E<sub>u</sub>: u ∈ V}, where E<sub>u</sub> is the set of edges incident on vertex u. Selecting set E<sub>u</sub> in the set-covering problem is equivalent to selecting vertex u in the original vertex-cover problem. We have therefore reduced the vertex-cover problem to the set-covering problem, so that the set-covering problem is NP-complete.
