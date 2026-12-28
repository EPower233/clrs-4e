# ★ 4.7 Akra–Bazzi 递归式

原版第 170–175 页 · [English](../en/clrs-4-7.md) · [目录](../目录.md)

<a id="b0"></a>

本节概述与分治递归式有关的两个高级专题。第一个专题处理使用向下取整和向上取整时出现的技术细节，第二个专题讨论用来求解复杂分治递归式的 Akra-Bazzi 方法，这个方法要用到一点微积分。

<a id="b1"></a>

具体说来，我们将考察 M. Akra 和 L. Bazzi [\[13\]](clrs-bibliography.md#b12) 最早研究的一类分治算法递归式。这些 Akra-Bazzi 递归式具有如下形式。

<a id="b2"></a>

$$
T(n)=f(n)+\sum_{i=1}^k a_iT\left(\frac{n}{b_i}\right)\,,\tag{4.22}
$$

<a id="b3"></a>

其中，<em>k</em> 是正整数，常数 <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，<em>a</em><sub><em>k</em></sub> ∈ R 均严格大于 0，常数 <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>，…，<em>b</em><sub><em>k</em></sub> ∈ R 均严格大于 1，驱动函数 <em>f</em> (<em>n</em>) 在充分大的非负实数上有定义，且其本身非负。

<a id="b4"></a>

Akra-Bazzi 递归式推广了主定理所处理的那类递归式。主递归式刻画的是将问题分解成规模相同的子问题（不计向上和向下取整的影响）的分治算法的运行时间，Akra-Bazzi 递归式则可以描述将问题分解成规模不同的子问题的分治算法的运行时间。不过，主定理允许忽略向下取整和向上取整，而用 Akra-Bazzi 方法求解 Akra-Bazzi 递归式时，要处理这两种取整运算还需要一个额外的条件。

<a id="b5"></a>

在深入探讨 Akra-Bazzi 方法本身之前，先来了解在 Akra-Bazzi 递归式中忽略向下取整和向上取整有哪些限制。你已经知道，算法处理的输入，其规模通常是整数。不过，用实数对递归式做数学处理，往往比用整数容易，因为使用整数时，必须处理向下取整和向上取整，才能保证各项都有明确的定义。两者的差别似乎不大，对递归式来说也确实往往如此，但要在数学上做到正确，就必须谨慎对待所作的假设。我们的最终目的是理解算法，无意纠缠于数学上千奇百怪的边界情形，所以我们希望既简便又严谨。如何才能在简便地处理向下取整和向上取整的同时，依然保证严谨性呢？

<a id="b6"></a>

从数学角度看，处理向下取整和向上取整的难点在于，有些驱动函数的行为可能极其古怪。因此，一般不能在 Akra-Bazzi 递归式中忽略向下取整和向上取整。好在我们研究算法时遇到的大多数驱动函数性质都很好，是否取整并无影响。

<a id="b7"></a>

### 多项式增长条件

<a id="b8"></a>

如果式 (4.22) 中的驱动函数 <em>f</em> (<em>n</em>) 具有下面所说的良好性质，就可以去掉向下取整和向上取整。

<a id="b9"></a>

> 设函数 <em>f</em> (<em>n</em>) 在所有充分大的正实数上有定义。若存在常数 n̂ &gt; 0 使下列条件成立，就称该函数满足多项式增长条件。对于每个常数 <em>ϕ</em> ≥ 1，都存在一个常数 <em>d</em> &gt; 1（取决于 <em>ϕ</em>），使得对所有 1 ≤ <em>ψ</em> ≤ <em>ϕ</em> 和 n ≥ n̂ 都有 <em>f</em> (<em>n</em>)/<em>d</em> ≤ <em>f</em> (<em>ψ n</em>) ≤ <em>df</em> (<em>n</em>)。

<a id="b10"></a>

这个定义可能是本教材中最难理解的定义之一。粗略地说，它要求 <em>f</em> (<em>n</em>) 满足 <em>f</em> (Θ(<em>n</em>)) = Θ(<em>f</em> (<em>n</em>)) 这一性质，不过多项式增长条件实际上略强一些（见[练习 4.7-4](clrs-4-7.md#b34)）。这个定义还意味着 <em>f</em> (<em>n</em>) 是渐近正的（见[练习 4.7-3](clrs-4-7.md#b33)）。

<a id="b11"></a>

满足多项式增长条件的函数包括形如 <em>f</em> (<em>n</em>) = Θ(<em>n</em><sup><em>α</em></sup> lg<sup><em>β</em></sup> <em>n</em> lg lg<sup><em>γ</em></sup><em>n</em>) 的任何函数，其中 <em>α</em>, <em>β</em> 和 <em>γ</em> 为常数。本书用到的具有多项式界的函数大多满足这个条件。指数函数和超指数函数不满足该条件（例如，见[练习 4.7-2](clrs-4-7.md#b31)），还有一些具有多项式界的函数也不满足该条件。

<a id="b12"></a>

### “良好”递归式中的向下取整与向上取整

<a id="b13"></a>

当 Akra-Bazzi 递归式中的驱动函数满足多项式增长条件时，向下取整和向上取整不会改变解的渐近行为。下面的定理形式化地表述了这一结论，这里不加证明。

<a id="b14"></a>

> 定理 4.5

<a id="b15"></a>

设 <em>T</em> (<em>n</em>) 是定义在非负实数上满足递归式 (4.22) 的函数，其中 <em>f</em> (<em>n</em>) 满足多项式增长条件。另设 <em>T</em> <sup>′</sup>(<em>n</em>) 是定义在自然数上的函数，也满足递归式 (4.22)，只是其中的每个 <em>T</em> (<em>n</em>/<em>b</em><sub><em>i</em></sub>) 都替换为 <em>T</em> (⌈<em>n</em>/<em>b</em><sub><em>i</em></sub>⌉) 或 <em>T</em> (⌊<em>n</em>/<em>b</em><sub><em>i</em></sub>⌋)。则有 <em>T</em> <sup>′</sup>(<em>n</em>) = Θ(<em>T</em> (<em>n</em>))。▪

<a id="b16"></a>

向下取整和向上取整相当于对递归中的自变量施加微小的扰动。由第 64 页的不等式 (3.2) 可知，这两种运算对自变量的扰动至多为 1。实际上，大得多的扰动也可以容许。只要递归式 (4.22) 中的驱动函数 <em>f</em> (<em>n</em>) 满足多项式增长条件，将任意一项 <em>T</em> (<em>n</em>/<em>b</em><sub><em>i</em></sub>) 替换为 <em>T</em> (<em>n</em>/<em>b</em><sub><em>i</em></sub> + <em>h</em><sub><em>i</em></sub>(<em>n</em>)) 就不会影响渐近解，这里要求存在某个常数 <em>ϵ</em> &gt; 0，使得对充分大的 <em>n</em> 有 |<em>h</em><sub><em>i</em></sub>(<em>n</em>)| = <em>O</em>(<em>n</em>/lg<sup>1+<em>ϵ</em></sup> <em>n</em>)。因此，分治算法的分解步骤稍微粗略一些，也不会影响其运行时间递归式的解。

<a id="b17"></a>

### Akra–Bazzi 方法

<a id="b18"></a>

顾名思义，Akra–Bazzi 方法是为求解 Akra–Bazzi 递归式 (4.22) 而设计的。正如刚才讨论的，借助[定理 4.5](clrs-4-7.md#b14)，即使存在向下取整、向上取整乃至更大的扰动，该方法仍然适用。使用这一方法时，先确定满足 ∑<sub>i=1</sub><sup>k</sup> a<sub>i</sub>/b<sub>i</sub><sup>p</sup> = 1 的唯一实数 <em>p</em>。这样的 <em>p</em> 总是存在，因为当 <em>p</em> → –∞ 时，和式趋于 ∞，随着 <em>p</em> 增大，和式不断减小，而当 <em>p</em> → ∞ 时，和式趋于 0。Akra–Bazzi 方法随后给出递归式的解为

<a id="b19"></a>

$$
T(n)=\Theta\left(n^p\left(1+\int_1^n\frac{f(x)}{x^{p+1}}\,dx\right)\right)\,.\tag{4.23}
$$

<a id="b20"></a>

举个例子，考虑递归式

<a id="b21"></a>

$$
T(n) = T\left(\frac{n}{5}\right) + T\left(\frac{7n}{10}\right) + n.\tag{4.24}
$$

<a id="b22"></a>

当我们研究从 <em>n</em> 个数的集合中选出第 <em>i</em> 小元素的算法时，会在第 240 页看到类似的递归式 (9.1)。这个递归式具有式 (4.22) 的形式，其中 <em>a</em><sub>1</sub> = <em>a</em><sub>2</sub> = 1, <em>b</em><sub>1</sub> = 5, <em>b</em><sub>2</sub> = 10/7，且 <em>f</em> (<em>n</em>) = <em>n</em>。根据 Akra-Bazzi 方法，要求解它，应先确定满足下式的唯一的 <em>p</em>。

<a id="b23"></a>

$$
\left(\frac15\right)^p+\left(\frac7{10}\right)^p=1\,.
$$

<a id="b24"></a>

求解 <em>p</em> 有些麻烦，结果为 <em>p</em> = 0.83978 …，不过，即使不知道 <em>p</em> 的精确值，也可以解出递归式。注意到 (1/5)<sup>0</sup> + (7/10)<sup>0</sup> = 2，且 (1/5)<sup>1</sup> + (7/10)<sup>1</sup> = 9/10，因此 <em>p</em> 落在 0 &lt; <em>p</em> &lt; 1 的范围内。对于 Akra-Bazzi 方法来说，知道这一点就足以求得解了。我们将用到微积分中的一个结论，即若 <em>k</em> ≠ –1，则 ∫ <em>x</em><sup><em>k</em></sup><em>dx</em> = <em>x</em><sup><em>k</em> + 1</sup>/(<em>k</em> + 1)，这里取 <em>k</em> = – <em>p</em> ≠ –1。利用 Akra-Bazzi 解式 (4.23)，得到

<a id="b25"></a>

$$
\begin{aligned}T(n)&=\Theta\left(n^p\left(1+\int_1^n\frac{f(x)}{x^{p+1}}\,dx\right)\right)\\&=\Theta\left(n^p\left(1+\int_1^n x^{-p}\,dx\right)\right)\\&=\Theta\left(n^p\left(1+\left[\frac{x^{1-p}}{1-p}\right]_1^n\right)\right)\\&=\Theta\left(n^p\left(1+\left(\frac{n^{1-p}}{1-p}-\frac1{1-p}\right)\right)\right)\\&=\Theta(n^p\cdot\Theta(n^{1-p}))&&\text{（因为 }1-p\text{ 是正常数）}\\&=\Theta(n)&&\text{（由思考题 3-5(d)）}\,.\end{aligned}
$$

<a id="b26"></a>

虽然 Akra-Bazzi 方法比主定理的适用范围更广，但它需要用到微积分，有时还得多作一些推理。如果想忽略向下取整和向上取整，还必须确保驱动函数满足多项式增长条件，好在这一点很少成为问题。在适用时，主方法用起来简单得多，不过它只适用于各子问题规模大致相同的情况。两者都是你分析算法时的好工具。

<a id="b27"></a>

### 练习

<a id="b28"></a>

★ 4.7-1 考虑实数上的 Akra–Bazzi 递归式 <em>T</em> (<em>n</em>)，其形式如递归式 (4.22) 所示。定义 <em>T</em> <sup>′</sup>(<em>n</em>) 如下：

<a id="b29"></a>

$$
T'(n)=cf(n)+\sum_{i=1}^k a_i T'\left(\frac{n}{b_i}\right)\,,
$$

<a id="b30"></a>

其中 <em>c</em> &gt; 0 为常量。证明无论 <em>T</em> (<em>n</em>) 的隐含初始条件是什么，总能为 <em>T</em> <sup>′</sup>(<em>n</em>) 选取适当的初始条件，使得对所有 <em>n</em> &gt; 0 都有 <em>T</em> <sup>′</sup>(<em>n</em>) = <em>cT</em> (<em>n</em>)。由此得出，在任何 Akra–Bazzi 递归式中，去掉驱动函数上的渐近记号都不会影响递归式的渐近解。

<a id="b31"></a>

<strong>4.7-2</strong>

<a id="b32"></a>

证明 <em>f</em> (<em>n</em>) = <em>n</em><sup>2</sup> 满足多项式增长条件，而 <em>f</em>(<em>n</em>) = 2<sup><em>n</em></sup> 不满足该条件。

<a id="b33"></a>

<strong>4.7-3</strong> 设 <em>f</em> (<em>n</em>) 是满足多项式增长条件的函数。证明 <em>f</em> (<em>n</em>) 渐近为正，即存在常量 <em>n</em><sub>0</sub> ≥ 0，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 <em>f</em> (<em>n</em>) ≥ 0。

<a id="b34"></a>

★ 4.7-4 举出一个函数 <em>f</em> (<em>n</em>) 的例子，使其不满足多项式增长条件，但仍有 <em>f</em> (Θ(<em>n</em>)) = Θ(<em>f</em> (<em>n</em>))。

<a id="b35"></a>

<strong>4.7-5</strong> 用 Akra–Bazzi 方法求解下列递归式。

<a id="b36"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + <em>T</em> (<em>n</em>/3) + <em>T</em> (<em>n</em>/6) + <em>n</em> lg <em>n</em>.

<a id="b37"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/3) + 8<em>T</em> (<em>n</em>/4) + <em>n</em><sup>2</sup>/lg <em>n</em>.

<a id="b38"></a>

<strong><em>c.</em></strong> <em>T</em> (<em>n</em>) = (2/3)<em>T</em> (<em>n</em>/3) + (1/3)<em>T</em> (2<em>n</em>/3) + lg <em>n</em>.

<a id="b39"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = (1/3)<em>T</em> (<em>n</em>/3) + 1/<em>n</em>.

<a id="b40"></a>

<strong><em>e.</em></strong> <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/3) + 3<em>T</em> (2<em>n</em>/3) + <em>n</em><sup>2</sup>.

<a id="b41"></a>

★ 4.7-6 用 Akra–Bazzi 方法证明连续主定理。
