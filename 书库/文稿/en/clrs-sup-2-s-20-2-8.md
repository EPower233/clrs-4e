# Solution to Exercise 20.2-8

Source pages 504–506 · [中文](../zh/clrs-sup-2-s-20-2-8.md) · [目录](../目录.md)

<a id="b0"></a>

To find the diameter of tree T, select any vertex x in T, and run BFS from x. Let y be the last vertex discovered in the BFS from x. Now run BFS from y, and let z be the last vertex discovered in this second BFS. We claim that the diameter of T is the value of z.d from the second BFS. In other words, since there is a unique simple path between each pair of vertices in T, we claim that the diameter equals δ(y, z).

<a id="b1"></a>

To prove that the diameter of T is the distance between y and z, let u and v be any two vertices in T such that δ(u, v) equals the diameter of T.

<a id="b2"></a>

#### Claim

<a id="b3"></a>

$$
δ(y,\allowbreak  v) = δ(u,\allowbreak  v) .
$$

<a id="b4"></a>

<strong><em>Proof of claim</em></strong> Let w be the first vertex on the path u ⇝ v discovered during the first BFS. There are three possibilities for the path relationships among x, y, and w.

<a id="b5"></a>

- x is not on the path w ⇝ y and w is not on the path x ⇝ y. Then the path x ⇝ w must go through y:

<a id="b6"></a>

![Diagram from Solution to Exercise 20.2-8](../../assets/supfig/c173.svg)

<a id="b7"></a>

Since w is farther from x than y is, we get the contradiction that y is not the last vertex discovered during the BFS from x. Therefore, this case cannot occur.

<a id="b8"></a>

- x is on the path w ⇝ y. Then because w is the first vertex discovered in the BFS from x, no other vertex in the path u ⇝ v can be on the path x ⇝ w, for it would have been discovered before w in the BFS from x:

<a id="b9"></a>

![Diagram from Solution to Exercise 20.2-8](../../assets/supfig/c174.svg)

<a id="b10"></a>

In this case, we have δ(w, y) ≥ δ(x, y). Since y is the last vertex discovered in the BFS from x, we have δ(x, y) ≥ δ(x, u). Since the path x ⇝ u includes the subpath w ⇝ u, we have δ(x, u) ≥ δ(w, u). Putting these inequalities together gives δ(w, y) ≥ δ(x, y) ≥ δ(x, u) ≥ δ(w, u), so that δ(w, y) ≥ δ(w, u). Since the path v ⇝ w is not a subpath of u ⇝ y, we can add δ(v, w) to both sides, giving δ(y, v) = δ(v, y) = δ(v, w) + δ(w, y) ≥ δ(v, w) + δ(w, u) = δ(v, u) = δ(u, v), so that δ(y, v) ≥ δ(u, v).

<a id="b11"></a>

Since the diameter equals δ(u, v), we have δ(y, v) ≤ δ(u, v), and so δ(y, v) =

<a id="b12"></a>

$$
δ(u,\allowbreak  v) .
$$

<a id="b13"></a>

- w is on the path x ⇝ y. As in the previous case, no other vertex in the path u ⇝ v can be on the path x ⇝ w, for it would have been discovered before w in the BFS from x:

<a id="b14"></a>

![Diagram from Solution to Exercise 20.2-8](../../assets/supfig/c175.svg)

<a id="b15"></a>

Since x ⇝ w is a subpath of both x ⇝ y and x ⇝ u and y is the last vertex discovered in the BFS from x, we must have δ(x, w) + δ(w, y) = δ(x, y) ≥ δ(x, u) = δ(x, w) + δ(w, u). Subtracting δ(x, w) from both sides gives δ(w, y) ≥ δ(w, u). Because the diameter equals δ(v, u), we have δ(v, u) ≥ δ(v, y). Then, we have δ(v, w) + δ(w, u) = δ(v, u) ≥ δ(v, y) = δ(v, w) + δ(w, y), and subtracting δ(v, w) from both sides gives δ(w, u) ≥ δ(w, y). Having both δ(w, y) ≥ δ(w, u) and δ(w, u) ≥ δ(w, y) means that δ(w, y) = δ(w, u). Now, adding back δ(v, w) to both sides gives

<a id="b16"></a>

$$
δ(y,\allowbreak  v) = δ(v,\allowbreak  y) = δ(v,\allowbreak  w) + δ(w,\allowbreak  y) = δ(v,\allowbreak  w) + δ(w,\allowbreak  u) = δ(v,\allowbreak  u) =
$$

<a id="b17"></a>

δ(u, v). (claim) ∎

<a id="b18"></a>

Because the diameter equals δ(u, v), we have δ(y, z) ≤ δ(u, v). And because z is the last vertex discovered in the BFS from y, we have δ(y, z) ≥ δ(y, v), giving δ(y, v) ≤ δ(y, z) ≤ δ(u, v). From our claim that δ(y, v) = δ(u, v), this inequality collapses to an equality, giving δ(u, v) = δ(y, z), so that the diameter equals δ(y, z).

<a id="b19"></a>

Finding the diameter, therefore, takes two executions of BFS, each of which takes Θ(V + E) time. Since T is a tree, |E| = |V | − 1, giving a total time of just Θ(V).
