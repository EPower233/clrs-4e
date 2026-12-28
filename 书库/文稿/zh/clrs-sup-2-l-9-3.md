# 期望线性时间选择算法

原版第 196–199 页 · [English](../en/clrs-sup-2-l-9-3.md) · [目录](../目录.md)

<a id="b0"></a>

从数组 A 中选出第 i 小的元素可以在 Θ(n) 时间内完成。

<a id="b1"></a>

函数 `RANDOMIZED-SELECT` 使用[第 7 章](clrs-7.md)快速排序算法中的 `RANDOMIZED-PARTITION`。`RANDOMIZED-SELECT` 与快速排序的区别在于，它只对划分后的一侧递归。

<a id="b2"></a>

```
RANDOMIZED-SELECT(A, p, r, i)
  if p == r
    return A[p]  // 当 p == r 时，由 1 ≤ i ≤ r − p + 1 可知 i = 1
  q = RANDOMIZED-PARTITION(A, p, r)
  k = q − p + 1
  if i == k
    return A[q]  // 主元值就是答案
  elseif i < k
    return RANDOMIZED-SELECT(A, p, q − 1, i)
  else return RANDOMIZED-SELECT(A, q + 1, r, i − k)
```

<a id="b3"></a>

调用 `RANDOMIZED-PARTITION` 后，数组被划分为两个子数组 A\[p: q − 1\] 和 A\[q + 1: r\]，另有一个主元 A\[q\]。

<a id="b4"></a>

- 子数组 A\[p: q − 1\] 中的元素都 ≤ A\[q\]。

<a id="b5"></a>

- 子数组 A\[q + 1: r\] 中的元素都 &gt; A\[q\]。

<a id="b6"></a>

- 主元是子数组 A\[p: r\] 中的第 k 个元素，其中 k =

<a id="b7"></a>

$$
q - p + 1 .
$$

<a id="b8"></a>

- 如果主元就是第 i 小的元素（即 i = k），则返回 A\[q\]。

<a id="b9"></a>

- 否则，对包含第 i 小元素的子数组递归。

<a id="b10"></a>

- 若 i &lt; k，则该子数组为 A\[p: q − 1\]，我们要求的是其中第 i 小的元素。

<a id="b11"></a>

- 若 i &gt; k，则该子数组为 A\[q + 1: r\]。由于 A\[p: r\] 中有 k 个元素位于 A\[q + 1: r\] 之前，我们要求的是该子数组中第 (i − k) 小的元素。

<a id="b12"></a>

### 分析

<a id="b13"></a>

#### 最坏情况运行时间

<a id="b14"></a>

Θ(n<sup>2</sup>)，因为我们可能极其倒霉，每次递归时的子数组都只比上一次少一个元素。

<a id="b15"></a>

#### 期望运行时间

<a id="b16"></a>

`RANDOMIZED-SELECT` 平均而言表现良好。由于算法采用了随机化，因此没有哪一个特定输入总会导致最坏情况。

<a id="b17"></a>

分析时假定递归一直进行到可能达到的最大深度，即只剩一个元素为止。

<a id="b18"></a>

直观理解：假设将元素排好序后，每次选出的主元都落在第二或第三个四分之一区间，即“中间一半”。那么，至少有 1/4 的剩余元素在后续所有递归调用中都无须再考虑 ⇒ 至多还有 3/4 的元素是候选元素，它们位于 A\[p: r\] 中。`RANDOMIZE-PARTITION` 划分 n 个元素需要 Θ(n) 时间 ⇒ 由主方法的情形 3 得到递归式及其解 T(n) = T(3n/4) + Θ(n) = Θ(n)。

<a id="b19"></a>

如果主元并非总是落在中间一半，会怎样呢？主元落在中间一半的概率为 1/2。将选取主元视为一次伯努利试验，以主元落在中间一半为成功，成功概率为 1/2。那么，直到首次成功所需的试验次数服从几何分布，期望值为 2。也就是说，一半的情况下会淘汰 1/4 的元素，另一半的情况下可能只淘汰一个元素（主元）。但这只会使运行时间加倍，因此期望运行时间仍为 Θ(n)。

<a id="b20"></a>

#### 严格分析：

<a id="b21"></a>

- 定义 A<sup>(j)</sup> 为经过 j 次递归调用后（即第 j 次划分后）仍在考虑范围内的元素（位于 A\[p: r\] 中）所组成的集合。A<sup>(0)</sup> 包含 A 中的全部元素。

<a id="b22"></a>

- |A<sup>(j)</sup>| 是一个随机变量，取决于 A 和所求顺序统计量的序号 i，与 A 中元素的排列顺序无关。

<a id="b23"></a>

- 每次划分至少淘汰一个元素（主元）⇒ A<sup>(j)</sup> 的规模严格递减。

<a id="b24"></a>

- 第 j 次划分以集合 A<sup>(j −1)</sup> 为输入，产生 A<sup>(j)</sup>。

<a id="b25"></a>

- 假设有第 0 次“虚拟”划分，产生 A<sup>(0)</sup>。

<a id="b26"></a>

- 若 |A<sup>(j)</sup>| ≤ (3/4)|A<sup>(j −1)</sup>|，就称第 j 次划分为有效划分。并非每次划分都一定有效。可以把一次有效划分看作一次成功的伯努利试验。

<a id="b27"></a>

#### 引理

<a id="b28"></a>

一次划分有效的概率 ≥ 1/2。

<a id="b29"></a>

#### 证明

<a id="b30"></a>

- 一次划分是否有效取决于随机选取的主元。

<a id="b31"></a>

- 将含 n 个元素的子数组中除最小的 ⌈n/4⌉ − 1 个元素和最大的 ⌈n/4⌉ − 1 个元素以外的所有元素定义为“中间一半”。也就是说，如果将子数组排好序，中间一半就是去掉开头和末尾各 ⌈n/4⌉ − 1 个元素后剩下的所有元素。

<a id="b32"></a>

- 下面将证明，如果主元落在中间一半，它就会产生一次有效划分，并且主元落在中间一半的概率 ≥ 1/2。

<a id="b33"></a>

- 无论主元位于何处，划分后都会淘汰主元本身以及所有 &gt; 主元的元素或所有 &lt; 主元的元素 ⇒ 如果主元落在中间一半，那么划分后除了主元外，至少还会淘汰最小的 ⌈n/4⌉ − 1 个元素或最大的 ⌈n/4⌉ − 1 个元素 ⇒ ≥ ⌈n/4⌉ 个元素被淘汰。

<a id="b34"></a>

- 于是，剩下的候选元素至多有 n − ⌈n/4⌉ = ⌊3n/4⌋ &lt; 3n/4 个 ⇒ 此次划分有效。（n − ⌈n/4⌉ = ⌊3n/4⌋ 来自[练习 3.3-2](clrs-3-3.md#b106)。）

> 校注　末尾的严格不等号应读作 ≤。当 n 是 4 的倍数时，⌊3n/4⌋ 恰好等于 3n/4。

<a id="b35"></a>

- 为求随机选取的主元落在中间一半的概率的下界，先求它未落在中间一半的概率的上界：

<a id="b36"></a>

$$
\begin{aligned}\frac{2\left(\left\lceil \frac{n}{4}\right\rceil-1\right)}{n}&\le \frac{2\left(\left(\frac{n}{4}+1\right)-1\right)}{n}\quad\text{（不等式 (3.2)）}\\&=\frac{\frac{n}{2}}{n}\\&=\frac{1}{2}.\end{aligned}
$$

<a id="b37"></a>

- 由于主元落在中间一半的概率 ≥ 1/2，因此一次划分有效的概率 ≥ 1/2。（引理）∎

<a id="b38"></a>

#### 定理

<a id="b39"></a>

`RANDOMIZED-SELECT` 的期望运行时间为 Θ(n)。

<a id="b40"></a>

#### 证明

<a id="b41"></a>

- 设有效划分的序号依次为 ⟨h<sub>0</sub>, h<sub>1</sub>, …, h<sub>m</sub>⟩。把第 0 次划分视为有效划分 ⇒ h<sub>0</sub> = 0。可以给出 m 的上界，因为至多经过 $\left\lceil\log_{4/3}n\right\rceil$ 次有效划分，就只剩一个候选元素。

<a id="b42"></a>

- 定义 $n_{k}=|A^{(h_{k})}|$，并令 n<sub>0</sub> = |A<sup>(0)</sup>| 为原问题的规模。$n_{k}=|A^{(h_{k})}|\le$

<a id="b43"></a>

$$
\frac34\left|A^{(h_k-1)}\right|=\frac34n_{k-1},\qquad k=1,2,\ldots,m.
$$

<a id="b44"></a>

- 反复迭代可得 n<sub>k</sub> ≤ (3/4)<sup>k</sup>n<sub>0</sub>。

<a id="b45"></a>

- 将各集合分为 m“代”。第 k 代的集合为 $A^{(h_{k})},A^{(h_{k}+1)},$ $\ldots,A^{(h_{k+1}-1)}$，其中 $A^{(h_{k})}$ 是一次有效划分的结果，$A^{(h_{k+1}-1)}$ 是下一次有效划分之前的最后一个集合。

<a id="b46"></a>

![Diagram from Selection in expected linear time](../../assets/supfig/c023.svg)

<a id="b47"></a>

> ［每条线的高度表示集合的大小（即候选元素的个数）。粗线表示集合 $A^{(h_{k})}$，它们由有效划分产生，是各自所在代的第一个集合。其他线表示的集合都不是所在代的第一个集合。一代可能只含一个集合。］

<a id="b48"></a>

- 若 A<sup>(j)</sup> 属于第 k 代，则 $|A^{(j)}|\le |A^{(h_{k})}|=n_{k}\le(3/4)^{k}n_{0}$。

<a id="b49"></a>

- 定义随机变量 X<sub>k</sub> = h<sub>k +1</sub> − h<sub>k</sub> 表示第 k 代的集合个数 ⇒ k 代包含集合 $A^{(h_{k})},\allowbreak A^{(h_{k}+1)},\allowbreak\ldots,A^{(h_{k}+X_{k}-1)}$。

<a id="b50"></a>

- 由上一个引理可知，一次划分有效的概率 ≥ 1/2。实际概率还要更高，因为即使主元没有落在中间一半，只要第 i 小的元素落在较小的一侧，划分也有效。这里仅使用下界 1/2 ⇒ E \[X<sub>k</sub>\] ≤ 2，其中 k = 0, 1, …, m − 1（由式 (C.36)，即几何分布的期望公式）。

<a id="b51"></a>

- 总运行时间主要取决于划分过程中的比较。第 j 次划分以 A<sup>(j −1)</sup> 为输入，将主元与其余 |A<sup>(j −1)</sup>| − 1 个元素逐一比较 ⇒ j 次划分的比较次数 &lt; |A<sup>(j −1)</sup>|。

<a id="b52"></a>

- 比较总次数小于

<a id="b53"></a>

$$
\begin{aligned}\sum_{k=0}^{m-1}\sum_{j=h_k}^{h_k+X_k-1}\lvert A^{(j)}\rvert&\le\sum_{k=0}^{m-1}\sum_{j=h_k}^{h_k+X_k-1}\lvert A^{(h_k)}\rvert\\&=\sum_{k=0}^{m-1}X_k\lvert A^{(h_k)}\rvert\\&\le\sum_{k=0}^{m-1}X_k\left(\frac{3}{4}\right)^k n_0.\end{aligned}
$$

<a id="b54"></a>

- 由于 $\mathrm{E}[X_k]\le 2$，期望比较总次数小于

$$
\begin{aligned}\mathrm{E}\!\left[\sum_{k=0}^{m-1}X_k\left(\frac{3}{4}\right)^k n_0\right]&=\sum_{k=0}^{m-1}\mathrm{E}\!\left[X_k\left(\frac{3}{4}\right)^k n_0\right]\\&\quad \text{（由期望的线性性质）}\end{aligned}
$$

<a id="b55"></a>

$$
\begin{aligned}&=n_0\sum_{k=0}^{m-1}\left(\frac34\right)^k\mathrm E[X_k]\\&\le 2n_0\sum_{k=0}^{m-1}\left(\frac34\right)^k\\&<2n_0\sum_{k=0}^{\infty}\left(\frac34\right)^k\end{aligned}
$$

<a id="b56"></a>

$$
\begin{aligned}&=8n_0\quad \text{（无穷等比级数）。}\end{aligned}
$$

<a id="b57"></a>

- n<sub>0</sub> 是原数组的规模，原数组为 A ⇒ 期望运行时间的上界为 O(n)。至于下界，第一次调用 `RANDOMIZED-PARTITION` 就要检查全部 n 个元素 ⇒ Θ(n)。（定理）∎

<a id="b58"></a>

因此，假设所有元素互不相同，平均而言，我们可以在线性时间内确定任意顺序统计量。
