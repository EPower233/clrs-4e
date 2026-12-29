# 练习 16.3-6 解答

原版第 436–437 页 · [English](../en/clrs-sup-2-s-16-3-6.md) · [目录](../目录.md)

[原题](clrs-16-3.md#b41)

<a id="b0"></a>

只需用最简单的数据结构，即一个未排序的数组。`INSERT` 操作的实际最坏情况运行时间为 O(1)。要输出多重集 S 的元素，只需打印数组中的元素，花费 O(|S|) 时间。要执行 `DELETE-LARGER-HALF`，先用线性时间中位数算法找出中位数，再用 `PARTITION` 过程以中位数为主元划分数组，最后删除较大的一半即可。

<a id="b1"></a>

可以用记账法或势能法来做摊还分析。采用记账法时，每次插入收取 3 美元。其中 1 美元支付插入操作的费用，另外 2 美元存放在插入的元素上。执行 `DELETE-LARGER-HALF` 操作时，每个元素花费 1 美元用于找中位数和划分。每个被删除的元素把余下的 1 美元交给某个未被删除的元素，这样 `DELETE-LARGER-HALF` 操作结束后，每个元素仍然有 2 美元的存款。

<a id="b2"></a>

采用势能法时，令 n<sub>i</sub> 为第 i 次操作（`INSERT` 或 `DELETE-LARGER-HALF`）之后的元素个数，令常数 k 为执行 `DELETE-LARGER-HALF` 时每个元素所花费的时间。假设插入一个元素的时间至多为 k。定义第 i 次操作（`INSERT` 或 `DELETE-LARGER-HALF`）后的势函数为 Φ<sub>i</sub> = 2kn<sub>i</sub>。对于 `INSERT`，有 c<sub>i</sub> ≤ k 且 n<sub>i</sub> = n<sub>i −1</sub> + 1，因此

<a id="b3"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi_{i}-\Phi_{i-1}\\&=k+2kn_{i}-2k(n_{i}-1)\\&=3k.\end{aligned}
$$

<a id="b4"></a>

对于 `DELETE-LARGER-HALF` 操作，有 c<sub>i</sub> = kn<sub>i −1</sub> 且 n<sub>i</sub> = n<sub>i −1</sub>/2，因此

<a id="b5"></a><a id="b6"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi_{i}-\Phi_{i-1}\\&=kn_{i-1}+2k\left(\frac{n_{i-1}}{2}\right)-2kn_{i-1}\\&= 0.\end{aligned}
$$

<a id="b7"></a>

由于每种操作的摊还代价均为 O(1)，因此任意一个由 m 次 `INSERT` 和 `DELETE-LARGER-HALF` 操作组成的序列都可在 O(m) 时间内执行完毕。
