# Solution to Exercise 19.1-2

Source page 263 · [中文](../zh/clrs-sup-3-s-19-1-2.md) · [目录](../目录.md)

[Question](clrs-19-1.md#b18)

<a id="b0"></a>

Denote the number of edges by m (so that m = |E|). For k = 0, 1, 2, …, m, define E<sub>k</sub> to be the set of edges considered in iterations 1 through k of the <strong>for</strong> loop of lines 3–5 of `CONNECTED-COMPONENTS`, where E<sub>0</sub> = ∅, and define G<sub>k</sub> = (V, E<sub>k</sub>). We use the following loop invariant:

<a id="b1"></a>

### Loop invariant:

<a id="b2"></a>

After k iterations of the <strong>for</strong> loop of lines 3–5, vertices x and y are in the same connected component of G<sub>k</sub> if and only if they are in the same set.

<a id="b3"></a>

<strong>Initialization:</strong> Initially, G<sub>0</sub> has no edges so that each vertex is its own connected component, and each vertex is its own singleton set.

<a id="b4"></a>

<strong>Maintenance:</strong> Before iteration k of the <strong>for</strong> loop, vertices x and y are in the same connected component of G<sub>k −1</sub> if and only if they are in the same set. Because creating G<sub>k</sub> by adding an edge to G<sub>k −1</sub> cannot disconnect vertices, if x and y are in the same connected component of G<sub>k −1</sub>, they are in the same connected component of G<sub>k</sub> and remain in the same set.

<a id="b5"></a>

Now suppose that x and y are not in the same connected component of G<sub>k −1</sub>. By the loop invariant, they are not in the same set after k − 1 iterations. In iteration k, if u is in the connected component of x and v is in the connected component of y, or vice-versa, then then there is a path in G<sub>k</sub> going x ⇝ u → v ⇝ y, so that x and y are in the same connected component of G<sub>k</sub>, and line 5 puts x and y into the same set. If u is not in the connected component of x or v is not in the connected component of y, or vice-versa, then adding edge (u, v) into G<sub>k −1</sub> either does not change the connected components (if u and v are already within the same connected component of G<sub>k −1</sub>), or at least one of the components that (u, v) connects is neither x’s component nor y’s component. Therefore, x and y remain in separate connected components of G<sub>k</sub>, and the `UNION` operation in line 5 does not unite the sets containing x and y.

<a id="b6"></a>

<strong>Termination:</strong> The <strong>for</strong> loop terminates, since it iterates m times. At termination, E<sub>m</sub> = E, so that x and y are in the same connected component of G<sub>m</sub> = G if and only if they are in the same set.
