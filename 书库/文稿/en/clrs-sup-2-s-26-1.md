# Solution to Problem 26-1

Source pages 669–670 · [中文](../zh/clrs-sup-2-s-26-1.md) · [目录](../目录.md)

[Question](clrs-26-problems.md#b0)

<a id="b0"></a>

<strong><em>a.</em></strong> Similar to `MAT-VEC-MAIN-LOOP`, the required procedure, which we name `NESTED-SUM-ARRAYS`, will take parameters i and j to specify the range of the array that is being computed in parallel. In order to perform the pairwise addition of two n-element arrays A and B and store the result into array C, we call `NESTED-SUM-ARRAYS`(A, B, C, 1, n).

<a id="b1"></a>

```
NESTED-SUM-ARRAYS(A, B, C, i, j)
  if i == j
    C[i] = A[i] + B[i]
  else k = ⌊(i + j)/2⌋
    spawn NESTED-SUM-ARRAYS(A, B, C, i, k)
    NESTED-SUM-ARRAYS(A, B, C, k + 1, j)
    sync
```

<a id="b2"></a>

The work of `NESTED-SUM-ARRAYS` is given by the recurrence

<a id="b3"></a>

$$
\begin{aligned}T_{1}(n)&=2T_{1}\left(\frac{n}{2}\right)+\Theta(1)\\&=\Theta(n),\end{aligned}
$$

<a id="b4"></a>

by case 1 of the master theorem. The span of the procedure is given by the recurrence

<a id="b5"></a>

$$
\begin{aligned}T_{\infty}(n)&=T_{\infty}\left(\frac{n}{2}\right)+\Theta(1)\\&=\Theta(\lg n),\end{aligned}
$$

<a id="b6"></a>

by case 2 of the master theorem. Therefore, the above algorithm has Θ(n/ lg n) parallelism.

<a id="b7"></a>

<strong><em>b.</em></strong> Because `ADD-SUBARRAY` is serial, we can calculate both its work and span to be Θ(j − i + 1), which based on the arguments from the call in `SUM-ARRAYS`′ is Θ(<em>grain</em>-size), for all but the last call (which is O(<em>grain</em>-size)).

<a id="b8"></a>

If <em>grain</em>-size = 1, the procedure `SUM-ARRAYS`′ calculates r to be n, and each of the n iterations of the serial <strong>for</strong> loop spawns `ADD-SUBARRAY` with the same value, k + 1, for the last two arguments. For example, when k = 0, the last two arguments to `ADD-SUBARRAY` are 1, when k = 1, the last two arguments are 2, and so on. That is, in each call to `ADD-SUBARRAY`, its <strong>for</strong> loop iterates once and calculates a single value in the array C. When <em>grain</em>-size = 1, the <strong>for</strong> loop in `SUM-ARRAYS`′ iterates n times and each iteration takes Θ(1) time, resulting in Θ(n) work.

<a id="b9"></a>

Although the <strong>for</strong> loop in `SUM-ARRAYS`′ looks serial, note that each iteration spawns the call to `ADD-SUBARRAY` and the procedure waits for all its spawned children at the end of the <strong>for</strong> loop. That is, all loop iterations of `SUM-ARRAYS`′ execute in parallel. Therefore, one might be tempted to say that the span of `SUM-ARRAYS`′ is equal to the span of a single call to `ADD-SUBARRAY` plus the constant work done by the first three lines in `SUM-ARRAYS`′, giving Θ(1) span and Θ(n) parallelism. This calculation of span and parallelism would be wrong, however, because there are r spawns of `ADD-SUBARRAY` in `SUM-ARRAYS`′, where r is not a constant. Hence, we must add a Θ(r) term to the span of `SUM-ARRAYS`′ in order to account for the overhead of spawning r calls to `ADD-SUBARRAY`.

<a id="b10"></a>

Based on the above discussion, the span of `SUM-ARRAYS`′ is Θ(r) + Θ(<em>grain</em>-size) + Θ(1). When <em>grain</em>-size = 1, we get r = n; therefore, `SUM-ARRAYS`′ has Θ(n) span and Θ(1) parallelism.

<a id="b11"></a>

<strong><em>c.</em></strong> For a general <em>grain</em>-<em>size</em>, each iteration of the <strong>for</strong> loop in `SUM-ARRAYS`′ except for the last results in <em>grain</em>-<em>size</em> iterations of the <strong>for</strong> loop in `ADD-SUBARRAY`. In the last iteration of `SUM-ARRAYS`′, the <strong>for</strong> loop in `ADD-SUBARRAY` iterates n mod <em>grain</em>-<em>size</em> times. Therefore, we can claim that the span of `ADD-SUBARRAY` is Θ(max {<em>grain</em>-size, n mod <em>grain</em>-size}) = Θ(<em>grain</em>-size).

<a id="b12"></a>

`SUM-ARRAYS`′ achieves maximum parallelism when its span, given by Θ(r) + Θ(<em>grain</em>-size) + Θ(1), is minimum. Since r = ⌈n/<em>grain</em>-size⌉, the minimum occurs when r ≈ <em>grain</em>-<em>size</em>, i.e., when <em>grain</em>-$\mathit{size}\approx\sqrt{n}$.
