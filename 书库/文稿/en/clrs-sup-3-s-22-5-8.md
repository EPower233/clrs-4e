# Solution to Exercise 22.5-8

Source page 331 · [中文](../zh/clrs-sup-3-s-22-5-8.md) · [目录](../目录.md)

[Question](clrs-22-5.md#b71)

<a id="b0"></a>

Suppose that there is a negative-weight cycle c = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩, where v<sub>0</sub> = v<sub>k</sub>, that is reachable from the source vertex s; thus, w(c) &lt; 0. Without loss of generality, c is simple. There must be an acyclic path from s to some vertex of c that uses no other vertices in c. Without loss of generality let this vertex of c be v<sub>0</sub>, and let this path from s to v<sub>0</sub> be p = ⟨u<sub>0</sub>, u<sub>1</sub>, …, u<sub>l</sub>⟩, where u<sub>0</sub> = s and u<sub>l</sub> = v<sub>0</sub> = v<sub>k</sub>. (It may be the case that u<sub>l</sub> = s, in which case path p has no edges.) After the call to `INITIALIZE-SINGLE-SOURCE` sets v.d = ∞ for all v ∈ V − {s}, perform the following sequence of relaxations. First, relax every edge in path p, in order. Then relax every edge in cycle c, in order, and repeatedly relax the cycle. That is, relax the edges (u<sub>0</sub>, u<sub>1</sub>), (u<sub>1</sub>, u<sub>2</sub>), ..., (u<sub>l −1</sub>, v<sub>0</sub>), (v<sub>0</sub>, v<sub>1</sub>), (v<sub>1</sub>, v<sub>2</sub>), ..., (v<sub>k −1</sub>, v<sub>0</sub>),

<a id="b1"></a>

$$
(v_{0},\allowbreak  v_{1}) ,  (v_{1},\allowbreak  v_{2}) , ...,  (v_{k -1},\allowbreak  v_{0}) ,  (v_{0},\allowbreak  v_{1}) ,  (v_{1},\allowbreak  v_{2}) , ...,  (v_{k -1},\allowbreak  v_{0}) , ....
$$

<a id="b2"></a>

We claim that every edge relaxation in this sequence reduces a shortest-path estimate. Clearly, the first time an edge (u<sub>i −1</sub>, u<sub>i</sub>) or (v<sub>j −1</sub>, v<sub>j</sub>) is relaxed, for i = 1, 2, …, l and j = 1, 2, …, k − 1 (note that the last edge of cycle c has not yet been relaxed), u<sub>i</sub>.d or v<sub>j</sub>.d reduces from ∞ to a finite value. Now consider the relaxation of any edge (v<sub>j −1</sub>, v<sub>j</sub>) after this opening sequence of relaxations. We use induction on the number of edge relaxations to show that this relaxation reduces v<sub>j</sub>.d.

<a id="b3"></a>

<strong>Basis:</strong> The next edge relaxed after the opening sequence is (v<sub>k −1</sub>, v<sub>k</sub>). Before relaxation, v<sub>k</sub>.d = w(p), and after relaxation, v<sub>k</sub>.d = w(p) + w(c) &lt; w(p), since w(c) &lt; 0.

<a id="b4"></a>

<strong>Inductive step:</strong> Consider the relaxation of edge (v<sub>j −1</sub>, v<sub>j</sub>). Since c is a simple cycle, the last time v<sub>j</sub>.d was updated was by a relaxation of this same edge. By the inductive hypothesis, v<sub>j −1</sub>.d has just been reduced. Thus, v<sub>j −1</sub>.d + w(v<sub>j −1</sub>, v<sub>j</sub>) &lt; v<sub>j</sub>.d, and so the relaxation will reduce the value of v<sub>j</sub>.d.
