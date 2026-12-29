# Solution to Exercise 4.5-5

Source page 92 · [中文](../zh/clrs-sup-2-s-4-5-5.md) · [目录](../目录.md)

[Question](clrs-4-5.md#b46)

<a id="b0"></a>

Choose a = 1, <math style="font-family:Cambria Math,math;font-size:1em"><mi>b</mi><mo>=</mo><msqrt><mn>2</mn></msqrt></math>, and ϵ = 1, in which case we have <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi><mo>+</mo><mi>ϵ</mi></mrow></msup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msup><mi>n</mi><mn>0</mn></msup><mo>·</mo><msup><mi>n</mi><mn>1</mn></msup><mo>=</mo><mi>n</mi></math>. Since f(n) = 2<sup>⌈lg n⌉</sup> ≥ 2<sup>lg n</sup> = n = Ω(n), the condition that <math style="font-family:Cambria Math,math;font-size:1em"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Ω</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi><mo>+</mo><mi>ϵ</mi></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> is satisfied. For all n = 2<sup>k</sup>, where k &gt; 0 is integer, we have

<a id="b1"></a>

$$
\begin{aligned}f(n)&=2^{\lceil\lg n\rceil}=2^k=n,\\af\!\left(\frac{n}{b}\right)&=f\!\left(\frac{n}{\sqrt{2}}\right)\\&=2^{\lceil\lg n-\lg\sqrt{2}\rceil}\\&=2^{\left\lceil\lg n-\frac{1}{2}\right\rceil}\\&=2^{\left\lceil k-\frac{1}{2}\right\rceil}\\&=2^k=n=f(n).\end{aligned}
$$

<a id="b2"></a>

Thus for n = 2<sup>k</sup>, we have af(n/b) = f(n). Consequently, no c &lt; 1 can exist for which af(n/b) ≤ cf(n) for all sufficiently large n.
