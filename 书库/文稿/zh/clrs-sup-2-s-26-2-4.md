# 练习 26.2-4 解答

原版第 667–668 页 · [English](../en/clrs-sup-2-s-26-2-4.md) · [目录](../目录.md)

[原题](clrs-26-2.md#b28)

<a id="b0"></a>

以[练习 26.2-3](clrs-26-2.md#b27) 的解答为基础，可以高效地并行计算一个 p × q 矩阵与一个 q × r 矩阵的乘积。将两重嵌套的并行 for 循环的上限分别改为 p 和 r，并在调用 `MATRIX-MULT-SUBLOOP` 时将 q 作为最后一个实参传入。下面的过程 `P-GEN-MATRIX-MULTIPLY` 给出了计算一个 p × q 矩阵与一个 q × r 矩阵乘积的多线程算法的伪代码。由于 `P-GEN-MATRIX-MULTIPLY` 调用的过程 `MATRIX-MULT-SUBLOOP` 的伪代码与[练习 26.2-3](clrs-26-2.md#b27) 的解答中给出的完全相同，这里不再重复。

<a id="b1"></a>

```
P-GEN-MATRIX-MULTIPLY(A, B, C, p, q, r)
  parallel for i = 1 to p
    parallel for j = 1 to r
      c_{ij} = c_{ij} + MATRIX-MULT-SUBLOOP(A, B, i, j, 1, q)
```

<a id="b2"></a>

为计算 `P-GEN-MATRIX-MULTIPLY` 的工作量，将并行 for 循环替换为普通的 <strong>for</strong> 循环。与之前一样，可以算出 `MATRIX-MULT-SUBLOOP` 的工作量为 Θ(q)（因为这里该过程的输入规模为 q）。因此，`P-GEN-MATRIX-MULTIPLY` 的工作量为 T<sub>1</sub> = Θ(pqr)。

<a id="b3"></a>

可以采用与[练习 26.2-3](clrs-26-2.md#b27) 的解答相同的方法分析 `P-GEN-MATRIX-MULTIPLY` 的跨度，但要考虑循环迭代次数的差异。外层并行 for 循环的 p 次迭代每次都执行内层并行 for 循环，而内层并行 for 循环的 r 次迭代每次都调用 `MATRIX-MULT-SUBLOOP`，其跨度为 Θ(lg q)。我们知道，一般而言，若一个并行 for 循环共有 n 次迭代，第 i 次迭代的跨度为 iter<sub>∞</sub>(i)，则循环的跨度为

<a id="b4"></a>

T<sub>∞</sub> = Θ(lg n) + max { iter<sub>∞</sub>(i): 1 ≤ i ≤ n}.

<a id="b5"></a>

根据上述观察，可以算出 `P-GEN-MATRIX-MULTIPLY` 的跨度为

<a id="b6"></a>

$$
\begin{aligned}T_{\infty}&=\Theta(\lg p)+\Theta(\lg r)+\Theta(\lg q)\\&=\Theta(\lg(pqr)).\end{aligned}
$$

<a id="b7"></a>

因此，该过程的并行度为 Θ(pqr/ lg(pqr))。为检查这一分析与[练习 26.2-3](clrs-26-2.md#b27) 是否一致，注意若 p = q = r = n，则 `P-GEN-MATRIX-MULTIPLY` 的并行度为 Θ(n<sup>3</sup>/ lg n<sup>3</sup>) = Θ(n<sup>3</sup>/ lg n)。
