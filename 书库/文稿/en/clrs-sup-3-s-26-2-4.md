# Solution to Exercise 26.2-4

Source pages 384–385 · [中文](../zh/clrs-sup-3-s-26-2-4.md) · [目录](../目录.md)

[Question](clrs-26-2.md#b28)

<a id="b0"></a>

We can efficiently multiply a p × q matrix by a q × r matrix in parallel by using the solution to [Exercise 26.2-3](clrs-26-2.md#b27) as a base. We will replace the upper limits of the nested <strong>parallel for</strong> loops with p and r respectively and we will pass q as the last argument to the call of `MATRIX-MULT-SUBLOOP`. We present the pseudocode for a multithreaded algorithm for multiplying a p × q matrix by a q × r matrix in procedure `P-GEN-MATRIX-MULTIPLY` below. Because the pseudocode for procedure `MATRIX-MULT-SUBLOOP` (which `P-GEN-MATRIX-MULTIPLY` calls) remains the same as was presented in the solution to [Exercise 26.2-3](clrs-26-2.md#b27), we do not repeat it here.

<a id="b1"></a>

```
P-GEN-MATRIX-MULTIPLY(A, B, C, p, q, r)
  parallel for i = 1 to p
    parallel for j = 1 to r
      c_{ij} = c_{ij} + MATRIX-MULT-SUBLOOP(A, B, i, j, 1, q)
```

<a id="b2"></a>

To calculate the work for `P-GEN-MATRIX-MULTIPLY`, we replace the <strong>parallel for</strong> loops with ordinary <strong>for</strong> loops. As before, we can calculate the work of `MATRIX-MULT-SUBLOOP` to be Θ(q) (because the input size to the procedure is q here). Therefore, the work of `P-GEN-MATRIX-MULTIPLY` is T<sub>1</sub> = Θ(pqr).

<a id="b3"></a>

We can analyze the span of `P-GEN-MATRIX-MULTIPLY` as we did in the solution to [Exercise 26.2-3](clrs-26-2.md#b27), but we must take into account the different number of loop iterations. Each of the p iterations of the outer <strong>parallel for</strong> loop executes the inner <strong>parallel for</strong> loop, and each of the r iterations of the inner <strong>parallel for</strong> loop calls `MATRIX-MULT-SUBLOOP`, whose span is given by Θ(lg q). We know that, in general, the span of a <strong>parallel for</strong> loop with n iterations, where the ith iteration has span <em>iter</em><sub>∞</sub>(i) is given by

<a id="b4"></a>

T<sub>∞</sub> = Θ(lg n) + max {<em>iter</em><sub>∞</sub>(i): 1 ≤ i ≤ n}.

<a id="b5"></a>

Based on the above observations, we can calculate the span of `P-GEN-MATRIX-MULTIPLY` as

<a id="b6"></a>

$$
\begin{aligned}T_{\infty}&=\Theta(\lg p)+\Theta(\lg r)+\Theta(\lg q)\\&=\Theta(\lg(pqr)).\end{aligned}
$$

<a id="b7"></a>

The parallelism of the procedure is, therefore, given by Θ(pqr/ lg(pqr)). To check whether this analysis is consistent with [Exercise 26.2-3](clrs-26-2.md#b27), we note that if p = q = r = n, then the parallelism of `P-GEN-MATRIX-MULTIPLY` would be Θ(n<sup>3</sup>/ lg n<sup>3</sup>) = Θ(n<sup>3</sup>/ lg n).
