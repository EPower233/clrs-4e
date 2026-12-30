# Solution to Problem 26-4

Source pages 671–674 · [中文](../zh/clrs-sup-2-s-26-4.md) · [目录](../目录.md)

[Question](clrs-26-problems.md#b20)

<a id="b0"></a>

<strong><em>a.</em></strong> Here is a multithreaded ⊗-reduction algorithm:

<a id="b1"></a>

```
P-REDUCE(x, i, j)
  if i == j
    return x[i]
  else mid = ⌊(i + j)/2⌋
    lower-half = spawn P-REDUCE(x, i, mid)
    upper-half = P-REDUCE(x, mid + 1, j)
    sync
    return lower-half ⊗ upper-half
```

<a id="b2"></a>

If we denote the length j − i + 1 of the subarray x\[i: j\] by n, then the work for the above algorithm is given by the recurrence T<sub>1</sub>(n) = 2T<sub>1</sub>(n/2) + Θ(1) = Θ(n). Because one of the recursive calls to `P-REDUCE` is spawned and the procedure does constant work following the recursive calls and in the base case, the span is given by the recurrence T<sub>∞</sub>(n) = T<sub>∞</sub>(n/2) + Θ(1) = Θ(lg n).

<a id="b3"></a>

<strong><em>b.</em></strong> The work and span of `P-SCAN-1-AUX` dominate the work and span of `P-SCAN-1`. We can calculate the work of `P-SCAN-1-AUX` by replacing the <strong>parallel for</strong> loop with an ordinary <strong>for</strong> loop and noting that in each iteration, the running time of `P-REDUCE` will be equal to Θ(l). Since `P-SCAN-1` calls `P-SCAN-1-AUX` with 1 and n as the last two arguments, the running time of `P-SCAN-1`, and hence its work, is Θ(1 + 2 + ⋯ + n) = Θ(n<sup>2</sup>).

<a id="b4"></a>

As we noted earlier, the <strong>parallel for</strong> loop in `P-SCAN-1-AUX` undergoes n iterations; therefore, the span of `P-SCAN-1-AUX` is given by Θ(lg n) for the recursive splitting of the loop iterations plus the span of the iteration that has maximum span. Among the loop iterations, the call to `P-REDUCE` in the last iteration (when l = n) has the maximum span, equal to Θ(lg n). Thus, `P-SCAN-1` has Θ(lg n) span and Θ(n<sup>2</sup>/ lg n) parallelism.

<a id="b5"></a><a id="b6"></a>

<strong><em>c.</em></strong> In `P-SCAN-2-AUX`, before the <strong>parallel for</strong> loop in lines 7–8 executes, the following invariant is satisfied: y\[l\] = x\[i\] ⊗ x\[i + 1\] ⊗ ⋯ ⊗ x\[l\] for l = i, i + 1, …, k and y\[l\] = x\[k + 1\] ⊗ x\[k + 2\] ⊗ ⋯ ⊗ x\[l\] for l = k + 1, k + 2, …, j.

<a id="b7"></a>

The <strong>parallel for</strong> loop need not update y\[i\], …, y\[k\], since they have the correct values after the call to `P-SCAN-2-AUX`(x, y, i, k). For l = k + 1, k + 2, …, j, the <strong>parallel for</strong> loop sets

<a id="b8"></a>

$$
\begin{aligned}y[l]&=y[k]\otimes y[l]\\&=x[i]\otimes\cdots\otimes x[k]\otimes x[k+1]\otimes\cdots\otimes x[l]\\&=x[i]\otimes\cdots\otimes x[l],\end{aligned}
$$

<a id="b9"></a>

as desired. We can run this loop in parallel because the lth iteration depends only on the values of y\[k\], which is the same in all iterations, and y\[l\]. Therefore, when the call to `P-SCAN-2-AUX` from `P-SCAN-2` returns, array y represents the ⊗-prefix computation of array x.

<a id="b10"></a>

Because the work and span of `P-SCAN-2-AUX` dominate the work and span of `P-SCAN-2`, we will concentrate on calculating these values for `P-SCAN-2-AUX` working on an array of size n. The work PS2A<sub>1</sub>(n) of `P-SCAN-2-AUX` is given by the recurrence PS2A<sub>1</sub>(n) = 2PS2A<sub>1</sub>(n/2) + Θ(n), which equals Θ(n lg n) by case 2 of the master theorem. The span PS2A<sub>∞</sub>(n) of `P-SCAN-2-AUX` is given by the recurrence PS2A<sub>∞</sub>(n) = PS2A<sub>∞</sub>(n/2) + Θ(lg n), which equals Θ(lg<sup>2</sup> n) per case 2 of the master theorem. That is, the work, span, and parallelism of `P-SCAN-2` are Θ(n lg n), Θ(lg<sup>2</sup> n), and Θ(n/ lg n), respectively.

<a id="b11"></a>

<strong><em>d.</em></strong> The missing expression in line 8 of `P-SCAN-UP` is t\[k\] ⊗ right. The missing expressions in lines 5 and 6 of `P-SCAN-DOWN` are v and v ⊗ t\[k\], respectively.

<a id="b12"></a>

As suggested in the hint, we will prove that the value v passed to `P-SCAN-DOWN`(v, x, t, y, i, j) satisfies v = x\[1\] ⊗ x\[2\] ⊗ ⋯ ⊗ x\[i − 1\], so that the value v ⊗ x\[i\] stored into y\[i\] in the base case of `P-SCAN-DOWN` is correct.

<a id="b13"></a>

In order to compute the arguments that are passed to `P-SCAN-DOWN`, we must first understand what t\[k\] holds as a result of the call to `P-SCAN-UP`. A call to `P-SCAN-UP`(x, t, i, j) returns x\[i\] ⊗ ⋯ ⊗ x\[j\]; because t\[k\] stores the return value of `P-SCAN-UP`(x, t, i, k), we can say that t\[k\] = x\[i\] ⊗ ⋯ ⊗ x\[k\].

<a id="b14"></a>

The value v = x\[1\] when `P-SCAN-DOWN`(x\[1\], x, t, y, 2, n) is called from `P-SCAN-3` clearly satisifies v = x\[1\] ⊗ ⋯ ⊗ x\[i − 1\]. Let us suppose that v = x\[1\] ⊗ x\[2\] ⊗ ⋯ ⊗ x\[i − 1\] in a call of `P-SCAN-DOWN`(v, x, t, y, i, j). Therefore, v meets the required condition in the first recursive call, with i and k as the last two arguments, in `P-SCAN-DOWN`. If we can prove that the value v ⊗ t\[k\] passed to the second recursive call in `P-SCAN-DOWN` equals x\[1\] ⊗ x\[2\] ⊗ ⋯ ⊗ x\[k\], we would have proved the required condition on v for all calls to `P-SCAN-DOWN`. Earlier, we proved that t\[k\] = x\[i\] ⊗ ⋯ ⊗ x\[k\]; therefore,

<a id="b15"></a>

$$
\begin{aligned}v\otimes t[k]&=x[1]\otimes x[2]\otimes\cdots\otimes x[i-1]\otimes x[i]\otimes\cdots x[k]\\&=x[1]\otimes x[2]\otimes\cdots\otimes x[k].\end{aligned}
$$

<a id="b16"></a>

Thus, the value v passed to `P-SCAN-DOWN`(v, x, t, y, i, j) satisfies v = x\[1\] ⊗

<a id="b17"></a>

$$
x[2] ⊗ \cdots  ⊗ x[i - 1] .
$$

<a id="b18"></a>

<strong><em>e.</em></strong> Let PSU<sub>1</sub>(n) and PSU<sub>∞</sub>(n) denote the work and span of `P-SCAN-UP` and let PSD<sub>1</sub>(n) and PSD<sub>∞</sub>(n) denote the work and span of `P-SCAN-DOWN`. Then the expressions T<sub>1</sub>(n) = PSU<sub>1</sub>(n) + PSD<sub>1</sub>(n) + Θ(1) and T<sub>∞</sub>(n) = PSU<sub>∞</sub>(n) + PSD<sub>∞</sub>(n) + Θ(1) characterize the work and span of `P-SCAN-3`.

<a id="b19"></a>

The work PSU<sub>1</sub>(n) of `P-SCAN-UP` is given by the recurrence

<a id="b20"></a>

$$
\mathrm{PSU}_{1}(n) = 2\mathrm{PSU}_{1}\left(\frac{n}{2}\right) + \Theta (1),
$$

<a id="b21"></a>

and its span is defined by the recurrence

<a id="b22"></a>

$$
\mathrm{PSU}_{\infty }(n) = \mathrm{PSU}_{\infty }\left(\frac{n}{2}\right) + \Theta (1).
$$

<a id="b23"></a><a id="b24"></a>

Using the master theorem to solve these recurrences, we get PSU<sub>1</sub>(n) = Θ(n) and PSU<sub>∞</sub>(n) = Θ(lg n).

<a id="b25"></a>

Similarly, the recurrences

<a id="b26"></a>

$$
\begin{aligned}PSD_{1}(n)&=2PSD_{1}\left(\frac{n}{2}\right)+\Theta(1),\\PSD_{\infty}(n)&=PSD_{\infty}\left(\frac{n}{2}\right)+\Theta(1)\end{aligned}
$$

<a id="b27"></a><a id="b28"></a>

define the work and span of `P-SCAN-DOWN`, and they evaluate to PSD<sub>1</sub>(n) = Θ(n) and PSD<sub>∞</sub>(n) = Θ(lg n).

<a id="b29"></a>

Applying the results for the work and span of `P-SCAN-UP` and `P-SCAN-DOWN` obtained above in the expressions for the work and span of `P-SCAN-3`, we get T<sub>1</sub>(n) = Θ(n) and T<sub>∞</sub>(n) = Θ(lg n). Hence, `P-SCAN-3` has Θ(n/ lg n) parallelism. `P-SCAN-3` performs less work than `P-SCAN-1`, but with the same span, and it has the same parallelism as `P-SCAN-2` with less work and a lower span.

<a id="b30"></a>

<strong><em>f.</em></strong> \[Solution for this part is omitted.\]

<a id="b31"></a>

<strong><em>g.</em></strong> The procedure `P-SCAN-4` first computes an <strong><em>exclusive scan</em></strong>, which is where the value in the ith position is based on the values in positions 1 through i − 1 only. It then incorporates the value in the ith position by using the result of the exclusive scan in position i + 1. The value in the last position is computed early on and saved, so that it can be placed into the last position at the end. The parameter <em>id</em> to `P-SCAN-4` is the identity for the ⊗ operator.

<a id="b32"></a>

```
P-SCAN-4(A, n, id)
  P-SCAN-UP-IN-PLACE(A, 1, n)
  sum = A[n]  // A[n] contains the reduction
  P-SCAN-DOWN-IN-PLACE(A, 1, n, id)
  parallel for i = 1 to n − 1
    A[i] = A[i + 1]
  A[n] = sum
```

<a id="b33"></a>

```
P-SCAN-UP-IN-PLACE(A, p, r)
  if p ≠ r
    q = ⌊(p + r)/2⌋
    spawn P-SCAN-UP-IN-PLACE(A, p, q)
    P-SCAN-UP-IN-PLACE(A, q + 1, r)
    sync
    A[r] = A[r] ⊗ A[q]
```

<a id="b34"></a>

```
P-SCAN-DOWN-IN-PLACE(A, p, r, prior-sum)
  if p == r
    A[p] = prior-sum
  else q = ⌊(p + r)/2⌋
    left-sum = A[q]
    spawn P-SCAN-DOWN-IN-PLACE(A, p, q, prior-sum)
    P-SCAN-DOWN-IN-PLACE(A, q + 1, r, prior-sum ⊗ left-sum)
    sync
```

<a id="b35"></a>

These procedures have Θ(n) work and Θ(lg n) span.

<a id="b36"></a>

<strong><em>h.</em></strong> Taking a cue from the hint, create an array with +1 for every left parenthesis and −1 for every right parenthesis. Perform a +-scan on the array. Then check that the last value in the result of the scan is 0; if not, then the string is not well formed. If the last value is 0, then in parallel compare each number in the result of the scan with 0, creating a new array with 1 in every nonnegative position and 0 in every negative position. Compute an AND-reduction on this array. The string is well formed if and only if the result of the AND-reduction is 1.
