# Solution to Exercise 2.1-2

Source page 11 · [中文](../zh/clrs-sup-3-s-2-1-2.md) · [目录](../目录.md)

[Question](clrs-2-1.md#b46)

<a id="b0"></a><a id="b1"></a>

> <strong>Loop invariant:</strong> At the start of each iteration i of the <strong>for</strong> loop, $\mathit{sum}=A[1]+A[2]+\cdots+A[i-1]$.

<a id="b2"></a>

Now, we will use the initialization, maintenance, and termination properties of the loop invariant to show that `SUM-ARRAY` returns the sum of the numbers in A\[1: n\].

<a id="b3"></a>

<strong>Initialization:</strong> Upon entering the first iteration, i = 1. The sum A\[1\] + A\[2\] + ⋯ + A\[i − 1\] is empty, since i − 1 = 0. The sum of no terms is the identity 0 for addition.

<a id="b4"></a>

<strong>Maintenance:</strong> Assume that the loop invariant is true, so that upon entering an iteration for a value of i, sum = A\[1\] + A\[2\] + ⋯ + A\[i − 1\]. The iteration adds A\[i\] into <em>sum</em> and then increments i, so that the loop invariant holds entering the next iteration.

<a id="b5"></a>

<strong>Termination:</strong> The loop terminates once i = n + 1. According to the loop invariant, sum = A\[1\] + A\[2\] + ⋯ + A\[n\]. Therefore, <em>sum</em>, which the procedure returns, is indeed the sum of A\[1: n\].
