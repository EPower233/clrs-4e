# Solution to Problem 11-1

Source pages 266–267 · [中文](../zh/clrs-sup-2-s-11-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>a.</em></strong> Since we assume independent uniform permutation hashing, we can use the same observation as is used in [Corollary 11.7](clrs-11-4.md#b46): that inserting a key entails an unsuccessful search followed by placing the key into the first empty slot found. As in the proof of [Theorem 11.6](clrs-11-4.md#b35), if we let X be the random variable denoting the number of probes in an unsuccessful search, then Pr {X ≥ i} ≤ α<sup>i −1</sup>. Since n ≤ m/2, we have α ≤ 1/2. Letting i = p + 1, we have Pr {X &gt; p} =

<a id="b1"></a>

Pr {X ≥ p + 1} ≤ (1/2)<sup>(p+1)−1</sup> = 2<sup>−p</sup>.

<a id="b2"></a>

<strong><em>b.</em></strong> Substituting p = 2 lg n into the statement of part (a) yields that the probability that the ith insertion requires more than p = 2 lg n probes is at most 2<sup>−2lg n</sup> =

<a id="b3"></a>

(2<sup>lg n</sup>)<sup>−2</sup> = n<sup>−2</sup> = 1/n<sup>2</sup>.

<a id="b4"></a>

We must deal with the possibility that 2 lg n is not an integer, however. Then the event that the ith insertion requires more than 2 lg n probes is the same as the event that the ith insertion requires more than ⌊2 lg n⌋ probes. Since ⌊2 lg n⌋ &gt; 2 lg n − 1, we have that the probability of this event is at most

<a id="b5"></a>

2<sup>−⌊2lg n⌋</sup> &lt; 2<sup>−(2lg n−1)</sup> = 2/n<sup>2</sup> = O(1/n<sup>2</sup>).

<a id="b6"></a>

<strong><em>c.</em></strong> Let the event A be X &gt; 2 lg n, and for i = 1, 2, …, n, let the event A<sub>i</sub> be X<sub>i</sub> &gt; 2 lg n. In part (b), we showed that Pr {A<sub>i</sub>} = O(1/n<sup>2</sup>) for i = 1, 2, …, n. From how we defined these events, A = A<sub>1</sub> ∪ A<sub>2</sub> ∪ ⋯ ∪ A<sub>n</sub>. Using Boole’s inequality, (C.21), we have

<a id="b7"></a>

$$
\begin{aligned}\Pr\{A\}&\le\Pr\{A_{1}\}+\Pr\{A_{2}\}+\cdots+\Pr\{A_{n}\}\\&\le n\cdot O(1/n^{2})\\&=O(1/n).\end{aligned}
$$

<a id="b8"></a>

<strong><em>d.</em></strong> We use the definition of expectation and break the sum into two parts:

<a id="b9"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{k=1}^n k\cdot\Pr\{X=k\}\\ &=\sum_{k=1}^{\lceil2\lg n\rceil}k\cdot\Pr\{X=k\}+\sum_{k=\lceil2\lg n\rceil+1}^n k\cdot\Pr\{X=k\}\\ &\le\sum_{k=1}^{\lceil2\lg n\rceil}\lceil2\lg n\rceil\cdot\Pr\{X=k\}+\sum_{k=\lceil2\lg n\rceil+1}^n n\cdot\Pr\{X=k\}\\ &=\lceil2\lg n\rceil\sum_{k=1}^{\lceil2\lg n\rceil}\Pr\{X=k\}+n\sum_{k=\lceil2\lg n\rceil+1}^n\Pr\{X=k\}.\end{aligned}
$$

<a id="b10"></a>

Since X takes on exactly one value, we have that <math style="font-family:Cambria Math,math;font-size:1em"><msubsup><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">⌈</mo><mn>2</mn><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">⌉</mo></mrow></msubsup><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">}</mo><mo>=</mo></math>

<a id="b11"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>≤</mo><mo stretchy="false" lspace="0" rspace="0">⌈</mo><mn>2</mn><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">⌉</mo><mo stretchy="false" lspace="0" rspace="0">}</mo><mo>≤</mo><mn>1</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mspace width=".22em"></mspace><mtext>and</mtext><mspace width=".15em"></mspace><msubsup><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mo stretchy="false" lspace="0" rspace="0">⌈</mo><mn>2</mn><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">⌉</mo><mo>+</mo><mn>1</mn></mrow><mi>n</mi></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">}</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">≤</mo><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>&gt;</mo><mn>2</mn><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">}</mo><mo>=</mo></math>

<a id="b12"></a>

O(1/n), by part (c). Therefore,

<a id="b13"></a>

$$
\begin{aligned}\mathrm{E}[X]&\le\lceil2\lg n\rceil\cdot1+n\cdot O(1/n)\\&=\lceil2\lg n\rceil+O(1)\\&=O(\lg n).\end{aligned}
$$
