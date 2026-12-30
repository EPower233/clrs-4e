# Solution to Exercise 22.3-11

Source page 567 · [中文](../zh/clrs-sup-2-s-22-3-11.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b42)

<a id="b0"></a>

Two of the properties that the proof of [Theorem 22.6](clrs-22-3.md#b10) relies on are that after the first iteration of the <strong>while</strong> loop, set S is nonempty and that δ(s, y) ≤ δ(s, u), where u is a vertex in V − S with the smallest d value and y is the first vertex on a shortest path from s to u that is in V − S. Once the source s has been placed into set S and the edges leaving s—which may have negative weights—have been relaxed, all edges between vertices in V − S have nonnegative weights, so that the key inequality δ(s, y) ≤ δ(s, u) still holds and the proof goes through.
