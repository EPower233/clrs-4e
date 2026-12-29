# 练习 22.5-8 解答

原版第 572 页 · [English](../en/clrs-sup-2-s-22-5-8.md) · [目录](../目录.md)

[原题](clrs-22-5.md#b71)

<a id="b0"></a>

假设存在从源点 s 可达的负权环 c = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩，其中 v<sub>0</sub> = v<sub>k</sub>，因此 w(c) &lt; 0。不失一般性，假设 c 是简单环。必定存在一条从 s 到 c 上某个顶点的无环路径，且该路径不经过 c 中的其他顶点。不失一般性，设 c 上的这个顶点为 v<sub>0</sub>，从 s 到 v<sub>0</sub> 的这条路径为 p = ⟨u<sub>0</sub>, u<sub>1</sub>, …, u<sub>l</sub>⟩，其中 u<sub>0</sub> = s 且 u<sub>l</sub> = v<sub>0</sub> = v<sub>k</sub>。（可能有 u<sub>l</sub> = s，此时路径 p 不含任何边。）调用 `INITIALIZE-SINGLE-SOURCE` 将所有 v ∈ V − {s} 的 v.d = ∞ 设置好之后，执行以下松弛序列。首先，按次序松弛路径 p 上的每条边。然后按次序松弛环 c 上的每条边，并反复沿环做松弛。也就是说，依次松弛边 (u<sub>0</sub>, u<sub>1</sub>)、(u<sub>1</sub>, u<sub>2</sub>)、…、(u<sub>l −1</sub>, v<sub>0</sub>)、(v<sub>0</sub>, v<sub>1</sub>)、(v<sub>1</sub>, v<sub>2</sub>)、…、(v<sub>k −1</sub>, v<sub>0</sub>)，

<a id="b1"></a>

$$
(v_{0},\allowbreak  v_{1}) ,  (v_{1},\allowbreak  v_{2}) , ...,  (v_{k -1},\allowbreak  v_{0}) ,  (v_{0},\allowbreak  v_{1}) ,  (v_{1},\allowbreak  v_{2}) , ...,  (v_{k -1},\allowbreak  v_{0}) , ....
$$

<a id="b2"></a>

我们断言，这个序列中的每一次边松弛都会减小某个最短路径估计值。显然，对于 i = 1, 2, …, l 和 j = 1, 2, …, k − 1，第一次松弛边 (u<sub>i −1</sub>, u<sub>i</sub>) 或 (v<sub>j −1</sub>, v<sub>j</sub>) 时（注意，环 c 的最后一条边还没有松弛过），u<sub>i</sub>.d 或 v<sub>j</sub>.d 将从 ∞ 减小到一个有限值。现在考虑在这段起始松弛序列之后松弛任意一条边 (v<sub>j −1</sub>, v<sub>j</sub>)。我们对边松弛次数用归纳法，证明这次松弛会减小 v<sub>j</sub>.d。

<a id="b3"></a>

归纳基础。起始序列之后松弛的下一条边是 (v<sub>k −1</sub>, v<sub>k</sub>)。松弛之前有 v<sub>k</sub>.d = w(p)，松弛之后则有 v<sub>k</sub>.d = w(p) + w(c) &lt; w(p)，因为 w(c) &lt; 0。

<a id="b4"></a>

<strong>归纳步骤：</strong> 考虑对边 (v<sub>j −1</sub>, v<sub>j</sub>) 的松弛。由于 c 是一个简单环，上一次更新 v<sub>j</sub>.d 也是通过松弛这条边实现的。根据归纳假设，v<sub>j −1</sub>.d 刚刚减小。因此，v<sub>j −1</sub>.d + w(v<sub>j −1</sub>, v<sub>j</sub>) &lt; v<sub>j</sub>.d，这次松弛就会减小 v<sub>j</sub>.d 的值。
