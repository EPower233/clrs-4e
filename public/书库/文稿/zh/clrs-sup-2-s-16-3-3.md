# 练习 16.3-3 解答

原版第 433–435 页 · [English](../en/clrs-sup-2-s-16-3-3.md) · [目录](../目录.md)

[原题](clrs-16-3.md#b38)

<a id="b0"></a>

设 D<sub>i</sub> 为第 i 次操作后的堆，D<sub>i</sub> 含有 n<sub>i</sub> 个元素。另设 k 为一个常数，使每次 `INSERT` 或 `EXTRACT-MIN` 操作所需的时间至多为 k ln n，其中 n = max(n<sub>i −1</sub>, n<sub>i</sub>)。（我们不想涉及对 0 取对数的问题，而 n<sub>i −1</sub> 和 n<sub>i</sub> 中至少有一个不小于 1。稍后将说明使用自然对数的原因。）

<a id="b1"></a>

定义

<a id="b2"></a>

$$
\Phi(D_i)=\begin{cases}0&\text{若 }n_i=0,\\k\,n_i\ln n_i&\text{若 }n_i>0.\end{cases}
$$

<a id="b3"></a>

这个函数具有我们希望势函数具备的性质：若从空堆开始，则 Φ(D<sub>0</sub>) = 0，且始终保持 Φ(D<sub>i</sub>) ≥ 0。

<a id="b4"></a>

在证明能达到所需的摊还时间之前，先证明若 n ≥ 2，则 $n\ln\frac{n}{n-1}\le2$。我们有

<a id="b5"></a>

$$
\begin{aligned}n\ln\frac n{n-1}&=n\ln\left(1+\frac1{n-1}\right)\\ &=\ln\left(1+\frac1{n-1}\right)^n\\ &\le\ln\left(e^{\frac1{n-1}}\right)^n\qquad\text{（因为对任意实数 }x\text{，都有 }1+x\le e^x\text{）}\\ &=\ln e^{\frac n{n-1}}\\ &=\frac n{n-1}\\ &\le2,\end{aligned}
$$

<a id="b6"></a>

这里假设 n ≥ 2。（等式 $\ln e^{\frac{n}{n-1}}=\frac{n}{n-1}$ 正是我们使用自然对数的原因。）

<a id="b7"></a>

若第 i 次操作是 `INSERT`，则 n<sub>i</sub> = n<sub>i −1</sub> + 1。若第 i 次操作向空堆中插入元素，则 n<sub>i</sub> = 1，n<sub>i −1</sub> = 0，摊还代价为

<a id="b8"></a><a id="b9"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le k\ln1+k\cdot1\ln1-0\\&= 0.\end{aligned}
$$

<a id="b10"></a>

若第 i 次操作向非空堆中插入元素，则 n<sub>i</sub> = n<sub>i −1</sub> + 1 ≥ 2，摊还代价为

<a id="b11"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\ &\le k\ln n_i+kn_i\ln n_i-kn_{i-1}\ln n_{i-1}\\ &=k\ln n_i+kn_i\ln n_i-k(n_i-1)\ln(n_i-1)\\ &=k\ln n_i+kn_i\ln n_i-kn_i\ln(n_i-1)+k\ln(n_i-1)\\ &<2k\ln n_i+kn_i\ln\frac{n_i}{n_i-1}\end{aligned}
$$

<a id="b12"></a>

$$
\le2k\ln n_i+2k
$$

（因为 n<sub>i</sub> ≥ 2）

<a id="b13"></a>

$$
= O(\lg  n_{i}).
$$

<a id="b14"></a>

若第 i 次操作是 `EXTRACT-MIN`，则 n<sub>i</sub> = n<sub>i −1</sub> − 1。若第 i 次操作取出堆中唯一的元素，则 n<sub>i</sub> = 0，n<sub>i −1</sub> = 1，摊还代价为

<a id="b15"></a><a id="b16"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le k\ln1+0-k\cdot1\ln1\\&= 0.\end{aligned}
$$

<a id="b17"></a>

若第 i 次操作从含有多个元素的堆中取出元素，则 n<sub>i</sub> = n<sub>i −1</sub> − 1 且 n<sub>i −1</sub> ≥ 2，摊还代价为

<a id="b18"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\ &\le k\ln n_{i-1}+kn_i\ln n_i-kn_{i-1}\ln n_{i-1}\\ &=k\ln n_{i-1}+k(n_{i-1}-1)\ln(n_{i-1}-1)-kn_{i-1}\ln n_{i-1}\\ &=k\ln n_{i-1}+kn_{i-1}\ln(n_{i-1}-1)-k\ln(n_{i-1}-1)-kn_{i-1}\ln n_{i-1}\\ &=k\ln\frac{n_{i-1}}{n_{i-1}-1}+kn_{i-1}\ln\frac{n_{i-1}-1}{n_{i-1}}\\ &<k\ln\frac{n_{i-1}}{n_{i-1}-1}+kn_{i-1}\ln 1\\ &=k\ln\frac{n_{i-1}}{n_{i-1}-1}\end{aligned}
$$

<a id="b19"></a>

$$
\le k\ln2
$$

（因为 n<sub>i −1</sub> ≥ 2）

<a id="b20"></a>

$$
= O(1).
$$

<a id="b21"></a>

下面给出一个略有不同、或许更易使用的势函数。对堆中的每个结点 x，设 d<sub>i</sub>(x) 为 x 在 D<sub>i</sub> 中的深度。定义

<a id="b22"></a>

$$
\begin{aligned}\Phi(D_i)&=\sum_{x\in D_i}k(d_i(x)+1)\\&=k\left(n_i+\sum_{x\in D_i}d_i(x)\right),\end{aligned}
$$

<a id="b23"></a>

其中 k 的定义与前面相同。

<a id="b24"></a>

初始时堆中没有元素，这意味着在空集上求和，因此 Φ(D<sub>0</sub>) = 0。我们始终有 Φ(D<sub>i</sub>) ≥ 0，符合要求。

<a id="b25"></a>

注意，执行一次 `INSERT` 后，和式的变化量仅为堆中新的末尾结点的深度，即 ⌊lg n<sub>i</sub>⌋。因此，一次 `INSERT` 引起的势能变化为 k(1 + ⌊lg n<sub>i</sub>⌋)，从而摊还代价为

<a id="b26"></a>

$$
O(\lg  n_{i}) + O(\lg  n_{i}) = O(\lg  n_{i}) = O(\lg  n) .
$$

<a id="b27"></a>

执行一次 `EXTRACT-MIN` 后，和式减小的量等于堆中原先的末尾结点的深度，因此势能减少 k(1 + ⌊lg n<sub>i −1</sub>⌋)。摊还代价至多为 k lg n<sub>i −1</sub> − k(1 + ⌊lg n<sub>i −1</sub>⌋) = O(1)。
