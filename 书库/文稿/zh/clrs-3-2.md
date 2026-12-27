# 3.2 渐近记号的形式化定义

原版第 91–103 页 · [English](../en/clrs-3-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 3.1 渐近记号](../../references/clrs.pdf#page=39)

<a id="b0"></a>

对渐近记号有了初步了解之后，下面给出更严格的表述。我们用来描述算法渐近运行时间的记号是借助函数来定义的，这些函数的定义域通常是自然数集 N 或实数集 R。用这类记号描述运行时间函数 <em>T</em> (<em>n</em>) 十分方便。本节将定义几种基本的渐近记号，并介绍一些常见而又“合理”的记号滥用方式。

<a id="b1"></a>

![Figure 3.2 Graphic examples of the O, Ω, and Θ notations. In each part, the value of n0…](../../assets/clrs/i2178.jpg)

<a id="b2"></a>

<strong>[图 3.2](clrs-3-2.md#b1)</strong> <em>O</em>, Ω 和 Θ 记号的图示。各图中标出的 <em>n</em><sub>0</sub> 值都是可能的最小值，但取任何更大的值也都可以。(a) <em>O</em> 记号在相差一个常数因子的范围内给出函数的上界。如果存在正常数 <em>n</em><sub>0</sub> 和 <em>c</em>，使得在 <em>n</em><sub>0</sub> 处及其右侧，<em>f</em> (<em>n</em>) 的值始终落在 <em>cg</em>(<em>n</em>) 上或其下方，就记作 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>))。(b) Ω 记号在相差一个常数因子的范围内给出函数的下界。如果存在正常数 <em>n</em><sub>0</sub> 和 <em>c</em>，使得在 <em>n</em><sub>0</sub> 处及其右侧，<em>f</em> (<em>n</em>) 的值始终落在 <em>cg</em>(<em>n</em>) 上或其上方，就记作 <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>))。(c) Θ 记号在相差常数因子的范围内给出函数的上下界。如果存在正常数 <em>n</em><sub>0</sub>, <em>c</em><sub>1</sub> 和 <em>c</em><sub>2</sub>，使得在 <em>n</em><sub>0</sub> 处及其右侧，<em>f</em> (<em>n</em>) 的值始终介于 <em>c</em><sub>1</sub><em>g</em>(<em>n</em>) 和 <em>c</em><sub>2</sub><em>g</em>(<em>n</em>) 之间（含两端），就记作 <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>))。

<a id="b3"></a>

### 大 O 记号

<a id="b4"></a>

正如[第 3.1 节](clrs-3-1.md)所述，<em>O</em> 记号描述的是渐近上界。我们用 <em>O</em> 记号给出函数的上界，允许相差一个常数因子。

<a id="b5"></a>

下面给出 <em>O</em> 记号的形式化定义。对于给定函数 <em>g</em>(<em>n</em>)，我们用 <em>O</em>(<em>g</em>(<em>n</em>))（读作“大 O 的 <em>g</em> 括号 <em>n</em>”，有时也简读作“O 的 <em>g</em> 括号 <em>n</em>”）表示如下函数集合：

<a id="b6"></a>

<em>O</em>(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>)：存在正常数 <em>c</em> 和 <em>n</em><sub>0</sub>，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 0 ≤ <em>f</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>)}。<sup>1</sup>

<a id="b7"></a>

如果存在正常数 <em>c</em>，使得对所有充分大的 <em>n</em> 都有 <em>f</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>)，那么函数 <em>f</em> (<em>n</em>) 就属于集合 <em>O</em>(<em>g</em>(<em>n</em>))。[图 3.2](clrs-3-2.md#b1)(a) 展示了 <em>O</em> 记号的直观含义。对于位于 <em>n</em><sub>0</sub> 处及其右侧的所有 <em>n</em>，函数 <em>f</em> (<em>n</em>) 的值都不高于 <em>cg</em>(<em>n</em>)。

<a id="b8"></a>

根据 <em>O</em>(<em>g</em>(<em>n</em>)) 的定义，集合 <em>O</em>(<em>g</em>(<em>n</em>)) 中的每个函数 <em>f</em> (<em>n</em>) 都必须是渐近非负的，即只要 <em>n</em> 充分大，<em>f</em> (<em>n</em>) 就必须非负。（如果对所有充分大的 <em>n</em>，函数值都为正，就称该函数是渐近正的。）因此，函数 <em>g</em>(<em>n</em>) 本身必须渐近非负，否则集合 <em>O</em>(<em>g</em>(<em>n</em>)) 就是空集。为此，我们假定 <em>O</em> 记号内使用的每个函数都渐近非负。这个假定也适用于本章定义的其他渐近记号。

<a id="b9"></a>

你也许会对我们用集合定义 <em>O</em> 记号感到意外。事实上，你可能以为我们会写成“<em>f</em> (<em>n</em>) ∈ <em>O</em>(<em>g</em>(<em>n</em>))”来表示 <em>f</em> (<em>n</em>) 属于集合 <em>O</em>(<em>g</em>(<em>n</em>))。其实，为了表达同一含义，我们通常写成“<em>f</em>

<a id="b10"></a>

(<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>))”，读作“<em>f</em> (<em>n</em>) 是 <em>g</em>(<em>n</em>) 的大 O”。这样借用等号初看起来或许令人费解，但在本节后面我们将看到这种做法的好处。

<a id="b11"></a>

我们通过一个例子来看看，如何利用 <em>O</em> 记号的正式定义，说明舍去低阶项并忽略最高阶项的常数系数是合理的。我们要证明 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = <em>O</em>(<em>n</em><sup>2</sup>)，尽管低阶项的系数比最高阶项的系数大得多。我们需要找到正常数 <em>c</em> 和 <em>n</em><sub>0</sub>，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 ≤ <em>cn</em><sup>2</sup>。两边同除以 <em>n</em><sup>2</sup>，得到 4 + 100/<em>n</em> + 500/<em>n</em><sup>2</sup> ≤ <em>c</em>。<em>c</em> 和 <em>n</em><sub>0</sub> 有许多种取法可以满足这个不等式。例如，若取 <em>n</em><sub>0</sub> = 1，则当 <em>c</em> = 604 时不等式成立。若取 <em>n</em><sub>0</sub> = 10，则可令 <em>c</em> = 19，而若取 <em>n</em><sub>0</sub> = 100，则可令 <em>c</em> = 5.05。

<a id="b12"></a>

即使 <em>n</em><sup>2</sup> 的系数是一个绝对值很大的负数，我们也能用 <em>O</em> 记号的正式定义证明，函数 <em>n</em><sup>3</sup> – 100<em>n</em><sup>2</sup> 不属于集合 <em>O</em>(<em>n</em><sup>2</sup>)。如果 <em>n</em><sup>3</sup> – 100<em>n</em><sup>2</sup> = <em>O</em>(<em>n</em><sup>2</sup>)，就存在正常数 <em>c</em> 和 <em>n</em><sub>0</sub>，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 <em>n</em><sup>3</sup> – 100<em>n</em><sup>2</sup> ≤ <em>cn</em><sup>2</sup>。再次将两边同除以 <em>n</em><sup>2</sup>，得到 <em>n</em> – 100 ≤ <em>c</em>。无论常数 <em>c</em> 取何值，对于任何满足 <em>n</em> &gt; <em>c</em> + 100 的取值，这个不等式都不成立。

<a id="b13"></a>

### 大 Ω 记号

<a id="b14"></a>

正如 <em>O</em> 记号给出函数的渐近上界，Ω 记号给出函数的渐近下界。对于给定函数 <em>g</em>(<em>n</em>)，我们用 Ω(<em>g</em>(<em>n</em>))（读作“<em>g</em> 括号 <em>n</em> 的大欧米伽”，有时简称为“<em>g</em> 括号 <em>n</em> 的欧米伽”）表示如下函数集合。

<a id="b15"></a>

Ω(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>)：存在正常数 <em>c</em> 和 <em>n</em><sub>0</sub>，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 0 ≤ <em>cg</em>(<em>n</em>) ≤ <em>f</em> (<em>n</em>)}。

<a id="b16"></a>

[图 3.2](clrs-3-2.md#b1)(b) 展示了 Ω 记号的直观含义。对于位于 <em>n</em><sub>0</sub> 处及其右侧的所有 <em>n</em>，<em>f</em> (<em>n</em>) 的值都不低于 <em>cg</em>(<em>n</em>)。

<a id="b17"></a>

我们已经证明 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = <em>O</em>(<em>n</em><sup>2</sup>)。现在来证明 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = Ω(<em>n</em><sup>2</sup>)。需要找到正常数 <em>c</em> 和 <em>n</em><sub>0</sub>，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 ≥ <em>cn</em><sup>2</sup>。和前面一样，两边同除以 <em>n</em><sup>2</sup>，得到 4 + 100/<em>n</em> + 500/<em>n</em><sup>2</sup> ≥ <em>c</em>。当 <em>n</em><sub>0</sub> 为任意正整数且 <em>c</em> = 4 时，这个不等式成立。

<a id="b18"></a>

如果从 4<em>n</em><sup>2</sup> 项中减去低阶项，而不是加上它们，情况会怎样？如果 <em>n</em><sup>2</sup> 项的系数很小呢？函数依然是 Ω(<em>n</em><sup>2</sup>)。例如，下面来证明 <em>n</em><sup>2</sup>/100 – 100<em>n</em> – 500 = Ω(<em>n</em><sup>2</sup>)。两边同除以 <em>n</em><sup>2</sup>，得到 1/100 – 100/<em>n</em> – 500/<em>n</em><sup>2</sup> ≥ <em>c</em>。只要 <em>n</em><sub>0</sub> 的取值不小于 10,005，就能为 <em>c</em> 找到一个正值。例如，当 <em>n</em><sub>0</sub> = 10,005 时，可以取 <em>c</em> = 2.49 × 10<sup>–9</sup>。的确，<em>c</em> 的这个值非常小，但它是正数。如果把 <em>n</em><sub>0</sub> 取得更大一些，也可以增大 <em>c</em>。例如，若 <em>n</em><sub>0</sub> = 100,000，就可以取 <em>c</em> = 0.0089。<em>n</em><sub>0</sub> 的取值越大，<em>c</em> 就可以取得越接近系数 1/100。

<a id="b19"></a>

### Θ 记号

<a id="b20"></a>

我们用 Θ 记号表示渐近紧确界。对于给定函数 <em>g</em>(<em>n</em>)，我们用 Θ(<em>g</em>(<em>n</em>))（读作“<em>g</em> 括号 <em>n</em> 的西塔”）表示如下函数集合。

<a id="b21"></a>

Θ(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>)：存在正常数 <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub> 和 <em>n</em><sub>0</sub>，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 0 ≤ <em>c</em><sub>1</sub><em>g</em>(<em>n</em>) ≤ <em>f</em> (<em>n</em>) ≤ <em>c</em><sub>2</sub><em>g</em>(<em>n</em>)}。

<a id="b22"></a>

[图 3.2](clrs-3-2.md#b1)(c) 展示了 Θ 记号的直观含义。对于位于 <em>n</em><sub>0</sub> 处及其右侧的所有 <em>n</em>，<em>f</em> (<em>n</em>) 的值都不低于 <em>c</em><sub>1</sub><em>g</em>(<em>n</em>)，也不高于 <em>c</em><sub>2</sub><em>g</em>(<em>n</em>)。换句话说，对于所有 <em>n</em> ≥ <em>n</em><sub>0</sub>，函数 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 在相差常数因子的意义下相等。

<a id="b23"></a>

由 <em>O</em>、Ω 和 Θ 记号的定义可得以下定理，其证明留作[练习 3.2-4](clrs-3-2.md#b94)。

<a id="b24"></a>

> 定理 3.1

<a id="b25"></a>

对于任意两个函数 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>)，<em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) 当且仅当 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 且 <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>))。▪

<a id="b26"></a>

我们通常应用[定理 3.1](clrs-3-2.md#b24)，由渐近上界和渐近下界证明渐近紧确界。

<a id="b27"></a>

### 渐近记号与运行时间

<a id="b28"></a>

用渐近记号刻画算法的运行时间时，应当尽可能精确地选择记号，同时避免夸大它所适用的运行时间的范围。下面通过一些例子，说明用渐近记号刻画运行时间时哪些用法正确，哪些用法不当。

<a id="b29"></a>

先看插入排序。我们可以说，插入排序在最坏情况下的运行时间是 <em>O</em>(<em>n</em><sup>2</sup>), Ω(<em>n</em><sup>2</sup>)，根据[定理 3.1](clrs-3-2.md#b24) 还可以说是 Θ(<em>n</em><sup>2</sup>)。这 3 种刻画最坏情况运行时间的方式都正确，其中 Θ(<em>n</em><sup>2</sup>) 这个界最精确，因而最值得采用。我们也可以说，插入排序在最好情况下的运行时间是 <em>O</em>(<em>n</em>), Ω(<em>n</em>) 或 Θ(<em>n</em>)，这些说法同样都正确，其中 Θ(<em>n</em>) 最精确，因而也最值得采用。

<a id="b30"></a>

但说“插入排序的运行时间是 Θ(<em>n</em><sup>2</sup>)”就不对了。这种说法过于笼统，因为省去“最坏情况下”这个限定后，就成了涵盖所有情况的断言。错就错在插入排序并非在所有情况下的运行时间都是 Θ(<em>n</em><sup>2</sup>)。我们已经看到，它在最好情况下的运行时间是 Θ(<em>n</em>)。不过，说插入排序的运行时间是 <em>O</em>(<em>n</em><sup>2</sup>) 则是正确的，因为在所有情况下，它的运行时间都不会比 <em>n</em><sup>2</sup> 增长得更快。用 <em>O</em>(<em>n</em><sup>2</sup>) 取代 Θ(<em>n</em><sup>2</sup>) 后，即使有些情况下运行时间比 <em>n</em><sup>2</sup> 增长得慢也无妨。同理，我们不能说插入排序的运行时间是 Θ(<em>n</em>)，但可以说它的运行时间是 Ω(<em>n</em>)。

<a id="b31"></a>

归并排序又如何呢？由于归并排序在所有情况下的运行时间都是 Θ(<em>n</em> lg <em>n</em>)，所以我们可以直接说它的运行时间是 Θ(<em>n</em> lg <em>n</em>)，无须指明是最坏情况、最好情况还是其他情况。

<a id="b32"></a>

人们偶尔会把 <em>O</em> 记号与 Θ 记号混为一谈，误用 <em>O</em> 记号来表示渐近紧确界。例如，有人会说“运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>) 的算法比运行时间为 <em>O</em>(<em>n</em><sup>2</sup>) 的算法快”。这可不一定。由于 <em>O</em> 记号只给出渐近上界，那个所谓运行时间为 <em>O</em>(<em>n</em><sup>2</sup>) 的算法，其实际运行时间可能是 Θ(<em>n</em>)。选择渐近记号时务必谨慎。如果要表示渐近紧确界，就用 Θ 记号。

<a id="b33"></a>

我们通常用渐近记号给出尽可能简单而精确的界。例如，如果一个算法在所有情况下的运行时间都是 3<em>n</em><sup>2</sup> + 20<em>n</em>，就用渐近记号把它的运行时间写成 Θ(<em>n</em><sup>2</sup>)。严格地说，写成 <em>O</em>(<em>n</em><sup>3</sup>) 或 Θ(3<em>n</em><sup>2</sup> + 20<em>n</em>) 也没有错。不过，在这个例子中，这两种表达方式都不如 Θ(<em>n</em><sup>2</sup>) 实用。对于运行时间 3<em>n</em><sup>2</sup> + 20<em>n</em>，<em>O</em>(<em>n</em><sup>3</sup>) 不如 Θ(<em>n</em><sup>2</sup>) 精确，而 Θ(3<em>n</em><sup>2</sup> + 20<em>n</em>) 又使表达式变得复杂，反而遮掩了增长阶。写出尽可能简单而精确的界，例如 Θ(<em>n</em><sup>2</sup>)，便于我们对不同算法进行分类和比较。在本书中，你会看到渐近运行时间几乎总是基于多项式和对数，例如 <em>n</em>, <em>n</em> lg<sup>2</sup> <em>n</em>, <em>n</em><sup>2</sup> lg <em>n</em> 或 <em>n</em><sup>1/2</sup> 这类函数。你还会见到其他一些函数，如指数函数、lg lg <em>n</em> 和 lg<sup>\*</sup><em>n</em>（见[第 3.3 节](clrs-3-3.md)）。比较这些函数的增长率通常相当容易。[思考题 3-3](clrs-3-problems.md#b12) 是很好的练习。

<a id="b34"></a>

### 等式和不等式中的渐近记号

<a id="b35"></a>

虽然我们用集合正式定义了渐近记号，但在公式中却用等号 (=) 代替集合的属于符号 (∈)。例如，我们曾写过 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = <em>O</em>(<em>n</em><sup>2</sup>)，也可能写出 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + Θ(<em>n</em>)。该如何解释这类公式呢？

<a id="b36"></a>

当渐近记号单独出现在等式（或不等式）右边，即不包含在更大的公式中时，如 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = <em>O</em>(<em>n</em><sup>2</sup>)，等号表示集合的属于关系，即 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 ∈ <em>O</em>(<em>n</em><sup>2</sup>)。不过，一般来说，当渐近记号出现在公式中时，我们把它解释为某个无须命名的匿名函数。例如，公式 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + Θ(<em>n</em>) 表示 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + <em>f</em> (<em>n</em>)，其中 <em>f</em> (<em>n</em>) ∈ Θ(<em>n</em>)。在这个例子中，取 <em>f</em> (<em>n</em>) = 3<em>n</em> + 1，它确实属于 Θ(<em>n</em>)。

<a id="b37"></a>

这样使用渐近记号，有助于去掉等式中无关紧要的细节和杂项。例如，在[第 2 章](clrs-2.md)中，我们用以下递归式表示归并排序在最坏情况下的运行时间。

<a id="b38"></a>

<em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>).

<a id="b39"></a>

如果我们只关心 <em>T</em> (<em>n</em>) 的渐近行为，就没有必要精确列出所有低阶项，因为这些项都已包含在 Θ(<em>n</em>) 项所表示的匿名函数中。

<a id="b40"></a>

我们约定，表达式中匿名函数的个数等于渐近记号出现的次数。例如，在表达式

<a id="b41"></a>

$$
\sum_{i=1}^n O(i)\,,
$$

<a id="b42"></a>

中，只有一个匿名函数（它是 <em>i</em> 的函数）。因此，这个表达式不同于 <em>O</em>(1) + <em>O</em>(2) + ⋯ + <em>O</em>(<em>n</em>)，后者其实没有明确的解释。

<a id="b43"></a>

有时，渐近记号会出现在等式左边，例如

<a id="b44"></a>

2<em>n</em><sup>2</sup> + Θ(<em>n</em>) = Θ(<em>n</em><sup>2</sup>).

<a id="b45"></a>

解释这类等式时遵循以下规则：无论怎样选取等号左边的匿名函数，总能适当地选取等号右边的匿名函数，使等式成立。因此，上面的例子表示，对任意函数 <em>f</em> (<em>n</em>) ∈ Θ(<em>n</em>)，都存在某个函数 <em>g</em>(<em>n</em>) ∈ Θ(<em>n</em><sup>2</sup>)，使得对所有 <em>n</em> 都有 2<em>n</em><sup>2</sup> + <em>f</em> (<em>n</em>) = <em>g</em>(<em>n</em>)。换句话说，等式右边的描述比左边更粗略。

<a id="b46"></a>

我们可以把多个这样的关系串联起来，例如

<a id="b47"></a>

2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + Θ(<em>n</em>)<br>= Θ(<em>n</em><sup>2</sup>).

<a id="b48"></a>

按照上述规则，分别解释每个等式。第一个等式表示存在某个函数 <em>f</em> (<em>n</em>) ∈ Θ(<em>n</em>)，使得对所有 <em>n</em> 都有 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + <em>f</em> (<em>n</em>)。第二个等式表示对于任意函数 <em>g</em>(<em>n</em>) ∈ Θ(<em>n</em>)（例如刚才提到的 <em>f</em> (<em>n</em>)），都存在某个函数 <em>h</em>(<em>n</em>) ∈ Θ(<em>n</em><sup>2</sup>)，使得对所有 <em>n</em> 都有 2<em>n</em><sup>2</sup> + <em>g</em>(<em>n</em>) = <em>h</em>(<em>n</em>)。由此可推出 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = Θ(<em>n</em><sup>2</sup>)，这正是把这些等式串联起来所直观表达的意思。

<a id="b49"></a>

### 渐近记号的几种惯用简写

<a id="b50"></a>

除了借用等号表示集合的属于关系（现在我们已经知道，这种用法有精确的数学解释），渐近记号还有另一种不够严格的用法，就是有时必须根据上下文推断哪个变量趋于 ∞。例如，写出 <em>O</em>(<em>g</em>(<em>n</em>)) 时，可以认为我们关心的是 <em>g</em>(<em>n</em>) 如何随 <em>n</em> 的增大而增长。写出 <em>O</em>(<em>g</em>(<em>m</em>)) 时，讨论的则是 <em>g</em>(<em>m</em>) 如何随 <em>m</em> 的增大而增长。表达式中的自由变量指明了哪个变量趋于 ∞。

<a id="b51"></a>

最常需要根据上下文判断哪个变量趋于 ∞ 的情形，是渐近记号内的函数为常量，例如表达式 <em>O</em>(1)。由于其中没有出现任何变量，我们无法从表达式推断哪个变量趋于 ∞，只能依靠上下文消除歧义。例如，如果使用渐近记号的等式是 <em>f</em> (<em>n</em>) = <em>O</em>(1)，那么显然我们关心的变量是 <em>n</em>。一旦从上下文得知所关心的变量是 <em>n</em>，就能借助 <em>O</em> 记号的形式化定义，确切地理解表达式的含义。表达式 <em>f</em>

<a id="b52"></a>

(<em>n</em>) = <em>O</em>(1) 表示，当 <em>n</em> 趋于 ∞ 时，函数 <em>f</em> (<em>n</em>) 以某个常量为上界。严格地说，若在渐近记号本身中明确标出趋于 ∞ 的变量，或许可以减少歧义，但也会使记号变得烦琐。我们只需确保从上下文能清楚地看出哪个或哪些变量趋于 ∞。

<a id="b53"></a>

当渐近记号内的函数以正常量为界时，如 <em>T</em> (<em>n</em>) = <em>O</em>(1)，我们经常还会以另一种方式不严格地使用渐近记号，在写递归式时尤其如此。例如，我们可能会写成当 <em>n</em> &lt; 3 时，<em>T</em> (<em>n</em>) = <em>O</em>(1)。按照 <em>O</em> 记号的形式化定义，这个说法毫无意义，因为定义仅仅说明，存在某个 <em>n</em><sub>0</sub> &gt; 0，使得当 <em>n</em> ≥ <em>n</em><sub>0</sub> 时，<em>T</em> (<em>n</em>) 以正常量 <em>c</em> 为上界。当 <em>n</em> &lt; <em>n</em><sub>0</sub> 时，<em>T</em> (<em>n</em>) 的值未必受此界约束。因此，在当 <em>n</em> &lt; 3 时 <em>T</em> (<em>n</em>) = <em>O</em>(1) 这个例子中，我们无法推断 <em>n</em> &lt; 3 时 <em>T</em> (<em>n</em>) 受到什么约束，因为完全可能有 <em>n</em><sub>0</sub> &gt; 3。

<a id="b54"></a>

按照惯例，说当 <em>n</em> &lt; 3 时 <em>T</em> (<em>n</em>) = <em>O</em>(1)，意思是存在一个正常量 <em>c</em>，使得当 <em>n</em> &lt; 3 时有 <em>T</em> (<em>n</em>) ≤ <em>c</em>。依此惯例，我们就省去了给充当界的常量命名的麻烦，让它保持匿名，而把注意力集中在分析中更重要的变量上。其他渐近记号也有类似的不严格用法。例如，说当 <em>n</em> &lt; 3 时 <em>T</em> (<em>n</em>) = Θ(1)，意思是当 <em>n</em> &lt; 3 时，<em>T</em> (<em>n</em>) 的上界和下界都可以取为正常量。

<a id="b55"></a>

有时，描述算法运行时间的函数在某些输入规模上可能没有定义，例如算法假设输入规模是 2 的整数次幂时。我们仍用渐近记号描述运行时间的增长，约定任何约束都只在函数有定义时适用。例如，假设 <em>f</em> (<em>n</em>) 只在自然数集或非负实数集的某个子集上有定义。那么，<em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 表示对 <em>f</em> (<em>n</em>) 的定义域内所有满足 <em>n</em> ≥ <em>n</em><sub>0</sub> 的值，即在 <em>f</em> (<em>n</em>) 有定义的地方，<em>O</em> 记号定义中的界 0 ≤ <em>T</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>) 都成立。由于一般可以从上下文清楚地看出其含义，所以很少有人特意指出这种不严格的用法。

<a id="b56"></a>

在数学中，只要不误用记号，适当放宽记号的用法是可以接受的，而且常常值得提倡。只要准确理解这种用法的含义，并且不由此得出错误的结论，就能简化数学语言，使我们从更高的层次理解问题，并集中精力关注真正重要的内容。

<a id="b57"></a>

### 小 o 记号

<a id="b58"></a>

<em>O</em> 记号给出的渐近上界可能是渐近紧确的，也可能不是。界 2<em>n</em><sup>2</sup> = <em>O</em>(<em>n</em><sup>2</sup>) 是渐近紧确的，但界 2<em>n</em> = <em>O</em>(<em>n</em><sup>2</sup>) 则不是。我们用 <em>o</em> 记号表示非渐近紧确的上界。将 <em>o</em>(<em>g</em>(<em>n</em>))（读作“小欧括号 <em>g</em> 括号 <em>n</em>”）形式化地定义为以下集合

<a id="b59"></a>

<em>o</em>(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>)：对任意正常量 <em>c</em> &gt; 0，存在常量 <em>n</em><sub>0</sub> &gt; 0，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub>，均有 0 ≤ <em>f</em> (<em>n</em>) &lt; <em>cg</em>(<em>n</em>)}。

<a id="b60"></a>

例如，2<em>n</em> = <em>o</em>(<em>n</em><sup>2</sup>)，但 2<em>n</em><sup>2</sup> ≠ <em>o</em>(<em>n</em><sup>2</sup>)。

<a id="b61"></a>

<em>O</em> 记号和 <em>o</em> 记号的定义相似。主要区别在于，对 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>))，界 0 ≤ <em>f</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>) 对某个常量 <em>c</em> &gt; 0 成立即可，而对 <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>))，界 0 ≤ <em>f</em> (<em>n</em>) &lt; <em>cg</em>(<em>n</em>) 必须对所有常量 <em>c</em> &gt; 0 都成立。直观地说，在 <em>o</em> 记号中，随着 <em>n</em> 增大，函数 <em>f</em> (<em>n</em>) 相对于 <em>g</em>(<em>n</em>) 变得微不足道：

<a id="b62"></a>

$$
\lim_{n\to\infty}\frac{f(n)}{g(n)}=0\,.
$$

<a id="b63"></a>

有些作者将这个极限用作 <em>o</em> 记号的定义，本书的定义则还要求匿名函数渐近非负。

<a id="b64"></a>

### 小 ω 记号

<a id="b65"></a>

类似地，<em>ω</em> 记号与 Ω 记号的关系，如同 <em>o</em> 记号与 <em>O</em> 记号的关系。我们用 <em>ω</em> 记号表示非渐近紧确的下界。一种定义方式是

<a id="b66"></a>

<em>f</em> (<em>n</em>) ∈ <em>ω</em>(<em>g</em>(<em>n</em>)) 当且仅当 <em>g</em>(<em>n</em>) ∈ <em>o</em>(<em>f</em> (<em>n</em>))。

<a id="b67"></a>

不过，我们将 <em>ω</em>(<em>g</em>(<em>n</em>))（读作“小欧米伽括号 <em>g</em> 括号 <em>n</em>”）形式化地定义为以下集合

<a id="b68"></a>

<em>ω</em>(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>)：对任意正常量 <em>c</em> &gt; 0，存在常量 <em>n</em><sub>0</sub> &gt; 0，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub>，均有 0 ≤ <em>cg</em>(<em>n</em>) &lt; <em>f</em> (<em>n</em>)}。

<a id="b69"></a>

<em>o</em> 记号的定义要求 <em>f</em> (<em>n</em>) &lt; <em>cg</em>(<em>n</em>)，而 <em>ω</em> 记号的定义则相反，要求 <em>cg</em>(<em>n</em>) &lt; <em>f</em> (<em>n</em>)。以 <em>ω</em> 记号为例，有 <em>n</em><sup>2</sup>/2 = <em>ω</em>(<em>n</em>)，但 <em>n</em><sup>2</sup>/2 ≠ <em>ω</em>(<em>n</em><sup>2</sup>)。关系 <em>f</em> (<em>n</em>) = <em>ω</em>(<em>g</em>(<em>n</em>)) 蕴含

<a id="b70"></a>

$$
\lim_{n\to\infty}\frac{f(n)}{g(n)}=\infty\,,
$$

<a id="b71"></a>

只要该极限存在。也就是说，随着 <em>n</em> 增大，<em>f</em> (<em>n</em>) 相对于 <em>g</em>(<em>n</em>) 可以变得任意大。

<a id="b72"></a>

### 函数的比较

<a id="b73"></a>

实数之间关系的许多性质也适用于渐近比较。以下假设 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 都渐近为正。

<a id="b74"></a>

### 传递性

<a id="b75"></a>

|   |   |   |   |   |
| --- | --- | --- | --- | --- |
| <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) | 以及 | <em>g</em>(<em>n</em>) = Θ(<em>h</em>(<em>n</em>)) | 蕴含 | <em>f</em> (<em>n</em>) = Θ(<em>h</em>(<em>n</em>)), |
| <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) | 以及 | <em>g</em>(<em>n</em>) = <em>O</em>(<em>h</em>(<em>n</em>)) | 蕴含 | <em>f</em> (<em>n</em>) = <em>O</em>(<em>h</em>(<em>n</em>)), |
| <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) | 以及 | <em>g</em>(<em>n</em>) = Ω(<em>h</em>(<em>n</em>)) | 蕴含 | <em>f</em> (<em>n</em>) = Ω(<em>h</em>(<em>n</em>)), |
| <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>)) | 以及 | <em>g</em>(<em>n</em>) = <em>o</em>(<em>h</em>(<em>n</em>)) | 蕴含 | <em>f</em> (<em>n</em>) = <em>o</em>(<em>h</em>(<em>n</em>)), |
| <em>f</em> (<em>n</em>) = <em>ω</em>(<em>g</em>(<em>n</em>)) | 以及 | <em>g</em>(<em>n</em>) = <em>ω</em>(<em>h</em>(<em>n</em>)) | 蕴含 | <em>f</em> (<em>n</em>) = <em>ω</em>(<em>h</em>(<em>n</em>)). |

<a id="b76"></a>

### 自反性

<a id="b77"></a>

<em>f</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>)),

<a id="b78"></a>

<em>f</em> (<em>n</em>) = <em>O</em>(<em>f</em> (<em>n</em>)),

<a id="b79"></a>

<em>f</em> (<em>n</em>) = Ω(<em>f</em> (<em>n</em>)).

<a id="b80"></a>

### 对称性

<a id="b81"></a>

<em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) 当且仅当 <em>g</em>(<em>n</em>) = Θ(<em>f</em> (<em>n</em>))。

<a id="b82"></a>

### 转置对称性

<a id="b83"></a>

|   |   |   |
| --- | --- | --- |
| <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) | 当且仅当 | <em>g</em>(<em>n</em>) = Ω(<em>f</em> (<em>n</em>)), |
| <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>)) | 当且仅当 | <em>g</em>(<em>n</em>) = <em>ω</em>(<em>f</em> (<em>n</em>)). |

<a id="b84"></a>

由于这些性质对渐近记号成立，因此我们可以把两个函数 <em>f</em> 和 <em>g</em> 的渐近比较与两个实数 <em>a</em> 和 <em>b</em> 的比较进行类比：

<a id="b85"></a>

|   |   |   |
| --- | --- | --- |
| <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) | 类似于 | <em>a</em> ≤ <em>b</em>, |
| <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) | 类似于 | <em>a</em> ≥ <em>b</em>, |
| <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) | 类似于 | <em>a</em> = <em>b</em>, |
| <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>)) | 类似于 | <em>a</em> &lt; <em>b</em>, |
| <em>f</em> (<em>n</em>) = <em>ω</em>(<em>g</em>(<em>n</em>)) | 类似于 | <em>a</em> &gt; <em>b</em>. |

<a id="b86"></a>

若 <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>))，就称 <em>f</em> (<em>n</em>) 渐近小于 <em>g</em>(<em>n</em>)，若 <em>f</em> (<em>n</em>) = <em>ω</em>(<em>g</em>(<em>n</em>))，就称 <em>f</em> (<em>n</em>) 渐近大于 <em>g</em>(<em>n</em>)。

<a id="b87"></a>

不过，实数有一条性质不能推广到渐近记号：

<a id="b88"></a>

三分律：对任意两个实数 <em>a</em> 和 <em>b</em>，以下关系中必有且仅有一个成立：<em>a</em> &lt; <em>b</em>, <em>a</em> = <em>b</em> 或 <em>a</em> &gt; <em>b</em>。

<a id="b89"></a>

尽管任意两个实数都可以比较，但并非所有函数都能做渐近比较。也就是说，对于两个函数 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>)，可能出现 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 和 <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) 均不成立的情形。例如，无法用渐近记号比较函数 <em>n</em> 和 <em>n</em><sup>1 + sin <em>n</em></sup>，因为 <em>n</em><sup>1 + sin <em>n</em></sup> 中的指数在 0 与 2 之间振荡，并取遍其间所有值。

<a id="b90"></a>

### 练习

<a id="b91"></a>

<strong>3.2-1</strong> 设 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 为渐近非负函数。利用 Θ 记号的基本定义，证明 max {<em>f</em> (<em>n</em>), <em>g</em>(<em>n</em>)} = Θ(<em>f</em> (<em>n</em>) + <em>g</em>(<em>n</em>))。

[答案](clrs-sup-3-s-3-2-1.md#b0) · [手册](clrs-sup-2-s-3-2-1.md#b0)

<a id="b92"></a>

<strong>3.2-2</strong> 解释为什么“算法 <em>A</em> 的运行时间至少为 <em>O</em>(<em>n</em><sup>2</sup>)”这一说法没有意义。

[答案](clrs-sup-3-s-3-2-2.md#b0) · [手册](clrs-sup-2-s-3-2-2.md#b0)

<a id="b93"></a>

<strong>3.2-3</strong> 2<sup><em>n</em> + 1</sup> = <em>O</em>(2<sup><em>n</em></sup>) 是否成立？2<sup>2<em>n</em></sup> = <em>O</em>(2<sup><em>n</em></sup>) 是否成立？

[答案](clrs-sup-3-s-3-2-3.md#b0) · [手册](clrs-sup-2-s-3-2-3.md#b0)

<a id="b94"></a>

<strong>3.2-4</strong> 证明[定理 3.1](clrs-3-2.md#b24)。

[答案](clrs-sup-3-s-3-2-4.md#b0) · [手册](clrs-sup-2-s-3-2-4.md#b0)

<a id="b95"></a>

<strong>3.2-5</strong> 证明一个算法的运行时间为 Θ(<em>g</em>(<em>n</em>))，当且仅当它的最坏情况运行时间为 <em>O</em>(<em>g</em>(<em>n</em>)) 且最好情况运行时间为 Ω(<em>g</em>(<em>n</em>))。

[答案](clrs-sup-3-s-3-2-5.md#b0) · [手册](clrs-sup-2-s-3-2-5.md#b0)

<a id="b96"></a>

<strong>3.2-6</strong> 证明 <em>o</em>(<em>g</em>(<em>n</em>)) ∩ <em>ω</em>(<em>g</em>(<em>n</em>)) 是空集。

[答案](clrs-sup-3-s-3-2-6.md#b0) · [手册](clrs-sup-2-s-3-2-6.md#b0)

<a id="b97"></a>

<strong>3.2-7</strong> 我们可以把渐近记号推广到有两个参数 <em>n</em> 和 <em>m</em> 的情形，它们可以按不同速率独立地趋于 ∞。给定函数 <em>g</em>(<em>n</em>, <em>m</em>)，用 <em>O</em>(<em>g</em>(<em>n</em>, <em>m</em>)) 表示如下函数集合

[答案](clrs-sup-3-s-3-2-7.md#b0) · [手册](clrs-sup-2-s-3-2-7.md#b0)

<a id="b98"></a>

<em>O</em>(<em>g</em>(<em>n</em>, <em>m</em>)) = {<em>f</em> (<em>n</em>, <em>m</em>)：存在正常量 <em>c</em>, <em>n</em><sub>0</sub> 和 <em>m</em><sub>0</sub>，使得对满足 <em>n</em> ≥ <em>n</em><sub>0</sub> 或 <em>m</em> ≥ <em>m</em><sub>0</sub> 的所有取值，均有 0 ≤ <em>f</em> (<em>n</em>, <em>m</em>) ≤ <em>cg</em>(<em>n</em>, <em>m</em>)}。

<a id="b99"></a>

给出 Ω(<em>g</em>(<em>n</em>, <em>m</em>)) 和 Θ(<em>g</em>(<em>n</em>, <em>m</em>)) 的相应定义。
