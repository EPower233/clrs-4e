# 思考题 26-4 解答

原版第 388–391 页 · [English](../en/clrs-sup-3-s-26-4.md) · [目录](../目录.md)

[原题](clrs-26-problems.md#b20)

<a id="b0"></a>

a. 下面给出一个多线程 ⊗-归约算法。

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

若用 n 表示子数组 x\[i: j\] 的长度 j − i + 1，则上述算法的工作量满足递归式 T<sub>1</sub>(n) = 2T<sub>1</sub>(n/2) + Θ(1) = Θ(n)。由于对 `P-REDUCE` 的递归调用有一次是派生的，且过程在递归调用之后以及基本情形中都只做常量的工作，因此跨度满足递归式 T<sub>∞</sub>(n) = T<sub>∞</sub>(n/2) + Θ(1) = Θ(lg n)。

<a id="b3"></a>

b. `P-SCAN-1-AUX` 的工作量和跨度决定了 `P-SCAN-1` 的工作量和跨度。为计算 `P-SCAN-1-AUX` 的工作量，可以用普通的 <strong>for</strong> 循环替换 parallel for 循环，并注意到每次迭代中 `P-REDUCE` 的运行时间为 Θ(l)。由于 `P-SCAN-1` 调用 `P-SCAN-1-AUX` 时最后两个实参为 1 和 n，所以 `P-SCAN-1` 的运行时间，也就是它的工作量，为 Θ(1 + 2 + ⋯ + n) = Θ(n<sup>2</sup>)。

<a id="b4"></a>

如前所述，`P-SCAN-1-AUX` 中的 parallel for 循环迭代 n 次。因此，`P-SCAN-1-AUX` 的跨度等于递归划分各次循环迭代所需的 Θ(lg n) 加上跨度最大的那次迭代的跨度。在所有迭代中，最后一次迭代（即 l = n 时）对 `P-REDUCE` 的调用跨度最大，等于 Θ(lg n)。于是，`P-SCAN-1` 的跨度为 Θ(lg n)，并行度为 Θ(n<sup>2</sup>/ lg n)。

<a id="b5"></a><a id="b6"></a>

c. 在 `P-SCAN-2-AUX` 中，第 7～8 行的 parallel for 循环执行之前，以下不变式成立。y\[l\] = x\[i\] ⊗ x\[i + 1\] ⊗ ⋯ ⊗ x\[l\] 适用于 l = i, i + 1, …, k，而 y\[l\] = x\[k + 1\] ⊗ x\[k + 2\] ⊗ ⋯ ⊗ x\[l\] 适用于 l = k + 1, k + 2, …, j。

<a id="b7"></a>

parallel for 循环无须更新 y\[i\], …, y\[k\]，因为在调用 `P-SCAN-2-AUX`(x, y, i, k) 后，它们的值已经正确。对于 l = k + 1, k + 2, …, j，parallel for 循环作如下赋值

<a id="b8"></a>

$$
\begin{aligned}y[l]&=y[k]\otimes y[l]\\&=x[i]\otimes\cdots\otimes x[k]\otimes x[k+1]\otimes\cdots\otimes x[l]\\&=x[i]\otimes\cdots\otimes x[l],\end{aligned}
$$

<a id="b9"></a>

这正是所需的结果。我们可以并行执行这个循环，因为第 l 次迭代只依赖于 y\[k\] 的值（该值在所有迭代中都相同）和 y\[l\] 的值。因此，在 `P-SCAN-2` 中对 `P-SCAN-2-AUX` 的调用返回时，数组 y 就给出了数组 x 的 ⊗-前缀计算结果。

<a id="b10"></a>

由于 `P-SCAN-2-AUX` 的工作量和跨度决定了 `P-SCAN-2` 的工作量和跨度，我们将着重计算 `P-SCAN-2-AUX` 处理大小为 n 的数组时这两个量的值。`P-SCAN-2-AUX` 的工作量 PS2A<sub>1</sub>(n) 满足递归式 PS2A<sub>1</sub>(n) = 2PS2A<sub>1</sub>(n/2) + Θ(n)，由主定理的情况 2 解得其值为 Θ(n lg n)。`P-SCAN-2-AUX` 的跨度 PS2A<sub>∞</sub>(n) 满足递归式 PS2A<sub>∞</sub>(n) = PS2A<sub>∞</sub>(n/2) + Θ(lg n)，由主定理的情况 2 解得其值为 Θ(lg<sup>2</sup> n)。也就是说，`P-SCAN-2` 的工作量、跨度和并行度分别为 Θ(n lg n)、Θ(lg<sup>2</sup> n) 和 Θ(n/ lg n)。

<a id="b11"></a>

d. `P-SCAN-UP` 第 8 行缺少的表达式是 t\[k\] ⊗ right。`P-SCAN-DOWN` 第 5 行和第 6 行缺少的表达式分别是 v 和 v ⊗ t\[k\]。

<a id="b12"></a>

按照提示，我们将证明传给 `P-SCAN-DOWN`(v, x, t, y, i, j) 的值 v 满足 v = x\[1\] ⊗ x\[2\] ⊗ ⋯ ⊗ x\[i − 1\]，从而说明在 `P-SCAN-DOWN` 的基本情形中存入 y\[i\] 的值 v ⊗ x\[i\] 是正确的。

<a id="b13"></a>

要计算传给 `P-SCAN-DOWN` 的实参，必须先弄清调用 `P-SCAN-UP` 后 t\[k\] 中保存的是什么。调用 `P-SCAN-UP`(x, t, i, j) 返回 x\[i\] ⊗ ⋯ ⊗ x\[j\]。由于 t\[k\] 保存的是 `P-SCAN-UP`(x, t, i, k) 的返回值，故 t\[k\] = x\[i\] ⊗ ⋯ ⊗ x\[k\]。

<a id="b14"></a>

从 `P-SCAN-3` 调用 `P-SCAN-DOWN`(x\[1\], x, t, y, 2, n) 时，所传的值 v = x\[1\] 显然满足 v = x\[1\] ⊗ ⋯ ⊗ x\[i − 1\]。假设在某次调用 `P-SCAN-DOWN`(v, x, t, y, i, j) 时有 v = x\[1\] ⊗ x\[2\] ⊗ ⋯ ⊗ x\[i − 1\]。于是，在 `P-SCAN-DOWN` 的第一次递归调用中，最后两个实参为 i 和 k，v 符合所要求的条件。只要能证明在 `P-SCAN-DOWN` 的第二次递归调用中传入的值 v ⊗ t\[k\] 等于 x\[1\] ⊗ x\[2\] ⊗ ⋯ ⊗ x\[k\]，就证明了在对 `P-SCAN-DOWN` 的所有调用中，v 都符合所要求的条件。前面已经证明 t\[k\] = x\[i\] ⊗ ⋯ ⊗ x\[k\]，因此

<a id="b15"></a>

$$
\begin{aligned}v\otimes t[k]&=x[1]\otimes x[2]\otimes\cdots\otimes x[i-1]\otimes x[i]\otimes\cdots x[k]\\&=x[1]\otimes x[2]\otimes\cdots\otimes x[k].\end{aligned}
$$

<a id="b16"></a>

所以，传给 `P-SCAN-DOWN`(v, x, t, y, i, j) 的值 v 满足 v = x\[1\] ⊗

<a id="b17"></a>

$$
x[2] ⊗ \cdots  ⊗ x[i - 1] .
$$

<a id="b18"></a>

e. 设 PSU<sub>1</sub>(n) 和 PSU<sub>∞</sub>(n) 分别表示 `P-SCAN-UP` 的工作量和跨度，PSD<sub>1</sub>(n) 和 PSD<sub>∞</sub>(n) 分别表示 `P-SCAN-DOWN` 的工作量和跨度。那么，表达式 T<sub>1</sub>(n) = PSU<sub>1</sub>(n) + PSD<sub>1</sub>(n) + Θ(1) 和 T<sub>∞</sub>(n) = PSU<sub>∞</sub>(n) + PSD<sub>∞</sub>(n) + Θ(1) 分别刻画了 `P-SCAN-3` 的工作量和跨度。

<a id="b19"></a>

`P-SCAN-UP` 的工作量 PSU<sub>1</sub>(n) 满足以下递归式

<a id="b20"></a>

$$
\mathrm{PSU}_{1}(n) = 2\mathrm{PSU}_{1}\left(\frac{n}{2}\right) + \Theta (1),
$$

<a id="b21"></a>

其跨度由以下递归式定义

<a id="b22"></a>

$$
\mathrm{PSU}_{\infty }(n) = \mathrm{PSU}_{\infty }\left(\frac{n}{2}\right) + \Theta (1).
$$

<a id="b23"></a><a id="b24"></a>

用主定理求解这些递归式，得到 PSU<sub>1</sub>(n) = Θ(n) 和 PSU<sub>∞</sub>(n) = Θ(lg n)。

<a id="b25"></a>

同理，以下递归式

<a id="b26"></a>

$$
\begin{aligned}PSD_{1}(n)&=2PSD_{1}\left(\frac{n}{2}\right)+\Theta(1),\\PSD_{\infty}(n)&=PSD_{\infty}\left(\frac{n}{2}\right)+\Theta(1)\end{aligned}
$$

<a id="b27"></a><a id="b28"></a>

分别定义了 `P-SCAN-DOWN` 的工作量和跨度，解得 PSD<sub>1</sub>(n) = Θ(n) 和 PSD<sub>∞</sub>(n) = Θ(lg n)。

<a id="b29"></a>

把上面求得的 `P-SCAN-UP` 和 `P-SCAN-DOWN` 的工作量与跨度代入 `P-SCAN-3` 的工作量与跨度的表达式，得到 T<sub>1</sub>(n) = Θ(n) 和 T<sub>∞</sub>(n) = Θ(lg n)。因此，`P-SCAN-3` 的并行度为 Θ(n/ lg n)。`P-SCAN-3` 与 `P-SCAN-1` 的跨度相同，但工作量更小。它与 `P-SCAN-2` 的并行度相同，但工作量和跨度都更小。

<a id="b30"></a>

f. ［本问解答略。］

<a id="b31"></a>

g. 过程 `P-SCAN-4` 先计算一次排他扫描，即第 i 个位置上的值只取决于第 1 到第 i − 1 个位置上的值。然后利用第 i + 1 个位置上的排他扫描结果，把第 i 个位置上的值也纳入计算。最后一个位置上的值预先算出并保存起来，以便在结束时填入最后一个位置。`P-SCAN-4` 的参数 id 是运算符 ⊗ 的单位元。

<a id="b32"></a>

```
P-SCAN-4(A, n, id)
  P-SCAN-UP-IN-PLACE(A, 1, n)
  sum = A[n]  // A[n] 中存放的是归约结果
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

这些过程的工作量为 Θ(n)，跨度为 Θ(lg n)。

<a id="b36"></a>

h. 按照提示创建一个数组，每个左括号对应 +1，每个右括号对应 −1。对数组执行 +-扫描。然后检查扫描结果的最后一个值是否为 0。如果不是，括号串就不符合匹配规则。若最后一个值为 0，则把扫描结果中的每个数并行地与 0 比较，创建一个新数组，在原值非负的位置填入 1，在原值为负的位置填入 0。对这个数组计算与归约。当且仅当与归约的结果为 1 时，括号串才符合匹配规则。
