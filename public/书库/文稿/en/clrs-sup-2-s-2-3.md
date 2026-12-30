# Solution to Problem 2-3

Source pages 41–42 · [中文](../zh/clrs-sup-2-s-2-3.md) · [目录](../目录.md)

[Question](clrs-2-problems.md#b16)

<a id="b0"></a>

<strong><em>a.</em></strong> The procedure `HORNER` runs in Θ(n) time. The <strong>for</strong> loop iterates n + 1 times, and each iteration takes constant time.

<a id="b1"></a>

<strong><em>b.</em></strong> The following procedure computes each term of the polynomial from scratch.

<a id="b2"></a>

```
EVALUATE-POLYNOMIAL(A, n, x)
  p = 0
  for i = 0 to n
    power = 1
    for k = 1 to i
      power = power ⋅ x
    p = p + A[i] ⋅ power
  return p
```

<a id="b3"></a>

Note that when i = 0, the <strong>for</strong> loop makes no iterations.

<a id="b4"></a>

To determine the running time, observe that the outer <strong>for</strong> loop makes n + 1 iterations. For a given value of i, the inner <strong>for</strong> loop makes i iterations, each taking constant time. The total number of inner-loop iterations is 0 + 1 + 2 + ⋯ + n = n(n + 1)/2, which is Θ(n<sup>2</sup>). (Note that although the parameter n could equal 0, the input size in this case would be 1, so that we don’t have to worry about evaluating Θ(n<sup>2</sup>) when the input size is 0.) This method is slower than Horner’s rule.

<a id="b5"></a>

<strong><em>c.</em> Initialization:</strong> At the start of the first iteration of the <strong>for</strong> loop, i = n and so the summation in the loop invariant goes from k = 0 to k = −1. That is, it’s an empty summation, equaling 0, which is the initial value of p.

<a id="b6"></a>

<strong>Maintenance:</strong> Assume that the loop invariant holds entering an iteration of the <strong>for</strong> loop for a given value of i, so that $p=\sum^{n-(i+1)}_{k=0}A[k+i+1]\cdot x^{k}$. Denote by p′ the new value of p computed in line 3. Then, we have

<a id="b7"></a>

$$
\begin{aligned}p'&=A[i]+x\cdot p\\&=A[i]+x\cdot\sum_{k=0}^{n-(i+1)}A[k+i+1]\cdot x^k\\&=A[i]+\sum_{k=0}^{n-(i+1)}A[k+i+1]\cdot x^{k+1}\\&=A[i]+\sum_{k=1}^{n-i}A[k+i]\cdot x^k\\&=\sum_{k=0}^{n-i}A[k+i]\cdot x^k.\end{aligned}
$$

<a id="b8"></a>

The next iteration decreases i by 1 so that the value i in this iteration becomes i + 1 in the next iteration. Thus, entering the next iteration, p = $\sum^{n-(i+1)}_{k=0}A[k+i+1]\cdot x^{k}$ and the invariant is maintained.

<a id="b9"></a>

<strong>Termination:</strong> The <strong>for</strong> loop terminates after n + 1 iterations. When it terminates, i = −1. By the loop invariant, we have $p=\sum^{n}_{k=0}A[k]\cdot x^{k}$, which equals P(x).
