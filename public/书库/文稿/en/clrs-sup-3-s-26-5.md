# Solution to Problem 26-5

Source pages 391–393 · [中文](../zh/clrs-sup-3-s-26-5.md) · [目录](../目录.md)

[Question](clrs-26-problems.md#b46)

<a id="b0"></a>

<strong><em>a.</em></strong> In this part of the problem, we will assume that n is an exact power of 2, so that in a recursive step, when we divide the n × n matrix A into four n/2 × n/2 matrices, we will be guaranteed that n/2 is an integer, for all n ≥ 2. We make this assumption simply to avoid introducing ⌊n/2⌋ and ⌈n/2⌉ terms in the pseudocode and the analysis that follow. In the pseudocode below, we assume that we have a procedure `BASE-CASE` available to us, which calculates the base case of the stencil.

<a id="b1"></a>

```
SIMPLE-STENCIL(A, i, j, n)
  if n == 1
    A[i, j] = BASE-CASE(A, i, j)
  else // Calculate submatrix A₁₁.
    SIMPLE-STENCIL(A, i, j, n/2)
    // Calculate submatrices A₁₂ and A₂₁ in parallel.
    spawn SIMPLE-STENCIL(A, i, j + n/2, n/2)
    SIMPLE-STENCIL(A, i + n/2, j, n/2)
    sync
    // Calculate submatrix A₂₂.
    SIMPLE-STENCIL(A, i + n/2, j + n/2, n/2)
```

<a id="b2"></a>

To perform a simple stencil calculation on an n × n matrix A, we call `SIMPLE-STENCIL`(A, 1, 1, n). The recurrence for the work is T<sub>1</sub>(n) = 4T<sub>1</sub>(n/2) + Θ(1) = Θ(n<sup>2</sup>). Of the four recursive calls in the algorithm above, only two run in parallel. Therefore, the recurrence for the span is T<sub>∞</sub>(n) = 3T<sub>∞</sub>(n/2) + Θ(1) = Θ(n<sup>lg3</sup>), and the parallelism is Θ(n<sup>2−lg3</sup>) ≈ Θ(n<sup>0.415</sup>).

<a id="b3"></a>

<strong><em>b.</em></strong> Similar to `SIMPLE-STENCIL` of the previous part, we present `P-STENCIL-3`, which divides A into nine submatrices, each of size n/3 × n/3, and solves them recursively. To perform a stencil calculation on an n × n matrix A, we call `P-STENCIL-3`(A, 1, 1, n).

<a id="b4"></a>

```
P-STENCIL-3(A, i, j, n)
  if n == 1
    A[i, j] = BASE-CASE(A, i, j)
  else // Group 1: compute submatrix A₁₁.
    P-STENCIL-3(A, i, j, n/3)
    // Group 2: compute submatrices A₁₂ and A₂₁.
    spawn P-STENCIL-3(A, i, j + n/3, n/3)
    P-STENCIL-3(A, i + n/3, j, n/3)
    sync
    // Group 3: compute submatrices A₁₃, A₂₂, and A₃₁.
    spawn P-STENCIL-3(A, i, j + 2n/3, n/3)
    spawn P-STENCIL-3(A, i + n/3, j + n/3, n/3)
    P-STENCIL-3(A, i + 2n/3, j, n/3)
    sync
    // Group 4: compute submatrices A₂₃ and A₃₂.
    spawn P-STENCIL-3(A, i + n/3, j + 2n/3, n/3)
    P-STENCIL-3(A, i + 2n/3, j + n/3, n/3)
    sync
    // Group 5: compute submatrix A₃₃.
    P-STENCIL-3(A, i + 2n/3, j + 2n/3, n/3)
```

<a id="b5"></a>

From the pseudocode, we can informally say that we can solve the nine subproblems in five groups, as shown in the following matrix:

<a id="b6"></a>

$$
\begin{bmatrix}1&2&3\\2&3&4\\3&4&5\end{bmatrix}.
$$

<a id="b7"></a>

Each entry in the above matrix specifies the group of the corresponding n/3 × n/3 submatrix of A; we can compute in parallel the entries of all submatrices that fall in the same group. In general, for i = 2, 3, 4, 5, we can calculate group i after completing the computation of group i − 1.

<a id="b8"></a>

The recurrence for the work is T<sub>1</sub>(n) = 9T<sub>1</sub>(n/3) + Θ(1) = Θ(n<sup>2</sup>). The recurrence for the span is $T_{\infty}(n)=5T_{\infty}(n/3)+\Theta(1)=\Theta(n^{\log_{3}5})$. Therefore, the parallelism is $\Theta(n^{2-\log_{3}5})\approx\Theta(n^{0.535})$.

<a id="b9"></a>

<strong><em>c.</em></strong> Similar to the previous part, we can solve the b<sup>2</sup> subproblems in 2b − 1 groups:

<a id="b10"></a>

$$
\begin{bmatrix} 1&2&3&\cdots&b-2&b-1&b\\ 2&3&4&\cdots&b-1&b&b+1\\ 3&4&5&\cdots&b&b+1&b+2\\ \vdots&\vdots&\vdots&\ddots&\vdots&\vdots&\vdots\\ b-2&b-1&b&\cdots&2b-5&2b-4&2b-3\\ b-1&b&b+1&\cdots&2b-4&2b-3&2b-2\\ b&b+1&b+2&\cdots&2b-3&2b-2&2b-1 \end{bmatrix}.
$$

<a id="b11"></a>

The recurrence for the work is T<sub>1</sub>(n) = b<sup>2</sup>T<sub>1</sub>(n/b) + Θ(1) = Θ(n<sup>2</sup>). The recurrence for the span is <math style="font-family:Cambria Math,math;font-size:1em"><msub><mi>T</mi><mo>∞</mo></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>2</mn><mi>b</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><msub><mi>T</mi><mo>∞</mo></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">/</mo><mi>b</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>2</mn><mi>b</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math>. The parallelism is <math style="font-family:Cambria Math,math;font-size:1em"><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><mn>2</mn><mo>−</mo><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>2</mn><mi>b</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math>.

<a id="b12"></a>

As the hint suggests, in order to show that the parallelism must be o(n) for any choice of b ≥ 2, we need to show that 2 − log<sub>b</sub>(2b − 1), which is the exponent of n in the parallelism, is strictly less than 1 for any choice of b ≥ 2. Since b ≥ 2, we know that 2b − 1 &gt; b, which implies that log<sub>b</sub>(2b − 1) &gt; log<sub>b</sub> b = 1. Hence, 2 − log<sub>b</sub>(2b − 1) &lt; 2 − 1 = 1.

<a id="b13"></a>

<strong><em>d.</em></strong> The idea behind achieving Θ(n/ lg n) parallelism is similar to that presented in the previous part, except without recursive division. We will compute A\[1, 1\] serially, which will enable us to compute entries A\[1, 2\] and A\[2, 1\] in parallel, after which we can compute entries A\[1, 3\], A\[2, 2\] and A\[3, 1\] in parallel, and so on. Here is the pseudocode:

<a id="b14"></a>

```
P-STENCIL(A, n)
  // Calculate all entries on the antidiagonal and above it.
  for i = 1 to n
    parallel for j = 1 to i
      A[i − j + 1, j] = BASE-CASE(A, i − j + 1, j)
  // Calculate all entries below the antidiagonal.
  for i = 2 to n
    parallel for j = i to n
      A[n + i − j, j] = BASE-CASE(A, n + i − j, j)
```

<a id="b15"></a>

For each value of index i of the first serial <strong>for</strong> loop, the inner loop iterates i times, doing constant work in each iteration. Because index i ranges from 1 to n in the first <strong>for</strong> loop, we require Θ(1 + 2 + ⋯ + n) = Θ(n<sup>2</sup>) work to calculate all entries on the antidiagonal and above it. For each value of index i of the second serial <strong>for</strong> loop, the inner loop iterates n − i + 1 times, doing constant work in each iteration. Because index i ranges from 2 to n in the second <strong>for</strong> loop, we require Θ((n − 1) + (n − 2) + ⋯ + 1) = Θ(n<sup>2</sup>) work to calculate all entries on the antidiagonal and above it. Therefore, the work of `P-STENCIL` is T<sub>1</sub>(n) = Θ(n<sup>2</sup>).

> 校注　第二个串行循环计算的是副对角线下方的各项，见上方伪代码的第二条注释。原页在分析第二个循环时重复了第一个循环的计算区域。

<a id="b16"></a>

Note that both <strong>for</strong> loops in `P-STENCIL`, which execute <strong>parallel for</strong> loops within, are serial. Therefore, in order to calculate the span of `P-STENCIL`, we must add the spans of all the <strong>parallel for</strong> loops. Given that any <strong>parallel for</strong> loop in `P-STENCIL` does constant work in each iteration, the span of a <strong>parallel for</strong> loop with n′ iterations is Θ(lg n′). Hence,

<a id="b17"></a>

$$
\begin{aligned}T_\infty(n)&=\Theta((\lg 1+\lg 2+\cdots+\lg n)+(\lg(n-1)+\cdots+1))\\ &=\Theta(\lg(n!)+\lg(n-1)!)\\ &=\Theta(n\lg n),\end{aligned}
$$

<a id="b18"></a>

giving us Θ(n/ lg n) parallelism.
