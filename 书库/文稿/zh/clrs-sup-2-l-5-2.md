# 指示随机变量

原版第 107–109 页 · [English](../en/clrs-sup-2-l-5-2.md) · [目录](../目录.md)

[教材](clrs-5-2.md#b0)

<a id="b0"></a>

这是一种计算随机变量期望值的简单而有力的技巧，可以很方便地把概率转换为期望。

<a id="b1"></a>

当可能存在相依关系时，这一技巧很有用。

<a id="b2"></a>

给定一个样本空间和事件 A，定义指示器随机变量如下：

<a id="b3"></a>

$$
\mathrm I\{A\}=\begin{cases}1&\text{若 }A\text{ 发生},\\0&\text{若 }A\text{ 不发生}.\end{cases}
$$

<a id="b4"></a>

#### 引理

<a id="b5"></a>

对于事件 A，令 X<sub>A</sub> = I {A}。则 E \[X<sub>A</sub>\] = Pr {A}。

<a id="b6"></a>

证明　设 $\overline{A}$ 是 A 的补事件，有

<a id="b7"></a>

E \[X<sub>A</sub>\] = E \[I {A}\]

<a id="b8"></a>

$$
=1\cdot\Pr\{A\}+0\cdot\Pr\left\{\overline{A}\right\}
$$

（根据期望值的定义）

$$
=\Pr\{A\}.
$$

（根据引理）∎

<a id="b9"></a>

#### 简单示例

<a id="b10"></a>

求抛掷一枚均匀硬币一次时，正面朝上的期望次数。

<a id="b11"></a>

- 样本空间为 {H, T}。

<a id="b12"></a>

•

$$
\Pr\{H\}=\Pr\{T\}=\frac12.
$$

<a id="b13"></a>

- 定义指示器随机变量 X<sub>H</sub> = I {H}。X<sub>H</sub> 记录抛掷一次时正面朝上的次数。

<a id="b14"></a>

- 由于 Pr {H} = 1/2，由引理可知 E \[X<sub>H</sub>\] = 1/2。

<a id="b15"></a>

#### 稍复杂的示例

<a id="b16"></a>

求抛掷硬币 n 次时正面朝上的期望次数。

<a id="b17"></a>

- 设随机变量 X 表示抛掷 n 次时正面朝上的次数。

<a id="b18"></a>

- 可以计算 E $[X]=\sum^{n}_{k=0}k\cdot\Pr\{X=k\}$。事实上，书中式 (C.41) 就是这样做的。

<a id="b19"></a>

- 这里改用指示器随机变量。

<a id="b20"></a>

- 对于 i = 1, 2, …, n，定义 X<sub>i</sub> = I { 第 i 次抛掷发生事件 H}。

<a id="b21"></a>

- 于是 $X=\sum^{n}_{i=1}X_{i}$。

<a id="b22"></a>

- 由引理可知，对 i = 1, 2, …, n，有 E \[X<sub>i</sub>\] = Pr {H} = 1/2。

<a id="b23"></a>

- 正面朝上的期望次数为 E \[X\] = E $[\sum^{n}_{i=1}X_{i}]$。

<a id="b24"></a><a id="b25"></a>

- 问题：我们要求的是 E $[\sum^{n}_{i=1}X_{i}]$。现在只知道各个随机变量的期望 $\mathrm E[X_1],\allowbreak\mathrm E[X_2],\ldots,\mathrm E[X_n]$。

<a id="b26"></a>

- 解决方法：由期望的线性性质（式 (C.24)）可知，和的期望等于期望的和。因此，

<a id="b27"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^{n}X_i\right]\\&=\sum_{i=1}^{n}\mathrm E[X_i]\\&=\sum_{i=1}^{n}\frac{1}{2}\\&=\frac{n}{2}.\end{aligned}
$$

<a id="b28"></a>

- 即使随机变量之间存在相依关系，期望的线性性质依然适用。［本例并不涉及这个问题，但这一性质有时能帮上大忙。[练习 5.2-5](clrs-5-2.md#b44) 中的存帽问题就涉及大量相依关系。解答见本手册第 5-12 页。］

<a id="b29"></a>

### 雇用问题的分析

<a id="b30"></a>

假定应聘者按随机顺序到来。

<a id="b31"></a>

设随机变量 X 等于你雇用新办公室助理的次数。

<a id="b32"></a>

定义指示器随机变量 X<sub>1</sub>, X<sub>2</sub>, …, X<sub>n</sub>，其中

<a id="b33"></a>

X<sub>i</sub> = I { 应聘者 i 被雇用}.

<a id="b34"></a>

#### 有用的性质：

<a id="b35"></a>

- X = X<sub>1</sub> + X<sub>2</sub> + ⋯ + X<sub>n</sub>.

<a id="b36"></a>

- 由引理 ⇒ E \[X<sub>i</sub>\] = Pr { 应聘者 i 被雇用}。

<a id="b37"></a>

需要确定 Pr { 应聘者 i 被雇用}。

<a id="b38"></a>

- 应聘者 i 被雇用，当且仅当应聘者 i 比下列每一位应聘者都更优秀：

<a id="b39"></a>

$$
1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  i - 1 .
$$

<a id="b40"></a>

- 假设应聘者按随机顺序到来 ⇒ 应聘者 1, 2, …, i 按随机顺序到来 ⇒ 前 i 名应聘者中的每一位成为迄今为止最佳人选的可能性相同。

<a id="b41"></a>

- 因此，Pr { 应聘者 i 是迄今为止的最佳人选} = 1/i。

<a id="b42"></a>

- 再由引理可得 E \[X<sub>i</sub>\] = 1/i。

<a id="b43"></a>

现在计算 E \[X\]：

<a id="b44"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^{n}X_i\right]\\&=\sum_{i=1}^{n}\mathrm E[X_i]\\&=\sum_{i=1}^{n}\frac{1}{i}\end{aligned}
$$

<a id="b45"></a>

$$
=\ln n+O(1)
$$

（式 (A.9)：所求的和是调和级数的部分和）。

<a id="b46"></a>

因此，期望雇用费用为 O(c<sub>h</sub> ln n)，远低于最坏情况下的费用 O(c<sub>h</sub>n)。
