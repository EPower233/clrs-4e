# Solution to Exercise 21.1-3

Source page 534 · [中文](../zh/clrs-sup-2-s-21-1-3.md) · [目录](../目录.md)

[Question](clrs-21-1.md#b34)

<a id="b0"></a>

Let T be a minimum spanning tree containing edge (u, v). Let T′ = T − {(u, v)} be T with edge (u, v) removed, and define the cut (S, V − S) such that

<a id="b1"></a>

S = {x ∈ V: there is a path u ⇝ x in T′},

<a id="b2"></a>

V − S = {x ∈ V: there is a path v ⇝ x in T′}.

<a id="b3"></a>

Let (y, z) be a light edge crossing this cut, so that w(y, z) ≤ w(u, v), and define the spanning tree T′′ = T′ ∪ {(y, z)}. Because w(y, z) ≤ w(u, v), we have that w(T′′) ≤ w(T). Since T is a minimum spanning tree, we also have w(T) ≤ w(T′′), which implies that w(T′′) = w(T) and hence w(y, z) = w(u, v). Therefore, (u, v) is a light edge for the cut (S, V − S).
