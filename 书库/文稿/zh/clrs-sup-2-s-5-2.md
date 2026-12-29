# 思考题 5-2 解答

原版第 124–126 页 · [English](../en/clrs-sup-2-s-5-2.md) · [目录](../目录.md)

[原题](clrs-5-problems.md#b7)

<a id="b0"></a>

a. `RANDOM-SEARCH` 的伪代码如下。

<a id="b1"></a>

```
RANDOM-SEARCH(A, n, x)
  allocate an array checked[1 : n]
  for i = 1 to n
    checked[i] = FALSE
  count = 0  // checked 中值为 TRUE 的项数
  while count < n
    i = RANDOM(1, n)
    if A[i] == x
      return i
    elseif checked[i] == FALSE
      checked[i] = TRUE
      count = count + 1
  return NIL
```

<a id="b2"></a>

b. 可以用几何分布为这个问题建模，其中成功指找到 x。成功的概率为 1/n，因此由式 (C.36) 可知，需要选取的 A 的下标个数的期望等于 n。

<a id="b3"></a>

c. 沿用 (b) 中的思路，若 A 中有 k 个位置含有 x，成功的概率就变为 k/n。由式 (C.36) 可知，需要选取的 A 的下标个数的期望等于 n/k。

<a id="b4"></a>

d. 可以利用第 143 页「需要投多少个球，才能使每个箱子里都至少有一个球？」这个问题的答案来建模。在这里，一个球落入某个特定的箱子对应于选中某个特定的数组下标。共有 n 个「箱子」，因此根据第 143 页的分析，需要选取的 A 的下标个数的期望为 n(ln n + O(1))。

<a id="b5"></a>

e. 直观上，当 x 在数组中恰好出现一次时，`DETERMINISTIC-SEARCH` 在平均情况下的运行时间为 Θ(n)，因为平均而言，x 出现在数组的中间位置。下面严格证明这一结论。令 X<sub>i</sub> = I {A\[i\] 被检查}，令 $X=\sum^{n}_{i=1}X_{i}$ 等于 A 中被检查的下标个数。设 A\[j\] = x。如果 A\[i\] 排在 A\[j\] 之前，它就会被检查。将位置 i 和 j 一起考虑，对于随机选取的 i 和 j，满足 i ≠ j 的位置排在 j 之前的概率为 1/2，因此若 i ≠ j，则 E \[X<sub>i</sub>\] = 1/2。位置 j 总会被检查，所以 E \[X<sub>j</sub>\] = 1。于是，

<a id="b6"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]\\&=\mathrm E\left[\sum_{1\le i\le n,i\ne j}X_i+X_j\right]\\&=\sum_{1\le i\le n,i\ne j}\mathrm E[X_i]+\mathrm E[X_j]\quad\text{(由期望的线性性)}\\&=(n-1)\cdot\frac12+1\\&=\frac{n+1}{2}.\end{aligned}
$$

<a id="b7"></a>

在最坏情况下，A\[n\] = x，运行时间同样为 Θ(n)。

<a id="b8"></a>

f. 与 (e) 一样，令 X<sub>i</sub> = I {A\[i\] 被检查}，令 $X=\sum^{n}_{i=1}X_{i}$ 等于 A 中被检查的下标个数。令 S = {i: A\[i\] = x} 且 $\overline{S}=$ {i: A\[i\] ≠ x}，从而 |S| = k 且 $|\overline{S}|=n-k$。位置 i ∈ S 只有在它是 S 中的第一个位置时才会被检查，这一事件的概率为 1/k。位置 i ∉ S 只有在位置 i 与 S 中的全部 k 个位置之中，i 排在第一位时才会被检查，这一事件的概率为 1/(k + 1)。因此，

<a id="b9"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]\\&=\sum_{i\in S}\mathrm E[X_i]+\sum_{i\notin S}\mathrm E[X_i]\quad\text{(由期望的线性性)}\\&=k\cdot\frac1k+(n-k)\cdot\frac1{k+1}\\&=1+\frac{n-k}{k+1}\\&=\frac{k+1}{k+1}+\frac{n-k}{k+1}\end{aligned}
$$

<a id="b10"></a>

$$
=\frac{n+1}{k+1}.
$$

<a id="b11"></a>

注意，当 k = 1 时，所得结果与 (e) 中相同。

<a id="b12"></a>

在最坏情况下，A 中含有 x 的 k 个位置就是最后 k 个位置，因此运行时间为 Θ(n − k + 1)。

<a id="b13"></a>

g. 如果 x 没有出现在 A 中，那么在所有情况下都会检查 A 的全部位置，因此运行时间为 Θ(n)。

<a id="b14"></a>

h. `SCRAMBLE-SEARCH` 的运行时间等于随机置换数组所需的时间加上 `DETERMINISTIC-SEARCH` 的运行时间。假设随机置换数组需要 Θ(n) 时间（例如调用第 136 页的 `RANDOMLY-PERMUTE`），则在所有情况下，`SCRAMBLE-SEARCH` 的运行时间均为 Θ(n)。

<a id="b15"></a>

i. 在这三种查找算法中，`DETERMINISTIC-SEARCH` 的期望运行时间和最坏情况运行时间都是最优的。
