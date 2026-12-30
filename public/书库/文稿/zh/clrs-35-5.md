# 35.5 子集和问题

原版第 1449–1457 页 · [English](../en/clrs-35-5.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-35-6.md#b0) · [手册](clrs-sup-2-l-35-6.md#b0)

参校 · 中文第 3 版 · 35.5 子集和问题 · 第 677 页

<a id="b0"></a>

回顾[第 34.5.5 节](clrs-34-5.md#b93)，子集和问题的一个实例由二元组 (<em>S</em>, <em>t</em>) 给出，其中 <em>S</em> 是正整数集合 {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>}，<em>t</em> 是正整数。这个判定问题问的是，<em>S</em> 是否存在一个子集，其元素之和恰好等于目标值 <em>t</em>。如[第 34.5.5 节](clrs-34-5.md#b93)所示，这是一个 NP 完全问题。

<a id="b1"></a>

与这个判定问题对应的最优化问题源于实际应用。它要求找出 {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>} 的一个子集，使其元素之和在不超过 <em>t</em> 的前提下尽可能大。例如，考虑一辆载重上限为 <em>t</em> 磅的卡车，待装运的不同箱子至多有 <em>n</em> 个，其中第 <em>i</em> 个重 <em>x</em><sub><em>i</em></sub> 磅。在不超过 <em>t</em> 磅载重上限的前提下，这辆卡车最多能装多重的货物？

<a id="b2"></a>

本节先介绍一个计算该优化问题最优值的指数时间算法，再说明如何修改这个算法，使它成为一个完全多项式时间近似方案。（回顾一下，完全多项式时间近似方案的运行时间是 1/<em>ϵ</em> 和输入规模的多项式。）

<a id="b3"></a>

### 指数时间精确算法

<a id="b4"></a>

假设对 <em>S</em> 的每个子集 <em>S</em>′，都计算 <em>S</em>′ 中各元素之和，再从和不超过 <em>t</em> 的子集中选出和最接近 <em>t</em> 的一个。这个算法会返回最优解，但可能需要指数时间。可以用一个迭代过程来实现该算法。在第 <em>i</em> 次迭代中，以 {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>i</em>−1</sub>} 的所有子集的和为基础，计算 {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>i</em></sub>} 的所有子集的和。这样做时你会发现，一旦某个子集 <em>S</em>′ 的和超过 <em>t</em>，就没有理由再保留它，因为 <em>S</em>′ 的任何超集都不可能是最优解。下面看看如何实现这一策略。

<a id="b5"></a>

过程 EXACT-SUBSET-SUM 的输入为集合 <em>S</em> = {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>}、集合大小 <em>n</em> = |<em>S</em>| 和目标值 <em>t</em>。该过程迭代计算列表 <em>L</em><sub><em>i</em></sub>，其中列出 {<em>x</em><sub>1</sub>, … , <em>x</em><sub><em>i</em></sub>} 的所有子集和中不超过 <em>t</em> 的值，最后返回 <em>L</em><sub><em>n</em></sub> 中的最大值。

<a id="b6"></a>

若 <em>L</em> 是一个正整数列表，<em>x</em> 是另一个正整数，则用 <em>L</em> + <em>x</em> 表示由 <em>L</em> 得到的整数列表，具体做法是给 <em>L</em> 的每个元素都加上 <em>x</em>。例如，若 <em>L</em> = 〈1, 2, 3, 5, 9〉，则 <em>L</em> + 2 = 〈3, 4, 5, 7, 11〉。这个记号可以推广到集合，因而

<a id="b7"></a>

$$
S + x = \{ s + x : s \in  S\} .
$$

<a id="b8"></a>

```
EXACT-SUBSET-SUM (S, n, t)
1  L₀ = 〈0〉
2  for i = 1 to n
3      L_{i} = MERGE-LISTS (L_{i−1}, L_{i−1} + x_{i})
4      remove from L_{i} every element that is greater than t
5  return the largest element in L_{n}
```

<a id="b9"></a>

EXACT-SUBSET-SUM 调用辅助过程 MERGE-LISTS(<em>L</em>, <em>L</em>′)，该过程将两个已排序的输入列表 <em>L</em> 和 <em>L</em>′ 归并，去掉重复值后返回排好序的列表。与归并排序中使用的 [MERGE](clrs-2-3.md#b17) 过程一样，MERGE-LISTS 的运行时间为 <em>O</em>(|<em>L</em>| + |<em>L</em>′|)。这里省略 MERGE-LISTS 的伪代码。

<a id="b10"></a>

为了理解 EXACT-SUBSET-SUM 的工作原理，用 <em>P</em><sub><em>i</em></sub> 表示依次选取 {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>i</em></sub>} 的每个子集（可以是空集），对其中元素求和而得到的值的集合。例如，若 <em>S</em> = {1, 4, 5}，则

<a id="b11"></a>

$$
\begin{aligned}P_{1} &= \{ 0,\allowbreak  1\} ,\allowbreak\\P_{2} &= \{ 0,\allowbreak  1,\allowbreak  4,\allowbreak  5\} ,\allowbreak\\P_{3} &= \{ 0,\allowbreak  1,\allowbreak  4,\allowbreak  5,\allowbreak  6,\allowbreak  9,\allowbreak  10\} .\end{aligned}
$$

<a id="b12"></a>

根据恒等式

<a id="b13"></a>

$$
P_{i} = P_{i-1} ∪ (P_{i-1} + x_{i}),\allowbreak \tag{35.21}
$$

<a id="b14"></a>

可以对 <em>i</em> 使用归纳法（见[练习 35.5-1](clrs-35-5.md#b61)）证明，表 <em>L</em><sub><em>i</em></sub> 是一个有序表，包含 <em>P</em><sub><em>i</em></sub> 中值不超过 <em>t</em> 的每个元素。由于 <em>L</em><sub><em>i</em></sub> 的长度可能达到 2<sup><em>i</em></sup>，EXACT-SUBSET-SUM 一般是一个指数时间算法。不过，在 <em>t</em> 是 |<em>S</em> | 的多项式或 <em>S</em> 中所有数都以 |<em>S</em> | 的某个多项式为上界的特殊情形下，它是一个多项式时间算法。

<a id="b15"></a>

### 完全多项式时间近似方案

<a id="b16"></a>

为子集和问题设计完全多项式时间近似方案的关键，是在每个列表 <em>L</em><sub><em>i</em></sub> 创建后对其进行“修剪”。修剪的思路是，若 <em>L</em> 中的两个值彼此接近，既然目标只是求近似解，就没有必要显式保留这两个值。更确切地说，使用满足 0 &lt; <em>δ</em> &lt; 1 的修剪参数 <em>δ</em>。用 <em>δ</em> 修剪列表 <em>L</em> 时，要从 <em>L</em> 中删去尽可能多的元素，同时满足以下要求。若 <em>L</em>′ 是修剪 <em>L</em> 的结果，则对从 <em>L</em> 中删去的每个元素 <em>y</em>，仍保留在 <em>L</em>′ 中的某个元素 <em>z</em> 能近似表示 <em>y</em>。要使 <em>z</em> 能近似表示 <em>y</em>，它必须不大于 <em>y</em>，且与 <em>y</em> 至多相差一个因子 1 + <em>δ</em>，即

<a id="b17"></a>

<math displaystyle="true"><mfrac><mi>y</mi><mrow><mn>1</mn><mo>+</mo><mi>δ</mi></mrow></mfrac></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mi>z</mi><mo>≤</mo><mi>y</mi><mo lspace="0" rspace="0">.</mo></math>(35.22)

<a id="b18"></a>

可以把这样的 <em>z</em> 看作 <em>y</em> 在新列表 <em>L</em>′ 中的“代表”。每个被删去的元素 <em>y</em> 都由某个满足不等式 (35.22) 的保留元素 <em>z</em> 代表。例如，假设 <em>δ</em> = 0.1，且

<a id="b19"></a>

$$
L = \langle 10,\allowbreak  11,\allowbreak  12,\allowbreak  15,\allowbreak  20,\allowbreak  21,\allowbreak  22,\allowbreak  23,\allowbreak  24,\allowbreak  29\rangle .
$$

<a id="b20"></a>

那么，修剪 <em>L</em> 后得到

<a id="b21"></a>

$$
L' = \langle 10,\allowbreak  12,\allowbreak  15,\allowbreak  20,\allowbreak  23,\allowbreak  29\rangle ,\allowbreak
$$

<a id="b22"></a>

其中，被删去的值 11 由 10 代表，被删去的值 21 和 22 由 20 代表，被删去的值 24 由 23 代表。

<a id="b23"></a>

由于修剪后列表中的每个元素也都是原列表中的元素，修剪既能大幅减少保留的元素个数，又能为每个被删去的元素在列表中保留一个与之接近（且略小）的代表值。

<a id="b24"></a>

给定 <em>L</em> 和修剪参数 <em>δ</em>，过程 TRIM 在 Θ(<em>m</em>) 时间内修剪列表 <em>L</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, … , <em>y</em><sub><em>m</em></sub>〉。它假设 <em>L</em> 已按单调递增的顺序排好。该过程输出修剪后的有序列表。它按单调递增的顺序扫描 <em>L</em> 中的元素。只有当一个数是 <em>L</em> 的首元素，或者最近加入 <em>L</em>′ 的数无法代表它时，才将它追加到要返回的列表 <em>L</em>′ 的末尾。

<a id="b25"></a>

```
TRIM (L, δ)
1  let m be the length of L
2  L′ = 〈y₁〉
3  last = y₁
4  for i = 2 to m
5      if y_{i} > last · (1 + δ)   // y_{i} ≥ last，因为 L 已经排好序
6          append y_{i} onto the end of L′
7          last = y_{i}
8  return L′
```

<a id="b26"></a>

借助过程 TRIM，过程 [APPROX-SUBSET-SUM](clrs-35-5.md#b30) 实现了这一近似方案。它的输入是由 <em>n</em> 个整数（顺序任意）组成的集合 <em>S</em> = {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>}、集合大小 <em>n</em> = |<em>S</em>|、目标整数 <em>t</em> 和近似参数 <em>ϵ</em>，其中

<a id="b27"></a>

$$
0 < \epsilon  < 1.\tag{35.23}
$$

<a id="b28"></a>

它返回一个值 <em>z</em><sup>\*</sup>，该值与最优解的值至多相差一个因子 1 + <em>ϵ</em>。

<a id="b29"></a>

过程 APPROX-SUBSET-SUM 的工作方式如下。第 1 行将列表 <em>L</em><sub>0</sub> 初始化为只包含元素 0 的列表。第 2～5 行的 <strong>for</strong> 循环计算出有序列表 <em>L</em><sub><em>i</em></sub>，它由集合 <em>P</em><sub><em>i</em></sub> 经过适当修剪并删去所有大于 <em>t</em> 的元素得到。由于该过程根据 <em>L</em><sub><em>i</em>−1</sub> 创建 <em>L</em><sub><em>i</em></sub>，必须确保反复修剪不会造成过大的累积误差。因此，调用 TRIM 时，修剪参数要比 <em>ϵ</em> 小，取值为 <em>ϵ</em>/2<em>n</em>。我们很快就会看到，只要存在近似解，APPROX-SUBSET-SUM 就能返回正确的近似解。

<a id="b30"></a>

```
APPROX-SUBSET-SUM (S, n, t, ϵ)
1  L₀ = 〈0〉
2  for i = 1 to n
3      L_{i} = MERGE-LISTS (L_{i−1}, L_{i−1} + x_{i})
4      L_{i} = TRIM (L_{i}, ϵ/2n)
5      remove from L_{i} every element that is greater than t
6  let z^{*} be the largest value in L_{n}
7  return z^{*}
```

<a id="b31"></a>

例如，假设 APPROX-SUBSET-SUM 的输入为

<a id="b32"></a>

<em>S</em> = 〈104, 102, 201, 101〉，且 <em>t</em> = 308，$\epsilon=0.40$。修剪参数 <em>δ</em> 为 $\epsilon/(2n)=0.40/8=0.05$。该过程在所标的各行计算出下列值。

> 校注　原页把分母 8 误印为 80。示例中共有 4 个数，故 δ = ϵ/(2n) = 0.40/8 = 0.05。本页已据此改排。

<a id="b33"></a>

行 1: <em>L</em><sub>0</sub> = 〈0〉，

<a id="b34"></a>

$$
\begin{aligned}\text{行 3:}\quad L_{1}&=\langle 0,\allowbreak 104\rangle,\\\text{行 4:}\quad L_{1}&=\langle 0,\allowbreak 104\rangle,\\\text{行 5:}\quad L_{1}&=\langle 0,\allowbreak 104\rangle,\end{aligned}
$$

<a id="b35"></a>

$$
\begin{aligned}\text{行 3:}\quad L_{2}&=\langle 0,\allowbreak 102,\allowbreak 104,\allowbreak 206\rangle,\\\text{行 4:}\quad L_{2}&=\langle 0,\allowbreak 102,\allowbreak 206\rangle,\\\text{行 5:}\quad L_{2}&=\langle 0,\allowbreak 102,\allowbreak 206\rangle,\end{aligned}
$$

<a id="b36"></a>

$$
\begin{aligned}\text{行 3:}\quad L_{3}&=\langle 0,\allowbreak 102,\allowbreak 201,\allowbreak 206,\allowbreak 303,\allowbreak 407\rangle,\\\text{行 4:}\quad L_{3}&=\langle 0,\allowbreak 102,\allowbreak 201,\allowbreak 303,\allowbreak 407\rangle,\\\text{行 5:}\quad L_{3}&=\langle 0,\allowbreak 102,\allowbreak 201,\allowbreak 303\rangle,\end{aligned}
$$

<a id="b37"></a>

$$
\begin{aligned}\text{行 3:}\quad L_{4}&=\langle 0,\allowbreak 101,\allowbreak 102,\allowbreak 201,\allowbreak 203,\allowbreak 302,\allowbreak 303,\allowbreak 404\rangle,\\\text{行 4:}\quad L_{4}&=\langle 0,\allowbreak 101,\allowbreak 201,\allowbreak 302,\allowbreak 404\rangle,\\\text{行 5:}\quad L_{4}&=\langle 0,\allowbreak 101,\allowbreak 201,\allowbreak 302\rangle.\end{aligned}
$$

<a id="b38"></a>

该过程返回的答案是 <em>z</em><sup>\*</sup> = 302，与最优答案 307 = 104 + 102 + 101 的相对误差远小于 <em>ϵ</em> = 40%。事实上，误差在 2% 以内。

<a id="b39"></a>

> 定理 35.7

<a id="b40"></a>

APPROX-SUBSET-SUM 是子集和问题的一个完全多项式时间近似方案。

<a id="b41"></a>

证明　第 4 行对 <em>L</em><sub><em>i</em></sub> 进行修剪，以及从 <em>L</em><sub><em>i</em></sub> 中去掉所有大于 <em>t</em> 的元素，这两种操作都保持了以下性质，即 <em>L</em><sub><em>i</em></sub> 中的每个元素也都属于 <em>P</em><sub><em>i</em></sub>。因此，第 7 行返回的值 <em>z</em><sup>\*</sup> 确实是 <em>S</em> 的某个子集的元素之和，即 <em>z</em><sup>\*</sup> ∈ <em>P</em><sub><em>n</em></sub>。设 <em>y</em><sup>\*</sup> ∈ <em>P</em><sub><em>n</em></sub> 表示子集和问题的一个最优解，也就是说，它是 <em>P</em><sub><em>n</em></sub> 中不超过 <em>t</em> 的最大值。由于第 5 行保证 <em>z</em><sup>\*</sup> ≤ <em>t</em>，可知 <em>z</em><sup>\*</sup> ≤ <em>y</em><sup>\*</sup>。根据不等式 (35.1)，需要证明 <em>y</em><sup>\*</sup>/<em>z</em><sup>\*</sup> ≤ 1 + <em>ϵ</em>。我们还必须证明，该算法的运行时间既是 1/<em>ϵ</em> 的多项式，又是输入规模的多项式。

<a id="b42"></a>

[练习 35.5-2](clrs-35-5.md#b62) 要求你证明，对 <em>P</em><sub><em>i</em></sub> 中每个不超过 <em>t</em> 的元素 <em>y</em>，都存在一个元素 <em>z</em> ∈ <em>L</em><sub><em>i</em></sub> 满足

<a id="b43"></a>

$$
\frac{y}{\left(1+\frac{\epsilon}{2n}\right)^i}\le z\le y.\tag{35.24}
$$

<a id="b44"></a>

不等式 (35.24) 对 <em>y</em><sup>\*</sup> ∈ <em>P</em><sub><em>n</em></sub> 必定成立，因此存在元素 <em>z</em> ∈ <em>L</em><sub><em>n</em></sub> 满足

<a id="b45"></a>

$$
\frac{y^*}{\left(1+\frac{\epsilon}{2n}\right)^n}\le z\le y^*,
$$

<a id="b46"></a>

从而

<a id="b47"></a>

$$
\frac{y^*}{z}\le\left(1+\frac{\epsilon}{2n}\right)^n.\tag{35.25}
$$

<a id="b48"></a>

由于存在元素 <em>z</em> ∈ <em>L</em><sub><em>n</em></sub> 满足不等式 (35.25)，所以这一不等式对于 <em>L</em><sub><em>n</em></sub> 中的最大值 <em>z</em><sup>\*</sup> 也必定成立，即

<a id="b49"></a>

$$
\frac{y^*}{z^*}\le\left(1+\frac{\epsilon}{2n}\right)^n.\tag{35.26}
$$

<a id="b50"></a>

现在通过证明 (1 +<em>ϵ</em>/2<em>n</em>)<sup><em>n</em></sup> ≤ 1 + <em>ϵ</em> 来说明 <em>y</em><sup>\*</sup>/<em>z</em><sup>\*</sup> ≤ 1 + <em>ϵ</em>。首先，由不等式 (35.23), 0 &lt; <em>ϵ</em> &lt; 1 可得

<a id="b51"></a>

$$
\left(\frac{\epsilon}{2}\right)^{2} \le \frac{\epsilon}{2}.\tag{35.27}
$$

<a id="b52"></a>

其次，由第 66 页的式 (3.16) 可知 lim<sub><em>n</em>→∞</sub>(1 + <em>ϵ</em>/2<em>n</em>)<sup><em>n</em></sup> = <em>e</em><sup><em>ϵ</em>/2</sup>。[练习 35.5-3](clrs-35-5.md#b63) 要求你证明

<a id="b53"></a>

$$
\frac{d}{dn}\left(1+\frac{\epsilon}{2n}\right)^n>0.\tag{35.28}
$$

<a id="b54"></a>

因此，函数 (1 + <em>ϵ</em>/2<em>n</em>)<sup><em>n</em></sup> 随 <em>n</em> 增大而增大，趋近于其极限 <em>e</em><sup><em>ϵ</em>/2</sup>，且有

<a id="b55"></a>

$$
\begin{aligned}\left(1+\frac{\epsilon}{2n}\right)^n&\le e^{\frac{\epsilon}{2}}\\&\le 1+\frac{\epsilon}{2}+\left(\frac{\epsilon}{2}\right)^2&&\text{(由第 66 页不等式（3.15）)}\\&\le 1+\epsilon&&\text{(由不等式（35.27）)}.\end{aligned}\tag{35.29}
$$

<a id="b56"></a>

结合不等式 (35.26) 和 (35.29)，就完成了对近似比的分析。

<a id="b57"></a>

为了证明 APPROX-SUBSET-SUM 是一个完全多项式时间近似方案，下面推导 <em>L</em><sub><em>i</em></sub> 的长度上界。修剪后，<em>L</em><sub><em>i</em></sub> 中相邻的两个元素 <em>z</em> 和 <em>z</em>′ 必须满足关系 <em>z</em>′/<em>z</em> &gt; 1 + <em>ϵ</em>/2<em>n</em>。也就是说，后者至少是前者的 1 + <em>ϵ</em>/2<em>n</em> 倍。因此，每个表都包含值 0，可能包含值 1，此外至多还有 ⌊log<sub>1 + <em>ϵ</em>/2<em>n</em></sub> <em>t</em>⌋ 个值。每个表 <em>L</em><sub><em>i</em></sub> 中的元素个数至多为

<a id="b58"></a>

$$
\begin{aligned}\log_{1+\frac{\epsilon}{2n}}t+2&=\frac{\ln t}{\ln\left(1+\frac{\epsilon}{2n}\right)}+2\\&\le\frac{2n\left(1+\frac{\epsilon}{2n}\right)\ln t}{\epsilon}+2&&\text{(由第 67 页不等式（3.23）)}\\&<\frac{3n\ln t}{\epsilon}+2&&\text{(由不等式（35.23），}0<\epsilon<1\text{)}.\end{aligned}
$$

<a id="b59"></a>

这个界既是输入规模的多项式，又是 1/<em>ϵ</em> 的多项式。输入规模等于表示 <em>t</em> 所需的位数 lg <em>t</em> 加上表示集合 <em>S</em> 所需的位数，而后者是 <em>n</em> 的多项式。由于 APPROX-SUBSET-SUM 的运行时间是各表 <em>L</em><sub><em>i</em></sub> 长度的多项式，故可断定 APPROX-SUBSET-SUM 是完全多项式时间近似方案。▪

<a id="b60"></a>

### 练习

<a id="b61"></a>

<strong>35.5-1</strong> 证明式 (35.21)。然后证明，执行完 EXACT-SUBSET-SUM 的第 4 行后，<em>L</em><sub><em>i</em></sub> 是一个有序表，包含 <em>P</em><sub><em>i</em></sub> 中所有值不超过 <em>t</em> 的元素。

<a id="b62"></a>

<strong>35.5-2</strong> 对 <em>i</em> 用归纳法证明不等式 (35.24)。

<a id="b63"></a>

<strong>35.5-3</strong> 证明不等式 (35.28)。

<a id="b64"></a>

<strong>35.5-4</strong> 在给定输入表的所有子集和中，考虑不小于 <em>t</em> 的最小值。怎样修改本节介绍的近似方案，才能求得这个值的一个良好近似？

<a id="b65"></a>

<strong>35.5-5</strong> 修改 APPROX-SUBSET-SUM 过程，使它还返回 <em>S</em> 中元素之和为 <em>z</em><sup>\*</sup> 的那个子集。
