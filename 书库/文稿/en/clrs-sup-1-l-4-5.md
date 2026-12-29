# Master method

Source pages 52–54 · [中文](../zh/clrs-sup-1-l-4-5.md) · [目录](../目录.md)

[Textbook](clrs-4-5.md#b0)

<a id="b0"></a>

Used for many divide-and-conquer <strong><em>master recurrences</em></strong> of the form

<a id="b1"></a>

$$
T(n) = aT\left(\frac{n}{b}\right) + f(n),
$$

<a id="b2"></a>

where a ≥ 1, b &gt; 1, and f(n) is an asymptotically nonnegative function defined over all sufficiently large positive numbers.

<a id="b3"></a>

Master recurrences describe recursive algorithms that divide a problem of size n into a subproblems, each of size n/b. Each recursive subproblem takes time T(n/b) (unless it’s a base case). Call f(n) the <strong><em>driving function</em></strong>.

<a id="b4"></a>

In reality, subproblem sizes are integers, so that the real recurrence is more like

<a id="b5"></a>

$$
T(n) = a'T\left(\left\lfloor \frac{n}{b}\right\rfloor \right) + a''T\left(\left\lceil \frac{n}{b}\right\rceil \right) + f(n),
$$

<a id="b6"></a>

where a′, a′′ ≥ 0 and a′ + a′′ = a. Ignoring floors and ceilings does not change the asymptotic solution to the recurrence.

<a id="b7"></a>

Based on the <strong><em>master theorem</em></strong> ([Theorem 4.1](clrs-4-5.md#b8)):

<a id="b8"></a>

Let a, b, n<sub>0</sub> &gt; 0 be constants, f(n) be a driving function defined and nonnegative on all sufficiently large reals. Define recurrence T(n) on n ∈ ℕ by

<a id="b9"></a>

$$
T(n) = aT\left(\frac{n}{b}\right) + f(n),
$$

<a id="b10"></a>

and where aT(n/b) actually means a′T(⌊n/b⌋) + a′′T(⌈n/b⌉) for some constants a′, a′′ ≥ 0 satsifying a = a′ + a′′.

<a id="b11"></a>

> \[The mathematics requires only that a &gt; 0, but since in practice the number of subproblems is at least 1, the recurrences we see all have a ≥ 1.\]

<a id="b12"></a>

Then you can solve the recurrence by comparing $n^{\log_{b}a}$ vs. f(n):

<a id="b13"></a>

<strong>Case 1:</strong> $f(n)=O(n^{\log_{b}a-\epsilon})$ for some constant ϵ &gt; 0. (f(n) is polynomially smaller than $n^{\log_{b}a}$.) <strong><em>Solution:</em></strong> $T(n)=\Theta(n^{\log_{b}a})$. (Intuitively: cost is dominated by leaves.)

<a id="b14"></a>

<strong>Case 2:</strong> <math style="font-family:Cambria Math,math;font-size:1em"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mspace width=".15em"></mspace><msup><mi mathvariant="normal">lg</mi><mi>k</mi></msup><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>, where k ≥ 0 is a constant. (f(n) is within a polylog factor of <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup></math>, but not smaller.) <strong><em>Solution:</em></strong> <math style="font-family:Cambria Math,math;font-size:1em"><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mspace width=".15em"></mspace><msup><mi mathvariant="normal">lg</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msup><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>. (Intuitively: cost is <math style="font-family:Cambria Math,math;font-size:1em"><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mspace width=".15em"></mspace><msup><mi mathvariant="normal">lg</mi><mi>k</mi></msup><mspace width=".15em"></mspace><mi>n</mi></math> at each level, and there are Θ(lg n) levels.) <strong><em>Simple case:</em></strong> <math style="font-family:Cambria Math,math;font-size:1em"><mi>k</mi><mo>=</mo><mn>0</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">⇒</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">⇒</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mi>a</mi></mrow></msup><mspace width=".15em"></mspace><mi mathvariant="normal">lg</mi><mspace width=".15em"></mspace><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>.

<a id="b15"></a>

> \[In the previous editions of the book, case 2 was stated for only k = 0.\]

<a id="b16"></a>

<strong>Case 3:</strong> $f(n)=\Omega(n^{\log_{b}a+\epsilon})$ for some constant ϵ &gt; 0 and f(n) satisfies the regularity condition af(n/b) ≤ cf(n) for some constant c &lt; 1 and all sufficiently large n. (f(n) is polynomially greater than $n^{\log_{b}a}$.) <strong><em>Solution:</em></strong> T(n) = Θ(f(n)). (Intuitively: cost is dominated by root.)

<a id="b17"></a>

#### What’s with the Case 3 regularity condition?

<a id="b18"></a>

- Generally not a problem.

<a id="b19"></a>

- It always holds whenever f(n) = n<sup>k</sup> and $f(n)=\Omega(n^{\log_{b}a+\epsilon})$ for constant ϵ &gt; 0. \[Proving this makes a nice homework exercise. See below.\] So you don’t need to check it when f(n) is a polynomial.

<a id="b20"></a>

> \[Here’s a proof that the regularity condition holds when f(n) = n<sup>k</sup> and f(n) = $\Omega(n^{\log_{b}a+\epsilon})$ for constant ϵ &gt; 0.

<a id="b21"></a>

Since $f(n)=\Omega(n^{\log_{b}a+\epsilon})$ and f(n) = n<sup>k</sup>, we have that k &gt; log<sub>b</sub> a. Using a base of b and treating both sides as exponents, we have $b^{k}>b^{\log_{b}a}=a$, and so a/b<sup>k</sup> &lt; 1. Since a, b, and k are constants, if we let c = a/b<sup>k</sup>, then c is a constant strictly less than 1. We have that af(n/b) = a(n/b)<sup>k</sup> = (a/b<sup>k</sup>)n<sup>k</sup> = cf(n), and so the regularity condition is satisfied.\]

<a id="b22"></a>

Call $n^{\log_{b}a}$ the <strong><em>watershed function</em></strong>. Master method compares the driving function f(n) with the watershed function $n^{\log_{b}a}$.

<a id="b23"></a>

- If the watershed function grows <em>polynomially faster</em> than the driving function, then case 1 applies. Example (not likely to see in algorithm analysis): T(n) = 4T(n/2) + n<sup>1.99</sup>. Watershed function is $n^{\log_{2}4}=n^{2}$, which is polynomially larger than n<sup>1.99</sup> by a factor of n<sup>0.01</sup>. Case 1 would apply ⇒ T(n) = Θ(n<sup>2</sup>).

<a id="b24"></a>

- If the driving function grows <em>polynomially faster</em> than the watershed function and the regularity condition holds, then case 3 applies. Example: T(n) = 4T(n/2) + n<sup>2.01</sup>. Now the driving function is polynomially larger than the watershed function by a factor of n<sup>0.01</sup>. Case 3 would apply ⇒ T(n) = Θ(n<sup>2.01</sup>).

<a id="b25"></a>

- There are gaps between cases 1 and 2 and between cases 2 and 3. Example: T(n) = 2T(n/2) + n/ lg n ⇒ watershed function is $n^{\log_{2}2}=n$ and driving function is f(n) = n/ lg n. Have f(n) = o(n), so that f(n) grows more slowly than n, it doesn’t grow <em>polynomially slower</em>. In terms of the master theorem, have f(n) = n lg<sup>−1</sup> n, so that k = −1. Master theorem holds only for k ≥ 0, so case 2 does not apply.

<a id="b26"></a>

<strong><em>Examples</em></strong> \[different from those in the book\]

<a id="b27"></a>

- T(n) = 5T(n/2) + Θ(n<sup>2</sup>) $n^{\log_{2}5}$ vs. n<sup>2</sup> Since log<sub>2</sub> 5 − ϵ = 2 for some constant ϵ &gt; 0, use case 1 ⇒ T(n) = Θ(n<sup>lg5</sup>)

<a id="b28"></a>

- T(n) = 27T(n/3) + Θ(n<sup>3</sup> lg n) $n^{\log_{3}27}=n^{3}$ vs. n<sup>3</sup> lg n Use case 2 with k = 1 ⇒ T(n) = Θ(n<sup>3</sup> lg<sup>2</sup> n)

<a id="b29"></a>

- T(n) = 5T(n/2) + Θ(n<sup>3</sup>) $n^{\log_{2}5}$ vs. n<sup>3</sup> Now lg 5 + ϵ = 3 for some constant ϵ &gt; 0 Check regularity condition (don’t really need to since f(n) is a polynomial):

<a id="b30"></a>

$$
\begin{aligned}af\left(\frac nb\right)&=5\left(\frac n2\right)^3=\frac{5n^3}{8}\le cn^3,\\&\quad c=\frac58<1.\end{aligned}
$$

<a id="b31"></a>

Use case 3 ⇒ T(n) = Θ(n<sup>3</sup>)

<a id="b32"></a>

- T(n) = 27T(n/3) + Θ(n<sup>3</sup>/ lg n) $n^{\log_{3}27}=n^{3}$ vs. n<sup>3</sup>/ lg n = n<sup>3</sup> lg<sup>−1</sup> n ≠ Θ(n<sup>3</sup> lg<sup>k</sup> n) for any k ≥ 0. <em>Cannot use the master method.</em>

<a id="b33"></a>

> \[We don’t prove the master theorem in our algorithms course. We sometimes prove a simplified version for recurrences of the form T(n) = aT(n/b) + n<sup>c</sup>. [Section 4.6](clrs-4-6.md) of the text has the full proof of the continuous version of the master theorem, and [Section 4.7](clrs-4-7.md) discusses the technicalities of floors and ceilings in recurrences. [Section 4.7](clrs-4-7.md) also briefly covers the Akra-Bazzi method, which applies to divide-and-conquer recurrences such as T(n) = T(2n/3) + T(n/3) + Θ(n).\]
