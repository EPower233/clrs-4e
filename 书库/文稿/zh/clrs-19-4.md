# ★ 19.4 结合路径压缩的按秩合并分析

原版第 697–709 页 · [English](../en/clrs-19-4.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 21.4 带路径压缩的按秩合并的分析 · 第 345 页

<a id="b0"></a>

如[第 19.3 节](clrs-19-3.md)所述，将按秩合并与路径压缩两种启发式策略结合起来，对 <em>n</em> 个元素执行 <em>m</em> 次不相交集合操作的运行时间为 <em>O</em>(<em>m α</em>(<em>n</em>))。本节先研究函数 <em>α</em>，看看它的增长究竟有多慢，再用摊还分析中的势能法分析运行时间。

<a id="b1"></a>

### 增长极快的函数及其增长极慢的反函数

<a id="b2"></a>

对整数 <em>j</em>, <em>k</em> ≥ 0，定义函数 <em>A</em><sub><em>k</em></sub>(<em>j</em>) 如下：

<a id="b3"></a>

$$
A_k(j)=\begin{cases}j+1&\text{若 }k=0\,,\\A_{k-1}^{(j+1)}(j)&\text{若 }k\ge1\,,\end{cases}\tag{19.1}
$$

<a id="b4"></a>

其中，表达式 A<sub>k−1</sub><sup>(j+1)</sup>(j) 使用了第 68 页式 (3.30) 定义的函数迭代记号。具体来说，由式 (3.30) 得 A<sub>k−1</sub><sup>(0)</sup>(j) = j，且对 <em>i</em> ≥ 1 有 A<sub>k−1</sub><sup>(i)</sup>(j) = A<sub>k−1</sub>(A<sub>k−1</sub><sup>(i−1)</sup>(j))。我们称参数 <em>k</em> 为函数 <em>A</em> 的层级。

<a id="b5"></a>

函数 <em>A</em><sub><em>k</em></sub>(<em>j</em>) 随 <em>j</em> 和 <em>k</em> 的增大都严格递增。为了看清这个函数的增长究竟有多快，先求出 <em>A</em><sub>1</sub>(<em>j</em>) 和 <em>A</em><sub>2</sub>(<em>j</em>) 的闭式表达式。

<a id="b6"></a>

> 引理 19.2

<a id="b7"></a>

对任意整数 <em>j</em> ≥ 1，有 <em>A</em><sub>1</sub>(<em>j</em>) = 2<em>j</em> + 1。

<a id="b8"></a>

证明 先对 <em>i</em> 用归纳法证明 A<sub>0</sub><sup>(i)</sup>(j) = j + i。在基本情形下，A<sub>0</sub><sup>(0)</sup>(j) = j = j + 0。在归纳步骤中，假设 A<sub>0</sub><sup>(i−1)</sup>(j) = j + (i − 1)。那么 A<sub>0</sub><sup>(i)</sup>(j) = A<sub>0</sub>(A<sub>0</sub><sup>(i−1)</sup>(j)) = (j + (i − 1)) + 1 = j + i。最后，注意到 A<sub>1</sub>(j) = A<sub>0</sub><sup>(j+1)</sup>(j) = j + (j + 1) = 2j + 1。▪

<a id="b9"></a>

> 引理 19.3

<a id="b10"></a>

对任意整数 <em>j</em> ≥ 1，有 <em>A</em><sub>2</sub> (<em>j</em>) = 2<sup><em>j</em>+1</sup>(<em>j</em> + 1) − 1。

<a id="b11"></a>

证明 先对 <em>i</em> 用归纳法证明 A<sub>1</sub><sup>(i)</sup>(j) = 2<sup>i</sup>(j + 1) − 1。在基本情形下，有 A<sub>1</sub><sup>(0)</sup>(j) = j = 2<sup>0</sup>(j + 1) − 1。在归纳步骤中，假设 A<sub>0</sub><sup>(i−1)</sup>(j) = j + (i − 1)。那么

> 校注　原页的归纳假设沿用了 A₀ 的迭代式。这里要证明 A₁ 的迭代式，根据下一行的代入，归纳假设应为 A₁⁽ⁱ⁻¹⁾(j) = 2^(i−1) · (j + 1) − 1。

<a id="b12"></a>

<math><msubsup><mi>A</mi><mn>1</mn><mrow><mo>(</mo><mi>i</mi><mo>)</mo></mrow></msubsup><mrow><mo>(</mo><mi>j</mi><mo>)</mo></mrow></math> <math><mo>=</mo><msub><mi>A</mi><mn>1</mn></msub><mrow><mo>(</mo><msubsup><mi>A</mi><mn>1</mn><mrow><mo>(</mo><mi>i</mi><mo>−</mo><mn>1</mn><mo>)</mo></mrow></msubsup><mrow><mo>(</mo><mi>j</mi><mo>)</mo></mrow><mo>)</mo></mrow></math> <math><mo>=</mo><msub><mi>A</mi><mn>1</mn></msub><mrow><mo>(</mo><msup><mn>2</mn><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msup><mrow><mo>(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mo>−</mo><mn>1</mn><mo>)</mo></mrow></math> <math><mo>=</mo><mn>2</mn><mo>·</mo><mrow><mo>(</mo><msup><mn>2</mn><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msup><mrow><mo>(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mo>+</mo><mn>1</mn></math> <math><mo>=</mo><msup><mn>2</mn><mrow><mi>i</mi></mrow></msup><mrow><mo>(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mo>−</mo><mn>2</mn><mo>+</mo><mn>1</mn></math> <math><mo>=</mo><msup><mn>2</mn><mrow><mi>i</mi></mrow></msup><mrow><mo>(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mo>−</mo><mn>1</mn><mo>.</mo></math>

<a id="b13"></a>

最后，注意到 A<sub>2</sub>(j) = A<sub>1</sub><sup>(j+1)</sup>(j) = 2<sup>j+1</sup>(j + 1) − 1。

<a id="b14"></a>

现在只需考察层级 <em>k</em> = 0, 1, 2, 3, 4 时 <em>A</em><sub><em>k</em></sub>(1) 的值，就能看出 <em>A</em><sub><em>k</em></sub>(<em>j</em>) 增长得有多快。根据 <em>A</em><sub>0</sub>(<em>j</em>) 的定义和以上引理，有 <em>A</em><sub>0</sub>(1) = 1 + 1 = 2, <em>A</em><sub>1</sub>(1) = 2 <em>·</em> 1 + 1 = 3，以及 <em>A</em><sub>2</sub>(1) = 2<sup>1+1</sup> · (1 + 1) − 1 = 7。还有

<a id="b15"></a>

<em>A</em><sub>3</sub>(1) = A<sub>2</sub><sup>(2)</sup>(1)

<a id="b16"></a>

= <em>A</em><sub>2</sub>(<em>A</em><sub>2</sub>(1))<br>= <em>A</em><sub>2</sub>(7)<br>= 2<sup>8</sup> · 8 − 1<br>= 2<sup>11</sup> − 1<br>= 2047

<a id="b17"></a>

以及

<a id="b18"></a>

<em>A</em><sub>4</sub>(1) = A<sub>3</sub><sup>(2)</sup>(1)

<a id="b19"></a>

= <em>A</em><sub>3</sub>(<em>A</em><sub>3</sub>(1)) = <em>A</em><sub>3</sub>(2047) = A<sub>2</sub><sup>(2048)</sup>(2047) ≫<em>A</em><sub>2</sub>(2047) = 2<sup>2048</sup> · 2048 − 1 = 2<sup>2059</sup> − 1 &gt; 2<sup>2056</sup> = (2<sup>4</sup>)<sup>514</sup> = 16<sup>514</sup> ≫10<sup>80</sup>,

<a id="b20"></a>

后一个量是可观测宇宙中原子总数的估计值。（符号“≫”表示“远大于”关系。）

<a id="b21"></a>

对整数 <em>n</em> ≥ 0，我们将函数 <em>A</em><sub><em>k</em></sub>(<em>n</em>) 的反函数定义为

<a id="b22"></a>

α(n) = min {k : A<sub>k</sub>(1) ≥ n}.  (19.2)

<a id="b23"></a>

换言之，<em>α</em>(<em>n</em>) 是使 <em>A</em><sub><em>k</em></sub>(1) 至少为 <em>n</em> 的最低层级 <em>k</em>。从上面列出的 <em>A</em><sub><em>k</em></sub>(1) 的值可以看出，

<a id="b24"></a>

$$
\alpha(n)=\begin{cases}0&\text{当 }0\le n\le2\,,\\1&\text{当 }n=3\,,\\2&\text{当 }4\le n\le7\,,\\3&\text{当 }8\le n\le2047\,,\\4&\text{当 }2048\le n\le A_4(1)\,.\end{cases}
$$

<a id="b25"></a>

只有当 <em>n</em> 大到连“天文数字”都不足以形容时（大于 <em>A</em><sub>4</sub>(1) 这个极其庞大的数），才有 <em>α</em>(<em>n</em>) &gt; 4。因此，在一切实际用途中都有 <em>α</em>(<em>n</em>) ≤ 4。

<a id="b26"></a>

### 秩的性质

<a id="b27"></a>

在本节余下部分，我们将证明采用按秩合并和路径压缩的不相交集合操作的运行时间界为 <em>O</em>(<em>mα</em>(<em>n</em>))。为证明这一界，先证明秩的几个简单性质。

<a id="b28"></a>

> 引理 19.4

<a id="b29"></a>

对所有结点 <em>x</em>，都有 <em>x</em>.<em>rank</em> ≤ <em>x</em>.<em>p</em>.<em>rank</em>。当 <em>x</em> ≠ <em>x</em>.<em>p</em>（即 <em>x</em> 不是根）时，严格不等式成立。<em>x</em>.<em>rank</em> 的初值为 0，此后只可能增大或保持不变，直到 <em>x</em> ≠ <em>x</em>.<em>p</em>，此后 <em>x</em>.<em>rank</em> 不再改变。<em>x</em>.<em>p</em>.<em>rank</em> 的值随时间单调不减。

<a id="b30"></a>

证明　利用 [MAKE-SET](clrs-19-3.md#b14)、[UNION](clrs-19-3.md#b15) 和 [FIND-SET](clrs-19-3.md#b17) 的实现，对操作次数作简单的归纳即可证明，留作[练习 19.4-1](clrs-19-4.md#b119)。▪

<a id="b31"></a>

> 推论 19.5

<a id="b32"></a>

在从任意结点向上到根的简单路径上，各结点的秩严格递增。▪

<a id="b33"></a>

> 引理 19.6

<a id="b34"></a>

每个结点的秩至多为 <em>n</em> − 1。

<a id="b35"></a>

证明　每个结点的秩从 0 开始，只有执行 LINK 操作时才可能增大。由于 UNION 操作至多执行 <em>n</em> − 1 次，LINK 操作也至多执行 <em>n</em> − 1 次。每次 LINK 操作要么保持所有秩不变，要么将某个结点的秩加 1，因此所有秩都至多为 <em>n</em> − 1。▪

<a id="b36"></a>

[引理 19.6](clrs-19-4.md#b33) 给出的秩的界较弱。事实上，每个结点的秩至多为 ⌊lg <em>n</em>⌋（见[练习 19.4-2](clrs-19-4.md#b120)）。不过，就我们的目的而言，[引理 19.6](clrs-19-4.md#b33) 给出的较宽松的界已经足够了。

<a id="b37"></a>

### 证明时间界

<a id="b38"></a>

为了证明 <em>O</em>(<em>mα</em>(<em>n</em>)) 的时间界，我们将使用[第 16.3 节](clrs-16-3.md)介绍的摊还分析的势能法。进行摊还分析时，假设调用的是 LINK 操作而非 UNION 操作会更方便。也就是说，由于 LINK 过程的参数是指向两个根的指针，我们就把相应的 FIND-SET 操作看作是单独执行的。下面的引理表明，即使计入调用 UNION 所引起的额外 FIND-SET 操作，渐近运行时间也不变。

<a id="b39"></a>

> 引理 19.7

<a id="b40"></a>

假设将每次 UNION 操作替换为两次 FIND-SET 操作和紧随其后的一次 LINK 操作，从而将一个由 <em>m</em>′ 次 MAKE-SET、UNION 和 FIND-SET 操作组成的序列 <em>S</em>′ 转换为一个由 <em>m</em> 次 MAKE-SET、LINK 和 FIND-SET 操作组成的序列 <em>S</em>。那么，如果序列 <em>S</em> 的运行时间为 <em>O</em>(<em>mα</em>(<em>n</em>))，序列 <em>S</em>′ 的运行时间就为 <em>O</em>(<em>m</em>′ <em>α</em>(<em>n</em>))。

<a id="b41"></a>

证明　由于序列 <em>S</em>′ 中的每次 UNION 操作都转换为 <em>S</em> 中的三次操作，因此 <em>m</em>′ ≤ <em>m</em> ≤ 3<em>m</em>′，从而 <em>m</em> = Θ(<em>m</em>′)。于是，由转换后序列 <em>S</em> 的时间界 <em>O</em>(<em>m α</em>(<em>n</em>)) 可得原序列 <em>S</em>′ 的时间界 <em>O</em>(<em>m</em>′ <em>α</em>(<em>n</em>))。▪

<a id="b42"></a>

从现在起，假设原先由 <em>m</em>′ 次 MAKE-SET、UNION 和 FIND-SET 操作组成的序列已经转换为由 <em>m</em> 次 MAKE-SET、LINK 和 FIND-SET 操作组成的序列。下面先证明转换后的序列具有 <em>O</em>(<em>m α</em>(<em>n</em>)) 的时间界，再利用[引理 19.7](clrs-19-4.md#b39) 证明由 <em>m</em>′ 次操作组成的原序列的运行时间为 <em>O</em>(<em>m</em>′ <em>α</em>(<em>n</em>))。

<a id="b43"></a>

### 势函数

<a id="b44"></a>

我们使用的势函数在执行 <em>q</em> 次操作后，为不相交集合森林中的每个结点 <em>x</em> 赋予势能 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>)。要得到 <em>q</em> 次操作后整个森林的势能 Φ<sub><em>q</em></sub>，只需将各个结点的势能相加，即 Φ<sub>q</sub> = ∑<sub>x</sub> ϕ<sub>q</sub>(x)。由于第一次操作前森林为空，求和是在空集上进行的，因此 Φ<sub>0</sub> = 0。势能 Φ<sub><em>q</em></sub> 永远不会为负。

<a id="b45"></a>

<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) 的值取决于第 <em>q</em> 次操作后 <em>x</em> 是否为某棵树的根。如果它是根，或者 <em>x</em>.<em>rank</em> = 0，那么 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>。

<a id="b46"></a>

现在假设第 <em>q</em> 次操作后，<em>x</em> 不是根，且 <em>x</em>.<em>rank</em> ≥ 1。在定义 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) 之前，需要先在 <em>x</em> 上定义两个辅助函数。首先定义

<a id="b47"></a>

level(x) = max {k : x.p.rank ≥ A<sub>k</sub>(x.rank)}.  (19.3)

<a id="b48"></a>

也就是说，level(<em>x</em>) 是使以下条件成立的最大层级 <em>k</em>，即将 <em>A</em><sub><em>k</em></sub> 作用于 <em>x</em> 的秩，所得的值不大于 <em>x</em> 的父结点的秩。

<a id="b49"></a>

我们断言

<a id="b50"></a>

0 ≤ level(x) &lt; α(n),  (19.4)

<a id="b51"></a>

理由如下。我们有

<a id="b52"></a>

<em>x</em>.<em>p</em>.<em>rank</em> ≥ <em>x</em>.<em>rank</em> + 1（根据[引理 19.4](clrs-19-4.md#b28)，因为 <em>x</em> 不是根）<br> = <em>A</em><sub>0</sub>(<em>x</em>.<em>rank</em>)（根据 <em>A</em><sub>0</sub>(<em>j</em>) 的定义 (19.1)），

<a id="b53"></a>

由此得到 level(<em>x</em>) ≥ 0，且有

<a id="b54"></a>

<em>A</em><sub><em>α</em>(<em>n</em>)</sub>(<em>x</em>.<em>rank</em>) ≥ <em>A</em><sub><em>α</em>(<em>n</em>)</sub>(1)（因为 <em>A</em><sub><em>k</em></sub>(<em>j</em>) 严格递增）<br> ≥ <em>n</em>（根据 <em>α</em>(<em>n</em>) 的定义 (19.2)）<br> &gt; <em>x</em>.<em>p</em>.<em>rank</em>（根据[引理 19.6](clrs-19-4.md#b33)），

<a id="b55"></a>

由此得到 level(<em>x</em>) &lt; <em>α</em>(<em>n</em>)。

<a id="b56"></a>

对于给定的非根结点 <em>x</em>，level(<em>x</em>) 的值随时间单调递增。为什么呢？由于 <em>x</em> 不是根，它的秩不会改变。<em>x</em>.<em>p</em> 的秩随时间单调递增，因为如果 <em>x</em>.<em>p</em> 不是根，它的秩就不会改变，而如果 <em>x</em>.<em>p</em> 是根，它的秩就绝不会减小。因此，<em>x</em>.<em>rank</em> 与 <em>x</em>.<em>p</em>.<em>rank</em> 之间的差距随时间单调增大。于是，要使 <em>A</em><sub><em>k</em></sub>(<em>x</em>.<em>rank</em>) 超过 <em>x</em>.<em>p</em>.<em>rank</em>，所需的 <em>k</em> 值也随时间单调递增。

<a id="b57"></a>

当 <em>x</em>.<em>rank</em> ≥ 1 时，定义第二个辅助函数 iter(<em>x</em>) = max

<a id="b58"></a>

<math displaystyle="true"><mi mathvariant="normal">iter</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mi mathvariant="normal">max</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>i</mi><mo>:</mo></math> <math displaystyle="true"><mi>x</mi><mo lspace="0" rspace="0">.</mo><mi>p</mi><mo lspace="0" rspace="0">.</mo><mi>𝑟𝑎𝑛𝑘</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≥</mo><msubsup><mi>A</mi><mrow><mi mathvariant="normal">level</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>i</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>x</mi><mo lspace="0" rspace="0">.</mo><mi>𝑟𝑎𝑛𝑘</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">}</mo><mo lspace="0" rspace="0">.</mo></math>(19.5)

<a id="b59"></a>

也就是说，从 <em>x</em> 的秩开始反复应用 <em>A</em><sub>level(<em>x</em>)</sub>，在结果不超过 <em>x</em> 的父结点的秩的前提下，最多能迭代的次数就是 iter(<em>x</em>)。

<a id="b60"></a>

我们断言，当 <em>x</em>.<em>rank</em> ≥ 1 时，有

<a id="b61"></a>

1 ≤ iter(x) ≤ x.rank,  (19.6)

<a id="b62"></a>

理由如下。我们有

<a id="b63"></a>

<em>x</em>.<em>p</em>.<em>rank</em> ≥ <em>A</em><sub>level(<em>x</em>)</sub>(<em>x</em>.<em>rank</em>)（由 level(<em>x</em>) 的定义 (19.3)）= A<sub>level(x)</sub><sup>(1)</sup>(x.rank)（由函数迭代的定义 (3.30)），

<a id="b64"></a>

由此得到 iter(<em>x</em>) ≥ 1。还有

<a id="b65"></a>

A<sub>level(x)</sub><sup>(x.rank+1)</sup>(x.rank) = <em>A</em><sub>level(<em>x</em>)+1</sub>(<em>x</em>.<em>rank</em>)（由 <em>A</em><sub><em>k</em></sub>(<em>j</em>) 的定义 (19.1)）

<a id="b66"></a>

&gt; <em>x</em>.<em>p</em>.<em>rank</em>（根据 level(<em>x</em>) 的定义 (19.3)），

<a id="b67"></a>

由此得到 iter(<em>x</em>) ≤ <em>x</em>.<em>rank</em>。注意，由于 <em>x</em>.<em>p</em>.<em>rank</em> 随时间单调递增，要使 iter(<em>x</em>) 减小，level(<em>x</em>) 就必须增大。只要 level(<em>x</em>) 保持不变，iter(<em>x</em>) 就只能增大或保持不变。

<a id="b68"></a>

有了这两个辅助函数，就可以定义结点 <em>x</em> 在执行 <em>q</em> 次操作后的势能了。

<a id="b69"></a>

$$
\phi_q(x)=\left\{\begin{aligned}&\alpha(n)\cdot x.\mathit{rank}&&\text{若 }x\text{ 是根或 }x.\mathit{rank}=0\,,\\&(\alpha(n)-\mathrm{level}(x))\cdot x.\mathit{rank}-\mathrm{iter}(x)\\&&&\text{若 }x\text{ 不是根且 }x.\mathit{rank}\ge1\,.\end{aligned}\right.\tag{19.7}
$$

<a id="b70"></a>

接下来研究结点势能的一些有用性质。

<a id="b71"></a>

> 引理 19.8

<a id="b72"></a>

对每个结点 <em>x</em> 和所有操作次数 <em>q</em>，都有

<a id="b73"></a>

0 ≤ <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>.

<a id="b74"></a>

证明　如果 <em>x</em> 是根或者 <em>x</em>.<em>rank</em> = 0，那么根据定义，<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>。现在假设 <em>x</em> 不是根，且 <em>x</em>.<em>rank</em> ≥ 1。令 level(<em>x</em>) 和 iter(<em>x</em>) 取最大值，就能得到 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) 的一个下界。由界 (19.4) 和 (19.6) 可得 <em>α</em>(<em>n</em>) − level(<em>x</em>) ≥ 1 和 iter(<em>x</em>) ≤ <em>x</em>.<em>rank</em>。因此有

<a id="b75"></a>

<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = (<em>α</em>(<em>n</em>) − level(<em>x</em>)) · <em>x</em>.<em>rank</em> − iter(<em>x</em>) <br> ≥ <em>x</em>.<em>rank</em> − <em>x</em>.<em>rank</em> <br> = 0。

<a id="b76"></a>

同理，令 level(<em>x</em>) 和 iter(<em>x</em>) 取最小值，就能得到 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) 的一个上界。由界 (19.4) 可得 level(<em>x</em>) ≥ 0，由界 (19.6) 可得 iter(<em>x</em>) ≥ 1。因此有

<a id="b77"></a>

<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ (<em>α</em>(<em>n</em>) − 0) · <em>x</em>.<em>rank</em> − 1 = <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em> − 1 &lt; <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>. ▪

<a id="b78"></a>

> 推论 19.9

<a id="b79"></a>

如果结点 <em>x</em> 不是根且 <em>x</em>.<em>rank &gt;</em> 0，那么 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) &lt; <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>。

<a id="b80"></a>

### 势能的变化与操作的摊还代价

<a id="b81"></a>

现在可以考察不相交集合操作如何影响结点的势能了。一旦了解每种操作如何改变势能，就能确定各自的摊还代价。

<a id="b82"></a>

> 引理 19.10

<a id="b83"></a>

设 <em>x</em> 是一个非根结点，且第 <em>q</em> 次操作为 LINK 或 FIND-SET。那么，在第 <em>q</em> 次操作之后，<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>)。此外，如果 <em>x</em>.<em>rank</em> ≥ 1，且第 <em>q</em> 次操作导致 level(<em>x</em>) 或 iter(<em>x</em>) 发生变化，那么 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) − 1。也就是说，<em>x</em> 的势能不会增加，如果它的秩为正且 level(<em>x</em>) 或 iter(<em>x</em>) 发生变化，那么 <em>x</em> 的势能至少减少 1。

<a id="b84"></a>

证明　由于 <em>x</em> 不是根，第 <em>q</em> 次操作不会改变 <em>x</em>.<em>rank</em>。又由于最初的 <em>n</em> 次 MAKE-SET 操作之后 <em>n</em> 不再改变，因此 <em>α</em>(<em>n</em>) 也保持不变。所以，第 <em>q</em> 次操作之后，计算 <em>x</em> 势能的公式中的这些部分都保持不变。如果 <em>x</em>.<em>rank</em> = 0，那么 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) = 0。

<a id="b85"></a>

现在假设 <em>x</em>.<em>rank</em> ≥ 1。回忆一下，level(<em>x</em>) 随时间单调递增。如果第 <em>q</em> 次操作使 level(<em>x</em>) 保持不变，那么 iter(<em>x</em>) 要么增大，要么保持不变。如果 level(<em>x</em>) 和 iter(<em>x</em>) 都不变，那么 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>)。如果 level(<em>x</em>) 不变而 iter(<em>x</em>) 增大，则后者至少增大 1，因此 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) − 1。

<a id="b86"></a>

最后，如果第 <em>q</em> 次操作使 level(<em>x</em>) 增大，那么它至少增大 1，因而 (<em>α</em>(<em>n</em>) − level(<em>x</em>)) · <em>x</em>.<em>rank</em> 这一项的值至少减小 <em>x</em>.<em>rank</em>。由于 level(<em>x</em>) 增大，iter(<em>x</em>) 的值可能减小，但根据界 (19.6)，至多减小 <em>x</em>.<em>rank</em> − 1。因此，iter(<em>x</em>) 的变化所引起的势能增加量小于 level(<em>x</em>) 的变化所引起的势能减少量，从而有 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) − 1。▪

<a id="b87"></a>

最后三个引理将表明，每次 MAKE-SET、LINK 和 FIND-SET 操作的摊还代价均为 <em>O</em>(<em>α</em>(<em>n</em>))。回忆第 456 页的式 (16.2)，每次操作的摊还代价等于它的实际代价加上它所引起的势能变化量。

<a id="b88"></a>

> 引理 19.11

<a id="b89"></a>

每次 MAKE-SET 操作的摊还代价为 <em>O</em>(1)。

<a id="b90"></a>

证明　假设第 <em>q</em> 次操作是 MAKE-SET(<em>x</em>)。该操作创建一个秩为 0 的结点 <em>x</em>，因此 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = 0。其他结点的秩和势能都没有变化，因而 Φ<sub><em>q</em></sub> = Φ<sub><em>q</em>−1</sub>。注意到 MAKE-SET 操作的实际代价为 <em>O</em>(1)，证明即告完成。▪

<a id="b91"></a>

> 引理 19.12

<a id="b92"></a>

每次 LINK 操作的摊还代价为 <em>O</em>(<em>α</em>(<em>n</em>))。

<a id="b93"></a>

证明　假设第 <em>q</em> 次操作是 LINK(<em>x</em>, <em>y</em>)。LINK 操作的实际代价为 <em>O</em>(1)。不失一般性，假设 LINK 使 <em>y</em> 成为 <em>x</em> 的父结点。

<a id="b94"></a>

要确定 LINK 引起的势能变化，先注意到，只有 <em>x</em>, <em>y</em> 以及在该操作即将执行时 <em>y</em> 的各个孩子的势能可能发生变化。我们将证明，只有结点 <em>y</em> 的势能可能因 LINK 而增加，且增加量至多为 <em>α</em>(<em>n</em>)。

<a id="b95"></a>

- 根据[引理 19.10](clrs-19-4.md#b82)，凡是在执行 LINK 前一刻为 <em>y</em> 的孩子的结点，其势能都不会因 LINK 而增加。

<a id="b96"></a>

- 注意到 <em>x</em> 在第 <em>q</em> 次操作之前是根，根据 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) 的定义 (19.7)，当时有 <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) = <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>。若 <em>x</em>.<em>rank</em> = 0，则 <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) = 0。否则，

<a id="b97"></a>

<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) &lt; <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>（根据[推论 19.9](clrs-19-4.md#b78)）<br> = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>)，

<a id="b98"></a>

因此 <em>x</em> 的势能减少。

<a id="b99"></a>

- 由于 <em>y</em> 在执行 LINK 之前是根，故 <em>ϕ</em><sub><em>q</em>−1</sub>(<em>y</em>) = <em>α</em>(<em>n</em>) · <em>y</em>.<em>rank</em>。LINK 操作之后，<em>y</em> 仍为根，所以 <em>y</em> 的势能仍等于其操作后的秩乘以 <em>α</em>(<em>n</em>)。LINK 操作要么使 <em>y</em> 的秩保持不变，要么将 <em>y</em> 的秩增加 1。因此，要么 <em>ϕ</em><sub><em>q</em></sub>(<em>y</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>y</em>)，要么 <em>ϕ</em><sub><em>q</em></sub>(<em>y</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>y</em>) + <em>α</em>(<em>n</em>)。

<a id="b100"></a>

因此，LINK 操作引起的势能增加量至多为 <em>α</em>(<em>n</em>)。LINK 操作的摊还代价为 <em>O</em>(1) + <em>α</em>(<em>n</em>) = <em>O</em>(<em>α</em>(<em>n</em>))。▪

<a id="b101"></a>

> 引理 19.13

<a id="b102"></a>

每次 FIND-SET 操作的摊还代价为 <em>O</em>(<em>α</em>(<em>n</em>))。

<a id="b103"></a>

证明　假设第 <em>q</em> 次操作为 FIND-SET，且查找路径包含 <em>s</em> 个结点。FIND-SET 操作的实际代价为 <em>O</em>(<em>s</em>)。我们将证明，没有结点的势能会因 FIND-SET 而增加，并且查找路径上至少有 max {0, <em>s</em> − (<em>α</em>(<em>n</em>) + 2)} 个结点的势能各减少至少 1。

<a id="b104"></a>

先证明没有结点的势能会增加。[引理 19.10](clrs-19-4.md#b82) 已经涵盖根以外的所有结点。若 <em>x</em> 为根，则其势能为 <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>，不会因 FIND-SET 操作而改变。

<a id="b105"></a>

现在证明至少有 max {0, <em>s</em> − (<em>α</em>(<em>n</em>) + 2)} 个结点的势能各减少至少 1。设 <em>x</em> 是查找路径上的一个结点，满足 <em>x</em>.<em>rank &gt;</em> 0，且在查找路径上 <em>x</em> 之后的某处还有另一个非根结点 <em>y</em>，在 FIND-SET 操作之前有 level(<em>y</em>) = level(<em>x</em>)。（在查找路径上，结点 <em>y</em> 无须紧跟在 <em>x</em> 后面。）查找路径上至多有 <em>α</em>(<em>n</em>) + 2 个结点不满足对 <em>x</em> 的这些约束。不满足约束的结点是查找路径上的第一个结点（若其秩为 0）、路径上的最后一个结点（即根），以及对于每个 <em>k</em> = 0, 1, 2，…，<em>α</em>(<em>n</em>) −1，路径上满足 level(<em>w</em>) = <em>k</em> 的最后一个结点 <em>w</em>。

<a id="b106"></a>

考虑这样一个结点 <em>x</em>。它的秩为正，且查找路径上在它之后的某处有一个非根结点 <em>y</em>，满足在路径压缩之前 level(<em>y</em>) = level(<em>x</em>)。我们断言，路径压缩使 <em>x</em> 的势能至少减少 1。为了证明这一论断，在路径压缩前，令 <em>k</em> = level(<em>x</em>) = level(<em>y</em>) 且 <em>i</em> = iter(<em>x</em>)。在 FIND-SET 引发路径压缩的前一刻，有

<a id="b107"></a>

<em>x</em>.<em>p</em>.<em>rank</em> ≥ A<sub>k</sub><sup>(i)</sup>(x.rank)（由 iter(<em>x</em>) 的定义 (19.5)），

<a id="b108"></a>

<em>y</em>.<em>p</em>.<em>rank</em> ≥ <em>A</em><sub><em>k</em></sub>(<em>y</em>.<em>rank</em>)（根据 level(<em>y</em>) 的定义 (19.3)），<em>y</em>.<em>rank</em> ≥ <em>x</em>.<em>p</em>.<em>rank</em>（根据[推论 19.5](clrs-19-4.md#b31)，且 <em>y</em> 位于查找路径上 <em>x</em> 之后）。

<a id="b109"></a>

将这些不等式合在一起，得到

<a id="b110"></a>

<em>y</em>.<em>p</em>.<em>rank</em> ≥ <em>A</em><sub><em>k</em></sub>(<em>y</em>.<em>rank</em>) <br> ≥ <em>A</em><sub><em>k</em></sub>(<em>x</em>.<em>p</em>.<em>rank</em>)（因为 <em>A</em><sub><em>k</em></sub>(<em>j</em>) 严格递增）<br> ≥ $A_k(A_k^{(i)}$

> 校注　这一行的右端漏了自变量和右括号，应为 Aₖ(Aₖ⁽ⁱ⁾(x.rank))。按式（3.30），这就是对 x.rank 连续应用 i + 1 次 Aₖ。

<a id="b111"></a>

= A<sub>k</sub><sup>(i+1)</sup>(x.rank)（由函数迭代的定义 (3.30)）。

<a id="b112"></a>

由于路径压缩使 <em>x</em> 和 <em>y</em> 具有相同的父结点，压缩后有 <em>x</em>.<em>p</em>.<em>rank</em> = <em>y</em>.<em>p</em>.<em>rank</em>。路径压缩可能改变 <em>y</em> 的父结点，但即便如此，<em>y</em> 的新父结点的秩也不会小于路径压缩前 <em>y</em> 的父结点的秩。由于 <em>x</em>.<em>rank</em> 不变，路径压缩后有 x.p.rank = y.p.rank ≥ A<sub>k</sub><sup>(i+1)</sup>(x.rank)。由 iter 函数的定义 (19.5)，iter(<em>x</em>) 的值从 <em>i</em> 增加到至少 <em>i</em> + 1。根据引理 19.10, <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) − 1，因此 <em>x</em> 的势能至少减少 1。

<a id="b113"></a>

FIND-SET 操作的摊还代价等于实际代价加上势能的变化量。实际代价为 <em>O</em>(<em>s</em>)，且已经证明总势能至少减少 max {0, <em>s</em> − (<em>α</em>(<em>n</em>) + 2)}。由于可以放大势能单位，使其大于 <em>O</em>(<em>s</em>) 中隐藏的常数，因此摊还代价至多为 <em>O</em>(<em>s</em>) − (<em>s</em> − (<em>α</em>(<em>n</em>) + 2)) = <em>O</em>(<em>s</em>) − <em>s</em> + <em>O</em>(<em>α</em>(<em>n</em>)) = <em>O</em>(<em>α</em>(<em>n</em>))。（见[练习 19.4-6](clrs-19-4.md#b124)。）▪

<a id="b114"></a>

综合以上引理，得到如下定理。

<a id="b115"></a>

> 定理 19.14

<a id="b116"></a>

对于由 <em>m</em> 次 MAKE-SET、UNION 和 FIND-SET 操作组成的序列，其中 <em>n</em> 次为 MAKE-SET 操作，在采用按秩合并和路径压缩的不相交集合森林上，可以在 <em>O</em>(<em>m α</em>(<em>n</em>)) 时间内执行完该序列。

<a id="b117"></a>

证明　直接由[引理 19.7](clrs-19-4.md#b39)、[19.11](clrs-19-4.md#b88)、[19.12](clrs-19-4.md#b91) 和 [19.13](clrs-19-4.md#b101) 得出。▪

<a id="b118"></a>

### 练习

<a id="b119"></a>

<strong>19.4-1</strong> 证明[引理 19.4](clrs-19-4.md#b28)。

[答案](clrs-sup-3-s-19-4-1.md#b0) · [手册](clrs-sup-2-s-19-4-1.md#b0)

<a id="b120"></a>

<strong>19.4-2</strong> 证明每个结点的秩至多为 ⌊lg <em>n</em>⌋。

[答案](clrs-sup-3-s-19-4-2.md#b0) · [手册](clrs-sup-2-s-19-4-2.md#b0)

<a id="b121"></a>

<strong>19.4-3</strong> 根据[练习 19.4-2](clrs-19-4.md#b120)，存储每个结点 <em>x</em> 的 <em>x</em>.<em>rank</em> 需要多少位？

[答案](clrs-sup-3-s-19-4-3.md#b0) · [手册](clrs-sup-2-s-19-4-3.md#b0)

<a id="b122"></a>

<strong>19.4-4</strong> 利用[练习 19.4-2](clrs-19-4.md#b120)，给出一个简单的证明，说明在只采用按秩合并而不采用路径压缩的不相交集合森林上，执行这些操作的运行时间为 <em>O</em>(<em>m</em> lg <em>n</em>)。

[答案](clrs-sup-3-s-19-4-4.md#b0) · [手册](clrs-sup-2-s-19-4-4.md#b0)

<a id="b123"></a>

<strong>19.4-5</strong> Dante 教授推断，由于沿着一条通向根的简单路径，结点的秩严格递增，因此结点的级别也必定沿该路径单调递增。换言之，若 <em>x</em>.<em>rank &gt;</em> 0 且 <em>x</em>.<em>p</em> 不是根，则 level(<em>x</em>) ≤ level(<em>x</em>.<em>p</em>)。教授的推断正确吗？

[答案](clrs-sup-3-s-19-4-5.md#b0) · [手册](clrs-sup-2-s-19-4-5.md#b0)

<a id="b124"></a>

<strong>19.4-6</strong> 在[引理 19.13](clrs-19-4.md#b101) 的证明的最后，我们放大了势能的单位，使其足以盖过 <em>O</em>(<em>s</em>) 项中隐藏的常数。为了使证明更严谨，需要修改势函数的定义 (19.7)，将两种情形的表达式都乘以一个常数，例如 <em>c</em>，使其大于 <em>O</em>(<em>s</em>) 项中隐藏的常数。为了适应修改后的势函数，分析的其余部分必须如何改动？

[答案](clrs-sup-3-s-19-4-6.md#b0) · [手册](clrs-sup-2-s-19-4-6.md#b0)

<a id="b125"></a>

★ 19.4-7 考虑函数 <em>α</em>′(<em>n</em>) = min {<em>k</em> : <em>A</em><sub><em>k</em></sub>(1) ≥ lg(<em>n</em> + 1)}。证明对 <em>n</em> 的所有实际可能取值都有 <em>α</em>′(<em>n</em>) ≤ 3，并利用[练习 19.4-2](clrs-19-4.md#b120) 说明如何修改基于势函数的论证，以证明在采用按秩合并和路径压缩的不相交集合森林上，执行一个由 <em>m</em> 次 MAKE-SET、UNION 和 FIND-SET 操作组成、其中有 <em>n</em> 次 MAKE-SET 操作的序列，需要 <em>O</em>(<em>mα</em>′(<em>n</em>)) 时间。

[答案](clrs-sup-3-s-19-4-7.md#b0) · [手册](clrs-sup-2-s-19-4-7.md#b0)
