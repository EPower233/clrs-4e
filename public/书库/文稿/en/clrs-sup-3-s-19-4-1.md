# Solution to Exercise 19.4-1

Source pages 268–269 · [中文](../zh/clrs-sup-3-s-19-4-1.md) · [目录](../目录.md)

[Question](clrs-19-4.md#b119)

<a id="b0"></a>

As the text suggests, the proof is an induction on the number of `MAKE-SET`, `UNION`, and `FIND-SET` operations.

<a id="b1"></a>

The basis is when no operations have been performed, and the lemma trivially holds. The inductive hypothesis is that the lemma holds after the first k − 1 operations. We will show that it continues to hold after the kth operation. There are three cases, one for each procedure.

<a id="b2"></a>

- If the kth operation is `MAKE-SET`, then the only change is creating a singleton set for x, where x.p = x and an initial value of x.rank = 0, so that x.rank = x.p.rank.

<a id="b3"></a>

- If the kth operation is `FIND-SET`, no ranks change, but each node on the find path becomes a child of the root. Before path compression, the inductive hypothesis says that ranks strictly increase along the find path, heading up toward the root, so that if x is a node along the find path to root y, we have x.rank &lt; y.rank before path compression. After path compression, x.p = y for all nodes x along the find path, so that the inductive hypothesis continues to hold.

<a id="b4"></a>

- If the kth operation is `UNION`, it first entails two calls to `FIND-SET`, and we have already established that the inductive hypothesis holds after these calls. Now suppose that the call to `LINK` makes node x a child of node y, so that x and y are both roots before the call to `LINK` and y remains a root afterward. It must have been the case that x.rank ≤ y.rank before the `LINK`. If x.rank &lt; y.rank before the `LINK`, no ranks change. If x.rank = y.rank before the `LINK`, then y.rank increases by 1, and that is the only way that a rank can increase. In either case, because x ≠ x.p after the `LINK` and only roots can have their rank increase, x.rank will never change after the `LINK`. Thus, the inductive hypothesis continues to hold.
