# Solution to Exercise 22.4-10

Source pages 328–329 · [中文](../zh/clrs-sup-3-s-22-4-10.md) · [目录](../目录.md)

[Question](clrs-22-4.md#b55)

<a id="b0"></a>

To allow for single-variable constraints, add the variable x<sub>0</sub> and let it correspond to the source vertex v<sub>0</sub> of the constraint graph. The idea is that, if there are no negative-weight cycles containing v<sub>0</sub>, we will find that δ(v<sub>0</sub>, v<sub>0</sub>) = 0. In this case, we set x<sub>0</sub> = 0, and so we can treat any single-variable constraint using x<sub>i</sub> as if it were a 2-variable constraint with x<sub>0</sub> as the other variable.

<a id="b1"></a>

Specifically, we treat the constraint x<sub>i</sub> ≤ b<sub>k</sub> as if it were x<sub>i</sub> − x<sub>0</sub> ≤ b<sub>k</sub>, and we add the edge (v<sub>0</sub>, v<sub>i</sub>) with weight b<sub>k</sub> to the constraint graph. We treat the constraint −x<sub>i</sub> ≤ b<sub>k</sub> as if it were x<sub>0</sub> − x<sub>i</sub> ≤ b<sub>k</sub>, and we add the edge (v<sub>i</sub>, v<sub>0</sub>) with weight b<sub>k</sub> to the constraint graph.

<a id="b2"></a>

After finding shortest-path weights from v<sub>0</sub>, set x<sub>i</sub> = δ(v<sub>0</sub>, v<sub>i</sub>) for i = 0, 1, …, n; that is, we do as before but also include x<sub>0</sub> as one of the variables that we set to a shortest-path weight. Since v<sub>0</sub> is the source vertex, either x<sub>0</sub> = 0 or x<sub>0</sub> &lt; 0.

<a id="b3"></a>

If δ(v<sub>0</sub>, v<sub>0</sub>) = 0, so that x<sub>0</sub> = 0, then setting x<sub>i</sub> = δ(v<sub>0</sub>, v<sub>i</sub>) for all i = 0, 1, …, n gives a feasible solution for the system. The only new constraints beyond those in the text are those involving x<sub>0</sub>. For constraints x<sub>i</sub> ≤ b<sub>k</sub>, use x<sub>i</sub> − x<sub>0</sub> ≤ b<sub>k</sub>. By the triangle inequality, δ(v<sub>0</sub>, v<sub>i</sub>) ≤ δ(v<sub>0</sub>, v<sub>0</sub>) + w(v<sub>0</sub>, v<sub>i</sub>) = b<sub>k</sub>, and so x<sub>i</sub> ≤ b<sub>k</sub>. For constraints −x<sub>i</sub> ≤ b<sub>k</sub>, use x<sub>0</sub> − x<sub>i</sub> ≤ b<sub>k</sub>. By the triangle inequality, 0 = δ(v<sub>0</sub>, v<sub>0</sub>) ≤ δ(v<sub>0</sub>, v<sub>i</sub>) + w(v<sub>i</sub>, v<sub>0</sub>); thus, 0 ≤ x<sub>i</sub> + b<sub>k</sub> or, equivalently, −x<sub>i</sub> ≤ b<sub>k</sub>.

<a id="b4"></a>

If δ(v<sub>0</sub>, v<sub>0</sub>) &lt; 0, so that x<sub>0</sub> &lt; 0, then there is a negative-weight cycle containing v<sub>0</sub>. The portion of the proof of [Theorem 22.9](clrs-22-4.md#b29) that deals with negative-weight cycles carries through but with v<sub>0</sub> on the negative-weight cycle, and we see that there is no feasible solution.
