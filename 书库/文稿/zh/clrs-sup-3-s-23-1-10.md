# 练习 23.1-10 解答

原版第 340–342 页 · [English](../en/clrs-sup-3-s-23-1-10.md) · [目录](../目录.md)

[原题](clrs-23-1.md#b58)

<a id="b0"></a><a id="b1"></a>

在图上运行 `SLOW-APSP`。检查 L<sup>(r)</sup> 的对角元素。返回首次使一个或多个对角元素（l<sup>(r)</sup><sub>ii</sub>）为负的 r 值。若 r 达到 n + 1，则停止并宣布不存在负权环。

<a id="b2"></a>

设长度最小的负权环的边数为 r<sup>∗</sup>，若图中没有负权环，则 r<sup>∗</sup> = ∞。

<a id="b3"></a>

#### 正确性

<a id="b4"></a><a id="b5"></a><a id="b6"></a>

假设对某个 r<sup>∗</sup> ≤ n 和某个 i，发现 $l^{(r^{\ast})}_{ii}<0$。那么图中有一个从顶点 i 回到自身、包含 r<sup>∗</sup> 条边的环，且该环的权重为负（存储在 $l^{(r^{\ast})}_{ii}$ 中）。这就是长度最小的负权环，因为 `SLOW-APSP` 先计算所有含 1 条边的路径，再计算所有含 2 条边的路径，依此类推。所有边数少于 r<sup>∗</sup> 的环此前都已检查过，并且都不具有负权重。现在假设对所有 r ≤ n，都没有为负的 l<sup>(r)</sup><sub>ii</sub> 元素。那么图中不存在负权环，因为所有环的长度都至多为 n。

<a id="b7"></a>

#### 时间

<a id="b8"></a>

O(n<sup>4</sup>)。更精确地说，是 Θ(n<sup>3</sup> ⋅ min {n, r<sup>∗</sup>})。

<a id="b9"></a>

### 更快的解法

<a id="b10"></a>

在图上运行 `FASTER-APSP`，直到矩阵 L<sup>(r)</sup> 的对角线上首次出现一个或多个负值，或者已为某个 r &gt; n 算出了 L<sup>(r)</sup>。若对角线上有负项，就知道长度最小的负权环的边数大于 r/2 且至多为 r。只需在范围 r/2 &lt; r<sup>∗</sup> ≤ r 内用二分查找确定 r<sup>∗</sup> 的值。关键在于，计算 L<sup>(r)</sup> 的过程中，该过程已经算出了 L<sup>(1)</sup>、L<sup>(2)</sup>、L<sup>(4)</sup>、L<sup>(8)</sup>、……、L<sup>(r/2)</sup>，这些矩阵足以算出我们需要的所有矩阵。伪代码如下：

<a id="b11"></a>

```
FIND-MIN-LENGTH-NEG-WEIGHT-CYCLE(W, n)
  let L^{(1)} = (l_{ij}) be a new n × n matrix
  L^{(1)} = W
  r = 1
  while r ≤ n and no diagonal entries of L^{(r)} are negative
    let L^{(2r)} = (l^{(2r)}_{ij}) be a new n × n matrix
    EXTEND-SHORTEST-PATHS(L^{(r)}, L^{(r)}, L^{(2r)}, n)
    r = 2r
  if r > n and no diagonal entries of L^{(r)} are negative
    return “no negative-weight cycles”
  elseif r ≤ 2
    return r
  else
    low = r/2
    high = r
    d = r/4
    while d ≥ 1
      s = low + d
      let L^{(s)} = (l^{(s)}_{ij}) be a new n × n matrix
      L^{(s)} = ∞
      EXTEND-SHORTEST-PATHS(L^{(low)}, L^{(d)}, L^{(s)}, n)
      if L^{(s)} has any negative entries on the diagonal
        high = s
      else low = s
      d = d/2
    return high
```

<a id="b12"></a>

#### 正确性

<a id="b13"></a>

若第一个 <strong>while</strong> 循环结束后 r &gt; n 且 L<sup>(r)</sup> 的对角元素均非负，则不存在负权环。否则，若 r ≤ 2，则 r = 1 或 r = 2，且 L<sup>(r)</sup> 是第一个出现负对角元素的矩阵。因此，应返回的正确值为 r。

<a id="b14"></a>

若 r &gt; 2，就用 low 和 high 维护一个区间，使正确值 r<sup>∗</sup> 位于范围 low &lt; r<sup>∗</sup> ≤ high 内。使用以下循环不变式。

<a id="b15"></a>

> <strong>循环不变式：</strong> 在「<strong>while</strong> d ≥ 1」循环的每次迭代开始时，

<a id="b16"></a>

1\. 存在整数 p ≥ −1 使得 d = 2<sup>p</sup>，

<a id="b17"></a>

2\.

$$
d=\frac{\mathit{high}-\mathit{low}}{2},
$$

<a id="b18"></a>

3\.

$$
\mathit{low}<r^*\le\mathit{high}.
$$

<a id="b19"></a>

<strong>初始化：</strong> 初始时，r 是 2 的整数次幂，且 r &gt; 2。由于 d = r/4，d 是 2 的整数次幂，且 d ≥ 1，所以存在整数 p ≥ 0 使得 d = 2<sup>p</sup>。还有 (high − low)/2 = (r − (r/2))/2 = r/4 = d。最后，L<sup>(r)</sup> 的对角线上有负值，而 L<sup>(r/2)</sup> 的对角线上没有负值。因为 low = r/2 且 high = r，所以 low &lt; r<sup>∗</sup> ≤ high。

<a id="b20"></a>

<strong>保持：</strong> 用 high、low 和 d 表示某次迭代中的变量值，用 high′、low′ 和 d′ 表示相同变量在下一次迭代中的值。因此要证明，若存在整数 p ≥ −1 使 d = 2<sup>p</sup> 成立，则存在整数 p′ ≥ −1 使 d′ = 2<sup>p</sup>′ 成立，还要证明由 d = (high − low)/2 可得 d′ = (high′ − low′)/2，由 low &lt; r<sup>∗</sup> ≤ high 可得 low′ &lt; r<sup>∗</sup> ≤ high′。

<a id="b21"></a>

要说明 d′ = 2<sup>p</sup>′，注意到 d′ = d/2，因此 d = 2<sup>p −1</sup>。由条件 d ≥ 1 可得 p ≥ 0，因此 p′ ≥ −1。

<a id="b22"></a>

在每次迭代中，将 s 设为 low + d，然后执行以下操作之一。

<a id="b23"></a>

- 若 L<sup>(s)</sup> 的对角线上存在负值，则将 high′ 设为 s，将 d′ 设为 d/2。进入下一次迭代时，(high′ − low′)/2 = (s − low′)/2 = ((low + d) − low)/2 = d/2 = d′。由于 L<sup>(s)</sup> 的对角线上有负值，可知 r<sup>∗</sup> ≤ s。因为 high′ = s 且 low′ = low，所以 low′ &lt; r<sup>∗</sup> ≤ high′。

<a id="b24"></a>

- 若 L<sup>(s)</sup> 的对角线上没有负值，则将 low′ 设为 s，将 d′ 设为 d/2。进入下一次迭代时，(high′ − low′)/2 = (high′ − s)/2 = (high −(low + d))/2 = (high − low)/2 − d/2 = d − d/2 = d/2 = d′。由于 L<sup>(s)</sup> 的对角线上没有负值，可知 r<sup>∗</sup> &gt; s。因为 low′ = s 且 high′ = high，所以 low′ &lt; r<sup>∗</sup> ≤ high′。

<a id="b25"></a>

<strong>终止：</strong> 终止时，d &lt; 1。由于存在整数 p ≥ −1 使 d = 2<sup>p</sup> 成立，必有 p = −1，因此 d = 1/2。将循环不变式第二部分的等式两边同乘 2，得到 high − low = 2d = 1。根据循环不变式的第三部分，已知 low &lt; r<sup>∗</sup> ≤ high。由于 high − low = 2d = 1 且 r<sup>∗</sup> &gt; low，r<sup>∗</sup> 唯一可能的值就是该过程返回的 high。

<a id="b26"></a>

#### 时间

<a id="b27"></a>

若不存在负权环，第一个 <strong>while</strong> 循环迭代 Θ(lg n) 次，总时间为 Θ(n<sup>3</sup> lg n)。

<a id="b28"></a>

现在假设存在负权环。我们断言，每次调用 `EXTEND-SHORTEST-PATHS`(L<sup>(low)</sup>, L<sup>(d)</sup>, L<sup>(s)</sup>, n) 时，过程都已经计算出 L<sup>(low)</sup> 和 L<sup>(d)</sup>。初始时，由于 low = r/2，过程已在第一个 <strong>while</strong> 循环中算出 L<sup>(low)</sup>。在第二个 <strong>while</strong> 循环后续的迭代中，low 只会在被赋予 s 的值时改变，而此时过程刚刚算出了 L<sup>(s)</sup>。至于 L<sup>(d)</sup>，注意 d 依次取值 r/4, r/8, r/16, …, 1，过程同样已在第一个 <strong>while</strong> 循环中算出所有这些 L 矩阵。断言得证。两个 <strong>while</strong> 循环各迭代 Θ(lg r<sup>∗</sup>) 次。由于每次调用 `EXTEND-SHORTEST-PATHS` 所需的参数均已算出，每次迭代的时间主要由调用 `EXTEND-SHORTEST-PATHS` 所用的 Θ(n<sup>3</sup>) 时间决定。因此，总时间为 Θ(n<sup>3</sup> lg r<sup>∗</sup>)。

<a id="b29"></a>

所以，一般情况下，运行时间为 Θ(n<sup>3</sup> lg min {n, r<sup>∗</sup>})。

<a id="b30"></a>

#### 空间

<a id="b31"></a>

较慢的算法在任何时刻都只需保留三个矩阵，因此其空间需求为 Θ(n<sup>3</sup>)。这个较快的算法需要维护 Θ(lg min {n, r<sup>∗</sup>}) 个矩阵，所以空间需求增加到 Θ(n<sup>3</sup> lg min {n, r<sup>∗</sup>})。
