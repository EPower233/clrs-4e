# C.1 计数

原版第 1514–1522 页 · [English](../en/clrs-c-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · C.1 计数 · 第 707 页

<a id="b0"></a>

计数理论力图在不实际列举所有选择的情况下回答“有多少”这一问题。例如，你可能会问“有多少个不同的 <em>n</em> 位二进制数？”或者“<em>n</em> 个互异的元素有多少种排列顺序？”本节回顾计数理论的基础知识。由于部分内容需要用到集合的基本知识，你不妨先复习一下[第 B.1 节](clrs-b-1.md)的内容。

<a id="b1"></a>

### 加法法则与乘法法则

<a id="b2"></a>

有时，可以把要计数的对象所组成的集合表示为若干互不相交集合的并，或若干集合的笛卡儿积。

<a id="b3"></a>

加法法则指出，从两个不相交集合中的一个选取一个元素，选法总数等于两个集合的基数之和。也就是说，如果 <em>A</em> 和 <em>B</em> 是没有公共元素的两个有限集，那么 |<em>A</em> ∪ <em>B</em>| = |<em>A</em>| + |<em>B</em>|，这可以从第 1156 页的式 (B.3) 推出。例如，若汽车牌照的每一位都是字母或数字，那么每一位有 26 + 10 = 36 种可能，因为若为字母有 26 种选择，若为数字则有 10 种选择。

<a id="b4"></a>

乘法法则指出，选取一个有序对的方法数等于选取第一个元素的方法数乘以选取第二个元素的方法数。也就是说，若 <em>A</em> 和 <em>B</em> 是两个有限集，则 |<em>A</em> × <em>B</em>| = |<em>A</em>|·|<em>B</em>|，这正是第 1157 页的式 (B.4)。例如，若一家冰激凌店提供 28 种口味的冰激凌和 4 种配料，那么由一球冰激凌和一种配料组成的圣代共有 28 · 4 = 112 种。

<a id="b5"></a>

### 字符串

<a id="b6"></a>

有限集 <em>S</em> 上的串是由 <em>S</em> 中的元素构成的序列。例如，长度为 3 的二进制串共有 8 个

<a id="b7"></a>

000, 001, 010, 011, 100, 101, 110, 111.

<a id="b8"></a>

（这里采用简写形式，表示序列时省略尖括号。）有时将长度为 <em>k</em> 的串称为 k 串。串 <em>s</em> 的子串 <em>s</em>′ 是由 <em>s</em> 中的若干连续元素按原顺序组成的序列。一个串的 k 子串是指长度为 <em>k</em> 的子串。例如，010 是 01101001 的一个 3 子串（从位置 4 开始的 3 子串），但 111 不是 01101001 的子串。

<a id="b9"></a>

可以把集合 <em>S</em> 上的一个 <em>k</em> 元串看作由 <em>k</em> 元组组成的笛卡儿积 <em>S</em><sup><em>k</em></sup> 中的一个元素，这意味着长度为 <em>k</em> 的串有 |<em>S</em>|<sup><em>k</em></sup> 个。例如，二进制 <em>k</em> 元串的个数为 2<sup><em>k</em></sup>。直观地说，要在一个含 <em>n</em> 个元素的集合上构造一个 <em>k</em> 元串，选第一个元素有 <em>n</em> 种方法。对每种选法，选第二个元素又有 <em>n</em> 种方法。依此类推，共选 <em>k</em> 次。这样构造得到的 <em>k</em> 元串的个数就是 <em>k</em> 个因子的乘积 $\underbrace{n\cdot n\cdots n}_{k\ \text{次}}=n^k$。

> 校注　底本的下括号误写为 n 次。长度为 k 的串有 k 个位置，每个位置有 n 种选择，乘积中有 k 个因子 n。这里已改为 k 次。

<a id="b10"></a>

### 排列

<a id="b11"></a>

有限集 <em>S</em> 的一个排列是由 <em>S</em> 的全部元素组成的有序序列，其中每个元素恰好出现一次。例如，若 <em>S</em> = {<em>a</em>, <em>b</em>, <em>c</em>}，则 <em>S</em> 有 6 个排列

<a id="b12"></a>

abc、acb、bac、bca、cab、cba。

<a id="b13"></a>

（这里仍用简写形式，表示序列时省略尖括号。）含有 <em>n</em> 个元素的集合共有 <em>n</em>! 个排列，因为选择序列的第一个元素有 <em>n</em> 种方法，选择第二个元素有 <em>n</em> − 1 种方法，选择第三个元素有 <em>n</em> − 2 种方法，依此类推。

<a id="b14"></a>

<em>S</em> 的一个 k 排列是由 <em>S</em> 中 <em>k</em> 个元素构成的有序序列，其中每个元素至多出现一次。（因此，普通排列就是 <em>n</em> 元集的 <em>n</em> 排列。）集合 {<em>a</em>, <em>b</em>, <em>c</em>, <em>d</em>} 的所有 2 排列如下。

<a id="b15"></a>

$$
ab,\allowbreak  ac,\allowbreak  ad,\allowbreak  ba,\allowbreak  bc,\allowbreak  bd,\allowbreak  ca,\allowbreak  cb,\allowbreak  cd,\allowbreak  da,\allowbreak  db,\allowbreak  dc .
$$

<a id="b16"></a>

一个 <em>n</em> 元集的 <em>k</em> 排列的个数为

<a id="b17"></a>

$$
n(n-1)(n-2)\cdots(n-k+1)=\frac{n!}{(n-k)!},\tag{C.1}
$$

<a id="b18"></a>

因为选择第一个元素有 <em>n</em> 种方法，选择第二个元素有 <em>n</em> − 1 种方法，依此类推，直到选出 <em>k</em> 个元素，最后一个元素从剩余的 <em>n</em> − <em>k</em> + 1 个元素中选取。在上例中，<em>n</em> = 4 且 <em>k</em> = 2，代入公式 (C.1) 得 4!/2! = 12，恰好等于列出的 2 排列的个数。

<a id="b19"></a>

### 组合

<a id="b20"></a>

<em>n</em> 元集 <em>S</em> 的一个 k 组合就是 <em>S</em> 的一个 <em>k</em> 元子集。例如，4 元集 {<em>a, b, c, d</em>} 有 6 个 2 组合

<a id="b21"></a>

$$
ab,\allowbreak  ac,\allowbreak  ad,\allowbreak  bc,\allowbreak  bd,\allowbreak  cd .
$$

<a id="b22"></a>

（这里采用简写形式，省略每个子集两侧的花括号。）要构造一个 <em>n</em> 元集的一个 <em>k</em> 组合，只需从该 <em>n</em> 元集中选出 <em>k</em> 个互异（不同）的元素。选取元素的顺序无关紧要。

<a id="b23"></a>

可以用 <em>n</em> 元集的 <em>k</em> 排列数来表示 <em>n</em> 元集的 <em>k</em> 组合数。每个 <em>k</em> 组合中的元素恰有 <em>k</em>! 个排列，每个排列都是该 <em>n</em> 元集的一个不同的 <em>k</em> 排列。因此，<em>n</em> 元集的 <em>k</em> 组合数等于 <em>k</em> 排列数除以 <em>k</em>!。根据式 (C.1)，这个数为

<a id="b24"></a>

$$
\frac{n!}{k!\,(n-k)!}.\tag{C.2}
$$

<a id="b25"></a>

当 <em>k</em> = 0 时，由于 0! = 1，这个公式告诉我们，从一个 <em>n</em> 元集中选出 0 个元素的方法有 1 种（而不是 0 种）。

<a id="b26"></a>

### 二项式系数

<a id="b27"></a>

记号 $\tbinom nk$（读作“从 <em>n</em> 中选 <em>k</em>”）表示 <em>n</em> 元集的 <em>k</em> 组合数。由式 (C.2) 得

<a id="b28"></a>

$$
\binom nk=\frac{n!}{k!\,(n-k)!}.
$$

<a id="b29"></a>

这个公式关于 <em>k</em> 和 <em>n</em> − <em>k</em> 对称，即

<a id="b30"></a>

$$
\binom nk=\binom n{n-k}.\tag{C.3}
$$

<a id="b31"></a>

这些数也称为二项式系数，因为它们出现在如下二项式定理中

<a id="b32"></a>

$$
(x+y)^n=\sum_{k=0}^n\binom nk x^k\,y^{n-k},\tag{C.4}
$$

<a id="b33"></a>

其中 <em>n</em> ∈ ℕ，<em>x</em>, <em>y</em> ∈ ℝ。式 (C.4) 的右端称为左端的二项展开式。取 <em>x</em> = <em>y</em> = 1，便得到二项式定理的一个特例

<a id="b34"></a>

$$
2^n=\sum_{k=0}^n\binom nk.
$$

<a id="b35"></a>

这个公式相当于按所含 1 的个数对 2<sup><em>n</em></sup> 个长度为 <em>n</em> 的二进制串进行分类计数。有 $\tbinom nk$ 个长度为 <em>n</em> 的二进制串恰好含有 <em>k</em> 个 1，因为从 <em>n</em> 个位置中选出 <em>k</em> 个来放置 1，共有 $\tbinom nk$ 种方法。

<a id="b36"></a>

许多恒等式都涉及二项式系数。在本节末尾的练习中，你将有机会证明其中的几个。

<a id="b37"></a>

### 二项式系数的界

<a id="b38"></a>

有时需要估计二项式系数的大小。对 1 ≤ <em>k</em> ≤ <em>n</em>，有如下下界

<a id="b39"></a>

$$
\begin{aligned}\binom nk&=\frac{n(n-1)\cdots(n-k+1)}{k(k-1)\cdots 1}\\&=\left(\frac nk\right)\left(\frac{n-1}{k-1}\right)\cdots\left(\frac{n-k+1}{1}\right)\\&\ge\left(\frac nk\right)^k.\end{aligned}\tag{C.5}
$$

<a id="b40"></a>

利用第 67 页的斯特林近似公式 (3.25) 推出的不等式 <em>k</em>! ≥ (<em>k</em>/<em>e</em>)<sup><em>k</em></sup>，可得如下上界

<a id="b41"></a>

$$
\begin{aligned}\binom nk&=\frac{n(n-1)\cdots(n-k+1)}{k(k-1)\cdots 1}\\&\le\frac{n^k}{k!}\\&\le\left(\frac{en}{k}\right)^k.\end{aligned}\tag{C.6}
$$

<a id="b42"></a>

对满足 0 ≤ <em>k</em> ≤ <em>n</em> 的所有整数 <em>k</em>，可以用归纳法（见[练习 C.1-12](clrs-c-1.md#b69)）证明如下界

<a id="b43"></a>

$$
\binom nk\le\frac{n^n}{k^k(n-k)^{n-k}},\tag{C.7}
$$

<a id="b44"></a>

为方便起见，这里约定 0<sup>0</sup> = 1。令 <em>k</em> = <em>λn</em>，其中 0 ≤ <em>λ</em> ≤ 1，则可以把这个界改写为

<a id="b45"></a>

$$
\begin{aligned}\binom n{\lambda n}&\le\frac{n^n}{(\lambda n)^{\lambda n}((1-\lambda)n)^{(1-\lambda)n}}\\&=\left(\left(\frac1\lambda\right)^\lambda\left(\frac1{1-\lambda}\right)^{1-\lambda}\right)^n\\&=2^{n\,H(\lambda)},\end{aligned}
$$

<a id="b46"></a>

其中

<a id="b47"></a>

$$
H(\lambda ) = -\lambda  \lg  \lambda  - (1 - \lambda ) \lg (1 - \lambda )\tag{C.8}
$$

<a id="b48"></a>

是（二元）熵函数。为方便起见，约定 0 lg 0 = 0，于是 <em>H</em>(0) = <em>H</em>(1) = 0。

<a id="b49"></a>

### 练习

<a id="b50"></a>

<strong>C.1-1</strong> 一个 <em>n</em> 串有多少个 <em>k</em> 子串？（不同位置上的相同 <em>k</em> 子串视为不同子串。）一个 <em>n</em> 串总共有多少个子串？

<a id="b51"></a>

<strong>C.1-2</strong> 有 <em>n</em> 个输入、<em>m</em> 个输出的布尔函数是从 {0, 1}<sup><em>n</em></sup> 到 {0, 1}<sup><em>m</em></sup> 的函数。有 <em>n</em> 个输入、1 个输出的布尔函数共有多少个？有 <em>n</em> 个输入、<em>m</em> 个输出的布尔函数共有多少个？

<a id="b52"></a>

<strong>C.1-3</strong> <em>n</em> 位教授围坐在圆形会议桌旁，共有多少种座次安排？若一种安排旋转后可得到另一种安排，就把两者视为同一种安排。

<a id="b53"></a>

<strong>C.1-4</strong> 从集合 {1, 2, … , 99} 中选取 3 个不同的数，使它们的和为偶数，共有多少种选法？

<a id="b54"></a>

<strong>C.1-5</strong> 证明恒等式

<a id="b55"></a>

$$
\binom nk=\frac nk\binom{n-1}{k-1}\tag{C.9}
$$

<a id="b56"></a>

$$
\text{对 }0<k\le n\text{ 成立。}
$$

<a id="b57"></a>

<strong>C.1-6</strong> 证明恒等式

<a id="b58"></a>

$$
\binom nk=\frac n{n-k}\binom{n-1}k
$$

<a id="b59"></a>

$$
\text{对 }0\le k<n\text{ 成立。}
$$

<a id="b60"></a>

<strong>C.1-7</strong> 从 <em>n</em> 个物品中选出 <em>k</em> 个时，可以先标出一个特殊物品，再考虑这个特殊物品是否被选中。用这种方法证明

<a id="b61"></a>

$$
\binom nk=\binom{n-1}k+\binom{n-1}{k-1}.
$$

<a id="b62"></a>

<strong>C.1-8</strong> 利用[练习 C.1-7](clrs-c-1.md#b60) 的结果，对 <em>n</em> = 0, 1，…，6 和 0 ≤ <em>k</em> ≤ <em>n</em>，列出二项式系数 $\tbinom nk$ 的表。把 $\tbinom00$ 放在最上面，下一行放 $\tbinom10$ 和 $\tbinom11$，再下一行放 $\tbinom20$, $\tbinom21$ 和 $\tbinom22$，依此类推。这样排成的二项式系数表称为帕斯卡三角形。

<a id="b63"></a>

<strong>C.1-9</strong> 证明

<a id="b64"></a>

$$
\sum_{i=1}^n i=\binom{n+1}2.
$$

<a id="b65"></a>

<strong>C.1-10</strong> 证明对任意整数 <em>n</em> ≥ 0 和 0 ≤ <em>k</em> ≤ <em>n</em>，表达式 $\tbinom nk$ 在 <em>k</em> = ⌊<em>n</em>/2⌋ 或 <em>k</em> = ⌈<em>n</em>/2⌉ 时取得最大值。

<a id="b66"></a>

★ C.1-11 论证对任意满足 <em>n</em> ≥ 0, <em>j</em> ≥ 0, <em>k</em> ≥ 0 且 <em>j</em> + <em>k</em> ≤ <em>n</em> 的整数，都有

<a id="b67"></a>

$$
\binom n{j+k}\le\binom nj\binom{n-j}k.\tag{C.10}
$$

<a id="b68"></a>

请给出两种证明，一种用代数方法，另一种基于从 <em>n</em> 个物品中选取 <em>j</em> + <em>k</em> 个物品的方法。举一个等号不成立的例子。

<a id="b69"></a>

★ C.1-12 对满足 0 ≤ <em>k</em> ≤ <em>n</em>/2 的所有整数 <em>k</em>，用归纳法证明不等式 (C.7)，再用式 (C.3) 将其推广到满足 0 ≤ <em>k</em> ≤ <em>n</em> 的所有整数 <em>k</em>。

<a id="b70"></a>

★ C.1-13 用斯特林近似公式证明

<a id="b71"></a>

$$
\binom{2n}n=\frac{2^{2n}}{\sqrt{\pi n}}\left(1+O\left(\frac{1}{n}\right)\right).\tag{C.11}
$$

<a id="b72"></a>

★ C.1-14 对熵函数 <em>H</em>(<em>λ</em>) 求导，证明它在 <em>λ</em> = 1/2 处取得最大值。<em>H</em>(1/2) 等于多少？

<a id="b73"></a>

★ C.1-15 证明对任意整数 <em>n</em> ≥ 0，都有

<a id="b74"></a>

$$
\sum_{k=0}^n\binom nk k=n\,2^{n-1}.\tag{C.12}
$$

<a id="b75"></a>

★ C.1-16 不等式 (C.5) 给出了二项式系数 $\tbinom nk$ 的一个下界。当 <em>k</em> 较小时，有一个更紧的界。证明

<a id="b76"></a>

$$
\binom nk\ge\frac{n^k}{4k!}\tag{C.13}
$$

<a id="b77"></a>

对 k ≤ √n 成立。
