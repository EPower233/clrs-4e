# 练习 22.4-10 解答

原版第 328–329 页 · [English](../en/clrs-sup-3-s-22-4-10.md) · [目录](../目录.md)

[原题](clrs-22-4.md#b55)

<a id="b0"></a>

为了容纳单变量约束，增加变量 x<sub>0</sub>，让它对应于约束图的源点 v<sub>0</sub>。思路是，若不存在包含 v<sub>0</sub> 的负权环，就会得到 δ(v<sub>0</sub>, v<sub>0</sub>) = 0。在这种情况下，置 x<sub>0</sub> = 0，就能把涉及 x<sub>i</sub> 的任何单变量约束视为以 x<sub>0</sub> 为另一个变量的 2 变量约束。

<a id="b1"></a>

具体来说，把约束 x<sub>i</sub> ≤ b<sub>k</sub> 视为 x<sub>i</sub> − x<sub>0</sub> ≤ b<sub>k</sub>，并在约束图中添加权重为 b<sub>k</sub> 的边 (v<sub>0</sub>, v<sub>i</sub>)。把约束 −x<sub>i</sub> ≤ b<sub>k</sub> 视为 x<sub>0</sub> − x<sub>i</sub> ≤ b<sub>k</sub>，并在约束图中添加权重为 b<sub>k</sub> 的边 (v<sub>i</sub>, v<sub>0</sub>)。

<a id="b2"></a>

找出从 v<sub>0</sub> 出发的最短路径权重后，对 i = 0, 1, …, n 置 x<sub>i</sub> = δ(v<sub>0</sub>, v<sub>i</sub>)。也就是说，做法和以前一样，只是这次也把 x<sub>0</sub> 列入要设为最短路径权重的变量。由于 v<sub>0</sub> 是源点，要么 x<sub>0</sub> = 0，要么 x<sub>0</sub> &lt; 0。

<a id="b3"></a>

若 δ(v<sub>0</sub>, v<sub>0</sub>) = 0，因而 x<sub>0</sub> = 0，则对所有 i = 0, 1, …, n 置 x<sub>i</sub> = δ(v<sub>0</sub>, v<sub>i</sub>) 即得到该系统的一个可行解。与教材中相比，新增的约束只有涉及 x<sub>0</sub> 的那些。对于约束 x<sub>i</sub> ≤ b<sub>k</sub>，使用 x<sub>i</sub> − x<sub>0</sub> ≤ b<sub>k</sub>。由三角不等式得 δ(v<sub>0</sub>, v<sub>i</sub>) ≤ δ(v<sub>0</sub>, v<sub>0</sub>) + w(v<sub>0</sub>, v<sub>i</sub>) = b<sub>k</sub>，因此 x<sub>i</sub> ≤ b<sub>k</sub>。对于约束 −x<sub>i</sub> ≤ b<sub>k</sub>，使用 x<sub>0</sub> − x<sub>i</sub> ≤ b<sub>k</sub>。由三角不等式得 0 = δ(v<sub>0</sub>, v<sub>0</sub>) ≤ δ(v<sub>0</sub>, v<sub>i</sub>) + w(v<sub>i</sub>, v<sub>0</sub>)，因此 0 ≤ x<sub>i</sub> + b<sub>k</sub>，或等价地，−x<sub>i</sub> ≤ b<sub>k</sub>。

<a id="b4"></a>

若 δ(v<sub>0</sub>, v<sub>0</sub>) &lt; 0，因而 x<sub>0</sub> &lt; 0，则存在一个包含 v<sub>0</sub> 的负权环。[定理 22.9](clrs-22-4.md#b29) 的证明中处理负权环的部分仍然适用，只是此时 v<sub>0</sub> 在负权环上。由此可知不存在可行解。
