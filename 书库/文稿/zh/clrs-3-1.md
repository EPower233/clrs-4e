# 3.1 O 记号、Ω 记号与 Θ 记号

原版第 86–91 页 · [English](../en/clrs-3-1.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-3-2.md#b0) · [手册](clrs-sup-2-l-3-2.md#b0)

参校 · 中文第 3 版 · 3.1 渐近记号 · 第 39 页

<a id="b0"></a>

[第 2 章](clrs-2.md)分析插入排序在最坏情况下的运行时间时，我们从下面这个复杂的表达式出发。

<a id="b1"></a>

$$
\begin{aligned}&\left(\frac{c_5}2+\frac{c_6}2+\frac{c_7}2\right)n^2+\left(c_1+c_2+c_4+\frac{c_5}2-\frac{c_6}2-\frac{c_7}2+c_8\right)n\\&\quad-(c_2+c_4+c_5+c_8)\,.\end{aligned}
$$

<a id="b2"></a>

接着，我们舍去低阶项 (<em>c</em><sub>1</sub> + <em>c</em><sub>2</sub> + <em>c</em><sub>4</sub> + <em>c</em><sub>5</sub>/2 – <em>c</em><sub>6</sub>/2 – <em>c</em><sub>7</sub>/2 + <em>c</em><sub>8</sub>)<em>n</em> 和 <em>c</em><sub>2</sub> + <em>c</em><sub>4</sub> + <em>c</em><sub>5</sub> + <em>c</em><sub>8</sub>，并忽略 <em>n</em><sup>2</sup> 的系数 <em>c</em><sub>5</sub>/2 + <em>c</em><sub>6</sub>/2 + <em>c</em><sub>7</sub>/2。这样就只剩下因子 <em>n</em><sup>2</sup>，用 Θ 记号将其写成 Θ(<em>n</em><sup>2</sup>)。我们就用这种方式刻画算法的运行时间，即舍去低阶项和最高次项的系数，采用一种着眼于运行时间增长率的记号。

<a id="b3"></a>

Θ 记号并非唯一的此类“渐近记号”。本节还将介绍其他形式的渐近记号。我们先直观地认识这些记号，再回过头来看插入排序，了解如何应用这些记号。下一节将给出这些渐近记号的正式定义以及使用约定。

<a id="b4"></a>

在深入讨论具体内容之前，请记住，下面介绍的渐近记号在设计上适用于刻画一般的函数。只是我们最感兴趣的函数恰好表示算法的运行时间。渐近记号也适用于刻画算法其他方面（例如所占用的空间量）的函数，甚至适用于与算法毫无关系的函数。

<a id="b5"></a>

### 大 O 记号

<a id="b6"></a>

<em>O</em> 记号刻画函数渐近行为的上界。换句话说，它根据最高阶项说明函数的增长速度不会超过某个速率。例如，考虑函数 7<em>n</em><sup>3</sup> + 100<em>n</em><sup>2</sup> – 20<em>n</em> + 6。其最高阶项是 7<em>n</em><sup>3</sup>，因此我们说这个函数的增长速率是 <em>n</em><sup>3</sup>。由于这个函数的增长不快于 <em>n</em><sup>3</sup>，我们可以写成它是 <em>O</em>(<em>n</em><sup>3</sup>)。你可能会感到意外，我们也可以说函数 7<em>n</em><sup>3</sup> + 100<em>n</em><sup>2</sup> – 20<em>n</em> + 6 是 <em>O</em>(<em>n</em><sup>4</sup>)。为什么呢？因为这个函数增长得比 <em>n</em><sup>4</sup> 慢，说它的增长不比后者快自然是正确的。你或许已经猜到，这个函数也是 <em>O</em>(<em>n</em><sup>5</sup>), <em>O</em>(<em>n</em><sup>6</sup>)，等等。更一般地，对于任意常数 <em>c</em> ≥ 3，它都是 <em>O</em>(<em>n</em><sup><em>c</em></sup>)。

<a id="b7"></a>

### 大 Ω 记号

<a id="b8"></a>

Ω 记号刻画函数渐近行为的下界。换句话说，与 <em>O</em> 记号一样，它也以最高阶项为依据，说明函数的增长速度至少达到某个速率。由于函数 7<em>n</em><sup>3</sup> + 100<em>n</em><sup>2</sup> – 20<em>n</em> + 6 的最高阶项增长得至少与 <em>n</em><sup>3</sup> 一样快，因此这个函数是 Ω(<em>n</em><sup>3</sup>)。这个函数也是 Ω(<em>n</em><sup>2</sup>) 和 Ω(<em>n</em>)。更一般地，对于任意常数 <em>c</em> ≤ 3，它都是 Ω(<em>n</em><sup><em>c</em></sup>)。

<a id="b9"></a>

### Θ 记号

<a id="b10"></a>

Θ 记号刻画函数渐近行为的一个紧确界。它同样依据最高阶项，表明函数恰好以某个速率增长。换句话说，Θ 记号从上、下两个方向刻画函数的增长率，每个方向上都只相差一个常数因子。这两个常数因子不必相等。

<a id="b11"></a>

如果能证明对于某个函数 <em>f</em> (<em>n</em>)，一个函数既是 <em>O</em>(<em>f</em> (<em>n</em>)) 又是 Ω(<em>f</em> (<em>n</em>))，那么就证明了该函数是 Θ(<em>f</em> (<em>n</em>))。（下一节将把这一事实表述为一条定理。）例如，由于函数 7<em>n</em><sup>3</sup> + 100<em>n</em><sup>2</sup> – 20<em>n</em> + 6 既是 <em>O</em>(<em>n</em><sup>3</sup>) 又是 Ω(<em>n</em><sup>3</sup>)，所以它也是 Θ(<em>n</em><sup>3</sup>)。

<a id="b12"></a>

### 以插入排序为例

<a id="b13"></a>

让我们再来看看插入排序，了解如何利用渐近记号说明它在最坏情况下的运行时间是 Θ(<em>n</em><sup>2</sup>)，而无须像[第 2 章](clrs-2.md)那样计算求和式。下面再次列出 [INSERTION-SORT](clrs-3-1.md#b14) 过程。

<a id="b14"></a>

```
INSERTION-SORT(A, n)
1  for i = 2 to n
2      key = A[i]
3      // 将 A[i] 插入已排序的子数组 A[1 : i – 1]。
4      j = i – 1
5      while j > 0 and A[j] > key
6          A[j + 1] = A[j]
7          j = j – 1
8      A[j + 1] = key
```

<a id="b15"></a>

观察伪代码的运行过程，我们能发现什么？这个过程含有嵌套循环。外层是一个 <strong>for</strong> 循环，无论待排序的值是什么，它都执行 <em>n</em> – 1 次。内层是一个 <strong>while</strong> 循环，迭代次数取决于待排序的值。循环变量 <em>j</em> 从 <em>i</em> – 1 开始，每迭代一次就减 1，直到它减至 0 或满足 <em>A</em>\[<em>j</em>\] ≤ <em>key</em> 为止。对于给定的 <em>i</em> 值，<strong>while</strong> 循环可能迭代 0 次、<em>i</em> – 1 次，或介于两者之间的任意次数。<strong>while</strong> 循环每次迭代时，执行 <strong>while</strong> 循环的循环体（第 6–7 行）都只需常量时间。

<a id="b16"></a>

<table><thead><tr><th scope="col" colspan="2"><i>A</i>[1 : <i>n</i>/3]</th><th scope="col" colspan="2"><i>A</i>[<i>n</i>/3 + 1 : 2<i>n</i>/3]</th><th scope="col" colspan="2"><i>A</i>[2<i>n</i>/3 + 1 : <i>n</i>]</th></tr></thead><tbody><tr><td colspan="2">最大的 <i>n</i>/3 个值<br>中的每一个都移动</td><td colspan="2">经过这 <i>n</i>/3 个<br>位置中的每一个</td><td colspan="2">到这 <i>n</i>/3 个位置<br>中的某个位置</td></tr><tr><td></td><td colspan="2">⤻</td><td colspan="2">⤻</td><td></td></tr></tbody></table>

<a id="b17"></a>

<strong>[图 3.1](clrs-3-1.md#b16)</strong> 插入排序的 Ω(<em>n</em><sup>2</sup>) 下界。如果前 <em>n</em>/3 个位置存放的是最大的 <em>n</em>/3 个值，那么每个这样的值都必须一次移动一个位置，经过中间 <em>n</em>/3 个位置中的每一个，最终到达最后 <em>n</em>/3 个位置中的某个位置。由于 <em>n</em>/3 个值中的每一个都至少要经过 <em>n</em>/3 个位置中的每一个，这种情况下所需的时间至少与 (<em>n</em>/3) (<em>n</em>/3) = <em>n</em><sup>2</sup>/9 成正比，即为 Ω(<em>n</em><sup>2</sup>)。

<a id="b18"></a>

根据这些观察，足以推断 INSERTION-SORT 在任何情况下的运行时间都是 <em>O</em>(<em>n</em><sup>2</sup>)，这个结论涵盖了所有输入。运行时间主要取决于内层循环。外层循环共迭代 <em>n</em> – 1 次，每次使内层循环至多迭代 <em>i</em> – 1 次，而 <em>i</em> 至多为 <em>n</em>，所以内层循环的总迭代次数至多为 (<em>n</em> – 1)(<em>n</em> – 1)，小于 <em>n</em><sup>2</sup>。由于内层循环每次迭代都耗费常数时间，内层循环所花的总时间至多为 <em>n</em><sup>2</sup> 的某个常数倍，即为 <em>O</em>(<em>n</em><sup>2</sup>)。

<a id="b19"></a>

稍微动点脑筋，还可以看出 INSERTION-SORT 在最坏情况下的运行时间是 Ω(<em>n</em><sup>2</sup>)。说一个算法在最坏情况下的运行时间是 Ω(<em>n</em><sup>2</sup>)，意思是存在某个正常数 <em>c</em>，使得对于超过某一阈值的每个输入规模 <em>n</em>，都至少有一个规模为 <em>n</em> 的输入，使该算法耗时至少为 <em>cn</em><sup>2</sup>。这并不一定意味着对所有输入，该算法都至少要花费 <em>cn</em><sup>2</sup> 时间。

<a id="b20"></a>

现在来看为什么 INSERTION-SORT 在最坏情况下的运行时间是 Ω(<em>n</em><sup>2</sup>)。一个值最终要落在其初始位置的右边，就一定在第 6 行被移动过。事实上，一个值最终要落在初始位置右边第 <em>k</em> 个位置上，第 6 行就必须执行 <em>k</em> 次。如[图 3.1](clrs-3-1.md#b16) 所示，假设 <em>n</em> 是 3 的倍数，这样就能将数组 <em>A</em> 分成每组 <em>n</em>/3 个位置的若干组。假设在 INSERTION-SORT 的输入中，最大的 <em>n</em>/3 个值占据数组的前 <em>n</em>/3 个位置 <em>A</em>\[1 : <em>n</em>/3\]。（它们在前 <em>n</em>/3 个位置中的相对次序无关紧要。）数组排好序后，这 <em>n</em>/3 个值中的每一个都会落在最后 <em>n</em>/3 个位置 <em>A</em>\[2<em>n</em>/3 + 1 : <em>n</em>\] 中的某个位置。为此，这 <em>n</em>/3 个值中的每一个都必须经过中间 <em>n</em>/3 个位置 <em>A</em>\[<em>n</em>/3 + 1 : 2<em>n</em>/3\] 中的每一个。这 <em>n</em>/3 个值每个都要一次移动一个位置地经过中间这 <em>n</em>/3 个位置，为此第 6 行对每个值都至少要执行 <em>n</em>/3 次。由于至少有 <em>n</em>/3 个值各自至少要经过 <em>n</em>/3 个位置，INSERTION-SORT 在最坏情况下所需的时间至少与 (<em>n</em>/3)(<em>n</em>/3) = <em>n</em><sup>2</sup>/9 成正比，即为 Ω(<em>n</em><sup>2</sup>)。

<a id="b21"></a>

我们已经证明，INSERTION-SORT 在所有情况下都能在 <em>O</em>(<em>n</em><sup>2</sup>) 时间内运行完毕，而且存在使它耗时为 Ω(<em>n</em><sup>2</sup>) 的输入，因此可以断定 INSERTION-SORT 在最坏情况下的运行时间是 Θ(<em>n</em><sup>2</sup>)。上界和下界的常数因子可能不同，这无关紧要。重要的是，忽略低阶项后，我们已经在相差常数因子的范围内刻画了最坏情况下的运行时间。这一论证并不能说明 INSERTION-SORT 在所有情况下的运行时间都是 Θ(<em>n</em><sup>2</sup>)。事实上，我们在[第 2 章](clrs-2.md)已经看到，最好情况下的运行时间是 Θ(<em>n</em>)。

<a id="b22"></a>

### 练习

<a id="b23"></a>

<strong>3.1-1</strong> 修改插入排序的下界论证，使其适用于输入规模未必是 3 的倍数的情况。

[答案](clrs-sup-3-s-3-1-1.md#b0) · [手册](clrs-sup-2-s-3-1-1.md#b0)

<a id="b24"></a>

<strong>3.1-2</strong> 运用与分析插入排序时类似的推理，分析[练习 2.2-2](clrs-2-2.md#b42) 中选择排序算法的运行时间。

[答案](clrs-sup-3-s-3-1-2.md#b0) · [手册](clrs-sup-2-s-3-1-2.md#b0)

<a id="b25"></a>

<strong>3.1-3</strong> 假设 <em>α</em> 是满足 0 &lt; <em>α</em> &lt; 1 的一个分数。说明如何推广插入排序的下界论证，以考虑最大的 <em>αn</em> 个值起初位于前 <em>αn</em> 个位置的输入。还需要对 <em>α</em> 施加什么限制？<em>α</em> 取何值时，最大的 <em>αn</em> 个值逐一通过数组中间的 (1 – 2<em>α</em>)<em>n</em> 个位置所需的总次数最多？

[答案](clrs-sup-3-s-3-1-3.md#b0) · [手册](clrs-sup-2-s-3-1-3.md#b0)
