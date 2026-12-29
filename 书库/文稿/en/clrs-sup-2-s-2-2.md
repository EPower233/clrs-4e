# Solution to Problem 2-2

Source pages 40–41 · [中文](../zh/clrs-sup-2-s-2-2.md) · [目录](../目录.md)

[Question](clrs-2-problems.md#b6)

<a id="b0"></a>

<strong><em>a.</em></strong> You need to show that the elements of A′ form a permutation of the elements of A.

<a id="b1"></a>

<strong><em>b.</em> Loop invariant:</strong> At the start of each iteration of the <strong>for</strong> loop of lines 2–4, A\[j\] is the smallest value in the subarray A\[j: n\], and A\[j: n\] is a permutation of the values that were in A\[j: n\] at the time that the loop started.

<a id="b2"></a>

<strong>Initialization:</strong> Initially, j = n, and the subarray A\[j: n\] consists of the single element A\[n\]. The loop invariant trivially holds.

<a id="b3"></a>

<strong>Maintenance:</strong> Consider an iteration for a given value of j. By the loop invariant, A\[j\] is the smallest value in A\[j: n\]. Lines 3–4 exchange A\[j\] and A\[j − 1\] if A\[j\] is less than A\[j − 1\], and so A\[j − 1\] will be the smallest value in A\[j − 1: n\] afterward. Since the only change to the subarray A\[j − 1: n\] is this possible exchange, and the subarray A\[j: n\] is a permutation of the values that were in A\[j: n\] at the time that the loop started, we see that A\[j − 1: n\] is a permutation of the values that were in A\[j − 1: n\] at the time that the loop started. Decrementing j for the next iteration maintains the invariant.

<a id="b4"></a>

<strong>Termination:</strong> The loop terminates when j reaches i. By the statement of the loop invariant, A\[i\] is the smallest value in the subarray A\[i: n\], and A\[i: n\] is a permutation of the values that were in A\[i: n\] at the time that the loop started.

<a id="b5"></a>

<strong><em>c.</em> Loop invariant:</strong> At the start of each iteration of the <strong>for</strong> loop of lines 1–4, the subarray A\[1: i − 1\] consists of the i − 1 smallest values originally in A\[1: n\], in sorted order, and A\[i: n\] consists of the n − i + 1 remaining values originally in A\[1: n\].

<a id="b6"></a>

<strong>Initialization:</strong> Before the first iteration of the loop, i = 1. The subarray A\[1: i − 1\] is empty, and so the loop invariant vacuously holds.

<a id="b7"></a>

<strong>Maintenance:</strong> Consider an iteration for a given value of i. By the loop invariant, A\[1: i − 1\] consists of the i − 1 smallest values in A\[1: n\], in sorted order. Therefore, A\[i − 1\] ≤ A\[i\]. Part (b) showed that after executing the <strong>for</strong> loop of lines 2–4, A\[i\] is the smallest value in A\[i: n\], and so A\[1: i\] now consists of the i smallest values originally in A\[1: n\], in sorted order. Moreover, since the <strong>for</strong> loop of lines 2–4 permutes A\[i: n\], the subarray A\[i + 1: n\] consists of the n − i remaining values originally in A\[1: n\].

<a id="b8"></a>

<strong>Termination:</strong> The <strong>for</strong> loop of lines 1–4 terminates when i = n, so that i − 1 = n − 1. By the statement of the loop invariant, A\[1: i − 1\] is the subarray A\[1: n − 1\], and it consists of the n − 1 smallest values originally in A\[1: n\], in sorted order. The remaining element must be the largest value in A\[1: n\], and it is in A\[n\]. Therefore, the entire array A\[1: n\] is sorted.

<a id="b9"></a>

<strong><em>d.</em></strong> The running time depends on the number of iterations of the <strong>for</strong> loop of lines 2–4. For a given value of i, this loop makes n − i iterations, and i takes on the values 1, 2, …, n − 1. The total number of iterations, therefore, is

<a id="b10"></a>

$$
\begin{aligned}\sum_{i=1}^{n-1}(n-i)&=\sum_{i=1}^{n-1}n-\sum_{i=1}^{n-1}i\\&=n(n-1)-\frac{n(n-1)}2\\&=\frac{n(n-1)}2\\&=\frac{n^2}2-\frac n2.\end{aligned}
$$

<a id="b11"></a>

Thus, the running time of bubblesort is Θ(n<sup>2</sup>) in all cases. The worst-case running time is the same as that of insertion sort.
