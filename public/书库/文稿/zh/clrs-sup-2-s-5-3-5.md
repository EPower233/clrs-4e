# 练习 5.3-5 解答

原版第 120–121 页 · [English](../en/clrs-sup-2-s-5-3-5.md) · [目录](../目录.md)

[原题](clrs-5-3.md#b38)

<a id="b0"></a>

首先证明 `RANDOM-SAMPLE` 返回的集合 S 包含 m 个元素。<strong>for</strong> 循环每次迭代恰好向 S 中加入一个元素。迭代次数为 n − (n − m + 1) + 1 = m，所以结束时 |S| = m。

<a id="b1"></a>

由于集合 S 中的元素是相互独立选取的，只需证明 n 个值中的每一个出现在 S 中的概率为 m/n。我们采用归纳法证明。归纳假设是：当 k 取某个特定值时，<strong>for</strong> 循环的相应迭代结束后，集合 S 的元素个数为 |S| = k − (n − m)，每个值出现的概率为 |S| /k。在第一次迭代中，i 等可能地取 {1, 2, …, k} 中的任意整数，并被加入初始为空的 S 中，因此第一次迭代结束后归纳假设成立。

> 校注　这里的独立性断言不成立。样本大小固定为 m 时，元素的入选事件一般不独立。下文证明了各元素入选概率都为 m/n，这一点本身不足以证明题目要求的所有 m 元子集等可能。

<a id="b2"></a>

在归纳步骤中，用 S′ 表示 k − 1 所对应的迭代结束后的集合 S。由归纳假设，|S′| = |S| − 1 = k − 1 − (n − m)，且 {1, 2, …, k − 1} 中每个值出现的概率为 |S′| /(k − 1)。对于取值为 k 的这次迭代，分别考虑 S 含有 j &lt; k 的概率，以及 S 含有 k 的概率。令 R<sub>j</sub> 表示调用 `RANDOM` (1, k) 返回 j 这一事件，则

<a id="b3"></a>

$$
\Pr \{ R_{j}\} = \frac{1}{k} .
$$

<a id="b4"></a>

对于 j &lt; k，事件 j ∈ S 是以下两个互斥事件的并：

<a id="b5"></a>

- j ∈ S′，以及

<a id="b6"></a>

- j ∉ S′ 且 R<sub>j</sub>（这两个事件相互独立），

<a id="b7"></a>

因此，

<a id="b8"></a>

Pr {j ∈ S} = Pr {j ∈ S′} + Pr {j ∉ S′ 且 R<sub>j</sub>}（两种情况互斥）$=\frac{|S'|}{k-1}+\left(1-\frac{|S'|}{k-1}\right)\cdot\frac{1}{k}$（由归纳假设）

<a id="b9"></a>

$$
\begin{aligned}&=\frac{|S|-1}{k-1}+\left(\frac{k-1}{k-1}-\frac{|S|-1}{k-1}\right)\cdot\frac1k\\&=\frac{|S|-1}{k-1}\cdot\frac{k}{k}+\frac{k-|S|}{k-1}\cdot\frac1k\\&=\frac{(|S|-1)k+(k-|S|)}{(k-1)k}\\&=\frac{|S|k-k+k-|S|}{(k-1)k}\\&=\frac{|S|(k-1)}{(k-1)k}\\&=\frac{|S|}{k}.\end{aligned}
$$

<a id="b10"></a>

事件 k ∈ S 也是以下两个互斥事件的并：

<a id="b11"></a>

- R<sub>k</sub>，以及

<a id="b12"></a>

- 对某个 j &lt; k，R<sub>j</sub> 且 j ∈ S′（这两个事件相互独立）。

<a id="b13"></a>

因此，

<a id="b14"></a>

$$
\Pr  \{ k \in  S\}
$$

<a id="b15"></a>

$$
=\Pr\{R_k\}+\Pr\{\text{存在 }j<k\text{ 使 }j\in S'\text{ 且 }R_j\text{ 成立}\}
$$

（两种情况互斥）

$$
=\frac1k+\left(1-\frac1k\right)\cdot\frac{|S'|}{k-1}
$$

（由归纳假设）

<a id="b16"></a>

$$
\begin{aligned}&=\frac1k+\frac{k-1}{k}\cdot\frac{|S'|}{k-1}\\&=\frac1k\cdot\frac{k-1}{k-1}+\frac{k-1}{k}\cdot\frac{|S|-1}{k-1}\\&=\frac{k-1+k|S|-k-|S|+1}{k(k-1)}\\&=\frac{k|S|-|S|}{k(k-1)}\\&=\frac{|S|(k-1)}{k(k-1)}\\&=\frac{|S|}{k}.\end{aligned}
$$

<a id="b17"></a>

因此，最后一次迭代（此时 k = n）结束后，n 个值中的每一个出现在 S 中的概率均为 |S| /n = m/n。
