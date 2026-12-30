# 练习 24.2-8 解答

原版第 357–358 页 · [English](../en/clrs-sup-3-s-24-2-8.md) · [目录](../目录.md)

[原题](clrs-24-2.md#b143)

<a id="b0"></a>

设 G<sub>f</sub> 是 `FORD-FULKERSON` 的 <strong>while</strong> 循环某次迭代开始前的残量网络，E<sub>s</sub> 是 G<sub>f</sub> 中所有进入 s 的残量边组成的集合。我们将证明，`FORD-FULKERSON` 选出的增广路径 p 不包含 E<sub>s</sub> 中的任何边。因此，即使重新定义 G<sub>f</sub>，禁止使用 E<sub>s</sub> 中的边，路径 p 在重新定义的网络中仍是一条增广路径。由于 p 保持不变，`FORD-FULKERSON` 的 <strong>while</strong> 循环在这次迭代中更新流的方式也与重新定义之前相同。此外，禁用某些边不会引入新的增广路径。因此，`FORD-FULKERSON` 仍能正确求出最大流。

<a id="b1"></a>

现在证明 `FORD-FULKERSON` 绝不会选取包含边 (v, s) ∈ E<sub>s</sub> 的增广路径 p。为什么？路径 p 总是从 s 出发，若 p 包含边 (v, s)，则顶点 s 会在路径中出现两次。这样 p 就不再是简单路径。由于 `FORD-FULKERSON` 只选取简单路径，p 不可能包含 (v, s)。
