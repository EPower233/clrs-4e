# 指派问题

原版第 647–656 页 · [English](../en/clrs-sup-2-l-25-3.md) · [目录](../目录.md)

[教材](clrs-25-3.md#b0)

<a id="b0"></a>

输入为一个带权完全二分图 G = (V, E)，其中 V = L ∪ R，|L| = |R| = n。对于 l ∈ L 和 r ∈ R，边 (l, r) 的权重为 w(l, r)。

<a id="b1"></a>

目标是找出一个总权重最大的完美匹配 M<sup>∗</sup>。

<a id="b2"></a>

对于匹配 M，有 $w(m)=\sum_{(l,r)\in M}w(l,r)$。要求的是 M<sup>∗</sup>，使得 w(M<sup>∗</sup>) = max {w(M): M 是完美匹配}。

<a id="b3"></a>

用匈牙利算法求解。下面给出一种时间为 O(n<sup>4</sup>) 的解法，[思考题 25-2](clrs-25-problems.md#b4) 则说明如何将时间降到 O(n<sup>3</sup>)。

<a id="b4"></a>

### 相等子图

<a id="b5"></a>

匈牙利算法在 G 的一个子图上进行，称为相等子图。这个子图会随算法的执行而变化。

<a id="b6"></a>

相等子图有一个重要性质，其中的任意完美匹配都是指派问题的最优解。

<a id="b7"></a>

这一性质依赖于每个顶点的一个属性 h，称为标号。若满足下列条件，就称 h 是 G 的一个可行顶点标号。

<a id="b8"></a>

l.h + r.h ≥ w(l, r) 对以下任意一对顶点都成立，即 l ∈ L 和 r ∈ R.

<a id="b9"></a>

总能找到一个可行顶点标号。例如，可以采用下面的默认顶点标号。

<a id="b10"></a>

对所有 l ∈ L，令 l.h = max {w(l, r): r ∈ R}，

<a id="b11"></a>

对所有 r ∈ R，令 r.h = 0。

<a id="b12"></a>

顶点标号 h 对应的相等子图为 G<sub>h</sub> = (V, E<sub>h</sub>)，其中

<a id="b13"></a>

$$
E_{h} = \{ (l,\allowbreak  r) \in  E: l.h + r.h = w(l,\allowbreak  r)\} .
$$

<a id="b14"></a>

（用 = 代替 ≥）

<a id="b15"></a>

相等子图中的完美匹配与指派问题最优解的关系如下。

<a id="b16"></a>

#### 定理

<a id="b17"></a>

如果 h 是 G 的可行标号，并且 G<sub>h</sub> 包含一个完美匹配 M<sup>∗</sup>，那么 M<sup>∗</sup> 就是 G 的指派问题的一个最优解。

<a id="b18"></a>

证明　G<sub>h</sub> 与 G 的顶点相同 ⇒ M<sup>∗</sup> 也是 G 的完美匹配。对于任意完美匹配，每个顶点都恰好与其中 1 条边关联 ⇒

<a id="b19"></a>

$$
\begin{aligned}w(M^*)&=\sum_{(l,r)\in M^*}w(l,r)\\&=\sum_{(l,r)\in M^*}(l.h+r.h)&&(M^*\text{ 中的所有边都属于 }G_h)\\&=\sum_{l\in L}l.h+\sum_{r\in R}r.h&&(M^*\text{ 是完美匹配}).\end{aligned}
$$

<a id="b20"></a>

设 M 是 G 中的任意完美匹配。

<a id="b21"></a>

$$
\begin{aligned}w(M)&=\sum_{(l,r)\in M}w(l,r)\\&\le\sum_{(l,r)\in M}(l.h+r.h)&&(h\text{ 是可行的顶点标号})\\&=\sum_{l\in L}l.h+\sum_{r\in R}r.h&&(M\text{ 是完美匹配}).\end{aligned}
$$

<a id="b22"></a>

那么，

<a id="b23"></a>

$$
w(M)\le\sum_{l\in L}l.\mathit{h}+\sum_{r\in R}r.\mathit{h}=w(M^{\ast})
$$

<a id="b24"></a>

⇒ M<sup>∗</sup> 是 G 中的一个最大权重完美匹配。∎

<a id="b25"></a>

再次强调关键的一点，只需在某个相等子图中找出任意一个完美匹配。

<a id="b26"></a>

### 匈牙利算法

<a id="b27"></a>

> \[算法因匈牙利数学家 D. Kőnig 和 J. Egerváry 的工作而得名。\]

<a id="b28"></a>

从任意匹配 M 和任意可行顶点标号 h 开始。反复在 G<sub>h</sub> 中寻找一条 M 增广路径 P，构造新匹配 M ⊕ P，以此更新 M。

<a id="b29"></a>

只要某个相等子图中包含 M 增广路径，匹配的规模就会继续增大，直到在 G<sub>h</sub> 中得到完美匹配为止。

<a id="b30"></a>

需要回答以下问题。

<a id="b31"></a>

1\. 在 G<sub>h</sub> 中选择什么初始匹配？任意匹配都可以，甚至空匹配也行。用贪心法得到的极大匹配效果很好。\[稍后会介绍贪心法求极大匹配。\]

<a id="b32"></a>

2\. 选择什么初始可行顶点标号 h？采用前面给出的默认顶点标号。

<a id="b33"></a>

3\. 如果 G<sub>h</sub> 中存在 M 增广路径，如何找到它？使用广度优先搜索的一种变体。\[稍后会详细说明。\]

<a id="b34"></a>

4\. 如果 G<sub>h</sub> 中没有 M 增广路径怎么办？更新 h，使 G<sub>h</sub> 中新增的边数 ≥ 1。\[稍后也会详细说明。\]

<a id="b35"></a>

用一个贯穿始终的例子来回答这些问题。\[这个例子比教材中的小，但也能展示可能出现的各种情况。\]

<a id="b36"></a>

在下例中，n = 4。左侧矩阵给出各边的权重，矩阵上方和左侧列出了按默认顶点标号确定的初始可行顶点标号。带下划线的元素满足 l<sub>i</sub>.h + r<sub>j</sub>.h = w(l<sub>i</sub>, r<sub>j</sub>)，对应于 E<sub>h</sub> 中的边 (l<sub>i</sub>, r<sub>j</sub>)。中间是 G<sub>h</sub>，初始的贪心极大匹配用粗线边表示，已匹配的顶点用粗线勾边。\[右侧的 G<sub>M, h</sub> 稍后再讨论。\]

<a id="b37"></a>

<table style="margin:0"><thead><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"><span>$r_1$</span></th><th style="text-align:center"><span>$r_2$</span></th><th style="text-align:center"><span>$r_3$</span></th><th style="text-align:center"><span>$r_4$</span></th></tr><tr><th style="text-align:center"></th><th style="text-align:center"><span>$h$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td></tr></thead><tbody><tr><th style="text-align:center"><span>$l_1$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">12</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>12</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td></tr><tr><th style="text-align:center"><span>$l_2$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">6</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">7</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td></tr><tr><th style="text-align:center"><span>$l_3$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td></tr><tr><th style="text-align:center"><span>$l_4$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">6</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>6</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">2</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">3</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td></tr></tbody></table>

![相等子图与对应的有向匹配图](../../assets/supfig/c121.svg)

<a id="b38"></a>

#### 用贪心法求二分图极大匹配

<a id="b39"></a>

使用下面这个简单过程。

<a id="b40"></a>

```
GREEDY-BIPARTITE-MATCHING(G)
  M = ∅
  for each vertex l ∈ L
    if l has an unmatched neighbor in R
      choose any such unmatched neighbor r ∈ R
      M = M ∪ {(l, r)}
  return M
```

<a id="b41"></a>

可以证明，它返回的匹配的规模至少是最大匹配规模的 1/2（[练习 25.3-2](clrs-25-3.md#b96)）。

<a id="b42"></a>

#### 如何在 G<sub>h</sub> 中找到一条 M-增广路径

<a id="b43"></a>

构造有向相等子图 G<sub>M, h</sub>。

<a id="b44"></a>

与 Hopcroft-Karp 算法一样，可以把一条 M 增广路径看成从 L 中某个未匹配顶点出发，到达 R 中某个未匹配顶点的路径。其中未匹配边的方向为 L → R，已匹配边的方向为 R → L。据此为 G<sub>M, h</sub> = (V, E<sub>M, h</sub>) 中的边指定方向，其中

<a id="b45"></a>

$$
E_{M,h}=\{(l,r):{l\in L},{r\in R},\text{且 }(l,r)\in E_h-M\}
$$

（从 L 到 R 的边）

<a id="b46"></a>

$$
\cup\{(r,l):{r\in R},{l\in L},\text{且 }(l,r)\in M\}
$$

（从 R 到 L 的边）。

<a id="b47"></a>

> \[现在展示上图中的 G<sub>M, h</sub>。\]

<a id="b48"></a>

匈牙利算法在 G<sub>M, h</sub> 中寻找一条从 L 中任一未匹配顶点到 R 中任一未匹配顶点的有向路径。可以使用任意图搜索方法。

<a id="b49"></a>

这里选择广度优先搜索，但根不止 1 个，而是以 L 中的所有顶点为根。为此，在初始化时将 L 中所有未匹配顶点放入队列。一旦搜索到 R 中的一个未匹配顶点就停止。无须记录距离，但必须记录前驱。

<a id="b50"></a>

下图右侧展示了在 G<sub>h</sub> 中进行广度优先搜索的过程，队列初始时包含未匹配顶点 l<sub>3</sub> 和 l<sub>4</sub>。广度优先搜索找到了一条由边 ⟨(l<sub>3</sub>, r<sub>1</sub>), (r<sub>1</sub>, l<sub>2</sub>), (l<sub>2</sub>, r<sub>4</sub>)⟩ 组成的 M 增广路径，图中用虚线表示。

<a id="b51"></a>

![Diagram from Assignment problem](../../assets/supfig/c122.svg)

<a id="b52"></a>

在下图中，将 G<sub>M, h</sub> 中的匹配 M 与找到的 M 增广路径取对称差，从而更新匹配。

<a id="b53"></a>

![Diagram from Assignment problem](../../assets/supfig/c123.svg)

<a id="b54"></a>

右侧展示了又一次广度优先搜索的过程。这一次，队列初始时只包含 l<sub>4</sub>，它是 L 中唯一未匹配的顶点。

<a id="b55"></a>

这次广度优先搜索尚未找到 R 中的未匹配顶点就结束了，因此未能在 G<sub>M, h</sub> 中找到 M 增广路径。

<a id="b56"></a>

#### 未能找到 M 增广路径时的情形

<a id="b57"></a>

当搜索 M 增广路径失败时，最后发现的顶点必定位于 L 中。如果最后发现的是 R 中的未匹配顶点，搜索就已经成功了。搜索访问 R 中的已匹配顶点时，可以沿 M 中的一条边到达 L 中的一个顶点。

<a id="b58"></a>

到目前为止，我们一直在构造一片广度优先森林 F = (V<sub>F</sub>, E<sub>F</sub>)，其中 L 中的每个未匹配顶点都是 F 中的一棵树的根。

<a id="b59"></a>

可以在搜索过程中改变相等子图，但要保留此前已经完成的工作。更新可行顶点标号 h，生成新的相等子图，同时满足以下条件。

<a id="b60"></a>

1\. F 中的每条边都保留在相等子图中。

<a id="b61"></a>

2\. M 中的每条边仍然保留在相等子图中。

<a id="b62"></a>

3\. 新加入 E<sub>h</sub> 的边 (l, r) 的条数 ≥ 1，其中 l ∈ L ∩ V<sub>F</sub> 且 r ∈ R − V<sub>F</sub>（(l, r) 使 F 至少扩展到 R 中一个先前不可达的顶点）。

<a id="b63"></a>

4\. 离开相等子图的任何边都既不属于 M 也不属于 F。

<a id="b64"></a>

将 R 中新发现的顶点入队。在新的 G<sub>M, h</sub> 中，它们未必是 L 中最近发现的那些顶点的邻居。［本讲义的示例图没有展示这种可能性，但[图 25.7](clrs-25-3.md#b75) 中把边 (l<sub>5</sub>, r<sub>3</sub>) 加入 F 时就出现了这种情况。l<sub>5</sub> 是一个根，发现它的时间早于发现 l<sub>4</sub> 和 l<sub>3</sub> 的时间，后两者也在 F 中。］

<a id="b65"></a>

#### 如何更新可行顶点标号：

<a id="b66"></a>

设 F<sub>L</sub> = L ∩ V<sub>F</sub>、F<sub>R</sub> = R ∩ V<sub>F</sub> 分别为 F 中来自 L 和 R 的顶点集合。考察与 F<sub>L</sub> 中顶点关联却未进入当前 G<sub>h</sub> 的边，计算它们距离满足入选条件所差的最小值 δ：

<a id="b67"></a>

δ = min {l.h + r.h − w(l, r): l ∈ F<sub>L</sub> 且 r ∈ R − F<sub>R</sub>}.

<a id="b68"></a>

按下列方式构造一个新的可行顶点标号 h′：

<a id="b69"></a>

- 对所有 l ∈ F<sub>L</sub>，从 l.h 中减去 δ，并且

<a id="b70"></a>

- 对所有 r ∈ F<sub>R</sub>，给 r.h 加上 δ：

<a id="b71"></a>

$$
v.h'=\begin{cases}v.h-\delta&\text{若 }v\in F_L,\\v.h+\delta&\text{若 }v\in F_R,\\v.h&\text{其他情况 }(v\in V-V_F).\end{cases}
$$

<a id="b72"></a>

下面的引理说明这些修改符合上述要求。

<a id="b73"></a>

#### 引理

<a id="b74"></a>

h′ 具有以下性质：

<a id="b75"></a>

1\. 若在 G<sub>M, h</sub> 中有 (u, v) ∈ E<sub>F</sub>，则 (u, v) ∈ E<sub>M, h</sub>′（F 中的每条边都保留在相等子图中）。

<a id="b76"></a>

2\. 若在 G<sub>h</sub> 中有 (l, r) ∈ M，则 (r, l) ∈ E<sub>M, h</sub>′（M 中的每条边都保留在相等子图中）。

<a id="b77"></a>

3\. 存在顶点 l ∈ F<sub>L</sub> 和 r ∈ R − F<sub>R</sub>，使得 (l, r) ∉ E<sub>M, h</sub> 但 (l, r) ∈ E<sub>M, h</sub>′（(l, r) 使 F 至少扩展到 R 中一个先前不可达的顶点）。

<a id="b78"></a>

证明　首先证明 h′ 是一个可行顶点标号。h 是一个可行顶点标号 ⇒ l.h + r.h ≥ w(l, r) 对所有 l ∈ L 和 r ∈ R 成立。需要证明对所有 l ∈ L 和 r ∈ R 都有 l.h′ + r.h′ ≥ w(l, r)。⇒ 只要满足 l.h′ + r.h′ ≥ l.h + r.h 即可。只有当 l ∈ F<sub>L</sub> 且 r ∈ R − F<sub>R</sub> 时，才可能出现 l.h′ + r.h′ &lt; l.h + r.h，此时减小量等于 δ。

<a id="b79"></a>

$$
⇒ l.h' + r.h' = l.h - δ + r.h .
$$

<a id="b80"></a>

但由 δ 的计算公式可知，l.h − δ + r.h ≥ w(l, r) 对任意 l ∈ F<sub>L</sub> 和

<a id="b81"></a>

$$
\begin{aligned}&r\in R-F_{R}.\\&\Rightarrow l.\mathit{h}^{\prime}+r.\mathit{h}^{\prime}\ge w(l,r).\end{aligned}
$$

<a id="b82"></a>

对于其他所有边，l.h′ + r.h′ ≥ l.h + r.h ≥ w(l, r)。因此，h′ 是一个可行顶点标号。

<a id="b83"></a>

下面逐一证明这三条性质。

<a id="b84"></a>

1\. l ∈ F<sub>L</sub> 且 r ∈ F<sub>R</sub> ⇒ l.h′ + r.h′ = l.h + r.h，因为把 δ 加到 l 的标号上，同时从 r 的标号中减去同一数值。⇒ 在 G<sub>M, h</sub> 中，若 (u, v) ∈ E<sub>F</sub>，则 (u, v) ∈ E<sub>M, h</sub>′。

> 校注　原页这句把加减方向写反了。根据本页开头的标号更新式，左侧顶点 l 的标号减去 δ，右侧顶点 r 的标号加上 δ。两者之和保持不变。

<a id="b85"></a>

2\. 每当一个已匹配顶点 r ∈ R 出队时，都会发现与它匹配的顶点 l ∈ L。⇒ F<sub>L</sub> 中只有根是未匹配顶点。⇒ 计算 h′ 时，若 (r, l) ∈ M，则 r 和 l 要么都在 V<sub>F</sub> 中，要么都不在 V<sub>F</sub> 中。已经看到，l ∈ F<sub>L</sub> 且 r ∈ F<sub>R</sub> ⇒ l.h′ + r.h′ = l.h + r.h。

<a id="b86"></a>

若 l ∈ L − F<sub>L</sub> 且 r ∈ R − F<sub>R</sub>，则 l.h′ = l.h 且 r.h′ = r.h。

<a id="b87"></a>

$$
⇒ l.h' + r.h' = l.h + r.h .
$$

<a id="b88"></a>

⇒ 若在 G<sub>h</sub> 中有 (l, r) ∈ M，则 (r, l) ∈ E<sub>M, h</sub>′。

<a id="b89"></a>

3\. 取 (l, r) ∉ E<sub>h</sub>，使得 l ∈ F<sub>L</sub>、r ∈ R − F<sub>R</sub> 且 δ = l.h + r.h − w(l, r)。（根据 δ 的定义，这样的边的条数 ≥ 1。）

<a id="b90"></a>

$$
\begin{aligned}l.\mathit{h}^{\prime}+r.\mathit{h}^{\prime}&=l.\mathit{h}-\delta+r.\mathit{h}\\&=l.\mathit{h}-(l.\mathit{h}+r.\mathit{h}-w(l,r))+r.\mathit{h}\\&=w(l,r).\end{aligned}
$$

<a id="b91"></a>

$$
⇒ (l,\allowbreak  r) \in  E_{h}' .
$$

<a id="b92"></a>

(l, r) ∉ E<sub>h</sub> ⇒ (l, r) ∉ M ⇒ (l, r) 在 E<sub>M, h</sub>′ 中的方向为 L → R。∎

<a id="b93"></a>

下图接着演示前面的例子。这里 δ = 1，在边 (l<sub>3</sub>, r<sub>2</sub>)、(l<sub>3</sub>, r<sub>3</sub>) 和 (l<sub>4</sub>, r<sub>4</sub>) 上达到，该三条边随之进入 E<sub>h</sub>。矩阵中以及 h 值发生变化之处均已圈出。

<a id="b94"></a>

(l<sub>2</sub>, r<sub>1</sub>) 离开 G<sub>h</sub>。这没有影响，因为它既不在广度优先森林 F 中，也不在匹配 M 中。

<a id="b95"></a>

<table style="margin:0"><thead><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"><span>$r_1$</span></th><th style="text-align:center"><span>$r_2$</span></th><th style="text-align:center"><span>$r_3$</span></th><th style="text-align:center"><span>$r_4$</span></th></tr><tr><th style="text-align:center"></th><th style="text-align:center"><span>$h$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%">1</span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td></tr></thead><tbody><tr><th style="text-align:center"><span>$l_1$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">12</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>12</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td></tr><tr><th style="text-align:center"><span>$l_2$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%">9</span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">6</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">7</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td></tr><tr><th style="text-align:center"><span>$l_3$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%">8</span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%"><u>8</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%"><u>8</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td></tr><tr><th style="text-align:center"><span>$l_4$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%">5</span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>6</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">2</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">3</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%"><u>5</u></span></td></tr></tbody></table>

![有向匹配图与增广路径](../../assets/supfig/c124.svg)

<a id="b96"></a>

搜索从 l<sub>3</sub> 继续，找到未匹配顶点 r<sub>2</sub>。由此得到 M 增广路径 ⟨(l<sub>4</sub>, r<sub>1</sub>), (r<sub>1</sub>, l<sub>3</sub>), (l<sub>3</sub>, r<sub>2</sub>)⟩。

<a id="b97"></a>

下图展示了用这条 M 增广路径更新 M 后的最终匹配。矩阵中带方框的项属于最终匹配。

<a id="b98"></a>

<table style="margin:0"><thead><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"><span>$r_1$</span></th><th style="text-align:center"><span>$r_2$</span></th><th style="text-align:center"><span>$r_3$</span></th><th style="text-align:center"><span>$r_4$</span></th></tr><tr><th style="text-align:center"></th><th style="text-align:center"><span>$h$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">1</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td></tr></thead><tbody><tr><th style="text-align:center"><span>$l_1$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">12</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor"><u>12</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td></tr><tr><th style="text-align:center"><span>$l_2$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">6</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">7</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor"><u>9</u></span></td></tr><tr><th style="text-align:center"><span>$l_3$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor"><u>8</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>8</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td></tr><tr><th style="text-align:center"><span>$l_4$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor"><u>6</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">2</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">3</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>5</u></td></tr></tbody></table>

![相等子图中的最终匹配](../../assets/supfig/c125.svg)

<a id="b99"></a>

最优指派采用匹配 (l<sub>1</sub>, r<sub>3</sub>)、(l<sub>2</sub>, r<sub>4</sub>)、(l<sub>3</sub>, r<sub>2</sub>)、(l<sub>4</sub>, r<sub>1</sub>)，总权重为 12 + 9 + 8 + 6 = 35。

<a id="b100"></a>

### 匈牙利算法的伪代码

<a id="b101"></a>

上一个引理的性质 3 保证了当 `FIND-AUGMENTING-PATHS` 调用 `DEQUEUE` 时，队列非空。

<a id="b102"></a>

用属性 π 记录广度优先森林中的前驱。用集合 F<sub>L</sub> 和 F<sub>R</sub> 记录已发现的顶点，不再给顶点着色。

<a id="b103"></a>

```
HUNGARIAN(G)
  for each vertex l ∈ L
    l.h = max {w(l, r) : r ∈ R}
  for each vertex r ∈ R
    r.h = 0
  let M be any matching in G_{h} (such as the matching returned by
    GREEDY-BIPARTITE-MATCHING)
  from G, M, and h, form the equality subgraph G_{h}
    and the directed equality subgraph G_{M, h}
  while M is not a perfect matching in G_{h}
    P = FIND-AUGMENTING-PATH(G_{M, h})
    M = M ⊕ P
    update the equality subgraph G_{h}
      and the directed equality subgraph G_{M, h}
  return M
```

<a id="b104"></a>

```
FIND-AUGMENTING-PATH(G_{M, h})
  Q = ∅
  F_{L} = ∅
  F_{R} = ∅
  for each unmatched vertex l ∈ L
    l.π = NIL
    ENQUEUE(Q, l)
    F_{L} = F_{L} ∪ {l}  // 森林 F 初始包含 L 中的未匹配顶点
  repeat
    if Q is empty  // 已没有可作为搜索起点的顶点了吗？
      δ = min {l.h + r.h − w(l, r) : l ∈ F_{L} and r ∈ R − F_{R}}
      for each vertex l ∈ F_{L}
        l.h = l.h − δ
      for each vertex r ∈ F_{R}
        r.h = r.h + δ
      from G, M, and h, form a new directed equality graph G_{M, h}
      for each new edge (l, r) in G_{M, h}  // 利用新边继续搜索
        if r ∉ F_{R}
          r.π = l  // 发现 r，将其加入 F
          if r is unmatched
            an M -augmenting path has been found
              (exit the repeat loop)
          else ENQUEUE(Q, r)  // 稍后可以从 r 出发搜索
            F_{R} = F_{R} ∪ {r}
    u = DEQUEUE(Q)  // 从 u 出发搜索
    for each neighbor v of u in G_{M, h}
      if v ∈ L
        v.π = u
        F_{L} = F_{L} ∪ {v}  // 发现 v，将其加入 F
        ENQUEUE(Q, v)  // 稍后可以从 v 出发搜索
      elseif v ∉ F_{R}  // v ∈ R
        v.π = u
        if v is unmatched
          an M -augmenting path has been found
            (exit the repeat loop)
        else ENQUEUE(Q, v)
          F_{R} = F_{R} ∪ {v}
  until an M -augmenting path has been found
  using the predecessor attributes π, construct an M -augmenting path P
    by tracing back from the unmatched vertex in R
  return P
```

<a id="b105"></a>

#### 匈牙利算法的分析

<a id="b106"></a>

在 `HUNGARIAN` 中，初始化（<strong>while</strong> 循环之前的部分）需要 O(n<sup>2</sup>) 时间。由于每次迭代都使匹配的规模增加 1，<strong>while</strong> 循环至多迭代 n 次。每次更新 M 需要 O(n) 时间。更新 G<sub>h</sub> 和 G<sub>M, h</sub> 需要 O(n<sup>2</sup>) 时间。

<a id="b107"></a>

我们断言，每次调用 `FIND-AUGMENTING-PATH` 需要 O(n<sup>3</sup>) 时间。把 Q 为空时执行的那几行称为一个扩展步骤。忽略扩展步骤后，`FIND-AUGMENTING-PATH` 就是一次 BFS，可以在 O(n<sup>2</sup>) 时间内完成（共有 O(n<sup>2</sup>) 条边，还需表示 F<sub>L</sub> 和 F<sub>R</sub>）。在一次 `FIND-AUGMENTING-PATH` 调用中，扩展步骤至多发生 n 次，因为每次都会在 R 中发现新顶点，个数 ≥ 1。每条边至多作为新边进入 G<sub>M, h</sub> 一次，因此每次调用 `FIND-AUGMENTING-PATH` 时，“<strong>for</strong> G<sub>M, h</sub> 中的每条新边 (l, r)”循环的迭代次数 ≤ n<sup>2</sup>。计算 δ 和 G<sub>M, h</sub> 需要 O(n<sup>2</sup>) 时间。每次调用 `FIND-AUGMENTING-PATH` 合计需要 O(n<sup>3</sup>) 时间。

<a id="b108"></a>

可以将 `FIND-AUGMENTING-PATH` 的运行时间降至 O(n<sup>2</sup>)（[练习 25.3-5](clrs-25-3.md#b99) 和[思考题 25-2](clrs-25-problems.md#b4)）。
