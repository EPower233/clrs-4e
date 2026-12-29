# 快速排序分析

原版第 157–159 页 · [English](../en/clrs-sup-2-l-7-5.md) · [目录](../目录.md)

[教材](clrs-7-4.md#b0)

<a id="b0"></a>

下面将分析

<a id="b1"></a>

- `QUICKSORT` 和 `RANDOMIZED-QUICKSORT` 的最坏情况运行时间（二者相同），以及

<a id="b2"></a>

- `RANDOMIZED-QUICKSORT` 的期望运行时间（平均情况运行时间）。

<a id="b3"></a>

### 最坏情况分析

<a id="b4"></a>

我们将证明，若每层都出现最坏情况的划分，则会产生 O(n<sup>2</sup>) 的最坏情况运行时间。

<a id="b5"></a>

- `QUICKSORT` 的最坏情况运行时间满足以下递归式：

<a id="b6"></a>

$$
T(n) = \max  \{ T(q) + T(n - q - 1): 0 \le  q \le  n - 1\}  + \Theta (n).
$$

<a id="b7"></a>

- 由于 `PARTITION` 产生两个总规模为 n − 1 的子问题，q 的取值范围为 0 到 n − 1。

<a id="b8"></a>

- 猜测：存在某个 c，使得 T(n) ≤ cn<sup>2</sup>。

<a id="b9"></a>

- 将猜测代入上面的递归式：

<a id="b10"></a>

$$
\begin{aligned}T(n)&\le\max\left\{cq^2+c(n-q-1)^2:0\le q\le n-1\right\}+\Theta(n)\\&=c\cdot\max\left\{q^2+(n-q-1)^2:0\le q\le n-1\right\}+\Theta(n).\end{aligned}
$$

<a id="b11"></a>

- 当 q 取 0 或 n − 1 时，q<sup>2</sup> + (n − q − 1)<sup>2</sup> 达到最大值。（该式对 q 的二阶导数为正。）因此，

<a id="b12"></a>

$$
\begin{aligned}\max\left\{q^2+(n-q-1)^2:0\le q\le n-1\right\}&\le(n-1)^2\\&=n^2-2n+1.\end{aligned}
$$

<a id="b13"></a>

- 从而，

<a id="b14"></a>

$$
\begin{aligned}T(n)&\le cn^2-c(2n-1)+\Theta(n)\\&\le cn^2\qquad\text{若 }c(2n-1)\ge\Theta(n).\end{aligned}
$$

<a id="b15"></a>

- 选取 c，使 c(2n − 1) 占优于 Θ(n)。

<a id="b16"></a>

- 因此，快速排序的最坏情况运行时间为 O(n<sup>2</sup>)。

<a id="b17"></a>

- 还可以证明递归式的解为 Ω(n<sup>2</sup>)。其实无须再证，因为我们已经看到，划分完全不均衡时，快速排序需要 Θ(n<sup>2</sup>) 时间。因此，最坏情况运行时间为 Θ(n<sup>2</sup>)。

<a id="b18"></a>

### 平均情况分析

<a id="b19"></a>

- 假设所有待排序的值都互不相同。（没有重复值。）

<a id="b20"></a>

- 算法的主要代价在于划分。

<a id="b21"></a>

- 假设通过 `RANDOMIZED-PARTITION`，使 `PARTITION` 所选的主元是从传给这两个过程的子数组中随机选取的。

<a id="b22"></a>

- `PARTITION` 每次都会将主元排除在后续考虑范围之外。

<a id="b23"></a>

- 因此，`PARTITION` 至多被调用 n 次。

<a id="b24"></a>

- `QUICKSORT` 对划分出的各部分递归调用自身。

<a id="b25"></a>

- 每次调用 `PARTITION` 所做的工作量等于一个常数加上其 <strong>for</strong> 循环执行的比较次数。

<a id="b26"></a>

- 令 X = 所有 `PARTITION` 调用中执行的比较总次数。

<a id="b27"></a>

- 因此，整个执行过程中的总工作量为 O(n + X)。

<a id="b28"></a>

需要计算比较总次数的一个界。

<a id="b29"></a>

为便于分析：

<a id="b30"></a>

- 将 A 中的元素重新命名为 z<sub>1</sub>, z<sub>2</sub>, …, z<sub>n</sub>，其中 z<sub>i</sub> 是第 i 小的元素。（于是输出顺序为 z<sub>1</sub>, z<sub>2</sub>, …, z<sub>n</sub>。）

<a id="b31"></a>

- 定义集合 Z<sub>ij</sub> = {z<sub>i</sub>, z<sub>i +1</sub>, …, z<sub>j</sub>}，包含介于 z<sub>i</sub> 与 z<sub>j</sub> 之间的所有元素（含两端）。

<a id="b32"></a>

每对元素至多比较一次，因为元素只与主元比较，而该主元此后不会再出现在对 `PARTITION` 的任何调用中。

<a id="b33"></a>

令 X<sub>ij</sub> = I {z<sub>i</sub> 的比较对象包括 z<sub>j</sub>}。（这里考虑的是在整个快速排序算法执行期间，z<sub>i</sub> 是否曾与 z<sub>j</sub> 比较过，范围不限于对 `PARTITION` 的某一次调用。）

<a id="b34"></a>

由于每对元素至多比较一次，算法执行的比较总次数为

<a id="b35"></a>

$$
X=\sum^{n-1}_{i=1}\sum^{n}_{j=i+1}X_{ij}.
$$

<a id="b36"></a>

对等式两边取期望，利用[引理 5.1](clrs-5-2.md#b7) 和期望的线性性质，得到

<a id="b37"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\mathrm{E}\left[\sum_{i=1}^{n-1}\sum_{j=i+1}^n X_{ij}\right]\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\mathrm{E}[X_{ij}]\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\Pr\{z_i\text{ 与 }z_j\text{ 进行比较}\}.\end{aligned}
$$

<a id="b38"></a>

现在只需求出两个元素被比较的概率。

<a id="b39"></a>

- 想一想，两个元素在什么情况下不会被比较。

<a id="b40"></a>

- 例如，划分后位于不同子数组中的数就不会相互比较。

<a id="b41"></a>

- 在前面的例子中，输入为 ⟨8, 1, 6, 4, 0, 3, 9, 5⟩，主元为 5，因此集合 {1, 4, 0, 3} 中的任何元素都不会与集合 {8, 6, 9} 中的任何元素比较。

<a id="b42"></a>

- 一旦选出的主元 x 满足 z<sub>i</sub> &lt; x &lt; z<sub>j</sub>，z<sub>i</sub> 与 z<sub>j</sub> 此后就永远不会被比较。

<a id="b43"></a>

- 如果 z<sub>i</sub> 或 z<sub>j</sub> 先于 Z<sub>ij</sub> 中的其他所有元素被选作主元，那么它就会与 Z<sub>ij</sub> 中除自身以外的所有元素比较。

<a id="b44"></a>

- z<sub>i</sub> 与 z<sub>j</sub> 被比较的概率，等于 z<sub>i</sub> 或 z<sub>j</sub> 最先被选中的概率。

<a id="b45"></a>

- 共有 j − i +1 个元素，且每次都独立地随机选取主元。因此，其中任一特定元素最先被选中的概率为

<a id="b46"></a>

$$
\frac{1}{(j - i + 1)} .
$$

<a id="b47"></a>

因此，

<a id="b48"></a>

$$
\Pr\{z_i\text{ 与 }z_j\text{ 进行比较}\}=\Pr\{z_i\text{ 或 }z_j\text{ 是从 }Z_{ij}\text{ 中最先被选为主元的元素}\}
$$

<a id="b49"></a>

$$
=\Pr\{z_i\text{ 是从 }Z_{ij}\text{ 中最先被选为主元的元素}\}
$$

<a id="b50"></a>

$$
+\Pr\{z_j\text{ 是从 }Z_{ij}\text{ 中最先被选为主元的元素}\}
$$

<a id="b51"></a>

$$
\begin{aligned}&=\frac{1}{j-i+1}+\frac{1}{j-i+1}\\&=\frac{2}{j-i+1}.\end{aligned}
$$

<a id="b52"></a>

> ［由于两个事件互斥，可得第二行。］

<a id="b53"></a>

代入 E \[X\] 的表达式：

<a id="b54"></a>

$$
\mathrm E[X]=\sum_{i=1}^{n-1}\sum_{j=i+1}^{n}\frac{2}{j-i+1}.
$$

<a id="b55"></a>

通过换元（k = j − i）并利用式 (A.9) 中调和级数部分和的界进行计算：

<a id="b56"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\frac{2}{j-i+1}\\&=\sum_{i=1}^{n-1}\sum_{k=1}^{n-i}\frac{2}{k+1}\\&<\sum_{i=1}^{n-1}\sum_{k=1}^n\frac{2}{k}\\&=\sum_{i=1}^{n-1}O(\lg n)\\&=O(n\lg n).\end{aligned}
$$

<a id="b57"></a>

因此，如果所有待排序的值都互不相同，使用 `RANDOMIZED-PARTITION` 的快速排序的期望运行时间为 O(n lg n)。
