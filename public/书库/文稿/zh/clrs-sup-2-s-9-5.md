# 思考题 9-5 解答

原版第 217–219 页 · [English](../en/clrs-sup-2-s-9-5.md) · [目录](../目录.md)

[原题](clrs-9-problems.md#b32)

<a id="b0"></a>

a. 与[第 7.4.2 节](clrs-7-4.md#b13)的分析一样，若在 z<sub>j</sub> 和 z<sub>k</sub> 之前先选中 z<sub>j +1</sub>, …, z<sub>k −1</sub> 中的某个元素作为主元，元素 z<sub>j</sub> 和 z<sub>k</sub> 就永远不会相互比较，因为此时 z<sub>j</sub> 和 z<sub>k</sub> 将分处划分所得的两个部分。z<sub>j</sub> 和 z<sub>k</sub> 还有可能因另一个原因而不相互比较。假设 i &lt; j，从而 z<sub>i</sub> &lt; z<sub>j</sub>，再假设选中 z<sub>l</sub> 作为主元，其中 i ≤ l &lt; j。此时，由于 i ≤ l，今后的所有递归调用甚至都不会再考察 z<sub>l +1</sub>, …, z<sub>n</sub> 中的任何元素。也就是说，以 z<sub>l</sub> 为主元进行划分后，今后的递归调用都不会再考察 z<sub>j</sub> 或 z<sub>k</sub>，它们也就永远不会相互比较。同样，若 k &lt; i，且主元为 z<sub>l</sub>，其中 k &lt; l ≤ i，则以 z<sub>l</sub> 为主元进行划分后，z<sub>j</sub> 和 z<sub>k</sub> 在今后的任何递归调用中都不会相互比较。剩下的情况是 j ≤ i ≤ k，且至少有一个不等式严格成立。这时的分析与快速排序相同，只有当 z<sub>j</sub> 和 z<sub>k</sub> 之一成为主元时，两者才会相互比较。

<a id="b1"></a>

再来看 i &lt; j 的情况。我们知道，只有当 z<sub>j</sub> 和 z<sub>k</sub> 之一被选为主元时，两者才会相互比较。如果主元介于两者之间，或主元为满足 l &lt; j 的 z<sub>l</sub>，两者就永远不会相互比较。同样，当 k &lt; i 时，只有当元素 z<sub>j</sub> 和 z<sub>k</sub> 之一被选为主元时，两者才会相互比较。如果主元介于两者之间，或主元为满足 k &lt; l 的 z<sub>l</sub>，两者就永远不会相互比较。

<a id="b2"></a>

为计算 z<sub>j</sub> 与 z<sub>k</sub> 相互比较的概率，定义

<a id="b3"></a>

$$
Z_{ijk}=\begin{cases}\{z_j,z_{j+1},\ldots,z_k\}&\text{若 }j\le i\le k,\\ \{z_i,z_{i+1},\ldots,z_k\}&\text{若 }i<j<k,\\ \{z_j,z_{j+1},\ldots,z_i\}&\text{若 }j<k<i.\end{cases}
$$

<a id="b4"></a>

也就是说，Z<sub>ijk</sub> 是由元素 z<sub>j</sub>, …, z<sub>k</sub> 以及以下附加元素组成的集合。当 i &lt; j 时，加入 z<sub>i</sub>, …, z<sub>j −1</sub>，当 k &lt; i 时，加入 z<sub>k +1</sub>, …, z<sub>i</sub>。按此定义的 Z<sub>ijk</sub> 满足

<a id="b5"></a>

$$
|Z_{ijk}|=\begin{cases}k-j+1&\text{若 }j\le i\le k,\\k-i+1&\text{若 }i<j<k,\\i-j+1&\text{若 }j<k<i.\end{cases}
$$

<a id="b6"></a>

在 Z<sub>ijk</sub> 中某个元素被选为主元之前，整个集合 Z<sub>ijk</sub> 始终处在同一划分部分内，因此 Z<sub>ijk</sub> 中每个元素最先被选为主元的概率都相同。现在可以计算 E \[X<sub>ijk</sub>\]。由[引理 5.1](clrs-5-2.md#b7)，有

<a id="b7"></a><a id="b8"></a>

$$
\mathrm{E}[X_{ijk}]=\Pr\{z_j\text{ 与 }z_k\text{ 在算法查找 }z_i\text{ 的过程中进行过比较}\}
$$

<a id="b9"></a>

$$
=\Pr\{z_j\text{ 或 }z_k\text{ 是从 }Z_{ijk}\text{ 中最先被选为主元的元素}\}
$$

<a id="b10"></a>

$$
=\Pr\{z_j\text{ 是从 }Z_{ijk}\text{ 中最先被选为主元的元素}\}
$$

<a id="b11"></a>

$$
+\Pr\{z_k\text{ 是从 }Z_{ijk}\text{ 中最先被选为主元的元素}\}
$$

<a id="b12"></a>

$$
\begin{aligned}&=\frac{1}{|Z_{ijk}|}+\frac{1}{|Z_{ijk}|}\\&=\begin{cases}\frac{2}{(k-j+1)}&\text{若 }j\le i\le k,\\\frac{2}{(k-i+1)}&\text{若 }i<j<k,\\\frac{2}{(i-j+1)}&\text{若 }j<k<i.\end{cases}\end{aligned}
$$

<a id="b13"></a>

b. 设 X<sub>i</sub> 表示选择第 i 小的元素时所做的比较总次数。对所有可能进行比较的元素对求和，得到

<a id="b14"></a>

$$
X_{i}=\sum^{n-1}_{j=1}\sum^{n}_{k=j+1}X_{ijk},
$$

<a id="b15"></a>

从而

<a id="b16"></a>

$$
\begin{aligned}\mathrm{E}[X_i]&=\mathrm{E}\left[\sum_{j=1}^{n-1}\sum_{k=j+1}^n X_{ijk}\right]\\ &=\sum_{j=1}^{n-1}\sum_{k=j+1}^n\mathrm{E}[X_{ijk}]\qquad\text{（由期望的线性性质）}\;.\end{aligned}
$$

<a id="b17"></a>

根据 i、j 和 k 的取值，三种情况中有一种成立，因此 E \[X\] 以三者之和为上界。固定 i，改变 j 和 k。在 j ≤ i ≤ k 的情况下，允许 j 和 k 同时等于 i，以进一步放宽上界。在 i &lt; j &lt; k 的情况下，允许 j 和 k 都从 i + 1 开始取值，以进一步放宽上界。在 j &lt; k &lt; i 的情况下，无论 k 取何值，都允许 j 一直取到 i − 2，以进一步放宽上界。利用上面得到的 E \[X<sub>ijk</sub>\] 的界，可得

<a id="b18"></a>

$$
\begin{aligned}\mathrm{E}[X_i]&\le\sum_{j=1}^i\sum_{k=i}^n\frac2{k-j+1}+\sum_{k=i+1}^n\sum_{j=i+1}^{k-1}\frac2{k-i+1}+\sum_{j=1}^{i-2}\sum_{k=j+1}^{i-1}\frac2{i-j+1}\\ &=2\left(\sum_{j=1}^i\sum_{k=i}^n\frac1{k-j+1}+\sum_{k=i+1}^n\frac{k-i-1}{k-i+1}+\sum_{j=1}^{i-2}\frac{i-j-1}{i-j+1}\right).\end{aligned}
$$

> 校注　第一行第二组双重求和的次序印反了。外层 k 从 i + 1 到 n，内层 j 从 i + 1 到 k − 1，因而每个 k 对应 k − i − 1 项。本页已据此改排。

<a id="b19"></a>

c. 注意，后两个求和式中的每一项都是严格小于 1 的分数。二者共有 (n − i) +(i − 2) = n − 2 项，总和小于 n。对于第一个求和式，固定 i 的值，令 m = k − j。要使 m 等于 0，唯一的可能是 j = i = k（这其实并不允许，但别忘了，我们只是在推导上界）。使 m 等于 1 有两种方式，分别为 j = i − 1 且 k = i，或 j = i 且 k = i + 1。使 m 等于 2 有三种方式，分别为 j = i − 2 且 k = i、j = i − 1 且 k = i + 1，或 j = i 且 k = i + 2。以此类推，对于 m 的每个取值，至多有 m + 1 种方式使 k − j 等于 m。由于 k − j ≤ n − 1，可以给出第一个求和式的上界

<a id="b20"></a>

$$
\sum_{j=1}^i\sum_{k=i}^n\frac{1}{k-j+1}\le\sum_{m=0}^{n-1}\frac{m+1}{m+1}
$$

> 校注　原页把边界外的数对也计入了总数。上式已将 2 提到括号外，这里把分子改为 1。固定 m = k − j 时，满足边界条件的数对至多有 m + 1 个，所以把等号改为 ≤，并在前段注明这个上界。

<a id="b21"></a>

$$
= n.
$$

<a id="b22"></a>

因此，有

<a id="b23"></a>

$$
\begin{aligned}\mathrm{E}[X]&\le2(n+n)\\&=4n.\end{aligned}
$$

<a id="b24"></a>

d. 将[引理 7.1](clrs-7-4.md#b17) 改写为适用于 `RANDOMIZED-SELECT` 的形式。

<a id="b25"></a>

#### 引理

<a id="b26"></a>

设在含有 n 个元素的数组上执行 `RANDOMIZED-SELECT` 以选择第 i 小的元素，在整个执行过程中，`PARTITION` 第 4 行所做的比较次数为 X<sub>i</sub>。那么 `RANDOMIZED-SELECT` 的运行时间为 O(n + X<sub>i</sub>)。∎

<a id="b27"></a>

根据这个引理和 (c) 的结果，假设数组中的所有元素互不相同，则 `RANDOMIZED-SELECT` 的期望运行时间为 O(n)。
