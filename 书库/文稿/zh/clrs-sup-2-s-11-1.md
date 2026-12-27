# 思考题 11-1 解答

原版第 266–267 页 · [English](../en/clrs-sup-2-s-11-1.md) · [目录](../目录.md)

<a id="b0"></a>

a. 由于假设采用独立均匀置换散列，可以利用[推论 11.7](clrs-11-4.md#b46) 中的同一观察结果，即插入一个键需要先做一次不成功的查找，然后把键放入找到的第一个空槽中。与[定理 11.6](clrs-11-4.md#b35) 的证明一样，若用随机变量 X 表示一次不成功查找的探查次数，则 Pr {X ≥ i} ≤ α<sup>i −1</sup>。由于 n ≤ m/2，有 α ≤ 1/2。令 i = p + 1，则 Pr {X &gt; p} =

<a id="b1"></a>

Pr {X ≥ p + 1} ≤ (1/2)<sup>(p+1)−1</sup> = 2<sup>−p</sup>.

<a id="b2"></a>

b. 将 p = 2 lg n 代入 (a) 的结论，得到第 i 次插入需要超过 p = 2 lg n 次探查的概率至多为 2<sup>−2lg n</sup> =

<a id="b3"></a>

(2<sup>lg n</sup>)<sup>−2</sup> = n<sup>−2</sup> = 1/n<sup>2</sup>.

<a id="b4"></a>

不过，还要考虑 2 lg n 不是整数的可能性。此时，「第 i 次插入所需的探查次数超过 2 lg n」与「第 i 次插入所需的探查次数超过 ⌊2 lg n⌋」是同一事件。因为 ⌊2 lg n⌋ &gt; 2 lg n − 1，该事件的概率至多为

<a id="b5"></a>

2<sup>−⌊2lg n⌋</sup> &lt; 2<sup>−(2lg n−1)</sup> = 2/n<sup>2</sup> = O(1/n<sup>2</sup>).

<a id="b6"></a>

c. 令 A 表示事件 X &gt; 2 lg n，对于 i = 1, 2, …, n，令 A<sub>i</sub> 表示事件 X<sub>i</sub> &gt; 2 lg n。在 (b) 中已经证明，对 i = 1, 2, …, n 都有 Pr {A<sub>i</sub>} = O(1/n<sup>2</sup>)。由这些事件的定义可知，A = A<sub>1</sub> ∪ A<sub>2</sub> ∪ ⋯ ∪ A<sub>n</sub>。应用布尔不等式 (C.21)，得到

<a id="b7"></a>

$$
\begin{aligned}\Pr\{A\}&\le\Pr\{A_{1}\}+\Pr\{A_{2}\}+\cdots+\Pr\{A_{n}\}\\&\le n\cdot O(1/n^{2})\\&=O(1/n).\end{aligned}
$$

<a id="b8"></a>

d. 利用期望的定义，把求和式分为两部分。

<a id="b9"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{k=1}^n k\cdot\Pr\{X=k\}\\ &=\sum_{k=1}^{\lceil2\lg n\rceil}k\cdot\Pr\{X=k\}+\sum_{k=\lceil2\lg n\rceil+1}^n k\cdot\Pr\{X=k\}\\ &\le\sum_{k=1}^{\lceil2\lg n\rceil}\lceil2\lg n\rceil\cdot\Pr\{X=k\}+\sum_{k=\lceil2\lg n\rceil+1}^n n\cdot\Pr\{X=k\}\\ &=\lceil2\lg n\rceil\sum_{k=1}^{\lceil2\lg n\rceil}\Pr\{X=k\}+n\sum_{k=\lceil2\lg n\rceil+1}^n\Pr\{X=k\}.\end{aligned}
$$

<a id="b10"></a>

由于 X 恰好取一个值，有 <math style="font-family:Cambria Math,math;font-size:1em"><msubsup><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">⌈</mo><mn>2</mn><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">⌉</mo></mrow></msubsup><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">}</mo><mo>=</mo></math>

<a id="b11"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>≤</mo><mo stretchy="false" lspace="0" rspace="0">⌈</mo><mn>2</mn><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">⌉</mo><mo stretchy="false" lspace="0" rspace="0">}</mo><mo>≤</mo><mn>1</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mspace width=".22em"></mspace><mtext>且</mtext><mspace width=".15em"></mspace><msubsup><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mo stretchy="false" lspace="0" rspace="0">⌈</mo><mn>2</mn><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">⌉</mo><mo>+</mo><mn>1</mn></mrow><mi>n</mi></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">}</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>&gt;</mo><mn>2</mn><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">}</mo><mo>=</mo></math>

<a id="b12"></a>

O(1/n)，这是由 (c) 得出的。因此，

<a id="b13"></a>

$$
\begin{aligned}\mathrm{E}[X]&\le\lceil2\lg n\rceil\cdot1+n\cdot O(1/n)\\&=\lceil2\lg n\rceil+O(1)\\&=O(\lg n).\end{aligned}
$$
