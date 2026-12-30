# Solution to Exercise 22.5-6

Source page 330 · [中文](../zh/clrs-sup-3-s-22-5-6.md) · [目录](../目录.md)

[Question](clrs-22-5.md#b69)

<a id="b0"></a>

Suppose there is a path from s to every vertex in V<sub>π</sub>. This is trivially true at the beginning with V<sub>π</sub> = {s}. Now, if edge (u, v) is relaxed and v is added to V<sub>π</sub>, then u must have been in V<sub>π</sub> because u was reachable. Thus, there is a path from s to u to v in G<sub>π</sub>. Thus, the inductive hypothesis is proven and the property is maintained as an invariant over any sequence of relaxations.
