# 4.3 用代入法求解递归式

原版第 138–144 页 · [English](../en/clrs-4-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-4-3.md#b0) · [手册](clrs-sup-2-l-4-3.md#b0)

参校 · 中文第 3 版 · 4.3 用代入法求解递归式 · 第 61 页

<a id="b0"></a>

现在你已经看到递归式如何刻画分治算法的运行时间，下面来学习如何求解递归式。本节先介绍代入法，它是本章介绍的 4 种方法中最通用的一种。代入法分为两步。

<a id="b1"></a>

1\. 用符号表示常数，猜测解的形式。

<a id="b2"></a>

2\. 用数学归纳法证明所猜测的解成立，并求出其中的常数。

<a id="b3"></a>

为了应用归纳假设，你要把猜测的解代入，替换自变量取较小值时的函数值，“代入法”由此得名。这个方法很有用，但你必须猜出答案的形式。要作出恰当的猜测似乎很难，不过稍加练习就能很快培养出直觉。

<a id="b4"></a>

你可以用代入法证明递归式的上界或下界。通常最好不要试图同时证明两者。也就是说，先证明一个 <em>O</em> 界，再证明一个 Ω 界，而不必试图直接证明 Θ 界。两者结合就能给出一个 Θ 界（见第 56 页的[定理 3.1](clrs-3-2.md#b24)）。

<a id="b5"></a>

作为使用代入法的例子，我们来确定以下递归式的一个渐近上界。

<a id="b6"></a>

$$
T(n) = 2T\!\left(\left\lfloor\frac{n}{2}\right\rfloor\right)+\Theta(n).\tag{4.11}
$$

<a id="b7"></a>

这个递归式与第 41 页归并排序的递归式 [(2.3)](clrs-2-3.md#b41) 相似，只是多了向下取整函数，以保证 <em>T</em> (<em>n</em>) 定义在整数上。我们猜测它的渐近上界也相同，即 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>)，并用代入法来证明这个猜测。

<a id="b8"></a>

我们采用的归纳假设是，对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 <em>T</em> (<em>n</em>) ≤ <em>c n</em> lg <em>n</em>。等弄清楚常数 <em>c</em> &gt; 0 和 <em>n</em><sub>0</sub> &gt; 0 需要满足哪些约束之后，再确定它们的具体取值。如果能证明这个归纳假设，就可以断定 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>)。直接用 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>) 作为归纳假设是有风险的，因为常数很重要，稍后讨论容易犯的错误时我们就会看到这一点。

<a id="b9"></a>

按照归纳假设，这个界对所有大于或等于 <em>n</em><sub>0</sub> 且小于 <em>n</em> 的数成立。因此，特别地，若 <em>n</em> ≥ 2<em>n</em><sub>0</sub>，这个界就对 ⌊<em>n</em>/2⌋ 成立，从而得到 <em>T</em> (⌊<em>n</em>/2 ⌋) ≤ <em>c</em> ⌊<em>n</em>/2⌋ lg(⌊<em>n</em>/2⌋)。代入递归式 [(4.11)](clrs-4-3.md#b6)（这也正是“代入”法名称的由来），得到

<a id="b10"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left\lfloor\frac n2\right\rfloor\lg\!\left(\left\lfloor\frac n2\right\rfloor\right)\right)+\Theta(n)\\&\le 2\left(c\left(\frac n2\right)\lg\!\left(\frac n2\right)\right)+\Theta(n)\\&=cn\lg\!\left(\frac n2\right)+\Theta(n)\\&=cn\lg n-cn\lg 2+\Theta(n)\\&=cn\lg n-cn+\Theta(n)\\&\le cn\lg n,\end{aligned}
$$

<a id="b11"></a>

其中，只要约束常数 <em>n</em><sub>0</sub> 和 <em>c</em> 使它们足够大，保证当 <em>n</em> ≥ 2<em>n</em><sub>0</sub> 时，<em>cn</em> 不小于 Θ(<em>n</em>) 项所隐藏的匿名函数，最后一步便成立。

<a id="b12"></a>

我们已经证明归纳假设在归纳情形下成立，但还需证明它在归纳的基本情形下成立，即当 <em>n</em><sub>0</sub> ≤ <em>n</em> &lt; 2<em>n</em><sub>0</sub> 时有 <em>T</em> (<em>n</em>) ≤ <em>cn</em> lg <em>n</em>。只要 <em>n</em><sub>0</sub> &gt; 1（这是对 <em>n</em><sub>0</sub> 的一个新约束），就有 lg <em>n</em> &gt; 0，从而有 <em>n</em> lg <em>n</em> &gt; 0。因此，取 <em>n</em><sub>0</sub> = 2。由于递归式 [(4.11)](clrs-4-3.md#b6) 没有明确给出基本情形，按照我们的约定，<em>T</em> (<em>n</em>) 是算法递归式，这意味着 <em>T</em> (2) 和 <em>T</em> (3) 都是常数（如果它们描述的是实际程序在规模为 2 或 3 的输入上的最坏情况运行时间，理应如此）。取 <em>c</em> = max {<em>T</em> (2), <em>T</em> (3)}，便有 <em>T</em> (2) ≤ <em>c</em> &lt; (2 lg 2)<em>c</em> 和 <em>T</em> (3) ≤ <em>c</em> &lt; (3 lg 3)<em>c</em>，从而证明归纳假设在基本情形下成立。

<a id="b13"></a>

因此，对所有 <em>n</em> ≥ 2 都有 <em>T</em> (<em>n</em>) ≤ <em>cn</em> lg <em>n</em>，这就意味着递归式 [(4.11)](clrs-4-3.md#b6) 的解为 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b14"></a>

在算法文献中，人们很少把代入法证明写得如此详细，对基本情形的处理尤其如此。这是因为对大多数算法中的分治递归式，基本情形的处理方式都大同小异。取一个方便的正常数 <em>n</em><sub>0</sub>，再取某个常数 n′<sub>0</sub> &gt; n<sub>0</sub>，使得对 n ≥ n′<sub>0</sub>，递归式总会在规模介于 <em>n</em><sub>0</sub> 与 n′<sub>0</sub> 之间的某个常数规模的基本情形处终止。以这段取值范围作为归纳基础。（本例取 n′<sub>0</sub> = 2n<sub>0</sub>。）这样一来，只要把首项的常系数（如本例中的 <em>c</em>）选得足够大，就能使归纳假设对从 <em>n</em><sub>0</sub> 到 n′<sub>0</sub> 的所有取值都成立。这通常一目了然，无须详述。

<a id="b15"></a>

### 如何作出合理的猜测

<a id="b16"></a>

遗憾的是，对于任意递归式，并没有一种通用方法能正确猜出最紧的渐近解。要作出恰当的猜测，需要经验，偶尔还需要创造力。好在学习一些求解递归式的启发式技巧，再多尝试一些递归式来积累经验，就能帮助你掌握猜测的窍门。你还可以借助[第 4.4 节](clrs-4-4.md)将要介绍的递归树来作出恰当的猜测。

<a id="b17"></a>

如果某个递归式与你以前见过的递归式相似，猜测它们的解也相似就很合理。例如，考虑如下递归式。

<a id="b18"></a>

$$
T(n)=2T\!\left(\frac n2+17\right)+\Theta(n),
$$

<a id="b19"></a>

这个递归式定义在实数上。它看起来有些像归并排序的递归式 [(2.3)](clrs-2-3.md#b41)，但由于右边 <em>T</em> 的自变量中多加了一个“17”，因而更复杂。不过，凭直觉，这个额外的项不应对递归式的解产生实质性影响。当 <em>n</em> 很大时，<em>n</em>/2 和 <em>n</em>/2 + 17 的相对差异并不大，两者都将 <em>n</em> 大致减半。因此，猜测 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>) 是合理的，你可以用代入法验证这一猜测是正确的（见[练习 4.3-1](clrs-4-3.md#b44)）。

<a id="b20"></a>

另一种作出恰当猜测的方法是先确定递归式较宽松的上、下界，再逐步缩小不确定的范围。例如，由于递归式 [(4.11)](clrs-4-3.md#b6) 含有 Θ(<em>n</em>) 这一项，你可以先从下界 <em>T</em> (<em>n</em>) = Ω(<em>n</em>) 入手，并证明一个初步的上界 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>)。然后，一方面尝试降低上界，另一方面尝试提高下界，直到两者趋向正确的渐近紧确解，本例中即 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。

<a id="b21"></a>

### 一个技巧——减去低阶项

<a id="b22"></a>

有时你也许已经正确猜出了递归式的解的渐近紧界，却不知为何在归纳证明中总是推导不下去。问题往往出在归纳假设不够强。解决这个问题有个诀窍：碰到这种障碍时，从原先猜测的式子中减去一个低阶项，修正你的猜测。这样一来，数学推导往往就能顺利进行了。

<a id="b23"></a>

考虑如下递归式：

<a id="b24"></a>

$$
T(n)=2T\!\left(\frac n2\right)+\Theta(1)\tag{4.12}
$$

<a id="b25"></a>

它定义在实数集上。我们猜测解为 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>)，并尝试证明当 <em>n</em> ≥ <em>n</em><sub>0</sub> 时有 <em>T</em> (<em>n</em>) ≤ <em>cn</em>，其中常数 <em>c</em>, <em>n</em><sub>0</sub> &gt; 0 要选取得当。把猜测代入递归式，得到

<a id="b26"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left(\frac n2\right)\right)+\Theta(1)\\&=cn+\Theta(1),\end{aligned}
$$

<a id="b27"></a>

遗憾的是，无论怎样选择 <em>c</em>，都不能由此推出 <em>T</em> (<em>n</em>) ≤ <em>cn</em>。我们也许会想试试猜一个更大的界，比如 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>)。这个较大的界虽然成立，但只能给出一个较松的上界。事实上，我们最初猜测的 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>) 是正确的，而且是紧的。不过，要证明它正确，就必须加强归纳假设。

<a id="b28"></a>

直观来看，我们的猜测几乎就对了，只差一个低阶项 Θ(1)。尽管如此，数学归纳法要求我们严格按照归纳假设的形式来证明。来试试前面说的诀窍，从原先猜测的式子中减去一个低阶项：<em>T</em> (<em>n</em>) ≤ <em>cn</em> – <em>d</em>，其中 <em>d</em> ≥ 0 是常数。现在有

<a id="b29"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left(\frac n2\right)-d\right)+\Theta(1)\\&=cn-2d+\Theta(1)\\&\le cn-d-(d-\Theta(1))\\&\le cn-d\end{aligned}
$$

<a id="b30"></a>

只要选取的 <em>d</em> 大于 Θ 记号所隐藏的那个未指明的上界常数即可。减去低阶项果然奏效！当然，别忘了处理基本情况，即选取足够大的常数 <em>c</em>，使 <em>cn</em> – <em>d</em> 能盖过隐含的各个基本情况的值。

<a id="b31"></a>

你或许会觉得减去低阶项的想法有违直觉。毕竟，如果推导不下去，难道不该把猜测的界增大吗？未必！当递归式中含有多次递归调用时（递归式 [(4.12)](clrs-4-3.md#b24) 含有两次），如果给猜测的式子加上一个低阶项，那么每次递归调用都会使这个低阶项加上一次。这样做会让你离归纳假设更远。反过来，如果从猜测的式子中减去一个低阶项，那么每次递归调用都可以减去一次这个低阶项。在上面的例子中，由于 <em>T</em> (<em>n</em>/2) 的系数为 2，我们减去了两次常数 <em>d</em>。最后得到不等式 <em>T</em> (<em>n</em>) ≤ <em>cn</em> – <em>d</em> – (<em>d</em> – Θ(1))，于是很容易就为 <em>d</em> 找到了合适的值。

<a id="b32"></a>

### 避免常见错误

<a id="b33"></a>

用代入法时，应避免在归纳假设中使用渐近记号，因为这样很容易出错。例如，对于递归式 [(4.11)](clrs-4-3.md#b6)，如果我们贸然把 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>) 作为归纳假设，就能错误地“证明”<em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>)：

<a id="b34"></a>

$$
\begin{aligned}T(n)&\le 2\cdot O\!\left(\left\lfloor\frac n2\right\rfloor\right)+\Theta(n)\\&=2\cdot O(n)+\Theta(n)\\&=O(n).\quad\Longleftarrow\ \text{错误！}\end{aligned}
$$

<a id="b35"></a>

这种推理的问题在于，<em>O</em> 记号所隐藏的常数发生了变化。只要显式写出常数，再把“证明”重复一遍，就能揭露其中的谬误。

<a id="b36"></a>

作为归纳假设，设 <em>T</em>(<em>n</em>) ≤ <em>cn</em> 对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都成立，其中 <em>c</em>, <em>n</em><sub>0</sub> &gt; 0 是常数。重复上述不等式链的前两步，得到 <em>T</em> (<em>n</em>) ≤ 2(<em>c</em> ⌊<em>n</em>/2⌋) + Θ(<em>n</em>) ≤ <em>cn</em> + Θ(<em>n</em>)。

<a id="b37"></a>

现在，确实有 <em>cn</em> + Θ(<em>n</em>) = <em>O</em>(<em>n</em>)，但 <em>O</em> 记号所隐藏的常数必须大于 <em>c</em>，因为 Θ(<em>n</em>) 所隐藏的未指明的函数是渐近为正的。我们无法再走第三步得出 <em>cn</em> + Θ(<em>n</em>) ≤ <em>cn</em> 的结论，谬误就此显露出来。

<a id="b38"></a>

使用代入法，或更一般地使用数学归纳法时，务必注意，任何渐近记号所隐藏的常数在整个证明过程中都必须保持不变。因此，最好避免在归纳假设中使用渐近记号，把各个常数都明确地写出来。

<a id="b39"></a>

下面是另一个错误运用代入法的例子，试图证明递归式 [(4.11)](clrs-4-3.md#b6) 的解为 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>)。我们猜测 <em>T</em> (<em>n</em>) ≤ <em>cn</em>，然后作如下推导：

<a id="b40"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left\lfloor\frac n2\right\rfloor\right)+\Theta(n)\\&\le cn+\Theta(n)\\&=O(n),\quad\Longleftarrow\ \text{错误！}\end{aligned}
$$

<a id="b41"></a>

理由是 <em>c</em> 为正常数。错误源于没有分清我们的目标（证明 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>)）和归纳假设（要证明 <em>T</em> (<em>n</em>) ≤ <em>cn</em>）之间的区别。使用代入法时，或者说在任何归纳证明中，都必须严格证明归纳假设所陈述的命题。

<a id="b42"></a>

在本例中，我们必须明确证明 <em>T</em>(<em>n</em>) ≤ <em>cn</em>，才能说明 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>)。

<a id="b43"></a>

### 练习

<a id="b44"></a>

<strong>4.3-1</strong> 用代入法证明，下列各个定义在实数集上的递归式都具有所给出的渐近解：

[答案](clrs-sup-3-s-4-3-1.md#b0) · [手册](clrs-sup-2-s-4-3-1.md#b0)

<a id="b45"></a>

a. <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + <em>n</em> 的解为 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>)。

<a id="b46"></a>

b. <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + Θ(1) 的解为 <em>T</em> (<em>n</em>) = <em>O</em>(lg <em>n</em>)。

<a id="b47"></a>

c. <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em> 的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。

<a id="b48"></a>

d. <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2 + 17) + <em>n</em> 的解为 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b49"></a>

e. <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/3) + Θ(<em>n</em>) 的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em>)。

<a id="b50"></a>

f. <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>) 的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>)。

<a id="b51"></a>

<strong>4.3-2</strong> 递归式 <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2)+<em>n</em> 的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>)。说明以 <em>T</em> (<em>n</em>) ≤ <em>cn</em><sup>2</sup> 为假设时，代入法证明会失败。然后说明如何通过减去一个低阶项使代入法证明成功。

[答案](clrs-sup-3-s-4-3-2.md#b0) · [手册](clrs-sup-2-s-4-3-2.md#b0)

<a id="b52"></a>

<strong>4.3-3</strong> 递归式 <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em> – 1) + 1 的解为 <em>T</em> (<em>n</em>) = <em>O</em>(2<sup><em>n</em></sup>)。说明以 <em>T</em> (<em>n</em>) ≤ <em>c</em> 2<sup><em>n</em></sup> 为假设时，代入法证明会失败，其中 <em>c</em> &gt; 0 为常数。然后说明如何通过减去一个低阶项使代入法证明成功。

[答案](clrs-sup-3-s-4-3-3.md#b0) · [手册](clrs-sup-2-s-4-3-3.md#b0)
