# Solution to Exercise 24.2-8

Source pages 617–618 · [中文](../zh/clrs-sup-2-s-24-2-8.md) · [目录](../目录.md)

[Question](clrs-24-2.md#b143)

<a id="b0"></a>

Let G<sub>f</sub> be the residual network just before an iteration of the <strong>while</strong> loop of `FORD-FULKERSON`, and let E<sub>s</sub> be the set of residual edges of G<sub>f</sub> into s. We’ll show that the augmenting path p chosen by `FORD-FULKERSON` does not include an edge in E<sub>s</sub>. Thus, even if we redefine G<sub>f</sub> to disallow edges in E<sub>s</sub>, the path p still remains an augmenting path in the redefined network. Since p remains unchanged, an iteration of the <strong>while</strong> loop of `FORD-FULKERSON` updates the flow in the same way as before the redefinition. Furthermore, by disallowing some edges, we do not introduce any new augmenting paths. Thus, `FORD-FULKERSON` still correctly computes a maximum flow.

<a id="b1"></a>

Now, we prove that `FORD-FULKERSON` never chooses an augmenting path p that includes an edge (v, s) ∈ E<sub>s</sub>. Why? The path p always starts from s, and if p included an edge (v, s), the vertex s would be repeated twice in the path. Thus, p would no longer be a <em>simple</em> path. Since `FORD-FULKERSON` chooses only simple paths, p cannot include (v, s).
