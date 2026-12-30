# 思考题 26-1 解答

原版第 669–670 页 · [English](../en/clrs-sup-2-s-26-1.md) · [目录](../目录.md)

[原题](clrs-26-problems.md#b0)

<a id="b0"></a>

a. 与 `MAT-VEC-MAIN-LOOP` 类似，所需的过程（我们称之为 `NESTED-SUM-ARRAYS`）以 i 和 j 为参数，指定要并行计算的数组区间。要将两个各含 n 个元素的数组 A 和 B 的对应元素相加，并把结果存入数组 C，可调用 `NESTED-SUM-ARRAYS`(A, B, C, 1, n)。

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

`NESTED-SUM-ARRAYS` 的工作量由下列递归式给出

<a id="b3"></a>

$$
\begin{aligned}T_{1}(n)&=2T_{1}\left(\frac{n}{2}\right)+\Theta(1)\\&=\Theta(n),\end{aligned}
$$

<a id="b4"></a>

这里用到了主定理的情况 1。该过程的跨度由下列递归式给出

<a id="b5"></a>

$$
\begin{aligned}T_{\infty}(n)&=T_{\infty}\left(\frac{n}{2}\right)+\Theta(1)\\&=\Theta(\lg n),\end{aligned}
$$

<a id="b6"></a>

这里用到了主定理的情况 2。因此，上述算法的并行度为 Θ(n/ lg n)。

<a id="b7"></a>

b. 由于 `ADD-SUBARRAY` 是串行过程，可以算出它的工作量和跨度都为 Θ(j − i + 1)。根据 `SUM-ARRAYS`′ 中调用该过程时所给的参数，除最后一次调用外，这个量均为 Θ( grain-size)，最后一次调用则为 O( grain-size)。

<a id="b8"></a>

若 grain-size = 1，过程 `SUM-ARRAYS`′ 算出的 r 为 n，串行 <strong>for</strong> 循环的 n 次迭代每次都派生对 `ADD-SUBARRAY` 的调用，最后两个实参的值相同，均为 k + 1。例如，k = 0 时，传给 `ADD-SUBARRAY` 的最后两个实参都是 1，k = 1 时，最后两个实参都是 2，依此类推。也就是说，每次调用 `ADD-SUBARRAY`，其 <strong>for</strong> 循环都只迭代一次，计算数组 C 中的一个值。当 grain-size = 1 时，`SUM-ARRAYS`′ 中的 <strong>for</strong> 循环迭代 n 次，每次迭代需要 Θ(1) 时间，总工作量为 Θ(n)。

<a id="b9"></a>

虽然 `SUM-ARRAYS`′ 中的 <strong>for</strong> 循环看上去是串行的，但要注意，每次迭代都会派生对 `ADD-SUBARRAY` 的调用，直到 <strong>for</strong> 循环结束时，该过程才等待它派生的全部子过程完成。也就是说，`SUM-ARRAYS`′ 的各次循环迭代都是并行执行的。因此，人们可能会认为，`SUM-ARRAYS`′ 的跨度等于调用一次 `ADD-SUBARRAY` 的跨度加上 `SUM-ARRAYS`′ 前三行所做的常量工作，从而得到跨度 Θ(1) 和并行度 Θ(n)。然而，这样计算跨度和并行度是错误的，因为 `SUM-ARRAYS`′ 中对 `ADD-SUBARRAY` 的调用共派生了 r 次，而 r 不是常数。因此，我们必须在 `SUM-ARRAYS`′ 的跨度中加上 Θ(r) 这一项，以计入派生 r 次对 `ADD-SUBARRAY` 的调用所产生的开销。

<a id="b10"></a>

根据上面的讨论，`SUM-ARRAYS`′ 的跨度为 Θ(r) + Θ( grain-size) + Θ(1)。当 grain-size = 1 时，得到 r = n。因此，`SUM-ARRAYS`′ 的跨度为 Θ(n)，并行度为 Θ(1)。

<a id="b11"></a>

c. 对于一般的 grain-size，`SUM-ARRAYS`′ 中的 <strong>for</strong> 循环除最后一次迭代外，每次迭代都会使 `ADD-SUBARRAY` 中的 <strong>for</strong> 循环迭代 grain-size 次。在 `SUM-ARRAYS`′ 的最后一次迭代中，`ADD-SUBARRAY` 中的 <strong>for</strong> 循环迭代 n mod grain-size 次。因此，`ADD-SUBARRAY` 的跨度为 Θ(max { grain-size, n mod grain-size}) = Θ( grain-size)。

<a id="b12"></a>

当 `SUM-ARRAYS`′ 的跨度 Θ(r) + Θ( grain-size) + Θ(1) 最小时，并行度最大。由于 r = ⌈n/ grain-size⌉，跨度在 r ≈ grain-size 时达到最小，即在 grain-$\mathit{size}\approx\sqrt{n}$ 时达到最小。
