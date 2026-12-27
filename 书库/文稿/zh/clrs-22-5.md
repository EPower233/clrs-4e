# 22.5 最短路径性质的证明

原版第 820–829 页 · [English](../en/clrs-22-5.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 24.5 最短路径性质的证明](../../references/clrs.pdf#page=405)

<a id="b0"></a>

本章各处的正确性论证都用到了三角不等式、上界性质、无路径性质、收敛性质、路径松弛性质和前驱子图性质。第 611 页给出了这些性质的表述，本节将逐一证明。

<a id="b1"></a>

### 三角不等式

<a id="b2"></a>

在研究广度优先搜索时（[第 20.2 节](clrs-20-2.md)），我们以[引理 20.1](clrs-20-2.md#b24) 的形式证明了无权图中最短距离的一个简单性质。三角不等式将这一性质推广到带权图。

<a id="b3"></a>

> 引理 22.10（三角不等式）

<a id="b4"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，其权重函数为 <em>w</em> : <em>E</em> → ℝ，源顶点为 <em>s</em>。那么，对所有边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，都有

<a id="b5"></a>

δ(<em>s</em>, <em>v</em>) ≤ δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>).

<a id="b6"></a>

证明　假设 <em>p</em> 是从源点 <em>s</em> 到顶点 <em>v</em> 的一条最短路径。那么，<em>p</em> 的权重不会大于从 <em>s</em> 到 <em>v</em> 的任何其他路径的权重。特别地，先沿从源点 <em>s</em> 到顶点 <em>u</em> 的一条最短路径行进，再经过边 (<em>u</em>, <em>v</em>)，就得到一条特定的路径，路径 <em>p</em> 的权重不会大于这条路径的权重。

<a id="b7"></a>

[练习 22.5-3](clrs-22-5.md#b66) 要求你处理从 <em>s</em> 到 <em>v</em> 不存在最短路径的情形。▪

<a id="b8"></a>

### 松弛操作对最短路径估计值的影响

<a id="b9"></a>

接下来的一组引理说明，对一个已经用 INITIALIZE-SINGLE-SOURCE 初始化的带权有向图的边执行一系列松弛操作，会如何影响最短路径估计值。

<a id="b10"></a>

> 引理 22.11（上界性质）

<a id="b11"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，权重函数为 <em>w</em> : <em>E</em> → ℝ。令 <em>s</em> ∈ <em>V</em> 为源顶点，并用 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 初始化该图。那么，对所有 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>)，且对 <em>G</em> 的边执行任意序列的松弛操作时，都能保持这个不变式。此外，一旦 <em>v</em>.<em>d</em> 达到其下界 δ(<em>s</em>, <em>v</em>)，就永远不会再改变。

<a id="b12"></a>

证明　对松弛操作的次数进行归纳，证明对所有顶点 <em>v</em> ∈ <em>V</em> 不变式 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>) 均成立。

<a id="b13"></a>

对于基本情形，初始化后 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>) 成立，因为当 <em>v</em>.<em>d</em> = ∞ 时，对所有 <em>v</em> ∈ <em>V</em> − {<em>s</em>} 都有 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>)，并且 <em>s</em>.<em>d</em> = 0 ≥ δ(<em>s</em>, <em>s</em>)。（注意，若 <em>s</em> 位于一个负权环上，则 δ(<em>s</em>, <em>s</em>) = −∞，否则 δ(<em>s</em>, <em>s</em>) = 0。）

<a id="b14"></a>

在归纳步骤中，考虑对边 (<em>u</em>, <em>v</em>) 的松弛操作。根据归纳假设，在松弛之前，对所有 <em>x</em> ∈ <em>V</em> 都有 <em>x</em>.<em>d</em> ≥ δ(<em>s</em>, <em>x</em>)。唯一可能发生变化的 <em>d</em> 值是 <em>v</em>.<em>d</em>。如果它发生变化，就有

<a id="b15"></a>

<em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>) <br> ≥ δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>)（根据归纳假设）<br> ≥ δ(<em>s</em>, <em>v</em>)（根据三角不等式），

<a id="b16"></a>

因而不变式得以保持。

<a id="b17"></a>

一旦 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)，<em>v</em>.<em>d</em> 的值就永远不会再改变。这是因为我们刚刚证明了 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>)，所以达到下界后，<em>v</em>.<em>d</em> 不可能再减小。它也不可能增大，因为松弛操作不会增大 <em>d</em> 值。▪

<a id="b18"></a>

> 推论 22.12（无路径性质）

<a id="b19"></a>

假设在权重函数为 <em>w</em> : <em>E</em> → ℝ 的带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 中，不存在从源顶点 <em>s</em> ∈ <em>V</em> 到给定顶点 <em>v</em> ∈ <em>V</em> 的路径。那么，用 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 初始化该图后，有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>) = ∞，且对 <em>G</em> 的边执行任意序列的松弛操作时，这个等式始终作为不变式保持成立。

<a id="b20"></a>

证明　由上界性质，始终有 ∞ = δ(<em>s</em>, <em>v</em>) ≤ <em>v</em>.<em>d</em>，因此 <em>v</em>.<em>d</em> = ∞ = δ(<em>s</em>, <em>v</em>)。▪

<a id="b21"></a>

> 引理 22.13

<a id="b22"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，权重函数为 <em>w</em> : <em>E</em> → ℝ，且 (<em>u</em>, <em>v</em>) ∈ <em>E</em>。那么，调用 RELAX(<em>u</em>, <em>v</em>, <em>w</em>) 对边 (<em>u</em>, <em>v</em>) 进行松弛后，立即有 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)。

<a id="b23"></a>

证明　如果在对边 (<em>u</em>, <em>v</em>) 进行松弛之前有 <em>v</em>.<em>d</em> &gt; <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)，那么松弛之后就有 <em>v</em>.<em>d</em> = <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)。如果松弛之前有 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)，那么 <em>u</em>.<em>d</em> 和 <em>v</em>.<em>d</em> 都不会改变，因此松弛之后仍有 <em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)。▪

<a id="b24"></a>

> 引理 22.14（收敛性质）

<a id="b25"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，权重函数为 <em>w</em> : <em>E</em> → ℝ，<em>s</em> ∈ <em>V</em> 是源顶点，且对于某两个顶点 <em>u, v</em> ∈ <em>V</em>，<em>s</em> ⇝ <em>u</em> → <em>v</em> 是 <em>G</em> 中的一条最短路径。假设先用 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 初始化 <em>G</em>，再对 <em>G</em> 的边执行一系列松弛操作，其中包括调用 RELAX(<em>u</em>, <em>v</em>, <em>w</em>)。如果在这次调用之前的某一时刻有 <em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>)，那么在这次调用之后的所有时刻都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。

<a id="b26"></a>

证明　由上界性质，若在对边 (<em>u</em>, <em>v</em>) 进行松弛之前的某个时刻有 <em>u</em>.<em>d</em> = δ(<em>s</em>, <em>u</em>)，则此后该等式一直成立。特别地，对边 (<em>u</em>, <em>v</em>) 松弛之后，有

<a id="b27"></a>

<em>v</em>.<em>d</em> ≤ <em>u</em>.<em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>)（由[引理 22.13](clrs-22-5.md#b21)）<br> = δ(<em>s</em>, <em>u</em>) + <em>w</em>(<em>u</em>, <em>v</em>) <br> = δ(<em>s</em>, <em>u</em>)（由第 606 页的[引理 22.1](clrs-22.md#b16)）。

> 校注　英文原式末行印成 δ(s, u)。这里 (u, v) 是从 s 到 v 的最短路径的末边，按引理 22.1，上一行 δ(s, u) + w(u, v) 应等于 δ(s, v)，这也与下一段的结论一致。

<a id="b28"></a>

由上界性质可得 <em>v</em>.<em>d</em> ≥ δ(<em>s</em>, <em>v</em>)，从而得出 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)，且此后这一等式一直成立。▪

<a id="b29"></a>

> 引理 22.15（路径松弛性质）

<a id="b30"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，权重函数为 <em>w</em> : <em>E</em> → ℝ，源点为 <em>s</em> ∈ <em>V</em>。考虑从 <em>s</em> = <em>v</em><sub>0</sub> 到 <em>v</em><sub><em>k</em></sub> 的任意一条最短路径 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉。若通过 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 初始化 <em>G</em>，随后进行一系列松弛操作，其中依次包括对边 (<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), … , (<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>) 的松弛，那么在这些松弛操作完成后以及此后的任何时刻，都有 <em>v</em><sub><em>k</em></sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>)。无论还对哪些边进行松弛，即使这些操作与 <em>p</em> 上各边的松弛操作交错进行，这条性质也成立。

<a id="b31"></a>

证明　我们用归纳法证明，在对路径 <em>p</em> 的第 <em>i</em> 条边进行松弛之后，有 <em>v</em><sub><em>i</em></sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>)。对于基本情况 <em>i</em> = 0，在尚未对 <em>p</em> 的任何边进行松弛之前，由初始化可知 <em>v</em><sub>0</sub>.<em>d</em> = <em>s</em>.<em>d</em> = 0 = δ(<em>s</em>, <em>s</em>)。根据上界性质，初始化之后 <em>s</em>.<em>d</em> 的值不再改变。

<a id="b32"></a>

在归纳步中，假设 <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em>−1</sub>)。对边 (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>) 进行松弛会怎样？由收敛性质可知，这次松弛之后有 <em>v</em><sub><em>i</em></sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>)，且此后这一等式一直成立。▪

<a id="b33"></a>

### 松弛操作与最短路径树

<a id="b34"></a>

现在证明，一旦经过一系列松弛操作，最短路径估计值收敛到最短路径权重，那么由所得的 π 值诱导出的前驱子图 <em>G</em><sub>π</sub> 就是 <em>G</em> 的一棵最短路径树。先来看下面的引理，它表明前驱子图始终构成一棵以源点为根的有根树。

<a id="b35"></a>

> 引理 22.16

<a id="b36"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，权重函数为 <em>w</em> : <em>E</em> → ℝ，源点为 <em>s</em> ∈ <em>V</em>，并假设 <em>G</em> 中不存在从 <em>s</em> 可达的负权环。那么，通过 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 初始化该图后，前驱子图 <em>G</em><sub>π</sub> 构成一棵以 <em>s</em> 为根的有根树，且对 <em>G</em> 中的边执行任意一系列松弛操作，都保持这一性质不变。

<a id="b37"></a>

证明　起初，<em>G</em><sub>π</sub> 中只有源点这一个顶点，引理显然成立。考虑一系列松弛操作之后得到的前驱子图 <em>G</em><sub>π</sub>。我们先证明 <em>G</em><sub>π</sub> 无环。用反证法，假设某次松弛操作在图 <em>G</em><sub>π</sub> 中产生了一个环。设该环为 <em>c</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉，其中 <em>v</em><sub><em>k</em></sub> = <em>v</em><sub>0</sub>。那么，对 <em>i</em> = 1, 2, … , <em>k</em>，都有 <em>v</em><sub><em>i</em></sub>.π = <em>v</em><sub><em>i</em>−1</sub>，且不失一般性，假设是在对边 (<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>) 进行松弛时在 <em>G</em><sub>π</sub> 中产生了这个环。

<a id="b38"></a>

我们断言，环 <em>c</em> 上的所有顶点都从源点 <em>s</em> 可达。为什么？<em>c</em> 上每个顶点的前驱都不是 NIL，因此 <em>c</em> 上的每个顶点在获得非 <em>NIL</em> π 值的同时，都被赋予了一个有限的最短路径估计值。由上界性质可知，环 <em>c</em> 上每个顶点的最短路径权重都是有限的，这意味着从 <em>s</em> 可以到达该顶点。

<a id="b39"></a>

我们将考察即将调用 RELAX(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>, <em>w</em>) 时环 <em>c</em> 上的最短路径估计值，并证明 <em>c</em> 是一个负权环，从而与 <em>G</em> 中不存在从源点可达的负权环这一假设矛盾。就在调用之前，对 <em>i</em> = 1, 2, … , <em>k</em> − 1，都有 <em>v</em><sub><em>i</em></sub>.π = <em>v</em><sub><em>i</em>−1</sub>。因此，对 <em>i</em> = 1, 2, … , <em>k</em> − 1，最后一次更新 <em>v</em><sub><em>i</em></sub>.<em>d</em> 用的是赋值语句 <em>v</em><sub><em>i</em></sub>.<em>d</em> = <em>v</em><sub><em>i</em>−1</sub>.<em>d</em>+<em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>)。若此后 <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> 发生了变化，它也只能减小。因此，在即将调用 RELAX(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>, <em>w</em>) 时，有

<a id="b40"></a>

<math displaystyle="true"><msub><mi>v</mi><mi>i</mi></msub><mo lspace="0" rspace="0">.</mo><mi>d</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≥</mo><msub><mi>v</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo lspace="0" rspace="0">.</mo><mi>d</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><mi>w</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mi>v</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>,</mo><msub><mi>v</mi><mi>i</mi></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math> 对所有 <math displaystyle="true"><mi>i</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo lspace="0" rspace="0">…</mo><mo>,</mo><mi>k</mi><mo>−</mo><mn>1</mn></math> 成立。(22.11)

<a id="b41"></a>

由于调用 RELAX(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>, <em>w</em>) 改变了 <em>v</em><sub><em>k</em></sub>.π，在即将调用时还成立以下严格不等式：

<a id="b42"></a>

<em>v</em><sub><em>k</em></sub><em>.</em><em>d</em> &gt; <em>v</em><sub><em>k</em>−1</sub>.<em>d</em> + <em>wv</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>):

<a id="b43"></a>

将这个严格不等式与 <em>k</em> − 1 个不等式 (22.11) 相加，得到沿环 <em>c</em> 的最短路径估计值之和：

<a id="b44"></a>

$$
\begin{aligned}\sum_{i=1}^k v_i.d&>\sum_{i=1}^k(v_{i-1}.d+w(v_{i-1},v_i))\\&=\sum_{i=1}^k v_{i-1}.d+\sum_{i=1}^k w(v_{i-1},v_i).\end{aligned}
$$

<a id="b45"></a>

但是

<a id="b46"></a>

$$
\sum_{i=1}^k v_i.d=\sum_{i=1}^k v_{i-1}.d,
$$

<a id="b47"></a>

![Figure 22.9 Showing that a simple path in Gπ from source vertex s to vertex v is unique…](../../assets/clrs/i12415.jpg)

<a id="b48"></a>

<strong>[图 22.9](clrs-22-5.md#b47)</strong> 说明 <em>G</em><sub>π</sub> 中从源点 <em>s</em> 到顶点 <em>v</em> 的简单路径是唯一的。若 <em>G</em><sub>π</sub> 中有两条路径 <em>p</em><sub>1</sub> (<em>s</em> ⇝ <em>u</em> ⇝ <em>x</em> → <em>z</em> ⇝ <em>v</em>) 和 <em>p</em><sub>2</sub> (<em>s</em> ⇝ <em>u</em> ⇝ <em>y</em> → <em>z</em> ⇝ <em>v</em>)，其中 <em>x</em> ≠ <em>y</em>，则 <em>z</em>.π = <em>x</em> 且 <em>z</em>.π = <em>y</em>，产生矛盾。

<a id="b49"></a>

这是因为环 <em>c</em> 上的每个顶点在每个求和式中都恰好出现一次。由此等式可得

<a id="b50"></a>

$$
0>\sum_{i=1}^k w(v_{i-1},v_i).
$$

<a id="b51"></a>

因此，沿环 c 的权重之和为负，得到了所需的矛盾。

<a id="b52"></a>

现在我们已经证明 <em>G</em><sub>π</sub> 是一个有向无环图。要说明它构成一棵以 <em>s</em> 为根的有根树，只需证明（见第 1175 页[练习 B.5-2](clrs-b-5.md#b47)）对每个顶点 <em>v</em> ∈ <em>V</em><sub>π</sub>，<em>G</em><sub>π</sub> 中都存在唯一一条从 <em>s</em> 到 <em>v</em> 的简单路径。

<a id="b53"></a>

<em>V</em><sub>π</sub> 中的顶点包括值不为 NIL 的那些顶点以及 <em>s</em>。[练习 22.5-6](clrs-22-5.md#b69) 要求你证明，从 <em>s</em> 到 <em>V</em><sub>π</sub> 中的每个顶点都存在一条路径。

<a id="b54"></a>

为了完成引理的证明，下面证明对任意顶点 <em>v</em> ∈ <em>V</em><sub>π</sub>，图 <em>G</em><sub>π</sub> 中从 <em>s</em> 到 <em>v</em> 的简单路径至多有一条。假设不然。也就是说，假设如[图 22.9](clrs-22-5.md#b47) 所示，<em>G</em><sub>π</sub> 中有两条简单路径从 <em>s</em> 通往某个顶点 <em>v</em>: <em>p</em><sub>1</sub> 可分解为 <em>s</em> ⇝ <em>u</em> ⇝ <em>x</em> → <em>z</em> ⇝ <em>v</em>，而 <em>p</em><sub>2</sub> 可分解为 <em>s</em> ⇝ <em>u</em> ⇝ <em>y</em> → <em>z</em> ⇝ <em>v</em>，其中 <em>x</em> ≠ <em>y</em>（但 <em>u</em> 可能就是 <em>s</em>，<em>z</em> 也可能就是 <em>v</em>）。然而这时 <em>z</em>.π = <em>x</em> 且 <em>z</em>.π = <em>y</em>，从而得到矛盾的结论 <em>x</em> = <em>y</em>。由此可知，<em>G</em><sub>π</sub> 中从 <em>s</em> 到 <em>v</em> 的简单路径唯一，因而 <em>G</em><sub>π</sub> 构成一棵以 <em>s</em> 为根的有根树。▪

<a id="b55"></a>

现在可以证明，如果经过一系列松弛操作，所有顶点都已被赋予其真实的最短路径权重，那么前驱子图 <em>G</em><sub>π</sub> 就是一棵最短路径树。

<a id="b56"></a>

> 引理 22.17（前驱子图性质）

<a id="b57"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个带权有向图，权重函数为 <em>w</em> : <em>E</em> → ℝ，源点为 <em>s</em> ∈ <em>V</em>，并假设 <em>G</em> 中不存在从 <em>s</em> 可达的负权环。那么，调用 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 后，对 <em>G</em> 的边执行任意一系列松弛操作，只要使得对所有 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)，所得的前驱子图 <em>G</em><sub>π</sub> 就是一棵以 <em>s</em> 为根的最短路径树。

<a id="b58"></a>

证明　我们必须证明 <em>G</em><sub>π</sub> 满足第 608 页给出的最短路径树的 3 条性质。要证明第一条性质，必须说明 <em>V</em><sub>π</sub> 就是从 <em>s</em> 可达的顶点的集合。根据定义，最短路径权重 δ(<em>s</em>, <em>v</em>) 有限当且仅当从 <em>s</em> 可达 <em>v</em>，因此从 <em>s</em> 可达的顶点恰好是 <em>d</em> 值有限的那些顶点。而对顶点 <em>v</em> ∈ <em>V</em> − {<em>s</em>}，<em>v</em>.<em>d</em> 被赋予有限值当且仅当 <em>v</em>.π ≠ NIL，因为这两个赋值都在 RELAX 中进行。因此，<em>V</em><sub>π</sub> 中的顶点恰好是从 <em>s</em> 可达的那些顶点。

<a id="b59"></a>

第二条性质，即 <em>G</em><sub>π</sub> 构成一棵以 <em>s</em> 为根的有根树，可由[引理 22.16](clrs-22-5.md#b35) 直接得出。

<a id="b60"></a>

因此，只需再证明最短路径树的最后一条性质：对每个顶点 <em>v</em> ∈ <em>V</em><sub>π</sub>，<em>G</em><sub>π</sub> 中的唯一简单路径 $s\overset{p}{\leadsto}v$ 是 <em>G</em> 中从 <em>s</em> 到 <em>v</em> 的一条最短路径。设 <em>p</em> = 〈<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>〉，其中 <em>v</em><sub>0</sub> = <em>s</em> 且 <em>v</em><sub><em>k</em></sub> = <em>v</em>。考虑路径 <em>p</em> 中的一条边 (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>)。由于该边属于 <em>G</em><sub>π</sub>，最后一次改变 <em>v</em><sub><em>i</em></sub>.<em>d</em> 的松弛操作一定是对这条边进行的。这次松弛之后，有 <em>v</em><sub><em>i</em></sub>.<em>d</em> = <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> + (<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>)。此后，可能又对进入 <em>v</em><sub><em>i</em>−1</sub> 的某条边进行了松弛，导致 <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> 进一步减小，但 <em>v</em><sub><em>i</em></sub>.<em>d</em> 没有改变。因此，有 <em>v</em><sub><em>i</em></sub>.<em>d</em> ≥ <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> + <em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>)。于是，对 <em>i</em> = 1, 2, … , <em>k</em>，既有 <em>v</em><sub><em>i</em></sub>.<em>d</em> = δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>)，又有 <em>v</em><sub><em>i</em></sub>.<em>d</em> ≥ <em>v</em><sub><em>i</em>−1</sub>.<em>d</em> + <em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>)，结合两式可得 <em>w</em>(<em>v</em><sub><em>i</em>−1</sub>, <em>v</em><sub><em>i</em></sub>) ≤ δ(<em>s</em>, <em>v</em><sub><em>i</em></sub>) − δ(<em>s</em>, <em>v</em><sub><em>i</em>−1</sub>)。将沿路径 <em>p</em> 的权重相加，得到

<a id="b61"></a>

$$
\begin{aligned}w(p)&=\sum_{i=1}^k w(v_{i-1},v_i)\\&\le\sum_{i=1}^k(\delta(s,v_i)-\delta(s,v_{i-1}))\\&=\delta(s,v_k)-\delta(s,v_0)&&\text{(因为求和时中间项相消)}\\&=\delta(s,v_k)&&\text{(因为 }\delta(s,v_0)=\delta(s,s)=0).\end{aligned}
$$

<a id="b62"></a>

因此有 <em>w</em>(<em>p</em>) ≤ δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>)。由于 δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>) 是从 <em>s</em> 到 <em>v</em><sub><em>k</em></sub> 的任意路径的权重的下界，可知 <em>w</em>(<em>p</em>) = δ(<em>s</em>, <em>v</em><sub><em>k</em></sub>)，且 <em>p</em> 是从 <em>s</em> 到 <em>v</em> = <em>v</em><sub><em>k</em></sub> 的一条最短路径。▪

<a id="b63"></a>

### 练习

<a id="b64"></a>

<strong>22.5-1</strong> 对第 609 页[图 22.2](clrs-22.md#b37) 中的有向图，给出除图中所示两棵最短路径树之外的另外两棵最短路径树。

<a id="b65"></a>

<strong>22.5-2</strong> 举出一个带权有向图 <em>G</em> = (<em>V</em>, <em>E</em>) 的例子，其权重函数为 <em>w</em> : <em>E</em> → ℝ，源点为 <em>s</em>，使得 <em>G</em> 满足以下性质：对每条边 (<em>u</em>, <em>v</em>) ∈ <em>E</em>，既存在一棵以 <em>s</em> 为根且包含 (<em>u</em>, <em>v</em>) 的最短路径树，也存在另一棵以 <em>s</em> 为根但不包含 (<em>u</em>, <em>v</em>) 的最短路径树。

[答案](clrs-sup-3-s-22-5-2.md#b0) · [手册](clrs-sup-2-s-22-5-2.md#b0)

<a id="b66"></a>

<strong>22.5-3</strong> 修改[引理 22.10](clrs-22-5.md#b3) 的证明，使其适用于最短路径权重为 ∞ 或 −∞ 的情形。

[答案](clrs-sup-3-s-22-5-3.md#b0) · [手册](clrs-sup-2-s-22-5-3.md#b0)

<a id="b67"></a>

<strong>22.5-4</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个源点为 <em>s</em> 的带权有向图，并用 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 初始化 <em>G</em>。证明若一系列松弛操作将 <em>s</em>.π 设为非 NIL 值，则 <em>G</em> 含有负权环。

[答案](clrs-sup-3-s-22-5-4.md#b0) · [手册](clrs-sup-2-s-22-5-4.md#b0)

<a id="b68"></a>

<strong>22.5-5</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个没有负权边的带权有向图，源点为 <em>s</em> ∈ <em>V</em>。假设当 <em>v</em> ∈ <em>V</em> − {<em>s</em>} 从 <em>s</em> 可达时，允许把 <em>v</em>.π 指定为从源点 <em>s</em> 到 <em>v</em> 的任意一条最短路径上 <em>v</em> 的前驱，否则将其设为 NIL。请给出一个这样的图 <em>G</em> 以及一种对 π 的赋值，使得 <em>G</em><sub>π</sub> 中出现环。（由[引理 22.16](clrs-22-5.md#b35) 可知，这种赋值不可能由一系列松弛操作产生。）

[答案](clrs-sup-3-s-22-5-5.md#b0) · [手册](clrs-sup-2-s-22-5-5.md#b0)

<a id="b69"></a>

<strong>22.5-6</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个权重函数为 <em>w</em> : <em>E</em> → ℝ 且没有负权环的带权有向图。设 <em>s</em> ∈ <em>V</em> 为源点，用 INITIALIZE-SINGLE-SOURCE(<em>G</em>, <em>s</em>) 初始化 <em>G</em>。用归纳法证明，对每个顶点 <em>v</em> ∈ <em>V</em><sub>π</sub>，<em>G</em><sub>π</sub> 中都存在一条从 <em>s</em> 到 <em>v</em> 的路径，并且任何一系列松弛操作都保持这一性质不变。

[答案](clrs-sup-3-s-22-5-6.md#b0) · [手册](clrs-sup-2-s-22-5-6.md#b0)

<a id="b70"></a>

<strong>22.5-7</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个没有负权环的带权有向图。设 <em>s</em> ∈ <em>V</em> 为源点，用 INITIALIZESINGLE-SOURCE(<em>G</em>, <em>s</em>) 初始化 <em>G</em>。证明存在一个由 |<em>V</em>| − 1 次松弛操作组成的序列，使得对所有 <em>v</em> ∈ <em>V</em> 都有 <em>v</em>.<em>d</em> = δ(<em>s</em>, <em>v</em>)。

[答案](clrs-sup-3-s-22-5-7.md#b0) · [手册](clrs-sup-2-s-22-5-7.md#b0)

<a id="b71"></a>

<strong>22.5-8</strong> 设 <em>G</em> 是任意一个带权有向图，其中存在从源点 s 可达的负权环。说明如何构造一个对 <em>G</em> 中的边进行松弛的无穷序列，使每次松弛都会改变某个最短路径估计值。

[答案](clrs-sup-3-s-22-5-8.md#b0) · [手册](clrs-sup-2-s-22-5-8.md#b0)
