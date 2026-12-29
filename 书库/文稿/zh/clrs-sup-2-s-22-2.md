# 思考题 22-2 解答

原版第 573–574 页 · [English](../en/clrs-sup-2-s-22-2.md) · [目录](../目录.md)

[原题](clrs-22-problems.md#b6)

<a id="b0"></a>

a. 考虑各维长度分别为 x = (x<sub>1</sub>, …, x<sub>d</sub>)、y = (y<sub>1</sub>, …, y<sub>d</sub>) 和 z = (z<sub>1</sub>, …, z<sub>d</sub>) 的三个箱子。假设存在置换 π，使得对 i = 1, …, d 都有 x<sub>π(i)</sub> &lt; y<sub>i</sub>，并且存在置换 π′，使得对 i = 1, …, d 都有 y<sub>π</sub>′<sub>(i)</sub> &lt; z<sub>i</sub>。于是 x 可以嵌入 y 中，y 可以嵌入 z 中。构造置换 π′′，其中 π′′(i) = π(π′(i))。那么对于 i = 1, …, d，有 x<sub>π</sub>′′<sub>(i)</sub> = x<sub>π(π</sub>′<sub>(i))</sub> &lt; y<sub>π</sub>′<sub>(i)</sub> &lt; z<sub>i</sub>，因此 x 可以嵌入 z 中。

<a id="b1"></a>

b. 将每个箱子的各维长度从长到短排序。排序后各维长度为 (x<sub>1</sub>, x<sub>2</sub>, …, x<sub>d</sub>) 的箱子 X 可以嵌入排序后各维长度为 (y<sub>1</sub>, y<sub>2</sub>, …, y<sub>d</sub>) 的箱子 Y 中，当且仅当对 i = 1, 2, …, d 都有 x<sub>i</sub> &lt; y<sub>i</sub>。排序可以在 O(d lg d) 时间内完成，判断能否嵌套需要 O(d) 时间，因此算法的运行时间为 O(d lg d)。该算法之所以正确，是因为可以通过调整 d 维箱子的朝向来实现各维长度的任意置换。（如果对此有疑问，可以拿一个 3 维箱子试一试。）

<a id="b2"></a>

c. 构造有向无环图 G = (V, E)，每个顶点 v<sub>i</sub> 对应于箱子 B<sub>i</sub>，且 (v<sub>i</sub>, v<sub>j</sub>) ∈ E 当且仅当箱子 B<sub>i</sub> 可以嵌入箱子 B<sub>j</sub> 中。图 G 的确是有向无环图，因为嵌套关系具有传递性和反自反性（即任何箱子都不能嵌入它自身）。构造这个有向无环图需要 O(dn<sup>2</sup> + dn lg d) 时间，方法是先将各个箱子的各维长度排序，再逐一比较全部 $\binom{n}{2}$ 对箱子。

<a id="b3"></a>

在 G 中添加超级源点 s 和超级汇点 t，并对所有入度为 0 的顶点 v<sub>i</sub> 添加边 (s, v<sub>i</sub>)，对所有出度为 0 的顶点 v<sub>j</sub> 添加边 (v<sub>j</sub>, t)。将所得的有向无环图记为 G′。这个步骤需要 O(n) 时间。

<a id="b4"></a>

在 G′ 中找出一条从 s 到 t 的最长路径。（[第 22.2 节](clrs-22-2.md)讨论了如何在有向无环图中找出最长路径。）这条路径对应于一个最长的箱子嵌套序列。找出最长路径所需的时间为 O(n<sup>2</sup>)，因为 G′ 有 n + 2 个顶点和 O(n<sup>2</sup>) 条边。

<a id="b5"></a>

综上，算法的运行时间为 O(dn<sup>2</sup> + dn lg d)。
