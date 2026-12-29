# 练习 4.5-5 解答

原版第 46 页 · [English](../en/clrs-sup-3-s-4-5-5.md) · [目录](../目录.md)

[原题](clrs-4-5.md#b46)

<a id="b0"></a>

选取 a = 1、<math style="font-family:Cambria Math,math;font-size:1em"><mi>b</mi><mo>=</mo><msqrt><mn>2</mn></msqrt></math> 和 ϵ = 1，此时有 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi><mo>+</mo><mi>ϵ</mi></mrow></msup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msup><mi>n</mi><mn>0</mn></msup><mo>·</mo><msup><mi>n</mi><mn>1</mn></msup><mo>=</mo><mi>n</mi></math>。由于 f(n) = 2<sup>⌈lg n⌉</sup> ≥ 2<sup>lg n</sup> = n = Ω(n)，条件 <math style="font-family:Cambria Math,math;font-size:1em"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Ω</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi><mo>+</mo><mi>ϵ</mi></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> 得到满足。对于所有 n = 2<sup>k</sup>，其中 k &gt; 0 为整数，有

<a id="b1"></a>

$$
\begin{aligned}f(n)&=2^{\lceil\lg n\rceil}=2^k=n,\\af\!\left(\frac{n}{b}\right)&=f\!\left(\frac{n}{\sqrt{2}}\right)\\&=2^{\lceil\lg n-\lg\sqrt{2}\rceil}\\&=2^{\left\lceil\lg n-\frac{1}{2}\right\rceil}\\&=2^{\left\lceil k-\frac{1}{2}\right\rceil}\\&=2^k=n=f(n).\end{aligned}
$$

<a id="b2"></a>

因此当 n = 2<sup>k</sup> 时，有 af(n/b) = f(n)。所以，不存在这样的 c &lt; 1，使得对所有充分大的 n 都有 af(n/b) ≤ cf(n)。
