# 思考题 26-5 解答

原版第 674–676 页 · [English](../en/clrs-sup-2-s-26-5.md) · [目录](../目录.md)

[原题](clrs-26-problems.md#b46)

<a id="b0"></a>

a. 本问假设 n 恰好是 2 的整数次幂，这样，在递归步骤中把 n × n 矩阵 A 分成四个 n/2 × n/2 矩阵时，就能保证对所有 n ≥ 2，n/2 都是整数。作此假设只是为了避免在下面的伪代码和分析中引入 ⌊n/2⌋ 和 ⌈n/2⌉ 项。下面的伪代码假设已有可用的过程 `BASE-CASE`，用来计算模板的基本情形。

<a id="b1"></a>

```
SIMPLE-STENCIL(A, i, j, n)
  if n == 1
    A[i, j] = BASE-CASE(A, i, j)
  else // 计算子矩阵 A₁₁。
    SIMPLE-STENCIL(A, i, j, n/2)
    // 并行计算子矩阵 A₁₂ 和 A₂₁。
    spawn SIMPLE-STENCIL(A, i, j + n/2, n/2)
    SIMPLE-STENCIL(A, i + n/2, j, n/2)
    sync
    // 计算子矩阵 A₂₂。
    SIMPLE-STENCIL(A, i + n/2, j + n/2, n/2)
```

<a id="b2"></a>

要在 n × n 矩阵 A 上执行简单的模板计算，可调用 `SIMPLE-STENCIL`(A, 1, 1, n)。工作量的递归式为 T<sub>1</sub>(n) = 4T<sub>1</sub>(n/2) + Θ(1) = Θ(n<sup>2</sup>)。上述算法的四次递归调用中，只有两次能并行执行。因此，跨度的递归式为 T<sub>∞</sub>(n) = 3T<sub>∞</sub>(n/2) + Θ(1) = Θ(n<sup>lg3</sup>)，并行度为 Θ(n<sup>2−lg3</sup>) ≈ Θ(n<sup>0.415</sup>)。

<a id="b3"></a>

b. 与上一问的 `SIMPLE-STENCIL` 类似，我们给出过程 `P-STENCIL-3`，它把 A 分成九个大小均为 n/3 × n/3 的子矩阵，并递归求解。要在 n × n 矩阵 A 上执行模板计算，可调用 `P-STENCIL-3`(A, 1, 1, n)。

<a id="b4"></a>

```
P-STENCIL-3(A, i, j, n)
  if n == 1
    A[i, j] = BASE-CASE(A, i, j)
  else // 第 1 组计算子矩阵 A₁₁。
    P-STENCIL-3(A, i, j, n/3)
    // 第 2 组计算子矩阵 A₁₂ 和 A₂₁。
    spawn P-STENCIL-3(A, i, j + n/3, n/3)
    P-STENCIL-3(A, i + n/3, j, n/3)
    sync
    // 第 3 组计算子矩阵 A₁₃、A₂₂ 和 A₃₁。
    spawn P-STENCIL-3(A, i, j + 2n/3, n/3)
    spawn P-STENCIL-3(A, i + n/3, j + n/3, n/3)
    P-STENCIL-3(A, i + 2n/3, j, n/3)
    sync
    // 第 4 组计算子矩阵 A₂₃ 和 A₃₂。
    spawn P-STENCIL-3(A, i + n/3, j + 2n/3, n/3)
    P-STENCIL-3(A, i + 2n/3, j + n/3, n/3)
    sync
    // 第 5 组计算子矩阵 A₃₃。
    P-STENCIL-3(A, i + 2n/3, j + 2n/3, n/3)
```

<a id="b5"></a>

从伪代码可以大致看出，我们能将九个子问题分成五组求解，如下列矩阵所示。

<a id="b6"></a>

$$
\begin{bmatrix}1&2&3\\2&3&4\\3&4&5\end{bmatrix}.
$$

<a id="b7"></a>

上述矩阵的每一项指明了 A 中相应的 n/3 × n/3 子矩阵所属的组。属于同一组的所有子矩阵的各项都可以并行计算。一般而言，对于 i = 2, 3, 4, 5，完成第 i − 1 组的计算后，就可以计算第 i 组。

<a id="b8"></a>

工作量的递归式为 T<sub>1</sub>(n) = 9T<sub>1</sub>(n/3) + Θ(1) = Θ(n<sup>2</sup>)。跨度的递归式为 $T_{\infty}(n)=5T_{\infty}(n/3)+\Theta(1)=\Theta(n^{\log_{3}5})$。因此，并行度为 $\Theta(n^{2-\log_{3}5})\approx\Theta(n^{0.535})$。

<a id="b9"></a>

c. 与上一问类似，可以将 b<sup>2</sup> 个子问题分成 2b − 1 组求解，如下所示。

<a id="b10"></a>

$$
\begin{bmatrix} 1&2&3&\cdots&b-2&b-1&b\\ 2&3&4&\cdots&b-1&b&b+1\\ 3&4&5&\cdots&b&b+1&b+2\\ \vdots&\vdots&\vdots&\ddots&\vdots&\vdots&\vdots\\ b-2&b-1&b&\cdots&2b-5&2b-4&2b-3\\ b-1&b&b+1&\cdots&2b-4&2b-3&2b-2\\ b&b+1&b+2&\cdots&2b-3&2b-2&2b-1 \end{bmatrix}.
$$

<a id="b11"></a>

工作量的递归式为 T<sub>1</sub>(n) = b<sup>2</sup>T<sub>1</sub>(n/b) + Θ(1) = Θ(n<sup>2</sup>)。跨度的递归式为 <math style="font-family:Cambria Math,math;font-size:1em"><msub><mi>T</mi><mo>∞</mo></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>2</mn><mi>b</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><msub><mi>T</mi><mo>∞</mo></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">/</mo><mi>b</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">+</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>2</mn><mi>b</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math>。并行度为 <math style="font-family:Cambria Math,math;font-size:1em"><mi mathvariant="normal">Θ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>n</mi><mrow><mn>2</mn><mo>−</mo><msub><mi mathvariant="normal">log</mi><mi>b</mi></msub><mspace width=".15em"></mspace><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>2</mn><mi>b</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math>。

<a id="b12"></a>

如提示所述，要证明无论怎样选取 b ≥ 2，并行度都必为 o(n)，就需要证明无论怎样选取 b ≥ 2，并行度中 n 的指数 2 − log<sub>b</sub>(2b − 1) 都严格小于 1。由于 b ≥ 2，可知 2b − 1 &gt; b，因而 log<sub>b</sub>(2b − 1) &gt; log<sub>b</sub> b = 1。故 2 − log<sub>b</sub>(2b − 1) &lt; 2 − 1 = 1。

<a id="b13"></a>

d. 实现 Θ(n/ lg n) 并行度的思路与上一问类似，只是无须递归划分。先串行计算 A\[1, 1\]，这样接下来就能并行计算 A\[1, 2\] 和 A\[2, 1\] 两项，随后可以并行计算 A\[1, 3\]、A\[2, 2\] 和 A\[3, 1\] 三项，依此类推。伪代码如下。

<a id="b14"></a>

```
P-STENCIL(A, n)
  // 计算副对角线及其上方的所有项。
  for i = 1 to n
    parallel for j = 1 to i
      A[i − j + 1, j] = BASE-CASE(A, i − j + 1, j)
  // 计算副对角线下方的所有项。
  for i = 2 to n
    parallel for j = i to n
      A[n + i − j, j] = BASE-CASE(A, n + i − j, j)
```

<a id="b15"></a>

对于第一个串行 <strong>for</strong> 循环的下标 i 的每个值，内层循环迭代 i 次，每次迭代做常量的工作。由于第一个 <strong>for</strong> 循环的下标 i 从 1 取到 n，计算副对角线及其上方的所有项需做 Θ(1 + 2 + ⋯ + n) = Θ(n<sup>2</sup>) 的工作。对于第二个串行 <strong>for</strong> 循环的下标 i 的每个值，内层循环迭代 n − i + 1 次，每次迭代做常量的工作。由于第二个 <strong>for</strong> 循环的下标 i 从 2 取到 n，计算副对角线及其上方的所有项需做 Θ((n − 1) + (n − 2) + ⋯ + 1) = Θ(n<sup>2</sup>) 的工作。因此，`P-STENCIL` 的工作量为 T<sub>1</sub>(n) = Θ(n<sup>2</sup>)。

> 校注　第二个串行循环计算的是副对角线下方的各项，见上方伪代码的第二条注释。原页在分析第二个循环时重复了第一个循环的计算区域。

<a id="b16"></a>

注意，`P-STENCIL` 的两个 <strong>for</strong> 循环都是串行的，各自内部执行的是 parallel for 循环。因此，计算 `P-STENCIL` 的跨度时，必须把所有 parallel for 循环的跨度相加。由于 `P-STENCIL` 中任一 parallel for 循环的每次迭代都做常量的工作，因此迭代 n′ 次的 parallel for 循环的跨度为 Θ(lg n′)。于是，

<a id="b17"></a>

$$
\begin{aligned}T_\infty(n)&=\Theta((\lg 1+\lg 2+\cdots+\lg n)+(\lg(n-1)+\cdots+1))\\ &=\Theta(\lg(n!)+\lg(n-1)!)\\ &=\Theta(n\lg n),\end{aligned}
$$

<a id="b18"></a>

由此得到的并行度为 Θ(n/ lg n)。
