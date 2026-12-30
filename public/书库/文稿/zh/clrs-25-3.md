# 25.3 求解指派问题的匈牙利算法

原版第 936–958 页 · [English](../en/clrs-25-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-25-3.md#b0) · [手册](clrs-sup-2-l-25-3.md#b0)

<a id="b0"></a>

再次给完全二分图 <em>G</em> = (<em>V</em>, <em>E</em>) 添加一些信息，其中 <em>V</em> = <em>L</em> ∪ <em>R</em>。这次不再让每一侧的顶点对另一侧的顶点进行偏好排序，而是给每条边赋予一个权重。仍假设顶点集 <em>L</em> 和 <em>R</em> 各含 <em>n</em> 个顶点，因此图中有 <em>n</em><sup>2</sup> 条边。对于 <em>l</em> ∈ <em>L</em> 和 <em>r</em> ∈ <em>R</em>，用 <em>w</em>(<em>l</em>, <em>r</em>) 表示边 (<em>l</em>, <em>r</em>) 的权重，它代表将顶点 <em>l</em> 与顶点 <em>r</em> 匹配所获得的效用。

<a id="b1"></a>

目标是找出一个完美匹配 <em>M</em><sup>\*</sup>（见[练习 25.1-5](clrs-25-1.md#b80) 和[练习 25.1-6](clrs-25-1.md#b82)），使其各条边的权重之和在所有完美匹配中最大。也就是说，用 <em>w</em>(<em>M</em>) = ∑<sub>(<em>l</em>,<em>r</em>)∈<em>M</em></sub> <em>w</em>(<em>l</em>, <em>r</em>) 表示匹配 <em>M</em> 中各条边的总权重，我们希望找出一个完美匹配 <em>M</em><sup>\*</sup>，使得

<a id="b2"></a>

<em>w</em>(<em>M</em><sup>\*</sup>) = max {<em>w</em>(<em>M</em>) : <em>M</em> 是完美匹配}。

<a id="b3"></a>

我们将寻找这样的最大权重完美匹配的问题称为指派问题。指派问题的解是使总效用最大的完美匹配。与稳定婚姻问题一样，指派问题也要寻找一个“好”的匹配，但“好”的定义不同。这里要求总价值最大，而稳定婚姻问题要求匹配稳定。

<a id="b4"></a>

尽管枚举全部 n! 个完美匹配也能求解指派问题，但一种称为匈牙利算法的算法可以快得多地解决它。本节将证明其时间界为 <em>O</em>(<em>n</em><sup>4</sup>)，[思考题 25-2](clrs-25-problems.md#b4) 要求你改进该算法，使运行时间降至 <em>O</em>(<em>n</em><sup>3</sup>)。匈牙利算法处理的是完全二分图 <em>G</em> 的一个子图，称为 <em>G</em> 的“相等子图”。下文将定义的相等子图会随时间而变化，且具有一条有用的性质，即其中任一完美匹配都是指派问题的一个最优解。

<a id="b5"></a>

相等子图取决于赋给每个顶点的一个属性 <em>h</em>。我们称 <em>h</em> 为顶点的标号。若满足以下条件，就称 <em>h</em> 是 <em>G</em> 的一个可行顶点标号

<a id="b6"></a>

对所有 <em>l</em> ∈ <em>L</em> 和 <em>r</em> ∈ <em>R</em>，都有 <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> ≥ <em>w</em>(<em>l</em>, <em>r</em>)。

<a id="b7"></a>

可行顶点标号总是存在的，例如由下式给出的默认顶点标号

<a id="b8"></a>

$$
\begin{aligned}l.h&=\max\{w(l,r):r\in R\}&&\text{对所有 }l\in L,\qquad&\text{(25.1)}\\r.h&=0&&\text{对所有 }r\in R\,.\qquad&\text{(25.2)}\end{aligned}
$$

<a id="b9"></a>

给定可行顶点标号 <em>h</em>，<em>G</em> 的相等子图 <em>G</em><sub><em>h</em></sub> = (<em>V</em>, <em>E</em><sub><em>h</em></sub>) 与 <em>G</em> 具有相同的顶点集，边集则为以下子集

<a id="b10"></a>

$$
E_{h} = \{ (l,\allowbreak  r) \in  E : l.h + r.h = w(l,\allowbreak  r)\} .
$$

<a id="b11"></a>

下面的定理将相等子图中的完美匹配与指派问题的最优解联系起来。

<a id="b12"></a>

> 定理 25.14

<a id="b13"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是完全二分图，其中 <em>V</em> = <em>L</em> ∪ <em>R</em>，每条边 (<em>l</em>, <em>r</em>) ∈ <em>E</em> 的权重为 <em>w</em>(<em>l</em>, <em>r</em>)。设 <em>h</em> 是 <em>G</em> 的一个可行顶点标号，<em>G</em><sub><em>h</em></sub> 是 <em>G</em> 的相等子图。若 <em>G</em><sub><em>h</em></sub> 包含一个完美匹配 <em>M</em><sup>\*</sup>，则 <em>M</em><sup>\*</sup> 是 <em>G</em> 上指派问题的一个最优解。

<a id="b14"></a>

证明　若 <em>G</em><sub><em>h</em></sub> 包含一个完美匹配 <em>M</em><sup>\*</sup>，那么由于 <em>G</em><sub><em>h</em></sub> 与 <em>G</em> 的顶点集相同，<em>M</em><sup>\*</sup> 也是 <em>G</em> 中的完美匹配。由于 <em>M</em><sup>\*</sup> 的每条边都属于 <em>G</em><sub><em>h</em></sub>，且在任一完美匹配中，每个顶点都恰好与匹配中的一条边关联，因此有

<a id="b15"></a>

$$
\begin{aligned}w(M^*)&=\sum_{(l,r)\in M^*}w(l,r)\\&=\sum_{(l,r)\in M^*}(l.h+r.h)&&\text{(因为 }M^*\text{ 中的所有边都属于 }G_h)\\&=\sum_{l\in L}l.h+\sum_{r\in R}r.h&&\text{(因为 }M^*\text{ 是完美匹配)}.\end{aligned}
$$

<a id="b16"></a>

设 <em>M</em> 是 <em>G</em> 中任一完美匹配，则有

<a id="b17"></a>

$$
\begin{aligned}w(M)&=\sum_{(l,r)\in M}w(l,r)\\&\le\sum_{(l,r)\in M}(l.h+r.h)&&\text{(因为 }h\text{ 是可行顶点标号)}\\&=\sum_{l\in L}l.h+\sum_{r\in R}r.h&&\text{(因为 }M\text{ 是完美匹配)}.\end{aligned}
$$

<a id="b18"></a>

因此，有

<a id="b19"></a>

<math displaystyle="true"><mi>w</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>M</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><munder><mo>∑</mo><mrow><mi>l</mi><mo>∈</mo><mi>L</mi></mrow></munder><mi>l</mi><mo lspace="0" rspace="0">.</mo><mi>h</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><munder><mo>∑</mo><mrow><mi>r</mi><mo>∈</mo><mi>R</mi></mrow></munder><mi>r</mi><mo lspace="0" rspace="0">.</mo><mi>h</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mi>w</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>M</mi><mo lspace="0" rspace="0">∗</mo></msup><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>,</mo></math>(25.3)

<a id="b20"></a>

因此，<em>M</em><sup>\*</sup> 是 <em>G</em> 中的一个最大权重完美匹配。▪

<a id="b21"></a>

现在目标变成了在相等子图中寻找完美匹配。在哪个相等子图中找呢？哪个都行！我们可以自由选择相等子图，甚至可以在求解过程中不断改变选择。只需在某个相等子图中找到一个完美匹配即可。

<a id="b22"></a>

为了更好地理解相等子图，再看一下[定理 25.14](clrs-25-3.md#b12) 的证明，在证明的后半部分令 <em>M</em> 为任意匹配。证明仍然成立，特别是不等式 (25.3) 仍然成立，即任一匹配的权重总是不超过所有顶点标号之和。如果任取一组定义了相等子图的顶点标号，那么这个相等子图中的最大基数匹配的总价值至多为所有顶点标号之和。如果选取的这组顶点标号恰好“合适”，那么标号的总和就等于 <em>w</em>(<em>M</em><sup>\*</sup>)，相等子图中的最大基数匹配也就成了最大权重完美匹配。匈牙利算法通过反复修改匹配和顶点标号来达到这一目标。

<a id="b23"></a>

匈牙利算法从任一可行顶点标号 <em>h</em> 和相等子图 <em>G</em><sub><em>h</em></sub> 中的任一匹配 <em>M</em> 出发。它反复在 <em>G</em><sub><em>h</em></sub> 中找出一条 <em>M</em> 增广路径 <em>P</em>，并利用[引理 25.1](clrs-25-1.md#b5) 将匹配更新为 <em>M</em> ⊕ <em>P</em>，从而使匹配的大小增加 1。只要存在某个包含 <em>M</em> 增广路径的相等子图，就可以继续增大匹配，直至得到完美匹配。

<a id="b24"></a>

这里出现了四个问题。

<a id="b25"></a>

1\. 算法应当从哪个初始可行顶点标号开始？答案是式 (25.1) 和式 (25.2) 给出的默认顶点标号。

<a id="b26"></a>

2\. 算法应当从 <em>G</em><sub><em>h</em></sub> 中的哪个初始匹配开始？简言之，任何匹配都可以，甚至空匹配也行，不过用贪心法求得的极大匹配效果不错。

<a id="b27"></a>

3\. 如果 <em>G</em><sub><em>h</em></sub> 中存在 <em>M</em> 增广路径，如何找到它？简言之，使用广度优先搜索的一个变体，类似于 Hopcroft-Karp 算法中用于寻找最短 <em>M</em> 增广路径极大集合的过程的第二阶段。

<a id="b28"></a>

4\. 如果找不到 <em>M</em> 增广路径，该怎么办？简言之，更新可行顶点标号，以便引入至少一条新边。

<a id="b29"></a>

下面将用从[图 25.4](clrs-25-3.md#b33) 开始展示的例子来详细解释上述简答。这里，<em>L</em> = {<em>l</em><sub>1</sub>, <em>l</em><sub>2</sub>, … , <em>l</em><sub>7</sub>}，<em>R</em> = {<em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>, … , <em>r</em><sub>7</sub>}。图 (a) 的矩阵给出各边的权重，其中权重 <em>w</em>(<em>l</em><sub><em>i</em></sub>, <em>r</em><sub><em>j</em></sub>) 位于第 <em>i</em> 行第 <em>j</em> 列。矩阵左侧和上方标出了按默认顶点标号得到的各顶点的可行标号。矩阵中红色的元素表示满足 <em>l</em><sub><em>i</em></sub>.<em>h</em> + <em>r</em><sub><em>j</em></sub>.<em>h</em> = <em>w</em>(<em>l</em><sub><em>i</em></sub>, r<sub><em>j</em></sub>) 的边 (<em>l</em><sub><em>i</em></sub>, <em>r</em><sub><em>j</em></sub>)，即图 (b) 所示相等子图 <em>G</em><sub><em>h</em></sub> 中的边。

<a id="b30"></a>

### 用贪心法求二分图极大匹配

<a id="b31"></a>

用贪心法求二分图的极大匹配有多种实现方式，过程 GREEDY-BIPARTITE-MATCHING 给出了其中一种。[图 25.4](clrs-25-3.md#b33)(b) 中用蓝色突出显示的边表示 <em>G</em><sub><em>h</em></sub> 中初始的贪心极大匹配。[练习 25.3-2](clrs-25-3.md#b96) 要求你证明，过程 GREEDY-BIPARTITE-MATCHING 返回的匹配的大小至少是最大匹配的一半。

<a id="b32"></a>

```
GREEDY-BIPARTITE-MATCHING (G)
1  M = Ø
2  for each vertex l ∈ L
3      if l has an unmatched neighbor in R
4          choose any such unmatched neighbor r ∈ R
5          M = M ∪ {(l, r)}
6  return M
```

<a id="b33"></a>

<table><caption>(a)</caption><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td><span>l<sub>1</sub></span></td><td>10</td><td>4</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td>9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td>12</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(176, 22, 29);">12</td><td>9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td>15</td><td>11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td>9</td><td>3</td><td style="color: rgb(176, 22, 29);">9</td><td>6</td><td>7</td><td>5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td>6</td><td>2</td><td style="color: rgb(176, 22, 29);">6</td><td>5</td><td>3</td><td>2</td><td>4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td style="color: rgb(176, 22, 29);">11</td><td>4</td><td style="color: rgb(176, 22, 29);">11</td><td>2</td><td style="color: rgb(176, 22, 29);">11</td></tr><tr><td><span>l<sub>7</sub></span></td><td>8</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td>6</td><td style="color: rgb(176, 22, 29);">8</td></tr></tbody></table>

![Figure 25.4 · Initial equality subgraph and matching](../../assets/art4/matching-25-4-en.svg)

<a id="b34"></a>

<strong>[图 25.4](clrs-25-3.md#b33)</strong> 匈牙利算法的初始阶段。(a) 满足 <em>L</em> = {<em>l</em><sub>1</sub>, <em>l</em><sub>2</sub>, … , <em>l</em><sub>7</sub>} 的二分图的边权重矩阵。第 <em>i</em> 行第 <em>j</em> 列的值表示 <em>w</em>(<em>l</em><sub><em>i</em></sub>, <em>r</em><sub><em>j</em></sub>)。矩阵上方和旁边标有可行的顶点标号。红色表项对应于相等子图中的边。(b) 相等子图 <em>G</em><sub><em>h</em></sub>。蓝色突出显示的边属于初始时用贪心法得到的极大匹配 <em>M</em>。蓝色顶点已匹配，棕色顶点未匹配。(c) 由 <em>G</em><sub><em>h</em></sub> 构造出的有向相等子图 <em>G</em><sub><em>M,h</em></sub>，其中 <em>M</em> 中的边从 <em>R</em> 指向 <em>L</em>，其余边从 <em>L</em> 指向 <em>R</em>。

<a id="b35"></a>

### 在 <em>G</em> <sub><strong><em>h</em></strong></sub> 中寻找 <em>M</em>-增广路径

<a id="b36"></a>

为了在给定匹配 <em>M</em> 的相等子图 <em>G</em><sub><em>h</em></sub> 中寻找一条 <em>M</em>-增广路径，匈牙利算法先从 <em>G</em><sub><em>h</em></sub> 构造有向相等子图 <em>G</em><sub><em>M,h</em></sub>，正如 Hopcroft-Karp 算法从 <em>G</em> 构造 <em>G</em><sub><em>M</em></sub> 那样。与 Hopcroft-Karp 算法一样，可以把一条 <em>M</em>-增广路径看作从 <em>L</em> 中某个未匹配顶点出发、到达 <em>R</em> 中某个未匹配顶点的路径，其中从 <em>L</em> 到 <em>R</em> 走非匹配边，从 <em>R</em> 到 <em>L</em> 走匹配边。因此，<em>G</em><sub><em>M,h</em></sub> = (<em>V</em>, <em>E</em><sub><em>M,h</em></sub>)，其中

<a id="b37"></a>

<em>E</em><sub><em>M,h</em></sub>= {(<em>l</em>, <em>r</em>) : <em>l</em> ∈ <em>L</em>, <em>r</em> ∈ <em>R</em>，且 (<em>l</em>, <em>r</em>) ∈ <em>E</em><sub><em>h</em></sub> − <em>M</em>}（从 <em>L</em> 到 <em>R</em> 的边）∪ {(<em>r</em>, <em>l</em>) : <em>r</em> ∈ <em>R</em>, <em>l</em> ∈ <em>L</em>，且 (<em>l</em>, <em>r</em>) ∈ <em>M</em>}（从 <em>R</em> 到 <em>L</em> 的边）。

<a id="b38"></a>

由于有向相等子图 <em>G</em><sub><em>M,h</em></sub> 中的一条 <em>M</em>-增广路径也是相等子图 <em>G</em><sub><em>h</em></sub> 中的一条 <em>M</em>-增广路径，因此只需在 <em>G</em><sub><em>M,h</em></sub> 中寻找 <em>M</em>-增广路径即可。[图 25.4](clrs-25-3.md#b33)(c) 展示了与图 (b) 中的相等子图 <em>G</em><sub><em>h</em></sub> 和匹配 <em>M</em> 对应的有向相等子图 <em>G</em><sub><em>M,h</em></sub>。

<a id="b39"></a>

有了有向相等子图 <em>G</em><sub><em>M,h</em></sub>，匈牙利算法便开始寻找一条从 <em>L</em> 中任一未匹配顶点到 <em>R</em> 中任一未匹配顶点的 <em>M</em>-增广路径。任何能搜遍全图的方法都可以胜任。这里采用广度优先搜索，从 <em>L</em> 中的所有未匹配顶点出发（就像 Hopcroft-Karp 算法构造有向无环图 <em>H</em> 时那样），但一发现 <em>R</em> 中的某个未匹配顶点就停止。[图 25.5](clrs-25-3.md#b49) 展示了这一思路。要从 <em>L</em> 中的所有未匹配顶点出发，初始化先进先出队列时应将 <em>L</em> 中的所有未匹配顶点都放入队列，而不能只放入一个源顶点。与 Hopcroft-Karp 算法中的有向无环图 <em>H</em> 不同，这里每个顶点只需一个前驱，因此广度优先搜索构造出一片广度优先森林 <em>F</em> = (<em>V</em><sub><em>F</em></sub>, <em>E</em><sub><em>F</em></sub>)。<em>L</em> 中的每个未匹配顶点都是 <em>F</em> 中的一棵树的根。

<a id="b40"></a>

在[图 25.5](clrs-25-3.md#b49)(g) 中，广度优先搜索找到了 <em>M</em>-增广路径 〈(<em>l</em><sub>4</sub>, <em>r</em><sub>2</sub>), (<em>r</em><sub>2</sub>, <em>l</em><sub>1</sub>), (<em>l</em><sub>1</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>6</sub>), (<em>l</em><sub>6</sub>, <em>r</em><sub>5</sub>)〉。将[图 25.5](clrs-25-3.md#b49)(a) 中的匹配 <em>M</em> 与这条 <em>M</em>-增广路径取对称差，就得到[图 25.6](clrs-25-3.md#b51)(a) 所示的新匹配。

<a id="b41"></a>

### 未能找到 M 增广路径时的情形

<a id="b42"></a>

利用一条 <em>M</em>-增广路径更新匹配 <em>M</em> 后，匈牙利算法根据新匹配更新有向相等子图 <em>G</em><sub><em>M,h</em></sub>，然后从 <em>L</em> 中的所有未匹配顶点出发，开始新一轮广度优先搜索。[图 25.6](clrs-25-3.md#b51) 承接[图 25.5](clrs-25-3.md#b49)，展示了这一过程的开始阶段。

<a id="b43"></a>

在[图 25.6](clrs-25-3.md#b51)(d) 中，队列包含顶点 <em>l</em><sub>4</sub> 和 <em>l</em><sub>3</sub>。但这两个顶点都没有出边，因此一旦将它们移出队列，队列就空了。此时搜索终止，还没来得及发现 <em>R</em> 中的未匹配顶点，从而未能得到 <em>M</em>-增广路径。每当出现这种情况时，最后发现的那些顶点必定属于 <em>L</em>。为什么？一旦发现 <em>R</em> 中的未匹配顶点，搜索就已找到一条 <em>M</em>-增广路径；而若发现 <em>R</em> 中的已匹配顶点，则它在 <em>L</em> 中有一个尚未访问的邻居，搜索接着就能发现这个邻居。

<a id="b44"></a>

回顾一下，我们可以自由选用任何相等子图。只要不让已经做过的工作白费，就可以在算法运行过程中随时改变有向相等子图。匈牙利算法更新可行顶点标号 <em>h</em>，使之满足以下要求：

<a id="b45"></a>

1\. 广度优先森林 <em>F</em> 中的边都保留在有向相等子图中。

<a id="b46"></a>

2\. 匹配 <em>M</em> 中的边都保留在有向相等子图中。

<a id="b47"></a>

3\. 至少有一条满足 <em>l</em> ∈ <em>L</em> ∩ <em>V</em><sub><em>F</em></sub> 且 <em>r</em> ∈ <em>R</em> − <em>V</em><sub><em>F</em></sub> 的边 (<em>l</em>, <em>r</em>) 进入 <em>E</em><sub><em>h</em></sub>，因而也进入 <em>E</em><sub><em>M,h</em></sub>。因此，至少会新发现 <em>R</em> 中的一个顶点。

<a id="b48"></a>

这样，至少有一条新边进入有向相等子图，而任何离开有向相等子图的边都既不属于匹配 <em>M</em>，也不属于广度优先森林 <em>F</em>。新发现的 <em>R</em> 中的顶点会入队，但它们的距离未必比最近发现的 <em>L</em> 中的顶点的距离大 1。

<a id="b49"></a>

![Figure 25.5 Finding an M-augmenting path in GM,h by breadth-first search. (a) The direc…](../../assets/credB2/fig-25-5.svg)

<a id="b50"></a>

<strong>[图 25.5](clrs-25-3.md#b49)</strong> 通过广度优先搜索在 <em>G</em><sub><em>M,h</em></sub> 中寻找一条 <em>M</em>-增广路径。(a) [图 25.4](clrs-25-3.md#b33)(c) 中的有向相等子图 <em>G</em><sub><em>M,h</em></sub>。(b)～(g) 随着搜索依次发现与各根相距不同距离的顶点，广度优先森林 <em>F</em> 的变化过程，这里的根就是 <em>L</em> 中的未匹配顶点。在图 (b)～(f) 中，最靠近图底部的一层顶点就是先进先出队列中的顶点。例如，图 (b) 中队列包含各个根 〈<em>l</em><sub>4</sub>, <em>l</em><sub>5</sub>, <em>l</em><sub>7</sub>〉，图 (e) 中队列包含与根相距 3 的顶点 〈<em>r</em><sub>3</sub>, <em>r</em><sub>4</sub>〉。在图 (g) 中，搜索发现了未匹配顶点 <em>r</em><sub>5</sub>，因而广度优先搜索终止。图 (a) 和 (g) 中用橙色突出显示的路径 〈(<em>l</em><sub>4</sub>, <em>r</em><sub>2</sub>), (<em>r</em><sub>2</sub>, <em>l</em><sub>1</sub>), (<em>l</em><sub>1</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>6</sub>), (<em>l</em><sub>6</sub>, <em>r</em><sub>5</sub>)〉 是一条 <em>M</em>-增广路径。将它与匹配 <em>M</em> 取对称差，就得到一个比 <em>M</em> 多一条边的新匹配。

<a id="b51"></a>

![图 25.6　更新匹配后的广度优先森林](../../assets/art4/i14110-zh.svg)

<a id="b52"></a>

[图 25.6](clrs-25-3.md#b51)　(a) 用[图 25.5](clrs-25-3.md#b49)(g) 中的 <em>M</em>-增广路径更新[图 25.5](clrs-25-3.md#b49)(a) 中的匹配后，得到的新匹配 <em>M</em> 和新的有向相等子图 <em>G</em><sub><em>M,h</em></sub>。(b)～(d) 在以 <em>l</em><sub>5</sub> 和 <em>l</em><sub>7</sub> 为根的新一轮广度优先搜索中，广度优先森林 <em>F</em> 的变化过程。在图 (d) 中，将顶点 <em>l</em><sub>4</sub> 和 <em>l</em><sub>3</sub> 移出队列后，搜索还未发现 <em>R</em> 中的未匹配顶点，队列就已变空。

> 校注　原书在图 25.6 的图注和第 942 页说明图 25.4(c) 的段落中，把有向相等子图 G 的下标 M,h 印作 M.h。这里按该子图的定义及图 25.6(a) 的标记，统一用逗号分隔匹配 M 与标号 h。

<a id="b53"></a>

为了更新可行顶点标号，匈牙利算法首先计算以下值

<a id="b54"></a>

$$
\delta=\min\{l.h+r.h-w(l,r):l\in F_L\ \text{且}\ r\in R-F_R\},\tag{25.4}
$$

<a id="b55"></a>

其中，<em>F</em><sub><em>L</em></sub> = <em>L</em> ∩ <em>V</em><sub><em>F</em></sub> 和 <em>F</em><sub><em>R</em></sub> = <em>R</em> ∩ <em>V</em><sub><em>F</em></sub> 分别表示广度优先森林 <em>F</em> 中属于 <em>L</em> 和 <em>R</em> 的顶点集合。也就是说，对于与 <em>F</em><sub><em>L</em></sub> 中的顶点关联却未能进入当前相等子图 <em>G</em><sub><em>h</em></sub> 的边，<em>δ</em> 是它们距离满足入选条件所差的最小值。接着，匈牙利算法构造新的可行顶点标号，记为 <em>h</em>′。具体做法是，对所有顶点 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>，将 <em>l</em>.<em>h</em> 减去 <em>δ</em>，对所有顶点 <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>，将 <em>r</em>.<em>h</em> 加上 <em>δ</em>：

<a id="b56"></a>

$$
v.h'=\begin{cases}v.h-\delta&\text{若 }v\in F_L,\\v.h+\delta&\text{若 }v\in F_R,\\v.h&\text{其他情况 }(v\in V-V_F).\end{cases}\tag{25.5}
$$

<a id="b57"></a>

下面的引理说明，这些改动满足上述三项要求。

<a id="b58"></a>

> 引理 25.15

<a id="b59"></a>

设 <em>h</em> 是完全二分图 <em>G</em> 的一个可行顶点标号，对应的相等子图为 <em>G</em><sub><em>h</em></sub>。设 <em>M</em> 是 <em>G</em><sub><em>h</em></sub> 的一个匹配，<em>F</em> 是正在为有向相等子图 <em>G</em><sub><em>M,h</em></sub> 构造的广度优先森林。那么，式 (25.5) 中的标号 <em>h</em>′ 是 <em>G</em> 的一个可行顶点标号，且具有以下性质：

<a id="b60"></a>

1\. 若 (<em>u</em>, <em>v</em>) 是 <em>G</em><sub><em>M,h</em></sub> 的广度优先森林 <em>F</em> 中的一条边，则 (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>M,h′</em></sub>。

<a id="b61"></a>

2\. 若 (<em>l</em>, <em>r</em>) 属于 <em>G</em><sub><em>h</em></sub> 的匹配 <em>M</em>，则 (<em>r</em>, <em>l</em>) ∈ <em>E</em><sub><em>M,h′</em></sub>。

<a id="b62"></a>

3\. 存在顶点 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> 和 <em>r</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub>，使得 (<em>l</em>, <em>r</em>) ∉ <em>E</em><sub><em>M,h</em></sub> 但 (<em>l</em>, <em>r</em>) ∈ <em>E</em><sub><em>M,h′</em></sub>。

<a id="b63"></a>

证明　首先证明 <em>h</em>′ 是 <em>G</em> 的一个可行顶点标号。由于 <em>h</em> 是可行顶点标号，对所有 <em>l</em> ∈ <em>L</em> 和 <em>r</em> ∈ <em>R</em> 都有 <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> ≥ <em>w</em>(<em>l</em>, <em>r</em>)。要使 <em>h</em>′ 不是可行顶点标号，必须存在某个 <em>l</em> ∈ <em>L</em> 和某个 <em>r</em> ∈ <em>R</em> 满足 <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ &lt; <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em>。这只有在某个 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> 和某个 <em>r</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub> 的情况下才可能发生。此时，减小的量等于 <em>δ</em>，因此 <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ = <em>l</em>.<em>h</em> − <em>δ</em> + <em>r</em>.<em>h</em>。由式 (25.4) 可知，对任意 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> 和 <em>r</em> ∈ <em>R</em>−<em>F</em><sub><em>R</em></sub> 都有 <em>l</em>.<em>h</em>−<em>δ</em>+<em>r</em>.<em>h</em> ≥ <em>w</em>(<em>l</em>, <em>r</em>)，从而 <em>l</em>.<em>h</em>′+<em>r</em>.<em>h</em>′ ≥ <em>w</em>(<em>l</em>, <em>r</em>)。对其他所有边，均有 <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ ≥ <em>l</em>.<em>h</em>+<em>r</em>.<em>h</em> ≥ <em>w</em>(<em>l</em>, <em>r</em>)。因此 <em>h</em>′ 是可行顶点标号。

<a id="b64"></a>

下面逐一证明所要求的三条性质均成立。

<a id="b65"></a>

1\. 若 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> 且 <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>，则 <em>l</em>.<em>h</em>′+<em>r</em>.<em>h</em>′ = <em>l</em>.<em>h</em>+<em>r</em>.<em>h</em>，因为 <em>l</em> 的标号加上了 <em>δ</em>，而 <em>r</em> 的标号减去了同样的量。因此，若一条边属于有向图 <em>G</em><sub><em>M,h</em></sub> 的广度优先森林 <em>F</em>，则它也属于 <em>G</em><sub><em>M,h</em></sub>′。

> 校注　原页将两个标号的增减方向写反了。按式 (25.5)，ℓ 的标号减去 δ，r 的标号加上 δ，二者之和不变。

<a id="b66"></a>

2\. 我们断言，在匈牙利算法计算新的可行顶点标号 <em>h</em>′ 时，对每条边 (<em>l</em>, <em>r</em>) ∈ <em>M</em>，都有 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> 当且仅当 <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>。为说明原因，考虑一个已匹配顶点 <em>r</em>，设 (<em>l</em>, <em>r</em>) ∈ <em>M</em>。首先假设 <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>，即搜索已经发现 <em>r</em> 并将其入队。当 <em>r</em> 出队时，搜索发现了 <em>l</em>，因此 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>。现在假设 <em>r</em> ∉ <em>F</em><sub><em>R</em></sub>，即 <em>r</em> 尚未被发现。我们将证明 <em>l</em> ∉ <em>F</em><sub><em>L</em></sub>。<em>G</em><sub><em>M,h</em></sub> 中唯一进入 <em>l</em> 的边是 (<em>r</em>, <em>l</em>)。由于 <em>r</em> 尚未被发现，搜索没有经过这条边；若 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>，也不是因为经过了边 (<em>r</em>, <em>l</em>)。<em>L</em> 中的顶点属于 <em>F</em><sub><em>L</em></sub> 的另一种可能性只有它是搜索的根，但只有 <em>L</em> 中的未匹配顶点才是根，而 <em>l</em> 已匹配。因此，<em>l</em> ∉ <em>F</em><sub><em>L</em></sub>，断言得证。

<a id="b67"></a>

我们已经看到，<em>l</em> ∈ <em>F</em><sub><em>L</em></sub> 且 <em>r</em> ∈ <em>F</em><sub><em>R</em></sub> 可推出 <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ = <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em>。对于相反的情况，即当 <em>l</em> ∈ <em>L</em> − <em>F</em><sub><em>L</em></sub> 且 <em>R</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub> 时，有 <em>l</em>.<em>h</em>′ = <em>l</em>.<em>h</em> 和 <em>r</em>.<em>h</em>′ = <em>r</em>.<em>h</em>，因此同样有 <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ = <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em>。于是，若边 (<em>l</em>, <em>r</em>) 属于相等子图 <em>G</em><sub><em>h</em></sub> 的匹配 <em>M</em>，则 (<em>r</em>, <em>l</em>) ∈ <em>E</em><sub><em>M,h</em>′</sub>。

<a id="b68"></a>

3\. 设 (<em>l</em>, <em>r</em>) 是不属于 <em>E</em><sub><em>h</em></sub> 的一条边，且满足 <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>, <em>r</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub> 和 <em>δ</em> = <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> − <em>w</em>(<em>l</em>, <em>r</em>)。根据 <em>δ</em> 的定义，至少存在一条这样的边。于是有

<a id="b69"></a>

$$
\begin{aligned}l.h' + r.h'&=l.h - δ + r.h\\&=l.h - (l.h + r.h - w(l,\allowbreak  r)) + r.h\\&=w(l,\allowbreak  r),\allowbreak\end{aligned}
$$

<a id="b70"></a>

因而 (<em>l</em>, <em>r</em>) ∈ <em>E</em><sub><em>h</em>′</sub>。由于 (<em>l</em>, <em>r</em>) 不属于 <em>E</em><sub><em>h</em></sub>，它就不在匹配 <em>M</em> 中，故在 <em>E</em><sub><em>M,h</em>′</sub> 中必定从 <em>L</em> 指向 <em>R</em>。于是 (<em>l</em>, <em>r</em>) ∈ <em>E</em><sub><em>M,h</em>′</sub>。▪

<a id="b71"></a>

一条边可能属于 <em>E</em><sub><em>M,h</em></sub> 却不属于 <em>E</em><sub><em>M,h</em>′</sub>。由[引理 25.15](clrs-25-3.md#b58) 可知，在计算新的可行顶点标号 <em>h</em>′ 时，任何这样的边都既不属于匹配 <em>M</em>，也不属于广度优先森林 <em>F</em>。（见[练习 25.3-3](clrs-25-3.md#b97)。）

<a id="b72"></a>

回到[图 25.6](clrs-25-3.md#b51)(d)，此时还没找到 <em>M</em>-增广路径，队列就已变空。[图 25.7](clrs-25-3.md#b75) 展示了算法接下来的步骤。使 <em>δ</em> = 1 成立的是边 (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>)，因为在[图 25.4](clrs-25-3.md#b33)(a) 中，<em>l</em><sub>5</sub>.<em>h</em> + <em>r</em><sub>3</sub>.<em>h</em> − <em>w</em>(<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) = 6 + 0 − 5 = 1。在[图 25.7](clrs-25-3.md#b75)(a) 中，<em>l</em><sub>3</sub>.<em>h</em>, <em>l</em><sub>4</sub>.<em>h</em>, <em>l</em><sub>5</sub>.<em>h</em> 和 <em>l</em><sub>7</sub>.<em>h</em> 的值都减小了 1，<em>r</em><sub>2</sub>.<em>h</em> 和 <em>r</em><sub>7</sub>.<em>h</em> 的值都增大了 1，因为这些顶点都在 <em>F</em> 中。结果，边 (<em>l</em><sub>1</sub>, <em>r</em><sub>2</sub>) 和 (<em>l</em><sub>6</sub>, <em>r</em><sub>7</sub>) 离开 <em>G</em><sub><em>M,h</em></sub>，边 (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) 则进入其中。[图 25.7](clrs-25-3.md#b75)(b) 给出了新的有向相等子图 <em>G</em><sub><em>M,h</em></sub>。现在边 (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) 已属于 <em>G</em><sub><em>M,h</em></sub>，[图 25.7](clrs-25-3.md#b75)(c) 展示了这条边加入广度优先森林 <em>F</em>、<em>r</em><sub>3</sub> 加入队列的情形。图 (c)～(f) 展示了继续构造广度优先森林的过程，直到图 (f) 中没有出边的顶点 <em>l</em><sub>2</sub> 出队后，队列再次变空。算法必须再次更新可行顶点标号和有向相等子图。这一次有三条边使 <em>δ</em> = 1 成立，即 (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>6</sub>) 和 (<em>l</em><sub>7</sub>, <em>r</em><sub>6</sub>)。

<a id="b73"></a>

如[图 25.8](clrs-25-3.md#b79)(a) 和 (b) 所示，这些边加入 <em>G</em><sub><em>M,h</em></sub>，而边 (<em>l</em><sub>6</sub>, <em>r</em><sub>3</sub>) 被移除。(c) 显示边 (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>) 加入了广度优先森林。（也可以改为加入边 (<em>l</em><sub>5</sub>, <em>r</em><sub>6</sub>) 或 (<em>l</em><sub>7</sub>, <em>r</em><sub>6</sub>) 中的任意一条。）由于 <em>r</em><sub>6</sub> 未匹配，搜索已经找到用橙色突出显示的 <em>M</em> 增广路径 〈(<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>), (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>)〉。

<a id="b74"></a>

[图 25.9](clrs-25-3.md#b83)(a) 给出了将匹配 <em>M</em> 与 <em>M</em> 增广路径取对称差、更新匹配后得到的 <em>G</em><sub><em>M,h</em></sub>。匈牙利算法开始最后一次广度优先搜索，以顶点 <em>l</em><sub>7</sub> 为唯一的根。搜索按图中 (b)～(h) 所示的过程进行，直至移除 <em>l</em><sub>4</sub> 后队列变空。这一次求得 <em>δ</em> = 2，由 (<em>l</em><sub>2</sub>, <em>r</em><sub>5</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>), (<em>l</em><sub>4</sub>, <em>r</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>1</sub>) 和 (<em>l</em><sub>5</sub>, <em>r</em><sub>5</sub>) 这 5 条边取得，每条边都加入 <em>G</em><sub><em>M,h</em></sub>。[图 25.10](clrs-25-3.md#b87)(a) 给出了将 <em>F</em><sub><em>L</em></sub> 中各顶点的可行标号减 2、将 <em>F</em><sub>R</sub> 中各顶点的可行标号加 2 后的结果，[图 25.10](clrs-25-3.md#b87)(b) 给出了由此得到的有向相等子图 <em>G</em><sub><em>M,h</em></sub>。(c) 显示边 (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>) 加入了广度优先森林。由于 <em>r</em><sub>1</sub> 是未匹配顶点，搜索找到用橙色突出显示的 <em>M</em> 增广路径 〈(<em>l</em><sub>7</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>)〉 后就终止了。若 <em>r</em><sub>1</sub> 已经匹配，那么顶点 <em>r</em><sub>5</sub> 也会加入广度优先森林，以 <em>l</em><sub>2</sub>, <em>l</em><sub>4</sub> 或 <em>l</em><sub>5</sub> 中的任一顶点为双亲。

<a id="b75"></a>

<table><caption>(a)</caption><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td style="background-color: rgb(255, 241, 163);">1</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="background-color: rgb(255, 241, 163);">1</td></tr><tr><td><span>l<sub>1</sub></span></td><td>10</td><td>4</td><td style="background-color: rgb(255, 241, 163);">10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td>9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td>12</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(176, 22, 29);">12</td><td>9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td style="background-color: rgb(255, 241, 163);">14</td><td>11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td style="background-color: rgb(255, 241, 163);">8</td><td>3</td><td style="color: rgb(176, 22, 29);">9</td><td>6</td><td>7</td><td>5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td style="background-color: rgb(255, 241, 163);">5</td><td>2</td><td style="color: rgb(176, 22, 29);">6</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">5</td><td>3</td><td>2</td><td>4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td style="color: rgb(176, 22, 29);">11</td><td>4</td><td style="color: rgb(176, 22, 29);">11</td><td>2</td><td style="background-color: rgb(255, 241, 163);">11</td></tr><tr><td><span>l<sub>7</sub></span></td><td style="background-color: rgb(255, 241, 163);">7</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td>6</td><td style="color: rgb(176, 22, 29);">8</td></tr></tbody></table>

![Figure 25.7 · Continuing the search after relabeling](../../assets/art4/matching-25-7-en.svg)

<a id="b76"></a>

<strong>[图 25.7](clrs-25-3.md#b75)</strong> 在找到 <em>M</em> 增广路径之前队列就已变空，因此要更新可行顶点标号和有向相等子图 <em>G</em><sub><em>M,h</em></sub>。（a）由于 <em>δ</em> = 1，将 <em>l</em><sub>3</sub>.<em>h</em>, <em>l</em><sub>4</sub>.<em>h</em>, <em>l</em><sub>5</sub>.<em>h</em> 和 <em>l</em><sub>7</sub>.<em>h</em> 的值减 1，将 <em>r</em><sub>2</sub>.<em>h</em> 和 <em>r</em><sub>7</sub>.<em>h</em> 的值加 1。边 (<em>l</em><sub>1</sub>, <em>r</em><sub>2</sub>) 和 (<em>l</em><sub>6</sub>, <em>r</em><sub>7</sub>) 从 <em>G</em><sub><em>M,h</em></sub> 中移除，边 (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) 加入。这些变化用黄色突出显示。（b）所得的有向相等子图 <em>G</em><sub><em>M,h</em></sub>。（c）～（f）将边 (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) 加入广度优先森林、将 <em>r</em><sub>3</sub> 加入队列后，广度优先搜索继续进行，直到 (f) 中队列再次变空。

<a id="b77"></a>

更新匹配 <em>M</em> 后，算法得到[图 25.11](clrs-25-3.md#b90) 中相等子图 <em>G</em><sub><em>h</em></sub> 上所示的完美匹配。由[定理 25.14](clrs-25-3.md#b12) 可知，<em>M</em> 中的边构成矩阵所给出的原指派问题的一个最优解。这里，边 (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>), (<em>l</em><sub>2</sub>, <em>r</em><sub>4</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>), (<em>l</em><sub>4</sub>, <em>r</em><sub>2</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>), (<em>l</em><sub>6</sub>, <em>r</em><sub>5</sub>) 和 (<em>l</em><sub>7</sub>, <em>r</em><sub>7</sub>) 的权重之和为 65，这是所有匹配中的最大权重。

<a id="b78"></a>

对算法最终得到的这组可行标号，所有顶点的标号之和恰好等于最大权重匹配的权重。使匹配的权重最大化与使可行顶点标号之和最小化这两个问题互为“对偶”，这与最大流的值等于最小割的容量有相似之处。[第 29.3 节](clrs-29-3.md)将更深入地探讨对偶性。

<a id="b79"></a>

<table><caption>(a)</caption><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td style="background-color: rgb(255, 241, 163);">2</td><td style="background-color: rgb(255, 241, 163);">1</td><td style="background-color: rgb(255, 241, 163);">1</td><td>0</td><td>0</td><td style="background-color: rgb(255, 241, 163);">2</td></tr><tr><td><span>l<sub>1</sub></span></td><td style="background-color: rgb(255, 241, 163);">9</td><td>4</td><td>10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td style="background-color: rgb(255, 241, 163);">11</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(176, 22, 29);">12</td><td>9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td style="background-color: rgb(255, 241, 163);">13</td><td>11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td style="background-color: rgb(255, 241, 163);">7</td><td>3</td><td style="color: rgb(176, 22, 29);">9</td><td>6</td><td>7</td><td>5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td style="background-color: rgb(255, 241, 163);">4</td><td>2</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(176, 22, 29);">5</td><td>3</td><td>2</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td style="background-color: rgb(255, 241, 163);">11</td><td>4</td><td style="color: rgb(176, 22, 29);">11</td><td>2</td><td>11</td></tr><tr><td><span>l<sub>7</sub></span></td><td style="background-color: rgb(255, 241, 163);">6</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">6</td><td style="color: rgb(176, 22, 29);">8</td></tr></tbody></table>

![Figure 25.8 · Augmenting path to the unmatched vertex r₆](../../assets/art4/matching-25-8-en.svg)

<a id="b80"></a>

<strong>[图 25.8](clrs-25-3.md#b79)</strong> 由于队列在找到 <em>M</em> 增广路径之前就已变空，再次更新可行顶点标号和有向相等子图 <em>G</em><sub><em>M,h</em></sub>。（a）由于 <em>δ</em> = 1，<em>l</em><sub>1</sub>.<em>h</em>, <em>l</em><sub>2</sub>.<em>h</em>, <em>l</em><sub>3</sub>.<em>h</em>, <em>l</em><sub>4</sub>.<em>h</em>, <em>l</em><sub>5</sub>.<em>h</em> 和 <em>l</em><sub>7</sub>.<em>h</em> 的值减 1，<em>r</em><sub>2</sub>.<em>h</em>, <em>r</em><sub>3</sub>.<em>h</em>, <em>r</em><sub>4</sub>.<em>h</em> 和 <em>r</em><sub>7</sub>.<em>h</em> 的值加 1。边 (<em>l</em><sub>6</sub>, <em>r</em><sub>3</sub>) 从 <em>G</em><sub><em>M,h</em></sub> 中移除，边 (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>6</sub>) 和 (<em>l</em><sub>7</sub>, <em>r</em><sub>6</sub>) 加入。（b）所得的有向相等子图 <em>G</em><sub><em>M,h</em></sub>。（c）将边 (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>) 加入广度优先森林后，由于 <em>r</em><sub>6</sub> 未匹配，搜索便找到了在 (b) 和 (c) 中用橙色突出显示的 <em>M</em> 增广路径 〈(<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>), (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>)〉，因而终止。

<a id="b81"></a>

### 匈牙利算法

<a id="b82"></a>

[HUNGARIAN](clrs-25-3.md#b92) 过程及其子程序 [FIND-AUGMENTING-PATH](clrs-25-3.md#b93) 遵循我们刚刚看到的步骤。[引理 25.15](clrs-25-3.md#b58) 的第三条性质保证，在 FIND-AUGMENTING-PATH 的第 23 行，队列 <em>Q</em> 非空。伪代码用属性 <em>π</em> 表示广度优先森林中的前驱顶点。搜索时将已发现的顶点放入集合 <em>F</em><sub><em>L</em></sub> 和 <em>F</em><sub><em>R</em></sub>，无须像 [BFS](clrs-20-2.md#b15) 过程那样给顶点着色。由于匈牙利算法不需要广度优先搜索得到的距离，伪代码省略了 BFS 过程计算的 <em>d</em> 属性。

<a id="b83"></a>

![Figure 25.9 (a) The new matching M and the new directed equality subgraph GM,h after](../../assets/credB2/fig-25-9.svg)

<a id="b84"></a>

[图 25.9](clrs-25-3.md#b83)　（a）用[图 25.8](clrs-25-3.md#b79)(b) 和 (c) 中的 <em>M</em> 增广路径更新[图 25.8](clrs-25-3.md#b79) 的匹配后，得到的新匹配 <em>M</em> 和新的有向相等子图 <em>G</em><sub><em>M,h</em></sub>。（b）～（h）以 <em>l</em><sub>7</sub> 为根进行新一轮广度优先搜索时，广度优先森林 <em>F</em> 依次经历的各个状态。在 (h) 中将顶点 <em>l</em><sub>4</sub> 移出队列后，搜索尚未发现 <em>R</em> 中的未匹配顶点，队列就已变空。

<a id="b85"></a>

现在来看看为什么匈牙利算法的运行时间为 <em>O</em>(<em>n</em><sup>4</sup>)，其中原图 <em>G</em> 满足 |<em>V</em>| = <em>n</em>/2 且 |<em>E</em>| = <em>n</em><sup>2</sup>。（下面还会概述如何将运行时间降至 <em>O</em>(<em>n</em><sup>3</sup>)。）通读 HUNGARIAN 的伪代码即可验证，第 1～6 行和第 11 行耗时 <em>O</em>(<em>n</em><sup>2</sup>)。第 7～10 行的 <strong>while</strong> 循环至多迭代 <em>n</em> 次，因为每次迭代都使匹配 <em>M</em> 的大小增加 1。第 7 行的每次测试只需检查是否有 |<em>M</em>| &lt; <em>n</em>，因而可在常量时间内完成；第 9 行每次更新 <em>M</em> 耗时 <em>O</em>(<em>n</em>)；第 10 行的更新耗时 <em>O</em>(<em>n</em><sup>2</sup>)。

<a id="b86"></a>

要得到 <em>O</em>(<em>n</em><sup>4</sup>) 的时间界，只需再证明每次调用 FIND-AUGMENTING-PATH 的运行时间为 <em>O</em>(<em>n</em><sup>3</sup>)。我们将第 10～22 行的每次执行称为一个扩展步。若忽略各个扩展步，可以验证 FIND-AUGMENTING-PATH 就是一次广度优先搜索。若恰当地表示集合 <em>F</em><sub><em>L</em></sub> 和 <em>F</em><sub><em>R</em></sub>，则广度优先搜索需要 <em>O</em>(<em>V</em> + <em>E</em>) = <em>O</em>(<em>n</em><sup>2</sup>) 时间。一次 FIND-AUGMENTING-PATH 调用中至多发生 <em>n</em> 个扩展步，因为每个扩展步都保证至少发现 <em>R</em> 中的一个顶点。由于 <em>G</em><sub><em>M,h</em></sub> 中至多有 <em>n</em><sup>2</sup> 条边，每次调用 FIND-AUGMENTING-PATH 时，第 16～22 行的 <strong>for</strong> 循环至多迭代 <em>n</em><sup>2</sup> 次。瓶颈在第 10 行和第 15 行，它们耗时 <em>O</em>(<em>n</em><sup>2</sup>)，因此 FIND-AUGMENTING-PATH 耗时 <em>O</em>(<em>n</em><sup>3</sup>)。

<a id="b87"></a>

<table><caption>(a)</caption><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td style="background-color: rgb(255, 241, 163);">4</td><td style="background-color: rgb(255, 241, 163);">3</td><td style="background-color: rgb(255, 241, 163);">3</td><td>0</td><td style="background-color: rgb(255, 241, 163);">2</td><td style="background-color: rgb(255, 241, 163);">4</td></tr><tr><td><span>l<sub>1</sub></span></td><td style="background-color: rgb(255, 241, 163);">7</td><td>4</td><td>10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td style="color: rgb(176, 22, 29);">9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td style="background-color: rgb(255, 241, 163);">9</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(176, 22, 29);">12</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td style="background-color: rgb(255, 241, 163);">11</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td style="background-color: rgb(255, 241, 163);">5</td><td>3</td><td style="color: rgb(176, 22, 29);">9</td><td>6</td><td>7</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td style="background-color: rgb(255, 241, 163);">2</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">2</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(176, 22, 29);">5</td><td>3</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">2</td><td style="color: rgb(176, 22, 29);">4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td>11</td><td>4</td><td style="color: rgb(176, 22, 29);">11</td><td>2</td><td>11</td></tr><tr><td><span>l<sub>7</sub></span></td><td style="background-color: rgb(255, 241, 163);">4</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(176, 22, 29);">8</td></tr></tbody></table>

![Figure 25.10 · Augmenting path to the unmatched vertex r₁](../../assets/art4/matching-25-10-en.svg)

<a id="b88"></a>

<strong>[图 25.10](clrs-25-3.md#b87)</strong> 更新可行顶点标号和有向相等子图 <em>G</em><sub><em>M,h</em></sub>。（a）此时 <em>δ</em> = 2，因而 <em>l</em><sub>1</sub>.<em>h</em>, <em>l</em><sub>2</sub>.<em>h</em>, <em>l</em><sub>3</sub>.<em>h</em>, <em>l</em><sub>4</sub>.<em>h</em>, <em>l</em><sub>5</sub>.<em>h</em> 和 <em>l</em><sub>7</sub>.<em>h</em> 的值减 2，<em>r</em><sub>2</sub>.<em>h</em>, <em>r</em><sub>3</sub>.<em>h</em>, <em>r</em><sub>4</sub>.<em>h</em>, <em>r</em><sub>6</sub>.<em>h</em> 和 <em>r</em><sub>7</sub>.<em>h</em> 的值加 2。边 (<em>l</em><sub>2</sub>, <em>r</em><sub>5</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>), (<em>l</em><sub>4</sub>, <em>r</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>1</sub>) 和 (<em>l</em><sub>5</sub>, <em>r</em><sub>5</sub>) 加入 <em>G</em><sub><em>M,h</em></sub>。（b）所得的有向图 <em>G</em><sub><em>M,h</em></sub>。（c）将边 (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>) 加入广度优先森林后，由于 <em>r</em><sub>1</sub> 未匹配，搜索便找到了在 (b) 和 (c) 中用橙色突出显示的 <em>M</em> 增广路径 〈(<em>l</em><sub>7</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>)〉，因而终止。

<a id="b89"></a>

[练习 25.3-5](clrs-25-3.md#b99) 要求你说明第 15 行实际上无须重构有向相等子图 <em>G</em><sub><em>M,h</em></sub>，因此可以省去这部分代价。要将第 10 行计算 <em>δ</em> 的代价降至 <em>O</em>(<em>n</em>)，还需多费一些工夫，这正是[思考题 25-2](clrs-25-problems.md#b4) 的内容。做了这些改动后，每次调用 FIND-AUGMENTING-PATH 耗时 <em>O</em>(<em>n</em><sup>2</sup>)，从而匈牙利算法的运行时间为 <em>O</em>(<em>n</em><sup>3</sup>)。

<a id="b90"></a>

<table><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td>4</td><td>3</td><td>3</td><td>0</td><td>2</td><td>4</td></tr><tr><td><span>l<sub>1</sub></span></td><td>7</td><td>4</td><td>10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td style="color: rgb(0, 93, 170); font-weight: bold;">9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td>9</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(0, 93, 170); font-weight: bold;">12</td><td style="color: rgb(176, 22, 29);">9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td>11</td><td style="color: rgb(0, 93, 170); font-weight: bold;">11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td>5</td><td>3</td><td style="color: rgb(0, 93, 170); font-weight: bold;">9</td><td>6</td><td>7</td><td style="color: rgb(176, 22, 29);">5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td>2</td><td style="color: rgb(176, 22, 29);">2</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(0, 93, 170); font-weight: bold;">5</td><td>3</td><td style="color: rgb(176, 22, 29);">2</td><td style="color: rgb(176, 22, 29);">4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td>11</td><td>4</td><td style="color: rgb(0, 93, 170); font-weight: bold;">11</td><td>2</td><td>11</td></tr><tr><td><span>l<sub>7</sub></span></td><td>4</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(0, 93, 170); font-weight: bold;">8</td></tr></tbody></table>

![Figure 25.11 · Final equality subgraph and maximum-weight matching](../../assets/art4/matching-25-11-en.svg)

<a id="b91"></a>

<strong>[图 25.11](clrs-25-3.md#b90)</strong> 最终匹配在相等子图 <em>G</em><sub><em>h</em></sub> 中用蓝色边表示，在矩阵中用蓝色表项表示。匹配中各边的权重之和为 65，既是原完全二分图 <em>G</em> 中所有匹配的最大权重，也等于最终所有可行顶点标号之和。

<a id="b92"></a>

```
HUNGARIAN (G)
 1  for each vertex l ∈ L
 2      l.h = max {w(l, r) : r ∈ R}   // 由式 (25.1)
 3  for each vertex r ∈ R
 4      r.h = 0   // 由式 (25.2)
 5  let M be any matching in G_{h} (such as the matching returned by GREEDY-BIPARTITE-MATCHING)
 6  from G, M, and h, form the equality subgraph G_{h} and the directed equality subgraph G_{M,h}
 7  while M is not a perfect matching in G_{h}
 8      P = FIND-AUGMENTING-PATH (G_{M,h})
 9      M = M ⊕ P
10      update the equality subgraph G_{h} and the directed equality subgraph G_{M,h}
11  return M
```

<a id="b93"></a>

```
FIND-AUGMENTING-PATH (G_{M,h})
 1  Q = Ø
 2  F_{L} = Ø
 3  F_{R} = Ø
 4  for each unmatched vertex l ∈ L
 5      l.π = NIL
 6      ENQUEUE (Q, l)
 7      F_{L} = F_{L} ∪ {l}   // 森林 F 起初由 L 中的未匹配顶点组成
 8  repeat
 9      if Q is empty   // 已没有可作为搜索起点的顶点了吗？
10          δ = min {l.h + r.h − w(l, r) : l ∈ F_{L} and r ∈ R − F_{R}}
11          for each vertex l ∈ F_{L}
12              l.h = l.h − δ   // 按式 (25.5) 重新标号
13          for each vertex r ∈ F_{R}
14              r.h = r.h + δ   // 按式 (25.5) 重新标号
15          from G, M, and h, form a new directed equality graph G_{M,h}
16          for each new edge (l, r) in G_{M,h}   // 利用新边继续搜索
17              if r ∉ F_{R}
18                  r.π = l   // 发现 r，将其加入 F
19                  if r is unmatched
20                      an M-augmenting path has been found (exit the repeat loop)
21                  else ENQUEUE (Q, r)   // 稍后可从 r 开始搜索
22                      F_{R} = F_{R} ∪ {r}
23      u = DEQUEUE (Q)   // 从 u 开始搜索
24      for each neighbor v of u in G_{M,h}
25          if v ∈ L
26              v.π = u
27              F_{L} = F_{L} ∪ {v}   // 发现 v，将其加入 F
28              ENQUEUE (Q, v)   // 稍后可从 v 开始搜索
29          elseif v ∉ F_{R}   // v ∈ R，做法同第 18～22 行
30              v.π = u
31              if v is unmatched
32                      an M-augmenting path has been found (exit the repeat loop)
33              else ENQUEUE (Q, v)
34                  F_{R} = F_{R} ∪ {v}
35  until an M-augmenting path has been found
36  using the predecessor attributes π, construct an M-augmenting path P by tracing back from the unmatched vertex in R
37  return P
```

<a id="b94"></a>

### 练习

<a id="b95"></a>

<strong>25.3-1</strong> 过程 FIND-AUGMENTING-PATH 在两处（第 19 行和第 31 行）检查它在 <em>R</em> 中发现的顶点是否未匹配。说明如何改写伪代码，使其只在一处检查 <em>R</em> 中是否有未匹配顶点。这样做有什么缺点？

[答案](clrs-sup-3-s-25-3-1.md#b0) · [手册](clrs-sup-2-s-25-3-1.md#b0)

<a id="b96"></a>

<strong>25.3-2</strong> 证明对任意二分图，[GREEDY-BIPARTITE-MATCHING](clrs-25-3.md#b32) 过程所返回的匹配的大小至少为最大匹配大小的一半。

[答案](clrs-sup-3-s-25-3-2.md#b0) · [手册](clrs-sup-2-s-25-3-2.md#b0)

<a id="b97"></a>

<strong>25.3-3</strong> 设 <em>h</em>′ 由式 (25.5) 给出。证明若边 (<em>l</em>, <em>r</em>) 属于有向相等子图 <em>G</em><sub><em>M,h</em></sub>，却不属于 <em>G</em><sub><em>M,h</em>′</sub>，则在计算 <em>h</em>′ 时有 <em>l</em> ∈ <em>L</em> − <em>F</em><sub><em>L</em></sub> 且 <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>。

[答案](clrs-sup-3-s-25-3-3.md#b0) · [手册](clrs-sup-2-s-25-3-3.md#b0)

<a id="b98"></a>

<strong>25.3-4</strong> 执行到 FIND-AUGMENTING-PATH 过程的第 29 行时，已经确定 <em>v</em> ∈ <em>R</em>。该行通过测试是否有 <em>v</em> ∈ <em>F</em><sub><em>R</em></sub> 来检查 <em>v</em> 是否已被发现。为什么在第 26～28 行处理 <em>v</em> ∈ <em>L</em> 的情形时，过程无须检查 <em>v</em> 是否已被发现？

[答案](clrs-sup-3-s-25-3-4.md#b0) · [手册](clrs-sup-2-s-25-3-4.md#b0)

<a id="b99"></a>

<strong>25.3-5</strong> Hrabosky 教授声称，匈牙利算法必须构造和维护有向相等子图 <em>G</em><sub><em>M,h</em></sub>，所以 HUNGARIAN 的第 6 行和 FIND-AUGMENTING-PATH 的第 15 行必不可少。说明如何在不显式构造 <em>G</em><sub><em>M,h</em></sub> 的情况下判定一条边是否属于 <em>E</em><sub><em>M,h</em></sub>，从而论证教授的说法不正确。

[答案](clrs-sup-3-s-25-3-5.md#b0) · [手册](clrs-sup-2-s-25-3-5.md#b0)

<a id="b100"></a>

<strong>25.3-6</strong> 如何修改匈牙利算法，使其找出一个将 <em>L</em> 中的顶点与 <em>R</em> 中的顶点配对的匹配，使匹配中各边的权重之和由最大化改为最小化？

[答案](clrs-sup-3-s-25-3-6.md#b0) · [手册](clrs-sup-2-s-25-3-6.md#b0)

<a id="b101"></a>

<strong>25.3-7</strong> 如何修改一个满足 |<em>L</em>| ≠ |<em>R</em>| 的指派问题，使匈牙利算法能求解它？

[答案](clrs-sup-3-s-25-3-7.md#b0) · [手册](clrs-sup-2-s-25-3-7.md#b0)
