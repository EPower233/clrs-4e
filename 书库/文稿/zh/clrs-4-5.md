# 4.5 用主方法求解递归式

原版第 153–160 页 · [English](../en/clrs-4-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 4.5 用主方法求解递归式 · 第 67 页

<a id="b0"></a>

主方法提供了一种可以按部就班地求解如下形式的算法递归式的方法：

<a id="b1"></a>

$$
T(n) = aT\left(\frac{n}{b}\right) + f(n), \tag{4.16}
$$

<a id="b2"></a>

其中 <em>a</em> &gt; 0 和 <em>b</em> &gt; 1 是常量。我们称 <em>f</em> (<em>n</em>) 为驱动函数，称具有这一一般形式的递归式为主递归式。要使用主方法，你需要记住三种情形，之后就能相当轻松地求解许多主递归式。

<a id="b3"></a>

主递归式描述这样一种分治算法的运行时间：算法把一个规模为 <em>n</em> 的问题分解为 <em>a</em> 个规模均为 <em>n</em>/<em>b</em> &lt; <em>n</em> 的子问题，递归求解这 <em>a</em> 个子问题，每个子问题耗时 <em>T</em> (<em>n</em>/<em>b</em>)。驱动函数 <em>f</em> (<em>n</em>) 涵盖递归之前分解问题的代价，以及将递归求得的各个子问题的解合并起来的代价。例如，斯特拉森算法导出的递归式就是一个主递归式，其中 <em>a</em> = 7, <em>b</em> = 2，驱动函数为 <em>f</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>)。

<a id="b4"></a>

如前所述，求解描述算法运行时间的递归式时，我们往往希望略去一个技术细节，即输入规模 <em>n</em> 必须是整数。例如，前面已经看到，归并排序的运行时间可以用第 41 页的递归式 (2.3), <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>) 来描述。但如果 <em>n</em> 是奇数，实际上就得不到两个规模恰好减半的子问题。为了保证问题规模是整数，我们将一个子问题的规模向下取整为 ⌊<em>n</em>/2⌋，将另一个向上取整为 ⌈<em>n</em>/2⌉，因此真正的递归式是 <em>T</em> (<em>n</em>) = <em>T</em> (⌈<em>n</em>/2⌉ + <em>T</em> (⌊<em>n</em>/2⌋) + Θ(<em>n</em>)。不过，比起定义在实数上的递归式 (2.3)，这个带有向下取整和向上取整的递归式写起来更长，处理起来也更麻烦。如果没有必要，我们宁愿不去操心这些取整运算，尤其是这两个递归式的解同为 Θ(<em>n</em> lg <em>n</em>)。

<a id="b5"></a>

使用主方法时，可以把主递归式中的向下取整和向上取整省略不写，约定这些运算隐含在式中。无论把参数向上还是向下舍入到相邻整数，主方法给出的渐近界都一样。而且，正如[第 4.6 节](clrs-4-6.md)将要说明的，即使把主递归式定义在实数上，不再隐含任何取整运算，渐近界也不会改变。因此，对于主递归式，可以忽略向下取整和向上取整。[第 4.7 节](clrs-4-7.md)将给出在更一般的分治递归式中可以忽略取整运算的充分条件。

<a id="b6"></a>

### 主定理

<a id="b7"></a>

主方法以如下定理为基础。

<a id="b8"></a>

> 定理 4.1（主定理）

<a id="b9"></a>

设 <em>a</em> &gt; 0 和 <em>b</em> &gt; 1 为常量，驱动函数 <em>f</em> (<em>n</em>) 在所有充分大的实数上都有定义且非负。对 <em>n</em> ∈ N，按下式定义递归式 <em>T</em> (<em>n</em>)：

<a id="b10"></a>

$$
T(n) = aT\left(\frac{n}{b}\right) + f(n), \tag{4.17}
$$

<a id="b11"></a>

其中 aT (<em>n</em>/<em>b</em>) 实际上表示 <em>a</em><sup>′</sup><em>T</em> (⌊<em>n</em>/<em>b</em>⌋) + <em>a</em><sup>″</sup><em>T</em> (⌈<em>n</em>/<em>b</em>⌉)，这里 <em>a</em><sup>′</sup> ≥ 0 和 <em>a</em><sup>″</sup> ≥ 0 是满足 <em>a</em> = <em>a</em><sup>′</sup> + <em>a</em><sup>″</sup> 的常量。那么，<em>T</em> (<em>n</em>) 的渐近行为可以刻画如下：

<a id="b12"></a>

1\. 如果存在常数 <em>ϵ</em> &gt; 0，使得 f(n) = O(n<sup>log<sub>b</sub> a−ϵ</sup>)，那么 T(n) = Θ(n<sup>log<sub>b</sub> a</sup>)。

<a id="b13"></a>

2\. 如果存在常数 <em>k</em> ≥ 0，使得 f(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n)，那么 T(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k+1</sup> n)。

<a id="b14"></a>

3\. 如果存在常数 <em>ϵ</em> &gt; 0，使得 f(n) = Ω(n<sup>log<sub>b</sub> a+ϵ</sup>)，并且对某个常数 <em>c</em> &lt; 1 和所有充分大的 <em>n</em>，<em>f</em> (<em>n</em>) 还满足正则条件 <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>)，那么 <em>T</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>))。▪

<a id="b15"></a>

在将主定理应用于一些例子之前，先花一点时间大致了解它的含义。函数 n<sup>log<sub>b</sub> a</sup> 称为分界函数。在这 3 种情形中，我们都要将驱动函数 <em>f</em> (<em>n</em>) 与分界函数 n<sup>log<sub>b</sub> a</sup> 加以比较。直观地说，如果分界函数的渐近增长速度快于驱动函数，就适用情形 1。如果两个函数的渐近增长速度接近，就适用情形 2。情形 3 与情形 1 “相反”，驱动函数的渐近增长速度快于分界函数。不过，具体的技术细节很重要。

<a id="b16"></a>

在情形 1 中，分界函数的渐近增长速度不仅必须快于驱动函数，而且必须快出一个多项式因子。也就是说，必须存在常数 <em>ϵ</em> &gt; 0，使得从渐近意义上看，分界函数 n<sup>log<sub>b</sub> a</sup> 至少是驱动函数 <em>f</em> (<em>n</em>) 的 Θ(<em>n</em><sup><em>ϵ</em></sup>) 倍。

<a id="b17"></a>

这时，主定理给出的解为 T(n) = Θ(n<sup>log<sub>b</sub> a</sup>)。在这种情形下，考察递归式对应的递归树可以发现，从根到叶，每层的代价至少按几何级数增长，叶结点的总代价相对于内部结点的总代价占主导地位。

<a id="b18"></a>

在情形 2 中，分界函数和驱动函数的渐近增长速度接近。更确切地说，驱动函数比分界函数多一个 Θ(lg<sup><em>k</em></sup> <em>n</em>) 因子，其中 <em>k</em> ≥ 0。根据主定理，给 <em>f</em> (<em>n</em>) 再乘上一个 lg <em>n</em> 因子，就得到解 T(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k+1</sup> n)。在这种情形下，递归树每一层的代价大致相同，均为 Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n)，树共有 Θ(lg <em>n</em>) 层。实际应用中，情形 2 最常见的是 <em>k</em> = 0，此时分界函数和驱动函数的渐近增长速度相同，解为 T(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg n)。

<a id="b19"></a>

情形 3 与情形 1 对称。驱动函数的渐近增长速度不仅必须快于分界函数，而且必须快出一个多项式因子。也就是说，必须存在常数 <em>ϵ</em> &gt; 0，使得从渐近意义上看，驱动函数 <em>f</em> (<em>n</em>) 至少是分界函数 n<sup>log<sub>b</sub> a</sup> 的 Θ(<em>n</em><sup><em>ϵ</em></sup>) 倍。此外，驱动函数必须满足正则条件 <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>)。应用情形 3 时可能遇到的有多项式界的函数，大多满足这一条件。如果驱动函数在局部区域增长缓慢，整体上却增长得较快，就有可能不满足正则条件。（[练习 4.5-5](clrs-4-5.md#b46) 给出了这样一个函数的例子。）对情形 3，主定理给出的解为 <em>T</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>))。考察递归树可以发现，从根到叶，每层的代价至少按几何级数递减，根的代价相对于其他所有结点的代价占主导地位。

<a id="b20"></a>

值得再次注意的是，要应用情形 1 或情形 3，分界函数与驱动函数之间必须相差一个多项式因子。这个差距不必很大，但必须存在，而且必须按多项式增长。例如，对递归式 <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2) + <em>n</em><sup>1.99</sup>（诚然，在分析算法时不大可能遇到这样的递归式），分界函数为 n<sup>log<sub>b</sub> a</sup> = n<sup>2</sup>。因此，驱动函数 <em>f</em> (<em>n</em>) = <em>n</em><sup>1.99</sup> 比它小一个多项式因子 <em>n</em><sup>0.01</sup>。于是可以取 <em>ϵ</em> = 0.01，应用情形 1。

<a id="b21"></a>

### 使用主方法

<a id="b22"></a>

使用主方法时，只要确定主定理的哪一种情况适用（如果有的话），就能写出答案。

<a id="b23"></a>

作为第一个例子，考虑递归式 <em>T</em> (<em>n</em>) = 9<em>T</em> (<em>n</em>/3) + <em>n</em>。对这个递归式，有 <em>a</em> = 9 和 <em>b</em> = 3，因而 n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>3</sub> 9</sup> = Θ(n<sup>2</sup>)。由于对任意常数 <em>ϵ</em> ≤ 1 都有 <em>f</em> (<em>n</em>) = <em>n</em> = <em>O</em>(<em>n</em><sup>2–<em>ϵ</em></sup>)，可以应用主定理的情形 1，得出解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>)。

<a id="b24"></a>

现在考虑递归式 <em>T</em> (<em>n</em>) = <em>T</em> (2<em>n</em>/3) + 1，其中 <em>a</em> = 1 且 <em>b</em> = 3/2，这意味着分界函数为 n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>3/2</sub> 1</sup> = n<sup>0</sup> = 1。由于 f(n) = 1 = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>0</sup> n) = Θ(1)，情形 2 适用。递归式的解为 <em>T</em> (<em>n</em>) = Θ(lg <em>n</em>)。

<a id="b25"></a>

对于递归式 <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/4) + <em>n</em> lg <em>n</em>，有 <em>a</em> = 3 和 <em>b</em> = 4，因而 n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>4</sub> 3</sup> = O(n<sup>0.793</sup>)。由于 f(n) = n lg n = Ω(n<sup>log<sub>4</sub> 3+ϵ</sup>)，其中 <em>ϵ</em> 最大可取到约 0.2，所以只要 <em>f</em> (<em>n</em>) 满足正则条件，就能应用情形 3。这个条件确实成立，因为对充分大的 <em>n</em>，取 <em>c</em> = 3/4 就有 <em>af</em> (<em>n</em>/<em>b</em>) = 3(<em>n</em>/4) lg(<em>n</em>/4) ≤ (3/4)<em>n</em> lg <em>n</em> = <em>cf</em> (<em>n</em>)。由情形 3，递归式的解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。

<a id="b26"></a>

接下来考察递归式 <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em> lg <em>n</em>，其中 <em>a</em> = 2, <em>b</em> = 2，且 n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>2</sub> 2</sup> = n。由于 f(n) = n lg n = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>1</sup> n)，情形 2 适用。由此得出解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg<sup>2</sup> <em>n</em>)。

<a id="b27"></a>

我们可以用主方法求解[第 2.3.2 节](clrs-2-3.md#b25)、[第 4.1 节](clrs-4-1.md)和[第 4.2 节](clrs-4-2.md)中见过的递归式。

<a id="b28"></a>

第 41 页的递归式 (2.3), <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>) 刻画了归并排序的运行时间。由于 <em>a</em> = 2 且 <em>b</em> = 2，分界函数为 n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>2</sub> 2</sup> = n。由于 <em>f</em> (<em>n</em>) = Θ(<em>n</em>)，情形 2 适用，解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。

<a id="b29"></a>

第 84 页的递归式 (4.9), <em>T</em> (<em>n</em>) = 8<em>T</em> (<em>n</em>/2) + Θ(1) 描述了矩阵乘法的简单递归算法的运行时间。有 <em>a</em> = 8 且 <em>b</em> = 2，因此分界函数为 n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>2</sub> 8</sup> = n<sup>3</sup>。由于 <em>n</em><sup>3</sup> 比驱动函数 <em>f</em> (<em>n</em>) = Θ(1) 大一个多项式因子，情形 1 适用。事实上，对任意满足 <em>ϵ</em> &lt; 3 的正数，都有 <em>f</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>3–<em>ϵ</em></sup>)。由此得出 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>3</sup>)。

<a id="b30"></a>

最后，第 87 页的递归式 (4.10), <em>T</em> (<em>n</em>) = 7<em>T</em> (<em>n</em>/2) + Θ(<em>n</em><sup>2</sup>) 来自对 Strassen 矩阵乘法算法的分析。这个递归式中，<em>a</em> = 7，<em>b</em> = 2，分界函数为 n<sup>log<sub>b</sub> a</sup> = n<sup>lg 7</sup>。注意到 lg 7 = 2.807355 …，可以取 <em>ϵ</em> = 0.8，得到驱动函数的界 <em>f</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>) = <em>O</em>(<em>n</em><sup>lg 7–<em>ϵ</em></sup>)。情形 1 适用，解为 <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>lg 7</sup>)。

<a id="b31"></a>

### 主方法何时不适用

<a id="b32"></a>

有些情况下无法使用主定理。例如，分界函数和驱动函数可能无法从渐近意义上进行比较。可能对无穷多个 <em>n</em> 值有 f(n) ≫ n<sup>log<sub>b</sub> a</sup>，而对另外无穷多个 <em>n</em> 值又有 f(n) ≪ n<sup>log<sub>b</sub> a</sup>。不过，在实际研究算法时，所遇到的驱动函数大多能与分界函数做有意义的比较。如果遇到一个无法进行这种比较的主递归式，就得求助于代入法或其他方法。

<a id="b33"></a>

即使能比较驱动函数与分界函数的相对增长速度，主定理也没有涵盖所有可能性。当 f(n) = o(n<sup>log<sub>b</sub> a</sup>)，但分界函数的增长速度又没有比驱动函数快一个多项式因子时，就落在情形 1 和情形 2 之间的空白地带。类似地，当 f(n) = ω(n<sup>log<sub>b</sub> a</sup>)，且驱动函数的增长速度比分界函数快的程度超过了多对数因子，却又达不到多项式因子时，就落在情形 2 和情形 3 之间的空白地带。如果驱动函数落入上述任一空白地带，或者情形 3 的正则条件不成立，就需要用主方法以外的其他方法求解递归式。

<a id="b34"></a>

来看一个驱动函数落在空白地带的例子。考虑递归式 <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em>/lg <em>n</em>。由于 <em>a</em> = 2 且 <em>b</em> = 2，分界函数为 n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>2</sub> 2</sup> = n<sup>1</sup> = n。驱动函数为 <em>n</em>/lg <em>n</em> = <em>o</em>(<em>n</em>)，这意味着它的渐近增长速度慢于分界函数 <em>n</em>。不过，<em>n</em>/lg <em>n</em> 只比 <em>n</em> 慢一个对数因子，还达不到多项式因子。更确切地说，第 67 页的式 (3.24) 表明，对任意常数 <em>ϵ</em> &gt; 0 都有 lg <em>n</em> = <em>o</em>(<em>n</em><sup><em>ϵ</em></sup>)，这意味着 1/lg <em>n</em> = <em>ω</em>(<em>n</em><sup>–<em>ϵ</em></sup>) 且 n/lg n = ω(n<sup>1−ϵ</sup>) = ω(n<sup>log<sub>b</sub> a−ϵ</sup>)。因此，不存在常数 <em>ϵ</em> &gt; 0 使得 n/lg n = O(n<sup>log<sub>b</sub> a−ϵ</sup>)，而这是情形 1 适用的必要条件。情形 2 也不适用，因为 n/lg n = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n)，其中 <em>k</em> = –1，而情形 2 要求 <em>k</em> 非负。

<a id="b35"></a>

要求解这类递归式，必须使用其他方法，如代入法（[第 4.3 节](clrs-4-3.md)）或 Akra-Bazzi 方法（[第 4.7 节](clrs-4-7.md)）。（[练习 4.6-3](clrs-4-6.md#b76) 要求你证明答案是 Θ(<em>n</em> lg lg <em>n</em>)。）虽然主定理处理不了这个特定的递归式，但实践中常见的递归式绝大多数都能用它来处理。

<a id="b36"></a>

### 练习

<a id="b37"></a>

<strong>4.5-1</strong> 用主方法给出下列递归式的渐近紧界。

[答案](clrs-sup-3-s-4-5-1.md#b0) · [手册](clrs-sup-2-s-4-5-1.md#b0)

<a id="b38"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/4) + 1.

<a id="b39"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/4) + √n.

<a id="b40"></a>

<strong><em>c.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/4) + √n lg<sup>2</sup> n.

<a id="b41"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/4) + <em>n</em>.

<a id="b42"></a>

<strong><em>e.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/4) + <em>n</em><sup>2</sup>.

<a id="b43"></a>

<strong>4.5-2</strong> Caesar 教授想要设计一种渐近速度快于 Strassen 算法的矩阵乘法算法。他的算法将采用分治法，把每个矩阵分成若干个 <em>n</em>/4 × <em>n</em>/4 的子矩阵，分解和合并两个步骤共需 Θ(<em>n</em><sup>2</sup>) 时间。假设教授的算法产生 <em>a</em> 个规模为 <em>n</em>/4 的递归子问题。要使他的算法在渐近意义上有可能快于 Strassen 算法，<em>a</em> 所能取的最大整数值是多少？

[答案](clrs-sup-3-s-4-5-2.md#b0) · [手册](clrs-sup-2-s-4-5-2.md#b0)

<a id="b44"></a>

<strong>4.5-3</strong> 用主方法证明，二分查找的递归式 <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + Θ(1) 的解为 <em>T</em> (<em>n</em>) = Θ(lg <em>n</em>)。（二分查找的描述见[练习 2.3-6](clrs-2-3.md#b60)。）

[答案](clrs-sup-3-s-4-5-3.md#b0) · [手册](clrs-sup-2-s-4-5-3.md#b0)

<a id="b45"></a>

<strong>4.5-4</strong> 考虑函数 <em>f</em> (<em>n</em>) = lg <em>n</em>。论证虽然 <em>f</em> (<em>n</em>/2) &lt; <em>f</em> (<em>n</em>)，但当 <em>a</em> = 1、<em>b</em> = 2 时，正则条件 <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>) 对任何常数 <em>c</em> &lt; 1 都不成立。进一步论证，对任意 <em>ϵ</em> &gt; 0，情形 3 中的条件 f(n) = Ω(n<sup>log<sub>b</sub> a+ϵ</sup>) 都不成立。

[答案](clrs-sup-3-s-4-5-4.md#b0) · [手册](clrs-sup-2-s-4-5-4.md#b0)

<a id="b46"></a>

<strong>4.5-5</strong> 证明对于适当的常数 <em>a</em>, <em>b</em> 和 <em>ϵ</em>，函数 <em>f</em> (<em>n</em>) = 2<sup>⌈lg <em>n</em>⌉</sup> 满足主定理情况 3 中除正则性条件之外的所有条件。

[答案](clrs-sup-3-s-4-5-5.md#b0) · [手册](clrs-sup-2-s-4-5-5.md#b0)
