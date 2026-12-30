# C.3 离散随机变量

原版第 1529–1536 页 · [English](../en/clrs-c-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · C.3 离散随机变量 · 第 714 页

<a id="b0"></a>

（离散）随机变量 <em>X</em> 是从有限或可数无限的样本空间 <em>S</em> 到实数集的函数。它给试验的每个可能结果关联一个实数，使我们能够研究由此在所得数集上诱导出的概率分布。对于不可数无限的样本空间，也可以定义随机变量，不过这会引出一些技术问题，就本书的目的而言无须讨论。因此，我们将假设随机变量都是离散的。

<a id="b1"></a>

给定随机变量 <em>X</em> 和实数 <em>x</em>，将事件 <em>X</em> = <em>x</em> 定义为 {<em>s</em> ∈ <em>S</em> : <em>X</em>(<em>s</em>) = <em>x</em>}，因此

<a id="b2"></a>

$$
\Pr\{X=x\}=\sum_{s\in S:X(s)=x}\Pr\{s\}.
$$

<a id="b3"></a>

函数

<a id="b4"></a>

$$
f(x) = \Pr  \{ X = x\}
$$

<a id="b5"></a>

称为随机变量 <em>X</em> 的概率密度函数。由概率公理可知，Pr {<em>X</em> = <em>x</em>} ≥ 0 且 ∑<sub><em>x</em></sub> Pr {<em>X</em> = <em>x</em>} = 1。

<a id="b6"></a>

例如，考虑掷一对普通六面骰子的试验。样本空间中有 36 种可能的结果。假设概率分布是均匀的，因而每种结果 <em>s</em> ∈ <em>S</em> 都等可能出现，即 Pr {<em>s</em>} = 1/36。把随机变量 <em>X</em> 定义为两枚骰子所示点数中的较大值。有 Pr {<em>X</em> = 3} = 5/36，因为在 36 种可能的结果中，<em>X</em> 给其中 5 种赋值为 3，即 (1, 3), (2, 3), (3, 3), (3, 2) 和 (3, 1)。

<a id="b7"></a>

可以在同一个样本空间上定义多个随机变量。若 <em>X</em> 和 <em>Y</em> 是随机变量，则函数

<a id="b8"></a>

$$
f(x,y)=\Pr\{X=x\ \text{且}\ Y=y\}
$$

<a id="b9"></a>

称为 <em>X</em> 和 <em>Y</em> 的联合概率密度函数。对于固定的值 <em>y</em>，有

<a id="b10"></a>

$$
\Pr\{Y=y\}=\sum_x\Pr\{X=x\text{ 且 }Y=y\},
$$

<a id="b11"></a>

类似地，对于固定的值 <em>x</em>，有

<a id="b12"></a>

$$
\Pr\{X=x\}=\sum_y\Pr\{X=x\text{ 且 }Y=y\}.
$$

<a id="b13"></a>

利用第 1187 页条件概率的定义 (C.16)，有

<a id="b14"></a>

$$
\Pr\{X=x\mid Y=y\}=\frac{\Pr\{X=x\text{ 且 }Y=y\}}{\Pr\{Y=y\}}.
$$

<a id="b15"></a>

若对所有 <em>x</em> 和 <em>y</em>，事件 <em>X</em> = <em>x</em> 和 <em>Y</em> = <em>y</em> 都相互独立，就称两个随机变量 <em>X</em> 和 <em>Y</em> 相互独立。等价地，对所有 <em>x</em> 和 <em>y</em>，都有 Pr {<em>X</em> = <em>x</em> 且 <em>Y</em> = <em>y</em>} = Pr {<em>X</em> = <em>x</em>} Pr {<em>Y</em> = <em>y</em>}。

<a id="b16"></a>

给定一组定义在同一个样本空间上的随机变量，可以用原来这些随机变量的和、积或其他函数来定义新的随机变量。

<a id="b17"></a>

### 随机变量的期望

<a id="b18"></a>

对随机变量的分布，最简单也往往最有用的概括就是它所取各值的“平均值”。离散随机变量 <em>X</em> 的期望值（也称为期望或均值）为

<a id="b19"></a>

<math displaystyle="true"><mi mathvariant="normal">E</mi><mo stretchy="false" lspace="0" rspace="0">[</mo><mi>X</mi><mo stretchy="false" lspace="0" rspace="0">]</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mi>x</mi></munder><mi>x</mi><mo>·</mo><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>=</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">}</mo><mo>,</mo></math>(C.23)

<a id="b20"></a>

只要求和项数有限或级数绝对收敛，这个定义就有意义。<em>X</em> 的期望有时记作 <em>μ</em><sub><em>X</em></sub>，在上下文已明确所指的随机变量时，也可简记为 <em>μ</em>。

<a id="b21"></a>

考虑一个抛两枚均匀硬币的游戏。每出现一个正面就赢 3 美元，每出现一个反面就输 2 美元。用随机变量 <em>X</em> 表示你的收益，其期望值为

<a id="b22"></a>

$$
\begin{aligned}E[X] &= 6 \cdot  \Pr  \{ 2 H's\}  + 1 \cdot  \Pr  \{ 1 H,\allowbreak  1 T\}  - 4 \cdot  \Pr  \{ 2 T's\}\\&= 6 \cdot \left(\frac{1}{4}\right) + 1 \cdot \left(\frac{1}{2}\right) - 4 \cdot \left(\frac{1}{4}\right)\\&= 1.\end{aligned}
$$

<a id="b23"></a>

期望的线性性质是指两个随机变量之和的期望等于它们各自的期望之和，即

<a id="b24"></a>

$$
E[X + Y] = E[X] + E[Y],\allowbreak \tag{C.24}
$$

<a id="b25"></a>

只要 E\[<em>X</em>\] 和 E\[<em>Y</em>\] 都有定义，上式就成立。期望的线性性质适用范围很广，即使 <em>X</em> 和 <em>Y</em> 不独立也成立。它还可推广到期望的有限和以及绝对收敛的期望之和。利用指示随机变量进行概率分析（见[第 5.2 节](clrs-5-2.md)）的关键就在于期望具有线性性质。

<a id="b26"></a>

若 <em>X</em> 是任意一个随机变量，则任意函数 <em>g</em>(<em>x</em>) 都定义了一个新的随机变量 <em>g</em>(<em>X</em>)。如果 <em>g</em>(<em>X</em>) 的期望有定义，则

<a id="b27"></a>

$$
\mathrm E\,[g(X)]=\sum_x g(x)\cdot\Pr\{X=x\}.
$$

<a id="b28"></a>

令 <em>g</em>(<em>x</em>) = <em>ax</em>，对任意常数 <em>a</em>，有

<a id="b29"></a>

$$
E[aX] = a E[X].\tag{C.25}
$$

<a id="b30"></a>

因此，期望具有线性性质，即对任意两个随机变量 <em>X</em> 和 <em>Y</em> 以及任意常数 <em>a</em>，有

<a id="b31"></a>

$$
E[aX + Y] = a E[X] + E[Y].\tag{C.26}
$$

<a id="b32"></a>

当两个随机变量 <em>X</em> 和 <em>Y</em> 相互独立且各自的期望都有定义时，

<a id="b33"></a>

$$
\begin{aligned}\mathrm E\,[XY]&=\sum_x\sum_y xy\cdot\Pr\{X=x\text{ 且 }Y=y\}\\&=\sum_x\sum_y xy\cdot\Pr\{X=x\}\Pr\{Y=y\}&&\text{(由于 }X\text{ 与 }Y\text{ 独立)}\\&=\left(\sum_x x\cdot\Pr\{X=x\}\right)\left(\sum_y y\cdot\Pr\{Y=y\}\right)\\&=\mathrm E\,[X]\,\mathrm E\,[Y]&&\text{(由式（C.23）)}.\end{aligned}
$$

<a id="b34"></a>

一般而言，当 <em>n</em> 个随机变量 <em>X</em><sub>1</sub>, <em>X</em><sub>2</sub>，…，<em>X</em><sub><em>n</em></sub> 相互独立时，

<a id="b35"></a>

$$
E[X_{1}X_{2} \cdots  X_{n}] = E[X_{1}] E[X_{2}] \cdots  E[X_{n}].\tag{C.27}
$$

<a id="b36"></a>

当随机变量 <em>X</em> 在自然数集 ℕ = {0, 1, 2, …} 中取值时，有一个求其期望的简洁公式，即

<a id="b37"></a>

$$
\begin{aligned}\mathrm E\,[X]&=\sum_{i=0}^\infty i\cdot\Pr\{X=i\}\\&=\sum_{i=0}^\infty i\cdot(\Pr\{X\ge i\}-\Pr\{X\ge i+1\})\\&=\sum_{i=1}^\infty\Pr\{X\ge i\},\end{aligned}\tag{C.28}
$$

<a id="b38"></a>

这是因为每一项 Pr {<em>X</em> ≥ <em>i</em>} 都加了 <em>i</em> 次，又减了 <em>i</em> − 1 次（Pr {<em>X</em> ≥ 0} 除外，它加了 0 次，也一次都没有减过）。

<a id="b39"></a>

称函数 <em>f</em>(<em>x</em>) 为凸函数，如果

<a id="b40"></a>

$$
f(\lambda x + (1 - \lambda )y) \le  \lambda f(x) + (1 - \lambda ) f(y)\tag{C.29}
$$

<a id="b41"></a>

对所有 <em>x</em> 和 <em>y</em> 以及所有 0 ≤ <em>λ</em> ≤ 1 都成立。詹森不等式指出，将凸函数 <em>f</em>(<em>x</em>) 作用于随机变量 <em>X</em> 时，有

<a id="b42"></a>

$$
E[f(X)] \ge  f(E[X]),\allowbreak \tag{C.30}
$$

<a id="b43"></a>

条件是各期望都存在且有限。

<a id="b44"></a>

### 方差与标准差

<a id="b45"></a>

随机变量的期望值不能表示该变量取值的“分散”程度。例如，考虑随机变量 <em>X</em> 和 <em>Y</em>，设 Pr {<em>X</em> = 1/4} = Pr {<em>X</em> = 3/4} = 1/2 且 Pr {<em>Y</em> = 0} = Pr {<em>Y</em> = 1} = 1/2。那么 E\[<em>X</em>\] 和 E\[<em>Y</em>\] 都是 1/2，但 <em>Y</em> 的实际取值比 <em>X</em> 的实际取值离均值更远。

<a id="b46"></a>

方差这一概念用数学方式刻画了随机变量的取值可能偏离均值多远。均值为 E\[<em>X</em>\] 的随机变量 <em>X</em> 的方差为

<a id="b47"></a>

$$
\mathrm{Var}[X] = E[(X - E[X])^{2}]
$$



$$
= E[X^{2} - 2X E[X] + E^{2}[X]]
$$



$$
= E[X^{2}] - 2 E[X E[X]] + E^{2}[X]
$$



$$
= E[X^{2}] - 2 E^{2}[X] + E^{2}[X]
$$



$$
= E[X^{2}] - E^{2}[X].\tag{C.31}
$$

<a id="b48"></a>

要说明等式 E\[E<sup>2</sup>\[<em>X</em>\]\] = E<sup>2</sup>\[<em>X</em>\] 成立，只需注意 E\[<em>X</em>\] 是一个实数而非随机变量，因而 E<sup>2</sup>\[<em>X</em>\] 也是实数。在式 (C.25) 中取 <em>a</em> = E\[<em>X</em>\] 即得等式 E\[<em>X</em> E\[<em>X</em>\]\] = E<sup>2</sup>\[<em>X</em>\]。改写式 (C.31)，就得到随机变量的平方的期望的表达式，即

<a id="b49"></a>

$$
E[X^{2}] = \mathrm{Var}[X] + E^{2}[X].\tag{C.32}
$$

<a id="b50"></a>

随机变量 <em>X</em> 的方差与 <em>aX</em> 的方差有如下关系（见[练习 C.3-10](clrs-c-3.md#b70)）：Var\[<em>aX</em>\] = <em>a</em><sup>2</sup> Var\[<em>X</em>\]。

<a id="b51"></a>

当 <em>X</em> 和 <em>Y</em> 为相互独立的随机变量时，

<a id="b52"></a>

$$
\operatorname{Var}[X+Y]=\operatorname{Var}[X]+\operatorname{Var}[Y]\text{。}
$$

<a id="b53"></a>

一般而言，如果 <em>n</em> 个随机变量 <em>X</em><sub>1</sub>, <em>X</em><sub>2</sub>，…，<em>X</em><sub><em>n</em></sub> 两两独立，那么

<a id="b54"></a>

$$
\operatorname{Var}\left[\sum_{i=1}^n X_i\right]=\sum_{i=1}^n\operatorname{Var}[X_i].\tag{C.33}
$$

<a id="b55"></a>

随机变量 <em>X</em> 的标准差是 <em>X</em> 的方差的非负平方根。随机变量 <em>X</em> 的标准差有时记为 <em>σ</em><sub><em>X</em></sub>，若从上下文能明确所指的随机变量 <em>X</em>，则可简记为 <em>σ</em>。采用这个记号，<em>X</em> 的方差就记为 <em>σ</em><sup>2</sup>。

<a id="b56"></a>

### 练习

<a id="b57"></a>

<strong>C.3-1</strong> 掷两枚普通的六面骰子，所得两个点数之和的期望是多少？两个点数中较大者的期望是多少？

<a id="b58"></a>

<strong>C.3-2</strong> 数组 <em>A</em>\[1 : <em>n</em>\] 包含 <em>n</em> 个以随机次序排列的互异数，这 <em>n</em> 个数的每种排列出现的可能性都相同。数组中最大元素的下标的期望是多少？最小元素的下标的期望是多少？

<a id="b59"></a>

<strong>C.3-3</strong> 游乐场有一种游戏，笼子里装着 3 枚骰子。玩家可以在 1 至 6 中任选一个数，下注 1 美元。摇动笼子后，按以下规则结算。如果玩家选的数在所有骰子上都没有出现，玩家就输掉这 1 美元。否则，如果 3 枚骰子中恰有 <em>k</em> 枚出现玩家选的数，其中 <em>k</em> = 1, 2, 3，玩家就保留这 1 美元，另外还赢得 <em>k</em> 美元。玩一次这个游戏的期望净收益是多少？

<a id="b60"></a>

<strong>C.3-4</strong> 论证如果 <em>X</em> 和 <em>Y</em> 是非负随机变量，则

<a id="b61"></a>

$$
E[\max  \{ X,\allowbreak  Y\} ] \le  E[X] + E[Y].
$$

<a id="b62"></a>

★ C.3-5 设 <em>X</em> 和 <em>Y</em> 是相互独立的随机变量。证明无论怎样选择函数 <em>f</em> 和 <em>g</em>，<em>f</em>(<em>X</em>) 和 <em>g</em>(<em>Y</em>) 都相互独立。

<a id="b63"></a>

★ C.3-6 设 <em>X</em> 为非负随机变量，并假设 E\[<em>X</em>\] 有定义。证明马尔可夫不等式

<a id="b64"></a>

$$
\Pr \{ X \ge t\} \le \frac{E[X]}{t}\tag{C.34}
$$

<a id="b65"></a>

对所有 <em>t</em> &gt; 0 成立。

<a id="b66"></a>

★ C.3-7 设 <em>S</em> 为样本空间，<em>X</em> 和 <em>X</em>′ 为随机变量，且对所有 <em>s</em> ∈ <em>S</em> 都有 <em>X</em>(<em>s</em>) ≥ <em>X</em>′(<em>s</em>)。证明对任意实常数 <em>t</em>，有

<a id="b67"></a>

$$
\Pr  \{ X \ge  t\}  \ge  \Pr  \{ X' \ge  t\} .
$$

<a id="b68"></a>

<strong>C.3-8</strong> 随机变量的平方的期望与其期望的平方，哪个更大？

<a id="b69"></a>

<strong>C.3-9</strong> 证明对任意只取 0 和 1 两个值的随机变量 <em>X</em>，都有 Var\[<em>X</em>\] = E\[<em>X</em>\] E\[1 − <em>X</em>\]。

<a id="b70"></a>

<strong>C.3-10</strong> 从方差的定义 (C.31) 出发，证明 Var\[<em>aX</em>\] = <em>a</em><sup>2</sup> Var\[<em>X</em>\]。
