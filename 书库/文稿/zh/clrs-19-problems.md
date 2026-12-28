# 思考题

原版第 709–713 页 · [English](../en/clrs-19-problems.md) · [目录](../目录.md)

<a id="b0"></a>

19-1 离线最小值

[答案](clrs-sup-3-s-19-1.md#b0) · [手册](clrs-sup-2-s-19-1.md#b0)

<a id="b1"></a>

在离线最小值问题中，需要在 INSERT 和 EXTRACT-MIN 操作下维护一个动态集合 <em>T</em>，其元素取自域 {1, 2, … , <em>n</em>}。输入是一个由 <em>n</em> 次 INSERT 调用和 <em>m</em> 次 EXTRACT-MIN 调用组成的序列 <em>S</em>，其中 {1, 2, … , <em>n</em>} 中的每个键都恰好插入一次。目标是确定每次 EXTRACT-MIN 调用返回哪个键。具体地说，必须填写一个数组 extracted\[1: <em>m</em>\]，其中对 <em>i</em> = 1, 2, … , <em>m</em>，extracted\[<em>i</em>\] 为第 <em>i</em> 次 EXTRACT-MIN 调用返回的键。称该问题为“离线”问题，是因为在确定任何一个返回的键之前，允许先处理整个序列 <em>S</em>。

<a id="b2"></a>

a. 考虑离线最小值问题的以下实例，其中用 <em>i</em> 的值表示每个 INSERT(<em>i</em>) 操作，用字母 E 表示每个 EXTRACT-MIN 操作：

<a id="b3"></a>

4, 8, E, 3, E, 9, 2, 6, E, E, E, 1, 7, E, 5.

<a id="b4"></a>

在数组 extracted 中填入正确的值。

<a id="b5"></a>

为了设计求解这一问题的算法，将序列 <em>S</em> 分解为由同类操作组成的子序列。也就是说，将 <em>S</em> 表示为

<a id="b6"></a>

I<sub>1</sub>, E, I<sub>2</sub>, E, I<sub>3</sub>, … , I<sub><em>m</em></sub>, E, I<sub><em>m</em>+1</sub>,

<a id="b7"></a>

其中每个 E 表示一次 EXTRACT-MIN 调用，每个 I<sub><em>j</em></sub> 表示一段（可能为空的）INSERT 调用序列。对每个子序列 I<sub><em>j</em></sub>，先把这些操作插入的键放入集合 <em>K</em><sub><em>j</em></sub>，若 I<sub><em>j</em></sub> 为空，则该集合也为空。随后执行 OFFLINE-MINIMUM 过程。

<a id="b8"></a>

```
OFFLINE-MINIMUM(m, n)
1  for i = 1 to n
2      determine j such that i ∈ K_{j}
3      if j ≠ m + 1
4          extracted[j] = i
5          let l be the smallest value greater than j for which set K_{l} exists
6          K_{l} = K_{j} ∪ K_{l}, destroying K_{j}
7  return extracted
```

<a id="b9"></a>

b. 论证 OFFLINE-MINIMUM 返回的数组 extracted 是正确的。

<a id="b10"></a>

c. 描述如何用不相交集合数据结构高效实现 OFFLINE-MINIMUM。给出你的实现的最坏情况运行时间的尽可能紧的界。

<a id="b11"></a>

19-2 确定深度

[答案](clrs-sup-3-s-19-2.md#b0) · [手册](clrs-sup-2-s-19-2.md#b0)

<a id="b12"></a>

在深度确定问题中，需要在以下 3 种操作下维护一个由有根树组成的森林 ℱ = {<em>T</em><sub><em>i</em></sub>}。

<a id="b13"></a>

MAKE-TREE(<em>v</em>) 创建一棵只有结点 <em>v</em> 的树。

<a id="b14"></a>

FIND-DEPTH(<em>v</em>) 返回结点 <em>v</em> 在其所在树中的深度。

<a id="b15"></a>

GRAFT(<em>r</em>, <em>v</em>) 使结点 <em>r</em> 成为结点 <em>v</em> 的孩子，假设前者是一棵树的根，后者与 <em>r</em> 位于不同的树中，且后者本身可以是根，也可以不是根。

<a id="b16"></a>

a. 假设采用类似于不相交集合森林的树表示法：<em>v</em>.<em>p</em> 是结点 <em>v</em> 的双亲，唯一的例外是当 <em>v</em> 为根时，<em>v</em>.<em>p</em> = <em>v</em>。再假设通过设置 <em>r</em>.<em>p</em> = <em>v</em> 来实现 GRAFT(<em>r</em>, <em>v</em>)，并通过从 <em>v</em> 沿查找路径向上走到根、返回沿途所遇到的除 <em>v</em> 之外的全部结点的个数来实现 FIND-DEPTH(<em>v</em>)。证明由 <em>m</em> 次 MAKE-TREE、FIND-DEPTH 和 GRAFT 操作组成的序列的最坏情况运行时间为 Θ(<em>m</em><sup>2</sup>)。

<a id="b17"></a>

使用按秩合并和路径压缩这两种启发式策略可以缩短最坏情况运行时间。采用不相交集合森林 𝒮 = {<em>S</em><sub><em>i</em></sub>}，其中每个集合 <em>S</em><sub><em>i</em></sub>（它本身是一棵树）对应于森林 ℱ 中的一棵树 <em>T</em><sub><em>i</em></sub>。然而，集合 <em>S</em><sub><em>i</em></sub> 内部的树结构与 <em>T</em><sub><em>i</em></sub> 的结构不一定一致。实际上，<em>S</em><sub><em>i</em></sub> 的实现并不记录确切的双亲与孩子关系，却仍能据此确定任意结点在 <em>T</em><sub><em>i</em></sub> 中的深度。

<a id="b18"></a>

关键思想是在每个结点 <em>v</em> 中维护一个“伪距离”<em>v</em>.<em>d</em>。定义这个量，使得从 <em>v</em> 到它所在集合 <em>S</em><sub><em>i</em></sub> 的根的简单路径上，各个伪距离之和等于 <em>v</em> 在 <em>T</em><sub><em>i</em></sub> 中的深度。也就是说，如果在 <em>S</em><sub><em>i</em></sub> 中从 <em>v</em> 到根的简单路径为 <em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>，…，<em>v</em><sub><em>k</em></sub>，其中 <em>v</em><sub>0</sub> = <em>v</em>，且 <em>v</em><sub><em>k</em></sub> 是 <em>S</em><sub><em>i</em></sub> 的根，那么 <em>v</em> 在 <em>T</em><sub><em>i</em></sub> 中的深度为 ∑<sub>j=0</sub><sup>k</sup> v<sub>j</sub>.d。

<a id="b19"></a>

b. 给出 MAKE-TREE 的一种实现。

<a id="b20"></a>

c. 说明如何修改 FIND-SET 来实现 FIND-DEPTH。你的实现应进行路径压缩，运行时间应与查找路径的长度成线性关系。确保你的实现能正确更新伪距离。

<a id="b21"></a>

d. 说明如何通过修改 UNION 和 LINK 过程来实现 GRAFT(<em>r</em>, <em>v</em>)，它将分别包含 <em>r</em> 和 <em>v</em> 的集合合并。确保你的实现能正确更新伪距离。注意，集合 <em>S</em><sub><em>i</em></sub> 的根未必是对应的树 <em>T</em><sub><em>i</em></sub> 的根。

<a id="b22"></a>

e. 给出一个由 <em>m</em> 次 MAKE-TREE、FIND-DEPTH 和 GRAFT 操作组成的序列的最坏情况运行时间的紧确界，其中有 <em>n</em> 次 MAKE-TREE 操作。

<a id="b23"></a>

19-3 Tarjan 离线最近公共祖先算法

<a id="b24"></a>

有根树 <em>T</em> 中两个结点 <em>u</em> 和 <em>v</em> 的最近公共祖先是这样一个结点 <em>w</em>，它既是 <em>u</em> 的祖先，又是 <em>v</em> 的祖先，并且在所有这样的祖先中，它在 <em>T</em> 中的深度最大。在离线最近公共祖先问题中，给定一棵有根树 <em>T</em> 和由 <em>T</em> 中的无序结点对组成的任意集合 <em>P</em> = {{<em>u</em>, <em>v</em>}}，要求确定 <em>P</em> 中每对结点的最近公共祖先。

<a id="b25"></a>

为了解决离线最近公共祖先问题，[LCA](clrs-19-problems.md#b28) 过程通过初始调用 LCA(<em>T</em>.<em>root</em>) 遍历树 <em>T</em>。假设遍历之前每个结点的颜色都是 WHITE。

<a id="b26"></a>

a. 论证对于每一对 {<em>u</em>, <em>v</em>} ∈ <em>P</em>，第 10 行恰好执行一次。

<a id="b27"></a>

b. 论证在调用 LCA(<em>u</em>) 的时刻，不相交集合数据结构中集合的个数等于 <em>u</em> 在 <em>T</em> 中的深度。

<a id="b28"></a>

```
LCA(u)
 1  MAKE-SET(u)
 2  FIND-SET(u).ancestor = u
 3  for each child v of u in T
 4      LCA(v)
 5      UNION(u, v)
 6      FIND-SET(u).ancestor = u
 7  u.color = BLACK
 8  for each node v such that {u, v} ∈ P
 9      if v.color == BLACK
10          print “The lowest common ancestor of” u “and” v “is” FIND-SET(v).ancestor
```

<a id="b29"></a>

c. 证明对于每一对 {<em>u</em>, <em>v</em>} ∈ <em>P</em>，LCA 都能正确打印出 <em>u</em> 和 <em>v</em> 的最近公共祖先。

<a id="b30"></a>

d. 假设使用[第 19.3 节](clrs-19-3.md)给出的不相交集合数据结构的实现，分析 LCA 的运行时间。
