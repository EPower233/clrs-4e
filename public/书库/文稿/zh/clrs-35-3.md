# 35.3 集合覆盖问题

原版第 1438–1442 页 · [English](../en/clrs-35-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-35-4.md#b0) · [手册](clrs-sup-2-l-35-4.md#b0)

参校 · 中文第 3 版 · 35.3 集合覆盖问题 · 第 672 页

<a id="b0"></a>

集合覆盖问题是一个优化问题，可以为许多需要分配资源的问题建模。它对应的判定问题推广了 NP 完全的顶点覆盖问题，因此也是 NP 难的。不过，为顶点覆盖问题设计的近似算法在这里并不适用。本节将研究一种简单的贪心启发式策略，其近似比为对数级。也就是说，随着实例规模增大，近似解的规模与最优解的规模之比可能会增大。不过，由于对数函数增长得相当缓慢，这个近似算法仍有可能给出有用的结果。

<a id="b1"></a>

集合覆盖问题的一个实例 (<em>X</em>, <em>ℱ</em>) 由有限集合 <em>X</em> 和 <em>X</em> 的一个子集族 <em>ℱ</em> 组成，要求 <em>X</em> 中的每个元素至少属于 <em>ℱ</em> 中的一个子集，即

<a id="b2"></a>

$$
X=\bigcup_{S\in\mathcal F}S.
$$

<a id="b3"></a>

若下式成立，就称子族 𝒞 ⊆ <em>ℱ</em> 覆盖元素集合 <em>U</em>：

<a id="b4"></a>

$$
U\subseteq\bigcup_{S\in\mathcal C}S.
$$

<a id="b5"></a>

问题是要找出一个规模最小的子族 𝒞 ⊆ <em>ℱ</em>，使其成员覆盖整个 <em>X</em>，即

<a id="b6"></a>

$$
X=\bigcup_{S\in\mathcal C}S.
$$

<a id="b7"></a>

[图 35.3](clrs-35-3.md#b11) 说明了集合覆盖问题。𝒞 的规模是其中所含集合的个数，而非这些集合中单个元素的数目，因为任何覆盖 <em>X</em> 的子族 𝒞 都必须包含全部 |<em>X</em>| 个元素。在[图 35.3](clrs-35-3.md#b11) 中，最小集合覆盖的规模为 3。

<a id="b8"></a>

集合覆盖问题是许多常见组合问题的抽象。举个简单的例子，假设 <em>X</em> 表示解决某个问题所需的一组技能，并且有一批人可以参与解决这个问题。你希望组建一个人数尽可能少的委员会，使得对 <em>X</em> 中的每一项必备技能，委员会中至少有一名成员掌握这项技能。集合覆盖问题的判定版本问的是，是否存在规模至多为 <em>k</em> 的覆盖，其中 <em>k</em> 是问题实例中额外指定的一个参数。[练习 35.3-2](clrs-35-3.md#b33) 要求你证明，该问题的判定版本是 NP 完全问题。

<a id="b9"></a>

### 贪心近似算法

<a id="b10"></a>

过程 [GREEDY-SET-COVER](clrs-35-3.md#b13) 采用的贪心方法是，在每个阶段选取集合 <em>S</em>，使其覆盖的尚未被覆盖的元素尽可能多。在[图 35.3](clrs-35-3.md#b11) 的例子中，GREEDY-SET-COVER 依次把集合 <em>S</em><sub>1</sub>, <em>S</em><sub>4</sub> 和 <em>S</em><sub>5</sub> 加入 𝒞，最后再加入 <em>S</em><sub>3</sub> 或 <em>S</em><sub>6</sub>。

<a id="b11"></a>

![图 35.3  集合覆盖](../../assets/art4/i20361-zh.svg)

<a id="b12"></a>

<strong>[图 35.3](clrs-35-3.md#b11)</strong> 集合覆盖问题的一个实例 (<em>X</em>, <em>ℱ</em>)，其中 <em>X</em> 由 12 个浅棕色的点组成，<em>ℱ</em> = {<em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, <em>S</em><sub>3</sub>, <em>S</em><sub>4</sub>, <em>S</em><sub>5</sub>, <em>S</em><sub>6</sub>}。每个集合 <em>S</em><sub><em>i</em></sub> ∈ <em>ℱ</em> 都用蓝色线条勾出轮廓。一个规模最小的集合覆盖为 𝒞 = {<em>S</em><sub>3</sub>, <em>S</em><sub>4</sub>, <em>S</em><sub>5</sub>}，规模为 3。贪心算法依次选择集合 <em>S</em><sub>1</sub>, <em>S</em><sub>4</sub>, <em>S</em><sub>5</sub> 和 <em>S</em><sub>3</sub>，或者依次选择集合 <em>S</em><sub>1</sub>, <em>S</em><sub>4</sub>, <em>S</em><sub>5</sub> 和 <em>S</em><sub>6</sub>，产生一个规模为 4 的覆盖。

> 校注　图 35.3 的原图注在 S₆ 之后又列了一遍 S₄ 和 S₅。图中共有六个集合，这里按图只列 S₁ 至 S₆ 各一次。

<a id="b13"></a>

```
GREEDY-SET-COVER (X, ℱ)
1  U₀ = X
2  𝒞 = Ø
3  i = 0
4  while U_{i} ≠ Ø
5      select S ∈ ℱ that maximizes |S ∩ U_{i}|
6      U_{i+1} = U_{i} − S
7      𝒞 = 𝒞 ∪ {S}
8      i = i + 1
9  return 𝒞
```

<a id="b14"></a>

贪心算法的工作方式如下。每次迭代开始时，<em>U</em><sub><em>i</em></sub> 是 <em>X</em> 的一个子集，由剩下的尚未被覆盖的元素组成。初始子集 <em>U</em><sub>0</sub> 包含 <em>X</em> 中的所有元素。集合 𝒞 存放正在构造的子族。第 5 行做出贪心选择，选取一个子集 <em>S</em>，使其覆盖尽可能多的尚未被覆盖的元素（如有并列则任取其一）。选定 <em>S</em> 后，第 6 行更新剩余未覆盖元素的集合，记为 <em>U</em><sub><em>i</em>+1</sub>，第 7 行将 <em>S</em> 放入 𝒞。算法终止时，𝒞 是 <em>ℱ</em> 中覆盖 <em>X</em> 的一个子族。

<a id="b15"></a>

### 分析

<a id="b16"></a>

现在来证明贪心算法返回的集合覆盖不会比最优集合覆盖大太多。

<a id="b17"></a>

> 定理 35.4

<a id="b18"></a>

在集合 <em>X</em> 和子集族 <em>ℱ</em> 上运行的过程 GREEDY-SET-COVER 是一个多项式时间 <em>O</em>(lg <em>X</em>) 近似算法。

<a id="b19"></a>

证明　先来说明算法的运行时间是 |<em>X</em>| 和 |<em>ℱ</em>| 的多项式。第 4～7 行循环的迭代次数上界为 min {|<em>X</em>|, |<em>ℱ</em>|} = <em>O</em>(|<em>X</em>| + |<em>ℱ</em>|)。循环体可以实现为在 <em>O</em>(|<em>X</em>|·|<em>ℱ</em>|) 时间内运行。因此，算法的运行时间为 <em>O</em>(|<em>X</em>|·|<em>ℱ</em>|·(|<em>X</em>|+|<em>ℱ</em>|))，是输入规模的多项式。（[练习 35.3-3](clrs-35-3.md#b34) 要求给出一个线性时间算法。）

<a id="b20"></a>

为了证明近似界，设 𝒞<sup>\*</sup> 是原实例 (<em>X</em>, <em>ℱ</em>) 的一个最优集合覆盖，并令 <em>k</em> = |𝒞<sup>\*</sup>|。由于对算法构造的 <em>X</em> 的每个子集 <em>U</em><sub><em>i</em></sub> 而言，𝒞<sup>\*</sup> 也都是它的一个集合覆盖，因此我们知道，算法构造的任意子集 <em>U</em><sub><em>i</em></sub> 都可以用 <em>k</em> 个集合覆盖。所以，若 (<em>U</em><sub><em>i</em></sub>, <em>ℱ</em>) 是集合覆盖问题的一个实例，其最优集合覆盖的规模至多为 <em>k</em>。

<a id="b21"></a>

若实例 (<em>U</em><sub><em>i</em></sub>, <em>ℱ</em>) 的最优集合覆盖的规模至多为 <em>k</em>，则 𝒞 中至少有一个集合能新覆盖至少 |<em>U</em><sub><em>i</em></sub>|/<em>k</em> 个元素。因此，GREEDY-SET-COVER 的第 5 行选择所含未覆盖元素数目最多的集合时，所选集合必定能新覆盖至少 |<em>U</em><sub><em>i</em></sub>|/<em>k</em> 个元素。构造 <em>U</em><sub><em>i</em>+1</sub> 时去掉这些元素，得到

<a id="b22"></a>

$$
|U_{i+1}| \le |U_{i}| - \frac{|U_{i}|}{k}
$$



$$
= |U_{i}| \left(1 - \frac{1}{k}\right).\tag{35.8}
$$

<a id="b23"></a>

反复应用不等式 (35.8)，可得

<a id="b24"></a>

$$
\begin{aligned}|U_{0}| &= |X|,\allowbreak\\|U_{1}| &\le |U_{0}| \left(1 - \frac{1}{k}\right),\\|U_{2}| &\le |U_{1}| \left(1 - \frac{1}{k}\right) = |U| \left(1 - \frac{1}{k}\right)^{2},\end{aligned}
$$

<a id="b25"></a>

一般地，有

<a id="b26"></a>

$$
|U_{i}| \le |U_{0}| \left(1 - \frac{1}{k}\right)^{i} = |X| \left(1 - \frac{1}{k}\right)^{i}.\tag{35.9}
$$

<a id="b27"></a>

当 <em>U</em><sub><em>i</em></sub> = ∅ 时算法停止，此时有 |<em>U</em><sub><em>i</em></sub>| &lt; 1。因此，算法迭代次数的一个上界就是使 |<em>U</em><sub><em>i</em></sub>| &lt; 1 成立的 <em>i</em> 的最小值。

<a id="b28"></a>

由于对所有实数 <em>x</em> 都有 1 + <em>x</em> ≤ <em>e</em><sup><em>x</em></sup>（见第 66 页的不等式 (3.14)），令 <em>x</em> = −1/<em>k</em>，便有 1 − 1/<em>k</em> ≤ <em>e</em><sup>−1/<em>k</em></sup>，从而 (1 − 1/<em>k</em>)<sup><em>k</em></sup> ≤ (<em>e</em><sup>−1/<em>k</em></sup>)<sup><em>k</em></sup> = 1/<em>e</em>。将迭代次数 <em>i</em> 写作 <em>ck</em>，其中 <em>c</em> 是某个非负整数。我们希望找到使下式成立的 <em>c</em>：

<a id="b29"></a>

$$
|X| \left(1 - \frac{1}{k}\right)^{ck} \le |X| e^{-c} < 1.\tag{35.10}
$$

<a id="b30"></a>

两边同乘 <em>e</em><sup><em>c</em></sup>，再同时取自然对数，得 <em>c</em> ≥ ln |<em>X</em>|，所以 <em>c</em> 可取任意不小于 ln |<em>X</em>| 的整数。我们选取 <em>c</em> = ⌈ln |<em>X</em>|⌉。由于 <em>i</em> = <em>ck</em> 是迭代次数的上界，迭代次数等于 𝒞 的规模，并且 <em>k</em> = |𝒞<sup>\*</sup>|，因此有 |𝒞| ≤ <em>i</em> = <em>ck</em> = <em>c</em> |𝒞<sup>\*</sup>| = |𝒞<sup>\*</sup>| ⌈ln |<em>X</em>|⌉，定理得证。▪

<a id="b31"></a>

### 练习

<a id="b32"></a>

<strong>35.3-1</strong> 将下列每个单词看成一个字母集合：{`arid`, `dash`, `drain`, `heard`, `lost`, `nose`, `shun`, `slate`, `snare`, `thread`}。若遇到并列就优先选择按字典序排在最前面的单词，指出 GREEDY-SET-COVER 将产生哪个集合覆盖。

[答案](clrs-sup-3-s-35-3-1.md#b0) · [手册](clrs-sup-2-s-35-3-1.md#b0)

<a id="b33"></a>

<strong>35.3-2</strong> 将顶点覆盖问题归约到集合覆盖问题的判定版本，以此证明后者是 NP 完全问题。

[答案](clrs-sup-3-s-35-3-2.md#b0) · [手册](clrs-sup-2-s-35-3-2.md#b0)

<a id="b34"></a>

<strong>35.3-3</strong> 说明如何实现 GREEDY-SET-COVER，使其运行时间为 <em>O</em>(Σ<sub><em>S</em>∈<em>ℱ</em></sub> |<em>S</em>|)。

<a id="b35"></a>

<strong>35.3-4</strong> [定理 35.4](clrs-35-3.md#b17) 的证明指出，当 GREEDY-SET-COVER 在实例 (<em>X</em>, <em>ℱ</em>) 上运行并返回子族 𝒞 时，有 |𝒞| ≤ |𝒞<sup>\*</sup>| ⌈ln <em>X</em>⌉。说明以下较弱的界显然成立：

[答案](clrs-sup-3-s-35-3-4.md#b0) · [手册](clrs-sup-2-s-35-3-4.md#b0)

<a id="b36"></a>

$$
|\mathcal C|\le|\mathcal C^*|\max\{|S|:S\in\mathcal F\}\,.
$$

<a id="b37"></a>

<strong>35.3-5</strong> 根据第 5 行处理并列情况的方式不同，GREEDY-SET-COVER 可以返回多个不同的解。给出一个过程 BAD-SET-COVER-INSTANCE(<em>n</em>)，使它返回集合覆盖问题的一个含 <em>n</em> 个元素的实例。对于这个实例，随着第 5 行处理并列情况的方式不同，GREEDY-SET-COVER 能够返回的不同解的数目相对于 <em>n</em> 呈指数增长。
