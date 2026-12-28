# Solution to Problem 4-1

Source pages 46–47 · [中文](../zh/clrs-sup-3-s-4-1.md) · [目录](../目录.md)

<a id="b0"></a>

Note: In parts (a), (b), and (e) below, we are applying case 3 of the master theorem, which requires the regularity condition that af(n/b) ≤ cf(n) for some constant c &lt; 1. In each of these parts, f(n) has the form n<sup>k</sup>. The regularity condition is satisfied because af(n/b) = an<sup>k</sup>/b<sup>k</sup> = (a/b<sup>k</sup>)n<sup>k</sup> = (a/b<sup>k</sup>)f(n), and in each of the cases below, a/b<sup>k</sup> is a constant strictly less than 1.

<a id="b1"></a>

<strong><em>a.</em></strong> T(n) = 2T(n/2) + n<sup>3</sup> = Θ(n<sup>3</sup>). This is a divide-and-conquer recurrence with a = 2, b = 2, f(n) = n<sup>3</sup>, and $n^{\log_{b}a}=n^{\log_{2}2}=n$. Since $n^{3}=\Omega(n^{\log_{2}2+2})$ and a/b<sup>k</sup> = 2/2<sup>3</sup> = 1/4 &lt; 1, case 3 of the master theorem applies, and

<a id="b2"></a>

T(n) = Θ(n<sup>3</sup>).

<a id="b3"></a>

<strong><em>b.</em></strong> T(n) = T(8n/11) + n = Θ(n). This is a divide-and-conquer recurrence with a = 1, b = 11/8, f(n) = n, and <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mrow><mn>11</mn><mo stretchy="false" lspace="0" rspace="0">/</mo><mn>8</mn></mrow></msub><mspace width=".15em"></mspace><mn>1</mn></mrow></msup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msup><mi>n</mi><mn>0</mn></msup><mo>=</mo><mn>1</mn></math>. Since <math style="font-family:Cambria Math,math;font-size:1em"><mi>n</mi><mo>=</mo><mi mathvariant="normal">Ω</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mrow><mn>11</mn><mo stretchy="false" lspace="0" rspace="0">/</mo><mn>8</mn></mrow></msub><mspace width=".15em"></mspace><mn>1</mn><mo>+</mo><mn>1</mn></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> and a/b<sup>k</sup> = 1/(11/8)<sup>1</sup> = 8/11 &lt; 1, case 3 of the master theorem applies, and T(n) = Θ(n).

<a id="b4"></a>

<strong><em>c.</em></strong> T(n) = 16T(n/4) + n<sup>2</sup> = Θ(n<sup>2</sup> lg n). This is a divide-and-conquer recurrence with a = 16, b = 4, f(n) = n<sup>2</sup>, and $n^{\log_{b}a}=n^{\log_{4}16}=n^{2}$. Since n<sup>2</sup> = $\Theta(n^{\log_{4}16})$, case 2 of the master theorem applies with k = 0, and T(n) =

<a id="b5"></a>

Θ(n<sup>2</sup> lg n).

<a id="b6"></a>

<strong><em>d.</em></strong> T(n) = 4T(n/2) + n<sup>2</sup> lg n = Θ(n<sup>2</sup> lg<sup>2</sup> n). This is a divide-and-conquer recurrence with a = 4, b = 2, f(n) = n<sup>2</sup> lg n, and $n^{\log_{b}a}=n^{\log_{2}4}=n^{2}$. Again, case 2 of the master theorem applies, this time with k = 1, and T(n) =

<a id="b7"></a>

Θ(n<sup>2</sup> lg<sup>2</sup> n).

<a id="b8"></a>

<strong><em>e.</em></strong> T(n) = 8T(n/3) + n<sup>2</sup> = Θ(n<sup>2</sup>). This is a divide-and-conquer recurrence with a = 8, b = 3, f(n) = n<sup>2</sup>, and $n^{\log_{b}a}=n^{\log_{3}8}$. Since 1 &lt; log<sub>3</sub> 8 &lt; 2, we have that $n^{2}=\Omega(n^{\log_{3}8+\epsilon})$ for some constant ϵ &gt; 0. We also have a/b<sup>k</sup> = 8/3<sup>2</sup> = 8/9 &lt; 1, so that case 3 of the master theorem applies, and T(n) = Θ(n<sup>2</sup>).

<a id="b9"></a>

<strong><em>f.</em></strong> T(n) = 7T(n/2) + n<sup>2</sup> lg n = O(n<sup>lg7</sup>). This is a divide-and-conquer recurrence with a = 7, b = 2, f(n) = n<sup>2</sup> lg n, and $n^{\log_{b}a}=n^{\log_{2}7}$. Since 2 &lt; lg 7 &lt; 3, we have that $n^{2}\lg n=O(n^{\log_{2}7-\epsilon})$ for some constant ϵ &gt; 0. Thus, case 1 of the master theorem applies, and T(n) = Θ(n<sup>lg7</sup>).

<a id="b10"></a>

<strong><em>g.</em></strong> <math style="font-family:Cambria Math,math;font-size:1em"><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mn>2</mn><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">/</mo><mn>4</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>+</mo><msqrt><mi>n</mi></msqrt></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msqrt><mi>n</mi></msqrt><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>. This is another divide-and-conquer recurrence with a = 2, b = 4, <math style="font-family:Cambria Math,math;font-size:1em"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msqrt><mi>n</mi></msqrt></math>, and <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mn>4</mn></msub><mspace width=".15em"></mspace><mn>2</mn></mrow></msup><mo>=</mo><msqrt><mi>n</mi></msqrt></math>. Since <math style="font-family:Cambria Math,math;font-size:1em"><msqrt><mi>n</mi></msqrt><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mn>4</mn></msub><mspace width=".15em"></mspace><mn>2</mn></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math>, case 2 of the master theorem applies with k = 0, and

<a id="b11"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msqrt><mi>n</mi></msqrt><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>.</mo></math>

<a id="b12"></a>

<strong><em>h.</em></strong> T(n) = T(n − 2) + n<sup>2</sup>. To guess a bound, assume that n is even. Then if the recurrence were iterated out, it would contain n/2 terms before getting down to n = 0. Each of these terms is at most n<sup>2</sup>, so that the sum is at most (n/2)n<sup>2</sup> = n<sup>3</sup>/2, giving an upper bound of O(n<sup>3</sup>). To get a lower bound, observe that of the n/2 terms in the summation, half of them (that is, n/4 of them) are at least n/2, giving a sum that is at least (n/4)(n/2)<sup>2</sup> = n<sup>3</sup>/16, or Ω(n<sup>3</sup>). Therefore, our guess is that T(n) = Θ(n<sup>3</sup>).

<a id="b13"></a>

First, we prove the T(n) = Ω(n<sup>3</sup>) part by induction. The inductive hypothesis is T(n) ≥ cn<sup>3</sup> for some constant c &gt; 0.

<a id="b14"></a>

$$
\begin{aligned}T(n)&=T(n-2)+n^2\\&\ge c(n-2)^3+n^2\\&=cn^3-6cn^2+12cn-8c+n^2\\&\ge cn^3\end{aligned}
$$

<a id="b15"></a>

if −6cn<sup>2</sup> + 12cn − 8c + n<sup>2</sup> ≥ 0. This condition holds when n ≥ 1 and

<a id="b16"></a>

0 &lt; c ≤ 1/6.

<a id="b17"></a>

For the upper bound, T(n) = O(n<sup>3</sup>), we use the inductive hypothesis that T(n) ≤ cn<sup>3</sup> for some constant c &gt; 0. By a similar derivation, we get that T(n) ≤ cn<sup>3</sup> if −6cn<sup>2</sup> + 12cn − 8c + n<sup>2</sup> ≤ 0. This condition holds for c ≥ 1/2 and n ≥ 1.

<a id="b18"></a>

Thus, T(n) = Ω(n<sup>3</sup>) and T(n) = O(n<sup>3</sup>), so we conclude that T(n) = Θ(n<sup>3</sup>).
