# 二分图中的最大匹配

原版第 270–278 页 · [English](../en/clrs-sup-1-l-25-1.md) · [目录](../目录.md)

<a id="b0"></a>

[第 24.3 节](clrs-24-3.md)用最大流求二分图的最大匹配。这里介绍一种更高效的方法，即 Hopcroft-Karp 算法，其运行时间为 $O(\sqrt{V}E)$。

<a id="b1"></a>

#### 定义

<a id="b2"></a>

图 G = (V, E)，匹配 M ⊆ E。

<a id="b3"></a>

- 已匹配顶点是与 M 中某条边关联的顶点。否则，该顶点未匹配。

<a id="b4"></a>

- 极大匹配是无法再加入任何其他边的匹配。若 M 是匹配，并且对于所有 e ∈ E − M，M ∪ {e} 都不是匹配，则称该匹配为极大匹配。最大匹配一定是极大匹配，但极大匹配不一定是最大匹配。

<a id="b5"></a>

- M 交替路径是一条简单路径，路径上的边交替属于 M 和 E − M。

<a id="b6"></a>

- M 增广路径是首尾两条边都属于 E − M 的 M 交替路径。（也称为相对于 M 的增广路径。）在路径上，来自 E − M 的边比另一类边多 1 条，另一类边来自 M ⇒ 路径的边数为奇数。

<a id="b7"></a>

### M-增广路径

<a id="b8"></a>

这就是 Hopcroft-Karp 算法的关键。给定一个匹配 M 和一条 M 增广路径 P，可以通过以下步骤构造一个比 M 多 1 条边的新匹配。

<a id="b9"></a>

- 从 M 中去掉也属于 P 的边。

<a id="b10"></a>

- 把 P 中属于 E − M 的边加入 M。

<a id="b11"></a>

由于 P 中属于 E − M 的边比属于 M 的边多 1 条，所以新匹配比原匹配多 1 条边。

<a id="b12"></a>

对称差　对于集合 X, Y，X ⊕ Y = (X − Y) ∪(Y − X) = (X ∪ Y) − (X ∩ Y) = 只属于 X 或 Y 中某一个集合的所有元素组成的集合。

<a id="b13"></a>

⊕ 满足交换律和结合律，单位元为空集。

<a id="b14"></a>

形式化地说，用对称差从 M 和一条 M 增广路径构造新匹配。

<a id="b15"></a>

#### 引理

<a id="b16"></a>

设 M 为一个匹配，P 为一条 M 增广路径。则 M′ = M ⊕ P 也是一个匹配，且 |M′| = |M | + 1。

<a id="b17"></a>

> \[略去证明，下图展示了基本思路。左图中，匹配 M 由 4 条边组成，匹配边用粗线绘制，已匹配顶点用粗线勾边。中图用虚线画出了一条 M 增广路径 P。右图中的匹配 M′ = M ⊕ P 由 5 条边组成。有 2 条边退出匹配，3 条边加入匹配，净增 1 条边。\]

<a id="b18"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c116.svg)

<a id="b19"></a>

#### 推论

<a id="b20"></a>

设 M 是一个匹配，P<sub>1</sub>, P<sub>2</sub>, …, P<sub>k</sub> 是一些顶点互不相交的增广路径。那么 M′ = M ⊕ (P<sub>1</sub> ∪ P<sub>2</sub> ∪ ⋯ ∪ P<sub>k</sub>) 是一个匹配，且 |M′| = |M | + k。

<a id="b21"></a>

证明　利用引理对 i 作归纳，可以证明 M ⊕ (P<sub>1</sub> ∪ P<sub>2</sub> ∪ ⋯ ∪ P<sub>i −1</sub>) 是一个包含 |M | + i − 1 条边的匹配，且 P<sub>i</sub> 是相对于下列匹配的增广路径。

<a id="b22"></a>

$$
M ⊕ (P_{1} ∪ P_{2} ∪ \cdots  ∪ P_{i -1}) .  \blacksquare
$$

<a id="b23"></a>

考察 2 个匹配的对称差。

<a id="b24"></a>

#### 引理

<a id="b25"></a>

设 M 和 M<sup>∗</sup> 为图 G = (V, E) 中的两个匹配。考虑 G′ = (V, E′)，其中 E′ = M ⊕ M<sup>∗</sup>。那么 G′ 是由互不相交的简单路径、简单环或孤立顶点组成的并。每条简单路径或每个简单环上的边交替属于 M 和 M<sup>∗</sup>。若 |M<sup>∗</sup>| &gt; |M |，则 G′ 中顶点互不相交的 M 增广路径条数 ≥ |M<sup>∗</sup>| − |M |。

<a id="b26"></a>

证明　对每个顶点，与之关联的边中，来自 M 的边数 ≤ 1，来自 M<sup>∗</sup> 的边数 ≤ 1 ⇒ ≤ 2 条来自 E′ 的边与该顶点关联。⇒ G′ 的每个连通分量要么是单个顶点，要么是边交替属于 M 和 M<sup>∗</sup> 的偶数长度简单环，要么是边交替属于 M 和 M<sup>∗</sup> 的路径。

<a id="b27"></a>

E′ = M ⊕ M<sup>∗</sup> = (M ∪ M<sup>∗</sup>) − (M ∩ M<sup>∗</sup>) 且 |M<sup>∗</sup>| &gt; |M |

<a id="b28"></a>

⇒ E′ 中属于 M<sup>∗</sup> 的边比属于 M 的边多 |M<sup>∗</sup>| − |M | 条。G′ 中每个环都含有偶数条边，且这些边交替属于 M 和 M<sup>∗</sup>。⇒ 来自 M<sup>∗</sup> 的这 |M<sup>∗</sup>| − |M | 条多出来的边都由 G′ 中的路径贡献。这样的路径，或者首尾两条边都属于 M，因而来自 M 的边比来自 M<sup>∗</sup> 的边多 1 条，或者首尾两条边都属于 M<sup>∗</sup>，因而来自 M<sup>∗</sup> 的边比来自 M 的边多 1 条。E′ 中两个匹配贡献的边数相差 |M<sup>∗</sup>| − |M |，较多者为 M<sup>∗</sup>，较少者为 M ⇒ ≥ |M<sup>∗</sup>| − |M | 条路径满足以下条件，即来自 M<sup>∗</sup> 的边比来自 M 的边多 1 条。每条这样的路径都是 M 增广路径。⇒ ≥ |M<sup>∗</sup>| − |M | M 增广路径。每个顶点所关联的边数 ≤ 2，这里只计来自这个边集的边，即 E′ ⇒ 这些路径顶点互不相交。∎

<a id="b29"></a>

可以设计一种求最大匹配的算法，反复寻找增广路径以增大匹配的规模，直到没有增广路径为止。

<a id="b30"></a>

#### 推论

<a id="b31"></a>

M 是最大匹配，当且仅当不存在 M 增广路径。

<a id="b32"></a>

证明　⇐ 若存在一条 M 增广路径 P，则 M ⊕ P 是一个匹配，比原匹配多 1 条边，原匹配为 M ⇒ M 不是最大匹配。

<a id="b33"></a>

⇒ 设 M<sup>∗</sup> 为最大匹配，M 为一个不是最大匹配的匹配。由引理可知，至少存在 |M<sup>∗</sup>| − |M | &gt; 0 条顶点互不相交的 M 增广路径。∎

<a id="b34"></a>

现在已经可以给出一个求最大匹配的算法。

<a id="b35"></a>

- 从空匹配 M 开始。

<a id="b36"></a>

- 反复从一个未匹配顶点出发，沿交替路径执行广度优先搜索或深度优先搜索，直到找到另一个未匹配顶点。

<a id="b37"></a>

- 用这条 M 增广路径把 M 的规模增加 1。

<a id="b38"></a>

- 运行时间为 O(VE)。

<a id="b39"></a>

### Hopcroft-Karp 算法

<a id="b40"></a>

运行时间为 $O(\sqrt{V}E)$。

<a id="b41"></a>

从空匹配 M 开始。反复找出由顶点互不相交的 M 增广路径组成的一个极大集合，并根据上面第一个引理的推论更新 M。当不存在 M 增广路径时停止。根据上面第二个引理的推论，此时的匹配就是最大匹配。

<a id="b42"></a>

```
HOPCROFT-KARP(G)
  M = ∅
  repeat
    let 𝓟 = {P₁, P₂, …, P_{k}} be a maximal set of vertex-disjoint
      shortest M -augmenting paths
    M = M ⊕ (P₁ ∪ P₂ ∪ ⋯ ∪ P_{k})
  until 𝓟 == ∅
  return M
```

<a id="b43"></a>

需要说明以下两点。

<a id="b44"></a>

- 如何在 O(E) 时间内找出由顶点互不相交的最短 M 增广路径组成的一个极大集合。

<a id="b45"></a>

- <strong>repeat</strong> 循环的迭代次数为 $O(\sqrt{V})$。

<a id="b46"></a>

#### 如何找到最短 M-增广路径的一个极大集合

<a id="b47"></a>

分为三个阶段。

<a id="b48"></a>

1\. 利用匹配 M，将无向二分图 G 转化为相应的有向图 G<sub>M</sub>。

<a id="b49"></a>

2\. 用广度优先搜索的一种变体，从 G<sub>M</sub> 构造有向无环图 H。

<a id="b50"></a>

3\. 在 H 的转置图 H<sup>T</sup> 上运行深度优先搜索的一种变体，找出由顶点互不相交的最短 M 增广路径组成的一个极大集合。（H 无环 ⇒ H<sup>T</sup> 无环。）

<a id="b51"></a>

#### 构造 G<sub>M</sub>

<a id="b52"></a>

可以把一条 M 增广路径 P 看作从 L 中某个未匹配顶点出发，经过奇数条边，到达 R 中某个未匹配顶点的路径。

<a id="b53"></a>

- P 中沿 L → R 方向的边属于 E − M。

<a id="b54"></a>

- P 中沿 R → L 方向的边属于 M。

<a id="b55"></a>

按上述方式给各边定向，构造 G<sub>M</sub>：G<sub>M</sub> = (V, E<sub>M</sub>)，

<a id="b56"></a>

$$
E_M=\{(l,r):{l\in L},{r\in R},\text{且 }(l,r)\in E-M\}
$$

（从 L 到 R 的边）

<a id="b57"></a>

$$
\cup\{(r,l):{r\in R},{l\in L},\text{且 }(l,r)\in M\}
$$

（从 R 到 L 的边）。

<a id="b58"></a>

例：左图为上例中的图 G 及第一个匹配 M，右图为 G<sub>M</sub>。

<a id="b59"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c117.svg)

<a id="b60"></a>

#### 构造 H

<a id="b61"></a>

有向无环图 H = (V<sub>H</sub>, E<sub>H</sub>) 按从 L 中任一未匹配顶点出发的最小广度优先搜索距离，将顶点分层。

<a id="b62"></a>

- L 中的顶点位于偶数层。

<a id="b63"></a>

- R 中的顶点位于奇数层。

<a id="b64"></a>

- 若 q = 在 G<sub>M</sub> 中从 L 中的任一未匹配顶点到 R 中的任一未匹配顶点的最小距离，则最后一层的编号为 q。

<a id="b65"></a>

- 距离 &gt; q 的顶点不出现在 H 中。

<a id="b66"></a>

E<sub>H</sub> = {(l, r) ∈ E<sub>M</sub>: r.d ≤ q 且 r.d = l.d + 1} ∪ {(r, l) ∈ E<sub>M</sub>: l.d ≤ q},

<a id="b67"></a>

其中 d 表示在 G<sub>M</sub> 中从 L 中任一未匹配顶点出发的广度优先搜索距离。

<a id="b68"></a>

略去不连接相邻两层的边以及超出第 q 层的边。

<a id="b69"></a>

例：左图为 G<sub>M</sub>，右图为 H，q = 3。顶点旁边的数字表示广度优先搜索距离。由于 l<sub>7</sub> 和 r<sub>8</sub> 的距离都 &gt; 3，它们不在 H 中。虽然 r<sub>5</sub> 已匹配，但因其距离 ≤ 3，仍在 H 中。

<a id="b70"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c118.svg)

<a id="b71"></a>

在 G<sub>M</sub> 上运行 BFS 以确定各顶点的距离，但要从 L 中的所有未匹配顶点同时出发。在 BFS 代码中，将根顶点（s）改为 L 中未匹配顶点的集合。

<a id="b72"></a>

H 中从第 0 层某顶点到第 q 层某个未匹配顶点的每条路径，都对应于 G 中的一条最短 M 增广路径。（将 H 中的有向边视为无向边。）G 中的每条最短 M 增广路径都出现在 H 中。

<a id="b73"></a>

#### 寻找由顶点互不相交的最短 M-增广路径组成的极大集合

<a id="b74"></a>

- 构造 H<sup>T</sup>。

<a id="b75"></a>

- 对第 q 层的每个未匹配顶点 r，从 r 出发执行深度优先搜索，直到到达第 0 层的某个顶点，或确定第 0 层的顶点都不可达。［下图用虚线边标出了 DFS 找到的路径。］

<a id="b76"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c119.svg)

<a id="b77"></a>

- 无须记录发现时间或完成时间。但要记录在各次搜索中已经发现了哪些顶点，因为只有在所有搜索中首次发现某个顶点时，才会从该顶点出发继续搜索。

<a id="b78"></a>

- 记录前驱，以便从第 0 层沿路径回溯到第 q 层。

<a id="b79"></a>

- 若从第 q 层的未匹配顶点 r 出发的搜索未能到达第 0 层的任何顶点，则不会有从 r 出发的 M 增广路径进入极大集合。

<a id="b80"></a>

- 找到的顶点互不相交的最短 M 增广路径的极大集合未必是最大集合。以下是上例中的一个最大集合：

<a id="b81"></a>

![Diagram from Maximum matching in bipartite graphs](../../assets/supfig/c120.svg)

<a id="b82"></a>

Hopcroft-Karp 算法只需要一个极大集合，无须保证它是最大集合。

<a id="b83"></a>

#### 三个阶段的分析

<a id="b84"></a>

需要证明全部 3 个阶段都只需 O(E) 时间。

<a id="b85"></a>

假设在 G 中，每个顶点的关联边数 ≥ 1 ⇒ |V | = O(E)

<a id="b86"></a>

$$
⇒ |V | + |E| = O(E) .
$$

<a id="b87"></a>

1\. 构造 G<sub>M</sub>：给 G 中的每条边定向。耗时 O(E)。|V<sub>M</sub>| = |V |，|E<sub>M</sub>| = |E|。

<a id="b88"></a>

2\. 构造 H：在 G<sub>M</sub> 上执行 BFS。一旦 BFS 队列中队头顶点的距离超过 q，就可以停止。对有向无环图 H，有 |V<sub>H</sub>| ≤ |V<sub>M</sub>|，|E<sub>H</sub>| ≤ |E<sub>M</sub>|。O(V<sub>M</sub> + E<sub>M</sub>) =

<a id="b89"></a>

$$
O(E_{M}) = O(E) .
$$

<a id="b90"></a>

3\. 寻找顶点互不相交的最短 M 增广路径的一个极大集合：第三阶段从第 q 层的未匹配顶点出发执行 DFS。仅在首次发现顶点时从该顶点出发搜索，此后不再重复。O(V<sub>H</sub> + E<sub>H</sub>) = O(E)。

<a id="b91"></a>

4\. 根据 M 增广路径更新匹配需要 O(E) 时间。

<a id="b92"></a>

因此，<strong>repeat</strong> 循环的每次迭代需要 O(E) 时间。

<a id="b93"></a>

#### 确定 repeat 循环迭代次数的上界

<a id="b94"></a>

首先证明：<strong>repeat</strong> 循环的每次迭代结束后，增广路径的长度都会增加。

<a id="b95"></a>

#### 引理

<a id="b96"></a>

令

<a id="b97"></a>

- 设 M 为一个匹配，

<a id="b98"></a>

- q 为最短 M 增广路径的长度，

<a id="b99"></a>

- 𝓟 = {P<sub>1</sub>, P<sub>2</sub>, …, P<sub>k</sub>} 为顶点互不相交、长度为 q 的最短路径的一个极大集合，

<a id="b100"></a>

- M′ = M ⊕ (P<sub>1</sub> ∪ P<sub>2</sub> ∪ ⋯ ∪ P<sub>k</sub>)，且

<a id="b101"></a>

- P 为一条最短 M′ 增广路径。

<a id="b102"></a>

那么，P 的边数大于 q。

<a id="b103"></a>

证明　分别考虑 P 与 𝓟 中的增广路径有无公共顶点这两种情况。

<a id="b104"></a>

假设 P 与 𝓟 中所有增广路径都没有公共顶点。P 含有属于 M 却不属于下列任何一条路径的边：P<sub>1</sub>, …, P<sub>k</sub> ⇒ P 也是一条 M 增广路径。P 与 P<sub>1</sub>, …, P<sub>k</sub> 不相交，P 是一条 M 增广路径，𝓟 是最短 M 增广路径的一个极大集合 ⇒ P 比 𝓟 中的每条路径都长，而这些路径都有 q 条边 ⇒ P 的边数大于 q。

<a id="b105"></a>

现在假设 P 经过 𝓟 中各条 M 增广路径上的至少 1 个顶点。由第一个引理的推论，M′ 是一个匹配，且 |M′| = |M | + k。由第一个引理，M′ ⊕ P 是一个匹配，且 |M′ ⊕ P | = |M′| + 1 = |M | + k + 1。令 A = M ⊕ M′ ⊕ P。

<a id="b106"></a>

#### 断言

<a id="b107"></a>

$$
A = (P_{1} ∪ P_{2} ∪ \cdots  ∪ P_{k}) ⊕ P .
$$

<a id="b108"></a>

#### 断言的证明

<a id="b109"></a>

$$
\begin{aligned}A&=M\oplus M^{\prime}\oplus P\\&=M\oplus(M\oplus(P_{1}\cup P_{2}\cup\cdots\cup P_{k}))\oplus P\end{aligned}
$$

<a id="b110"></a>

$$
=(M\oplus M)\oplus (P_1\cup P_2\cup\cdots\cup P_k)\oplus P
$$

（由 ⊕ 的结合律）

<a id="b111"></a>

$$
=\varnothing\oplus (P_1\cup P_2\cup\cdots\cup P_k)\oplus P
$$

（对所有 X，有 X ⊕ X = ∅）

<a id="b112"></a>

$$
=(P_1\cup P_2\cup\cdots\cup P_k)\oplus P
$$

（对所有 X，有 ∅ ⊕ X = X）

<a id="b113"></a>

（断言）∎

<a id="b114"></a>

由上面第二个引理（令 M<sup>∗</sup> = M′ ⊕ P），A 中顶点互不相交的 M 增广路径的条数 ≥ |M′ ⊕ P | − |M | = k + 1。A 中每条 M 增广路径的长度 ≥ q ⇒ |A| ≥ (k + 1)q = kq + q。

<a id="b115"></a>

#### 断言

<a id="b116"></a>

P 与 𝓟 中某条 M 增广路径的公共边数 ≥ 1。

<a id="b117"></a>

#### 断言的证明

<a id="b118"></a>

子断言：在匹配 M′ 下，𝓟 中每条 M 增广路径的每个顶点都已匹配。子断言的证明：在匹配 M 下，每条路径 P<sub>i</sub> ∈ 𝓟 都只有首尾两个顶点未匹配，而在匹配 M ⊕ P<sub>i</sub> 下，这两个顶点也变成了已匹配顶点。由于 𝓟 中各路径的顶点互不相交，𝓟 中任何其他路径 P<sub>j</sub> ≤ P<sub>i</sub> 都不会改变 P<sub>i</sub> 中各顶点的匹配状态。（子断言）∎

<a id="b119"></a>

假设 P 与某条路径 P<sub>i</sub> ∈ 𝓟 有公共顶点 v。在 M′ 下，P 的端点未匹配，而在 M′ 下，P<sub>i</sub> 的所有顶点都已匹配 ⇒ v 不是 P 的端点 ⇒ v 在 P 中有一条属于 M′ 的关联边。匹配中任意顶点的关联边数 ≤ 1 ⇒ 这条边必定也属于 P<sub>i</sub>。（断言）∎

<a id="b120"></a>

A = (P<sub>1</sub> ∪ P<sub>2</sub> ∪ ⋯ ∪ P<sub>k</sub>) ⊕ P，且 P 与某条路径 P<sub>i</sub> ∈ 𝓟 的公共边数 ≥ 1

<a id="b121"></a>

$$
⇒ |A| < |P_{1} ∪ P_{2} ∪ \cdots  ∪ P_{k}| + |P | .
$$

<a id="b122"></a>

那么，

<a id="b123"></a>

$$
\begin{aligned}kq+q&\le |A|\\&<|P_{1}\cup P_{2}\cup\cdots\cup P_{k}|+|P|\\&=kq+|P|,\end{aligned}
$$

<a id="b124"></a>

因此 q &lt; |P |，即 P 的边数 &gt; q。∎

<a id="b125"></a>

根据最短增广路径的长度，给出最大匹配规模的界。

<a id="b126"></a>

#### 引理

<a id="b127"></a>

设 M 为一个匹配，最短 M 增广路径包含 q 条边。则最大匹配的规模 ≤ |M | + |V | /(q + 1)。

<a id="b128"></a>

证明　设 M<sup>∗</sup> 为一个最大匹配。由前面的引理可知，顶点互不相交的 M 增广路径的条数 ≥ |M<sup>∗</sup>| − |M |。每条路径的边数 ≥ q ⇒ 每条路径的顶点数 ≥ q + 1。由于这些路径的顶点互不相交，

<a id="b129"></a>

$$
\begin{aligned}&\Rightarrow(|M^\ast |-|M|)(q+1)\le |V|\\&\Rightarrow |M^\ast |\le |M|+\frac{|V|}{(q+1)}.\qquad\blacksquare\end{aligned}
$$

<a id="b130"></a>

最后一个引理给出 <strong>repeat</strong> 循环迭代次数的界。

<a id="b131"></a>

#### 引理

<a id="b132"></a>

<strong>repeat</strong> 循环迭代 $O(\sqrt{V})$ 次。

<a id="b133"></a>

证明　由前面的引理，各次迭代中找到的最短 M 增广路径的长度 q 随迭代次数的增加而增大。⇒ 经过 $\left\lceil\sqrt{|V|}\right\rceil$ 次迭代之后，必有 $q\ge\left\lceil\sqrt{|V|}\right\rceil$。考虑第一次使用长度为 $\ge\left\lceil\sqrt{|V|}\right\rceil$ 的增广路径更新匹配之后的情形。每次迭代使匹配的边数增加，增加量 ≥ 1。由上一个引理 ⇒ 在达到最大匹配之前，额外的迭代次数至多为

<a id="b134"></a>

$$
\begin{aligned}\frac{|V|}{\lceil\sqrt{|V|}\rceil+1}&<\frac{|V|}{\sqrt{|V|}}\\&=\sqrt{|V|}.\end{aligned}
$$

<a id="b135"></a>

因此，总迭代次数为 $\le2\sqrt{|V|}$。∎

<a id="b136"></a>

最终的界：

<a id="b137"></a>

#### 定理

<a id="b138"></a>

`HOPCROFT-KARP` 的运行时间为 $O(\sqrt{V}E)$。

<a id="b139"></a>

证明　<strong>repeat</strong> 循环迭代 $O(\sqrt{V})$ 次，每次迭代耗时 O(E)。∎
