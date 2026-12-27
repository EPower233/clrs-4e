# 思考题 4-1 解答

原版第 92–93 页 · [English](../en/clrs-sup-2-s-4-1.md) · [目录](../目录.md)

<a id="b0"></a>

注意，在下面的 (a)、(b) 和 (e) 三小题中，我们应用主定理的情况 3。它要求满足正则条件，即对某个常数 c &lt; 1 有 af(n/b) ≤ cf(n)。这些小题中的 f(n) 都具有 n<sup>k</sup> 的形式。正则条件成立，因为 af(n/b) = an<sup>k</sup>/b<sup>k</sup> = (a/b<sup>k</sup>)n<sup>k</sup> = (a/b<sup>k</sup>)f(n)，且在下述各情形中 a/b<sup>k</sup> 都是严格小于 1 的常数。

<a id="b1"></a>

a. T(n) = 2T(n/2) + n<sup>3</sup> = Θ(n<sup>3</sup>)。这是一个分治递归式，其中 a = 2、b = 2、f(n) = n<sup>3</sup> 且 $n^{\log_{b}a}=n^{\log_{2}2}=n$。由于 $n^{3}=\Omega(n^{\log_{2}2+2})$ 且 a/b<sup>k</sup> = 2/2<sup>3</sup> = 1/4 &lt; 1，主定理的情况 3 适用，得到

<a id="b2"></a>

T(n) = Θ(n<sup>3</sup>).

<a id="b3"></a>

b. T(n) = T(8n/11) + n = Θ(n)。这是一个分治递归式，其中 a = 1、b = 11/8、f(n) = n 且 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mrow><mn>11</mn><mo stretchy="false" lspace="0" rspace="0">/</mo><mn>8</mn></mrow></msub><mspace width=".15em"></mspace><mn>1</mn></mrow></msup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msup><mi>n</mi><mn>0</mn></msup><mo>=</mo><mn>1</mn></math>。由于 <math style="font-family:Cambria Math,math;font-size:1em"><mi>n</mi><mo>=</mo><mi mathvariant="normal">Ω</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mrow><mn>11</mn><mo stretchy="false" lspace="0" rspace="0">/</mo><mn>8</mn></mrow></msub><mspace width=".15em"></mspace><mn>1</mn><mo>+</mo><mn>1</mn></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> 且 a/b<sup>k</sup> = 1/(11/8)<sup>1</sup> = 8/11 &lt; 1，主定理的情况 3 适用，得到 T(n) = Θ(n)。

<a id="b4"></a>

c. T(n) = 16T(n/4) + n<sup>2</sup> = Θ(n<sup>2</sup> lg n)。这是一个分治递归式，其中 a = 16、b = 4、f(n) = n<sup>2</sup> 且 $n^{\log_{b}a}=n^{\log_{4}16}=n^{2}$。由于 n<sup>2</sup> = $\Theta(n^{\log_{4}16})$，主定理的情况 2 适用，其中 k = 0，得到 T(n) =

<a id="b5"></a>

Θ(n<sup>2</sup> lg n).

<a id="b6"></a>

d. T(n) = 4T(n/2) + n<sup>2</sup> lg n = Θ(n<sup>2</sup> lg<sup>2</sup> n)。这是一个分治递归式，其中 a = 4、b = 2、f(n) = n<sup>2</sup> lg n 且 $n^{\log_{b}a}=n^{\log_{2}4}=n^{2}$。主定理的情况 2 仍然适用，这次 k = 1，得到 T(n) =

<a id="b7"></a>

Θ(n<sup>2</sup> lg<sup>2</sup> n).

<a id="b8"></a>

e. T(n) = 8T(n/3) + n<sup>2</sup> = Θ(n<sup>2</sup>)。这是一个分治递归式，其中 a = 8、b = 3、f(n) = n<sup>2</sup> 且 $n^{\log_{b}a}=n^{\log_{3}8}$。由于 1 &lt; log<sub>3</sub> 8 &lt; 2，对某个常数 ϵ &gt; 0 有 $n^{2}=\Omega(n^{\log_{3}8+\epsilon})$。又有 a/b<sup>k</sup> = 8/3<sup>2</sup> = 8/9 &lt; 1，所以主定理的情况 3 适用，得到 T(n) = Θ(n<sup>2</sup>)。

<a id="b9"></a>

f. T(n) = 7T(n/2) + n<sup>2</sup> lg n = O(n<sup>lg7</sup>)。这是一个分治递归式，其中 a = 7、b = 2、f(n) = n<sup>2</sup> lg n 且 $n^{\log_{b}a}=n^{\log_{2}7}$。由于 2 &lt; lg 7 &lt; 3，对某个常数 ϵ &gt; 0 有 $n^{2}\lg n=O(n^{\log_{2}7-\epsilon})$。因此，主定理的情况 1 适用，得到 T(n) = Θ(n<sup>lg7</sup>)。

<a id="b10"></a>

g. <math style="font-family:Cambria Math,math;font-size:1em"><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mn>2</mn><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">/</mo><mn>4</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>+</mo><msqrt><mi>n</mi></msqrt></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msqrt><mi>n</mi></msqrt><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>。这也是一个分治递归式，其中 a = 2、b = 4、<math style="font-family:Cambria Math,math;font-size:1em"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msqrt><mi>n</mi></msqrt></math> 且 <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mn>4</mn></msub><mspace width=".15em"></mspace><mn>2</mn></mrow></msup><mo>=</mo><msqrt><mi>n</mi></msqrt></math>。由于 <math style="font-family:Cambria Math,math;font-size:1em"><msqrt><mi>n</mi></msqrt><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mn>4</mn></msub><mspace width=".15em"></mspace><mn>2</mn></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math>，主定理的情况 2 适用，其中 k = 0，得到

<a id="b11"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msqrt><mi>n</mi></msqrt><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>.</mo></math>

<a id="b12"></a>

h. T(n) = T(n − 2) + n<sup>2</sup>。为猜测一个界，假设 n 是偶数。反复展开递归式，在到达 n = 0 之前会得到 n/2 项。每一项都至多为 n<sup>2</sup>，因此和至多为 (n/2)n<sup>2</sup> = n<sup>3</sup>/2，得到上界 O(n<sup>3</sup>)。要求下界，注意求和式的 n/2 项中有一半（即 n/4 项）至少为 n/2，因此和至少为 (n/4)(n/2)<sup>2</sup> = n<sup>3</sup>/16，即为 Ω(n<sup>3</sup>)。于是猜测 T(n) = Θ(n<sup>3</sup>)。

<a id="b13"></a>

先用归纳法证明 T(n) = Ω(n<sup>3</sup>) 这一部分。归纳假设是对某个常数 c &gt; 0 有 T(n) ≥ cn<sup>3</sup>。

<a id="b14"></a>

$$
\begin{aligned}T(n)&=T(n-2)+n^2\\&\ge c(n-2)^3+n^2\\&=cn^3-6cn^2+12cn-8c+n^2\\&\ge cn^3\end{aligned}
$$

<a id="b15"></a>

只要 −6cn<sup>2</sup> + 12cn − 8c + n<sup>2</sup> ≥ 0 即可。以下两个条件同时满足时，上述条件成立，即 n ≥ 1 且

<a id="b16"></a>

0 &lt; c ≤ 1/6.

<a id="b17"></a>

对于上界 T(n) = O(n<sup>3</sup>)，采用的归纳假设是对某个常数 c &gt; 0 有 T(n) ≤ cn<sup>3</sup>。通过类似的推导可得，若 −6cn<sup>2</sup> + 12cn − 8c + n<sup>2</sup> ≤ 0，则 T(n) ≤ cn<sup>3</sup>。当 c ≥ 1/2 且 n ≥ 1 时，这一条件成立。

<a id="b18"></a>

于是，T(n) = Ω(n<sup>3</sup>) 且 T(n) = O(n<sup>3</sup>)，因此可得 T(n) = Θ(n<sup>3</sup>)。
