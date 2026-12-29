# Solution to Exercise 21.1-5

Source page 306 · [中文](../zh/clrs-sup-3-s-21-1-5.md) · [目录](../目录.md)

[Question](clrs-21-1.md#b36)

<a id="b0"></a>

Let T be a minimum spanning tree for G. If T does not contain e, then we are done.

<a id="b1"></a>

So now suppose that T contains e. We will construct another minimum spanning tree that does not contain e. Let e = (u, v) and let T′ = T − {(u, v)} be T with edge (u, v) removed. Define the cut (S, V − S) such that

<a id="b2"></a>

S = {x ∈ V: there is a path u ⇝ x in T′},

<a id="b3"></a>

V − S = {x ∈ V: there is a path v ⇝ x in T′}.

<a id="b4"></a>

Because e is on a cycle, some other edge e′ in the cycle crosses the cut (S, V − S), and by the definition of e, we have w(e′) ≤ w(e). Construct the tree T′′ = T′ ∪ {e′}. Tree T′′ is a spanning tree for G with weight w(T′′) = w(T′) + w(e′) = w(T) − w(e) + w(e′) ≤ w(T). Since we assume that T is a minimum spanning tree for G, T′′ must be one as well, and it does not include e.
