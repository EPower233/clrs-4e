# Solution to Exercise 20.3-5

Source pages 507–508 · [中文](../zh/clrs-sup-2-s-20-3-5.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b62)

<a id="b0"></a>

<strong><em>a.</em></strong> Edge (u, v) is a tree edge or forward edge if and only if v is a descendant of u in the depth-first forest. (If (u, v) is a back edge, then u is a descendant of v, and if (u, v) is a cross edge, then neither of u or v is a descendant of the other.) By [Corollary 20.8](clrs-20-3.md#b29), therefore, (u, v) is a tree edge or forward edge if and only if

<a id="b1"></a>

$$
u.d < v.d < v.f < u.f .
$$

<a id="b2"></a>

<strong><em>b.</em></strong> First, suppose that (u, v) is a back edge. A self-loop is by definition a back edge. If (u, v) is a self-loop, then clearly v.d = u.d &lt; u.f = v.f. If (u, v) is not a self-loop, then u is a descendant of v in the depth-first forest, and by [Corollary 20.8](clrs-20-3.md#b29), v.d &lt; u.d &lt; u.f &lt; v.f.

<a id="b3"></a>

Now, suppose that v.d ≤ u.d &lt; u.f ≤ v.f. If u and v are the same vertex, then v.d = u.d &lt; u.f = v.f, and (u, v) is a self-loop and hence a back edge. If u and v are distinct, then v.d &lt; u.d &lt; u.f &lt; v.f. By the parenthesis theorem, interval \[u.d, u.f\] is contained entirely within the interval \[v.d, v.f\], and u is a descendant of v in a depth-first tree. Thus, (u, v) is a back edge.

<a id="b4"></a>

<strong><em>c.</em></strong> First, suppose that (u, v) is a cross edge. Since neither u nor v is an ancestor of the other, the parenthesis theorem says that the intervals \[u.d, u.f\] and \[v.d, v.f\]

<a id="b5"></a>

are entirely disjoint. Thus, we must have either u.d &lt; u.f &lt; v.d &lt; v.f or v.d &lt; v.f &lt; u.d &lt; u.f. We claim that we cannot have u.d &lt; v.d if (u, v) is a cross edge. Why? If u.d &lt; v.d, then v is white at time u.d. By the white-path theorem, v is a descendant of u, which contradicts (u, v) being a cross edge. Thus, we must have v.d &lt; v.f &lt; u.d &lt; u.f.

<a id="b6"></a>

Now suppose that v.d &lt; v.f &lt; u.d &lt; u.f. By the parenthesis theorem, neither u nor v is a descendant of the other, which means that (u, v) must be a cross edge.
