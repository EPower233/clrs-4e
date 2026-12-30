# 主方法

原版第 52–54 页 · [English](../en/clrs-sup-1-l-4-5.md) · [目录](../目录.md)

[教材](clrs-4-5.md#b0)

<a id="b0"></a>

主方法可用于求解许多形如下面式子的分治主递归式：

<a id="b1"></a>

$$
T(n) = aT\left(\frac{n}{b}\right) + f(n),
$$

<a id="b2"></a>

其中 a ≥ 1，b &gt; 1，f(n) 是在所有充分大的正数上都有定义的渐近非负函数。

<a id="b3"></a>

主递归式描述这样一类递归算法：它们把规模为 n 的问题分解成 a 个子问题，每个子问题的规模为 n/b。除非已到达基本情形，否则递归求解每个子问题需要 T(n/b) 的时间。称 f(n) 为驱动函数。

<a id="b4"></a>

实际上，子问题的规模都是整数，因此实际的递归式更接近下面的形式：

<a id="b5"></a>

$$
T(n) = a'T\left(\left\lfloor \frac{n}{b}\right\rfloor \right) + a''T\left(\left\lceil \frac{n}{b}\right\rceil \right) + f(n),
$$

<a id="b6"></a>

其中 a′, a′′ ≥ 0，且 a′ + a′′ = a。忽略向下取整和向上取整不会改变递归式的渐近解。

<a id="b7"></a>

主方法以主定理（[定理 4.1](clrs-4-5.md#b8)）为依据：

<a id="b8"></a>

设 a, b, n<sub>0</sub> &gt; 0 为常数，f(n) 为在所有充分大的实数上都有定义且非负的驱动函数。对 n ∈ ℕ，定义递归式 T(n) 如下：

<a id="b9"></a>

$$
T(n) = aT\left(\frac{n}{b}\right) + f(n),
$$

<a id="b10"></a>

其中 aT(n/b) 实际上表示 a′T(⌊n/b⌋) + a′′T(⌈n/b⌉)，式中的常数 a′, a′′ ≥ 0 满足 a = a′ + a′′。

<a id="b11"></a>

> ［从数学上说，只要求 a &gt; 0，但在实践中，子问题的个数至少为 1，因此我们遇到的递归式都满足 a ≥ 1。］

<a id="b12"></a>

于是，比较 $n^{\log_{b}a}$ 与 f(n) 即可求解递归式：

<a id="b13"></a>

<strong>情形 1：</strong> 对某个常数 ϵ &gt; 0，有 $f(n)=O(n^{\log_{b}a-\epsilon})$。（f(n) 比 $n^{\log_{b}a}$ 小一个多项式因子。）解为 $T(n)=\Theta(n^{\log_{b}a})$。（直观上，叶结点的代价占主导。）

<a id="b14"></a>

<strong>情形 2：</strong> <math style="font-family:Cambria Math,math;font-size:1em"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mspace width=".15em"></mspace><msup><mi mathvariant="normal">lg</mi><mi>k</mi></msup><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>，其中 k ≥ 0 为常数。（f(n) 与 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup></math> 相差至多一个多对数因子，且前者不小于后者。）解为 <math style="font-family:Cambria Math,math;font-size:1em"><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mspace width=".15em"></mspace><msup><mi mathvariant="normal">lg</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msup><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>。（直观上，每层的代价为 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mspace width=".15em"></mspace><msup><mi mathvariant="normal">lg</mi><mi>k</mi></msup><mspace width=".15em"></mspace><mi>n</mi></math>，共有 Θ(lg n) 层。）简单情形为 <math style="font-family:Cambria Math,math;font-size:1em"><mi>k</mi><mo>=</mo><mn>0</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">⇒</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">⇒</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>。

<a id="b15"></a>

> ［本书以前的版本在叙述情形 2 时只考虑了 k = 0。］

<a id="b16"></a>

<strong>情形 3：</strong> 对某个常数 ϵ &gt; 0，有 $f(n)=\Omega(n^{\log_{b}a+\epsilon})$，且存在常数 c &lt; 1，使得对所有充分大的 n，f(n) 都满足正则条件 af(n/b) ≤ cf(n)。（f(n) 比 $n^{\log_{b}a}$ 大一个多项式因子。）解为 T(n) = Θ(f(n))。（直观上，根结点的代价占主导。）

<a id="b17"></a>

#### 情形 3 中的正则条件有何作用？

<a id="b18"></a>

- 通常不难满足这个条件。

<a id="b19"></a>

- 只要 f(n) = n<sup>k</sup> 且对某个常数 ϵ &gt; 0 有 $f(n)=\Omega(n^{\log_{b}a+\epsilon})$，这个条件就一定成立。［证明这一点是一道不错的课后习题。见下文。］因此，当 f(n) 是多项式时，无须检验这个条件。

<a id="b20"></a>

> ［下面证明，当 f(n) = n<sup>k</sup> 且对某个常数 ϵ &gt; 0 有 f(n) = $\Omega(n^{\log_{b}a+\epsilon})$ 时，正则条件成立。

<a id="b21"></a>

由于 $f(n)=\Omega(n^{\log_{b}a+\epsilon})$ 且 f(n) = n<sup>k</sup>，可得 k &gt; log<sub>b</sub> a。以 b 为底，分别以不等式两边为指数，得到 $b^{k}>b^{\log_{b}a}=a$，因而 a/b<sup>k</sup> &lt; 1。由于 a、b 和 k 都是常数，若令 c = a/b<sup>k</sup>，则 c 是严格小于 1 的常数。由 af(n/b) = a(n/b)<sup>k</sup> = (a/b<sup>k</sup>)n<sup>k</sup> = cf(n) 可知，正则条件得以满足。］

<a id="b22"></a>

称 $n^{\log_{b}a}$ 为分界函数。主方法将驱动函数 f(n) 与分界函数 $n^{\log_{b}a}$ 进行比较。

<a id="b23"></a>

- 如果分界函数的增长比驱动函数快一个多项式因子，就适用情形 1。例如（在算法分析中不大可能见到），T(n) = 4T(n/2) + n<sup>1.99</sup>。分界函数为 $n^{\log_{2}4}=n^{2}$，它比 n<sup>1.99</sup> 大一个多项式因子 n<sup>0.01</sup>。适用情形 1 ⇒ T(n) = Θ(n<sup>2</sup>)。

<a id="b24"></a>

- 如果驱动函数的增长比分界函数快一个多项式因子，且满足正则条件，就适用情形 3。例如，T(n) = 4T(n/2) + n<sup>2.01</sup>。此时驱动函数比分界函数大一个多项式因子 n<sup>0.01</sup>。适用情形 3 ⇒ T(n) = Θ(n<sup>2.01</sup>)。

<a id="b25"></a>

- 情形 1 与情形 2 之间、情形 2 与情形 3 之间都有未覆盖的情形。例如，T(n) = 2T(n/2) + n/ lg n ⇒ 分界函数为 $n^{\log_{2}2}=n$，驱动函数为 f(n) = n/ lg n。由于 f(n) = o(n)，f(n) 的增长比 n 慢，但还没有慢到相差一个多项式因子的程度。用主定理中的记号来表示，有 f(n) = n lg<sup>−1</sup> n，从而 k = −1。主定理只涵盖 k ≥ 0 的情况，故情形 2 不适用。

<a id="b26"></a>

示例［与书中的例子不同］

<a id="b27"></a>

- T(n) = 5T(n/2) + Θ(n<sup>2</sup>)。比较 $n^{\log_{2}5}$ 与 n<sup>2</sup>。由于存在常数 ϵ &gt; 0 使得 log<sub>2</sub> 5 − ϵ = 2，应用情形 1 ⇒ T(n) = Θ(n<sup>lg5</sup>)

<a id="b28"></a>

- T(n) = 27T(n/3) + Θ(n<sup>3</sup> lg n)。比较 $n^{\log_{3}27}=n^{3}$ 与 n<sup>3</sup> lg n。应用情形 2，取 k = 1 ⇒ T(n) = Θ(n<sup>3</sup> lg<sup>2</sup> n)

<a id="b29"></a>

- T(n) = 5T(n/2) + Θ(n<sup>3</sup>)。比较 $n^{\log_{2}5}$ 与 n<sup>3</sup>。此时存在常数 ϵ &gt; 0 使得 lg 5 + ϵ = 3。检验正则条件（由于 f(n) 是多项式，实际上无须检验）：

<a id="b30"></a>

$$
\begin{aligned}af\left(\frac nb\right)&=5\left(\frac n2\right)^3=\frac{5n^3}{8}\le cn^3,\\&\quad c=\frac58<1.\end{aligned}
$$

<a id="b31"></a>

应用情形 3 ⇒ T(n) = Θ(n<sup>3</sup>)

<a id="b32"></a>

- T(n) = 27T(n/3) + Θ(n<sup>3</sup>/ lg n)。比较 $n^{\log_{3}27}=n^{3}$ 与 n<sup>3</sup>/ lg n = n<sup>3</sup> lg<sup>−1</sup> n ≠ Θ(n<sup>3</sup> lg<sup>k</sup> n)，其中 k ≥ 0 可任取。无法使用主方法。

<a id="b33"></a>

> ［我们在算法课上不证明主定理。有时会针对形如 T(n) = aT(n/b) + n<sup>c</sup> 的递归式证明一个简化版本。教材[第 4.6 节](clrs-4-6.md)给出了连续版主定理的完整证明，[第 4.7 节](clrs-4-7.md)讨论了递归式中向下取整和向上取整的技术细节。[第 4.7 节](clrs-4-7.md)还简要介绍了 Akra-Bazzi 方法，该方法适用于 T(n) = T(2n/3) + T(n/3) + Θ(n) 这样的分治递归式。］
