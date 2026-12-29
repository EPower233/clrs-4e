# 最短路径

原版第 238–242 页 · [English](../en/clrs-sup-1-l-22-1.md) · [目录](../目录.md)

[教材](clrs-22.md#b0)

<a id="b0"></a>

如何找出地图上两点之间的最短路线。

<a id="b1"></a>

### 输入

<a id="b2"></a>

- 有向图 G = (V, E)

<a id="b3"></a>

- 权重函数 w: E → ℝ

<a id="b4"></a>

#### 路径 p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩ 的权重

<a id="b5"></a>

$$
=\sum^{k}_{i=1}w(v_{i-1},v_{i})
$$

<a id="b6"></a>

= 路径上各边的权重之和，该路径为 p.

<a id="b7"></a>

从 u 到 v 的最短路径权重：

<a id="b8"></a>

$$
\delta(u,v)=\begin{cases}\min\{w(p):u\overset{p}{\leadsto}v\}&\text{若存在路径 }u\leadsto v,\\\infty&\text{其他情况}.\end{cases}
$$

<a id="b9"></a>

从 u 到 v 的最短路径是满足 w(p) = δ(u, v) 的任意路径 p。

<a id="b10"></a>

#### 例

<a id="b11"></a>

从 s 出发的最短路径

<a id="b12"></a>

> ［顶点内部标有 δ 值。粗线边表示最短路径。］

<a id="b13"></a>

![Diagram from Shortest paths](../../assets/supfig/c100.svg)

<a id="b14"></a>

这个例子表明，最短路径可能不唯一。

<a id="b15"></a>

它还表明，当考察从一个顶点到其他所有顶点的最短路径时，这些最短路径可以组织成一棵树。

<a id="b16"></a>

可以认为权重代表满足以下条件的任意度量：

<a id="b17"></a>

- 沿路径线性累加，并且

<a id="b18"></a>

- 我们希望使之最小。

<a id="b19"></a>

例如，时间、费用、罚分、损失。

<a id="b20"></a>

这是将广度优先搜索推广到加权图。

<a id="b21"></a>

### 问题变体

<a id="b22"></a>

- 单源：求从给定源顶点 s ∈ V 到每个顶点 v ∈ V 的最短路径。

<a id="b23"></a>

- 单目的地：求到达某个给定目的顶点的最短路径。

<a id="b24"></a>

- 单对：求从 u 到 v 的最短路径。目前还不知道有哪种方法的最坏情况性能优于直接求解单源问题。

<a id="b25"></a>

- 所有顶点对：对所有 u, v ∈ V，求从 u 到 v 的最短路径。下一章将介绍求解所有顶点对最短路径问题的算法。

<a id="b26"></a>

### 负权边

<a id="b27"></a>

只要从源点出发无法到达任何负权环，就没有问题。

<a id="b28"></a>

- 若存在可达的负权环，就可以不断绕环行走，从而对环上的所有 v 都有 w(s, v) = −∞。

<a id="b29"></a>

- 但如果从源点无法到达该负权环，就没有问题。

<a id="b30"></a>

- 有些算法仅适用于图中没有负权边的情况。我们会明确指出何时允许负权边，何时不允许。

<a id="b31"></a>

### 最优子结构

<a id="b32"></a>

#### 引理

<a id="b33"></a>

最短路径的任意子路径都是最短路径。

<a id="b34"></a>

证明　使用剪切粘贴法。

<a id="b35"></a>

![Diagram from Shortest paths](../../assets/supfig/c101.svg)

<a id="b36"></a>

假设这条路径 p 是从 u 到 v 的一条最短路径。

<a id="b37"></a>

那么 δ(u, v) = w(p) = w(p<sub>ux</sub>) + w(p<sub>xy</sub>) + w(p<sub>yv</sub>)。

<a id="b38"></a>

现在假设存在一条更短的路径 $x\overset{p'_{xy}}{\rightsquigarrow}y$。

<a id="b39"></a>

则 w(p′<sub>xy</sub>) &lt; w(p<sub>xy</sub>)。

<a id="b40"></a>

构造 p′：

<a id="b41"></a>

![Diagram from Shortest paths](../../assets/supfig/c102.svg)

<a id="b42"></a>

那么

<a id="b43"></a>

$$
\begin{aligned}w(p^{\prime})&=w(p_{ux})+w(p^{\prime}_{xy})+w(p_{yv})\\&<w(p_{ux})+w(p_{xy})+w(p_{yv})\\&=w(p).\end{aligned}
$$

<a id="b44"></a>

这与 p 是一条最短路径的假设矛盾。（引理）∎

<a id="b45"></a>

### 环

<a id="b46"></a>

最短路径不能含环：

<a id="b47"></a>

- 已排除了负权环。

<a id="b48"></a>

- 正权环 ⇒ 去掉这个环就能得到一条更短的路径。

<a id="b49"></a>

- 权重为 0 的环：没有理由使用它们 ⇒ 假设我们的解中不会用到它们。

<a id="b50"></a>

### 单源最短路径算法的输出

<a id="b51"></a>

对每个顶点 v ∈ V，

<a id="b52"></a>

- v.d = δ(s, v).

<a id="b53"></a>

- 初始时，v.d = ∞。

<a id="b54"></a>

- 随着算法的执行，这个值逐渐减小，但始终保持 v.d ≥ δ(s, v)。

<a id="b55"></a>

- 称 v.d 为最短路径估计值。

<a id="b56"></a>

- v.π = 从 s 出发的一条最短路径上 v 的前驱。

<a id="b57"></a>

- 若没有前驱，则 v.π = `NIL`。

<a id="b58"></a>

- π 诱导出一棵树，称为最短路径树。

<a id="b59"></a>

- 课堂上不证明 π 的性质，详见教材。

<a id="b60"></a>

### 初始化

<a id="b61"></a>

所有最短路径算法都从执行 `INITIALIZE-SINGLE-SOURCE` 开始。

<a id="b62"></a>

```
INITIALIZE-SINGLE-SOURCE(G, s)
  for each vertex v ∈ G.V
    v.d = ∞
    v.π = NIL
  s.d = 0
```

<a id="b63"></a>

### 松弛一条边 (u, v)

<a id="b64"></a><a id="b65"></a>

经过 u，再沿边 $(u,v)$ 前进，能否改进 v 的最短路径估计值？

<a id="b66"></a>

```
RELAX(u, v, w)
  if v.d > u.d + w(u, v)
    v.d = u.d + w(u, v)
    v.π = u
```

<a id="b67"></a>

![Diagram from Shortest paths](../../assets/supfig/c103.svg)

<a id="b68"></a>

下面将要讨论的所有单源最短路径算法，都按以下步骤进行。

<a id="b69"></a>

- 先调用 `INITIALIZE-SINGLE-SOURCE`，

<a id="b70"></a>

- 然后对边进行松弛。

<a id="b71"></a>

各种算法的差别在于松弛各条边的顺序，以及对每条边松弛多少次。

<a id="b72"></a>

### 最短路径的性质

[教材](clrs-22-5.md#b0)

<a id="b73"></a>

> \[教材在本章引言中陈述这些性质，在后面的一节中证明。您也可以选择先只陈述这些性质，稍后再证明。\]

<a id="b74"></a>

以下性质基于这样的操作序列，先调用一次 `INITIALIZE-SINGLE-SOURCE`，再调用零次或多次 `RELAX`。

<a id="b75"></a>

三角不等式　对所有 (u, v) ∈ E，都有 δ(s, v) ≤ δ(s, u) + w(u, v)。

<a id="b76"></a>

证明　最短路径 s ⇝ v 的权重 ≤ 任意路径 s ⇝ v 的权重。路径 s ⇝ u → v 是一条 s ⇝ v 的路径，若其中采用最短路径 s ⇝ u，则整条路径的权重为

<a id="b77"></a>

$$
δ(s,\allowbreak  u) + w(u,\allowbreak  v) .  \blacksquare
$$

<a id="b78"></a>

上界性质　对所有 v，始终有 v.d ≥ δ(s, v)。v.d 一旦降至 δ(s, v)，就不再变化。

<a id="b79"></a>

证明　初始时显然成立。

<a id="b80"></a>

假设存在一个顶点，使得 v.d &lt; δ(s, v)。

<a id="b81"></a>

不失一般性，设 v 是第一个出现这种情况的顶点。

<a id="b82"></a>

设 u 是使 v.d 发生变化的顶点。

<a id="b83"></a>

则 v.d = u.d + w(u, v)。

<a id="b84"></a>

所以，

<a id="b85"></a>

$$
v.d < δ(s,\allowbreak  v)
$$

<a id="b86"></a>

$$
\le\delta(s,u)+w(u,v)
$$

（三角不等式）

<a id="b87"></a>

$$
\le u.d+w(u,v)
$$

（v 是第一个违反上界性质的顶点）

<a id="b88"></a>

$$
⇒ v.d < u.d + w(u,\allowbreak  v).
$$

<a id="b89"></a>

这与 v.d = u.d + w(u, v) 矛盾。

<a id="b90"></a>

一旦 v.d 达到 δ(s, v)，就不会再降低。它也不会增大，因为松弛操作只会降低最短路径估计值。∎

<a id="b91"></a>

无路径性质　若 δ(s, v) = ∞，则始终有 v.d = ∞。

<a id="b92"></a>

证明　v.d ≥ δ(s, v) = ∞ ⇒ v.d = ∞。∎

<a id="b93"></a>

收敛性质　若 s ⇝ u → v 是一条最短路径，且 u.d = δ(s, u)，那么对边 (u, v) 进行松弛后就有 v.d = δ(s, v)。

<a id="b94"></a>

证明　松弛后有

<a id="b95"></a>

$$
v.d\le u.d+w(u,v)
$$

（`RELAX` 的代码）

<a id="b96"></a>

$$
= δ(s,\allowbreak  u) + w(u,\allowbreak  v)
$$

<a id="b97"></a>

$$
=\delta(s,v)
$$

（关于最优子结构的引理）

<a id="b98"></a>

由于 v.d ≥ δ(s, v)，必有 v.d = δ(s, v)。∎

<a id="b99"></a>

路径松弛性质　设 p = ⟨v<sub>0</sub>, v<sub>1</sub>, …, v<sub>k</sub>⟩ 是从 s = v<sub>0</sub> 到 v<sub>k</sub> 的一条最短路径。若按 (v<sub>0</sub>, v<sub>1</sub>), (v<sub>1</sub>, v<sub>2</sub>), …, (v<sub>k −1</sub>, v<sub>k</sub>) 的次序对 p 上的边进行松弛，即使中间穿插了针对其他边的松弛操作，最终仍有 v<sub>k</sub>.d = δ(s, v<sub>k</sub>)。

<a id="b100"></a>

证明　用归纳法证明，在对 (v<sub>i −1</sub>, v<sub>i</sub>) 进行松弛后，有 v<sub>i</sub>.d = δ(s, v<sub>i</sub>)。

<a id="b101"></a>

基础情形为 i = 0。初始时，v<sub>0</sub>.d = 0 = δ(s, v<sub>0</sub>) = δ(s, s)。

<a id="b102"></a>

<strong>归纳步骤：</strong> 假设 v<sub>i −1</sub>.d = δ(s, v<sub>i −1</sub>)。对 (v<sub>i −1</sub>, v<sub>i</sub>) 进行松弛。根据收敛性质，松弛后有 v<sub>i</sub>.d = δ(s, v<sub>i</sub>)，并且 v<sub>i</sub>.d 不再变化。∎
