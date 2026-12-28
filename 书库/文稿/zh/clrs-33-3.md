# 33.3 梯度下降法

原版第 1317–1337 页 · [English](../en/clrs-33-3.md) · [目录](../目录.md)

<a id="b0"></a>

假设给定点集 {<em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>n</em></sub>}，要找出最能拟合这些点的直线。对任意一条直线 ℓ，每个点 <em>p</em><sub><em>i</em></sub> 与这条直线之间都有一个距离 <em>d</em><sub><em>i</em></sub>。我们要找出使某个函数 <em>f</em>(<em>d</em><sub>1</sub>, …, <em>d</em><sub><em>n</em></sub>) 取最小值的直线。距离的定义和函数 <em>f</em> 都有多种选择。例如，距离可以取点到直线的投影距离，函数可以取各距离的平方和。这类问题常见于数据科学和机器学习，直线就是最能描述数据的假设，而何谓“最好”则取决于距离的定义和目标函数 <em>f</em>。若距离的定义和函数 <em>f</em> 都是线性的，就得到[第 29 章](clrs-29.md)讨论过的线性规划问题。虽然线性规划框架涵盖了若干重要问题，但还有许多其他问题，包括各种机器学习问题，其目标函数和约束条件未必是线性的。我们需要有解决这类问题的框架和算法。

<a id="b1"></a>

本节考虑连续函数的优化问题，并讨论求解这一问题最常用的方法之一，即梯度下降法。梯度下降法是求函数 <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ 的局部极小点的一种通用方法。粗略地说，函数 <em>f</em> 的局部极小点是这样的点 <strong>x</strong>，对 <strong>x</strong> “附近”的所有 <strong>x</strong>′，均有 <em>f</em>(<strong>x</strong>) ≤ <em>f</em>(<strong>x</strong>′)。当函数为凸函数时，梯度下降法能找到一个接近 <em>f</em> 的全局最小点的点。这里全局最小点是使 <em>f</em>(<strong>x</strong>) 取最小值的一个 <em>n</em> 维向量自变量 <strong>x</strong> = (<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>n</em></sub>)。为了直观地理解梯度下降法，想象你置身于山峦起伏、沟谷纵横的地方，想尽快到达一个低点。你观察地形，选择从当前位置下坡最快的方向前进。你沿这个方向只走一小段，因为一路上地形会改变，你可能需要另选方向。于是你停下来，重新考察各个可能的方向，再朝下坡最陡的方向走一小段，这个方向可能与上一次前进的方向不同。重复这一过程，直到到达一个向任何方向走都是上坡的点。这样的点就是局部极小点。

<a id="b2"></a>

要把上述直观过程形式化，需要定义函数的梯度。在上面的比喻中，它度量各个方向上的陡峭程度。给定函数 <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ，其梯度 ∇<em>f</em> 是由 <em>n</em> 个偏导数组成的函数 ∇<em>f</em> : ℝ<sup><em>n</em></sup> → ℝ<sup><em>n</em></sup>，即 $(\nabla f)(\mathbf x)=\left(\frac{\partial f}{\partial x_1},\frac{\partial f}{\partial x_2},\ldots,\frac{\partial f}{\partial x_n}\right)$。与一元函数的导数类似，梯度可以看成给出了函数值在局部增长最快的方向以及沿这个方向增长的速率。这只是直观的说法。要使其严格化，还需定义“局部”的含义，并对函数施加某些条件，如连续或可导。不过，这种看法揭示了梯度下降法中关键一步的由来，即沿梯度的反方向移动，移动距离受梯度大小的影响。

<a id="b3"></a>

梯度下降法的一般过程是逐步进行的。从某个初始点 <strong>x</strong><sup><strong>(0)</strong></sup> 出发，它是一个 <em>n</em> 维向量。在第 <em>t</em> 步，先计算 <em>f</em> 在点 <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> 处的梯度值，即 (∇<em>f</em>)(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>)，这也是一个 <em>n</em> 维向量。然后从 <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> 出发，在每一维上沿梯度相应分量的反方向移动，到达下一个点 <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>，它同样是一个 <em>n</em> 维向量。由于在每一维上都沿单调递减的方向移动，应该有 <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>) ≤ <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>)。要把这一想法变成实际算法，还需要明确若干细节。其中最主要的两个是如何选取初始点，以及如何决定沿负梯度方向移动多远。还需要弄清何时停止，以及能对所得解的质量做出什么判断。本节将进一步探讨这些问题，既考虑对点有额外约束的有约束最小化问题，也考虑没有额外约束的无约束最小化问题。

<a id="b4"></a>

### 无约束梯度下降法

<a id="b5"></a>

为了获得直观认识，先考虑一维情形下的无约束梯度下降法。这时 <em>f</em> 是标量 <em>x</em> 的函数，即 <em>f</em> : ℝ → ℝ。在这种情况下，<em>f</em> 的梯度 ∇<em>f</em> 就是 <em>f</em>′(<em>x</em>)，即 <em>f</em> 关于 <em>x</em> 的导数。考虑[图 33.3](clrs-33-3.md#b6) 中蓝色所示的函数 <em>f</em>，其最小点为 <em>x</em><sup>\*</sup>，起点为 <em>x</em><sup>(0)</sup>。橙色所示的梯度（导数）<em>f</em>′ (<em>x</em><sup>(0)</sup>) 表示斜率为负，因此从 <em>x</em><sup>(0)</sup> 沿 <em>x</em> 增大的方向迈一小步，就能到达满足 <em>f</em>(<em>x</em>′) &lt; <em>f</em>(<em>x</em><sup>(0)</sup>) 的点 <em>x</em>′。

<a id="b6"></a>

![Figure 33.3 A function f : ℝ → ℝ, shown in blue. Its gradient at point x(0), in orange,…](../../assets/clrs/i18934.jpg)

<a id="b7"></a>

<strong>[图 33.3](clrs-33-3.md#b6)</strong> 蓝色表示函数 <em>f</em> : ℝ → ℝ。它在点 <em>x</em><sup>(0)</sup> 处的梯度用橙色表示，对应的斜率为负，因此将 <em>x</em> 从 <em>x</em><sup>(0)</sup> 略微增至 <em>x</em>′，就有 <em>f</em>(<em>x</em>′) &lt; <em>f</em>(<em>x</em><sup>(0)</sup>)。从 <em>x</em><sup>(0)</sup> 开始让 <em>x</em> 每次增加一点，就会逐步逼近局部极小点 x̂。若 <em>x</em> 一次增加过多，就可能到达 <em>x</em>″，此时 <em>f</em>(<em>x</em>″) &gt; <em>f</em>(<em>x</em><sup>(0)</sup>)。从 <em>x</em><sup>(0)</sup> 出发，如果只沿 <em>f</em> 的值减小的方向迈小步，就无法到达全局最小点 <em>x</em><sup>\*</sup>。

<a id="b8"></a>

然而，步子迈得过大就会到达满足 <em>f</em>(<em>x</em>″) &gt; <em>f</em>(<em>x</em><sup>(0)</sup>) 的点 <em>x</em>″，因此这样做并不可取。若限制每次只迈一小步，使每一步都满足 <em>f</em>(<em>x</em>′) &lt; <em>f</em>(<em>x</em>)，最终就会逼近局部极小点 x̂。然而，从起点 <em>x</em><sup>(0)</sup> 出发，如果只往下坡方向迈小步，梯度下降法就不可能到达全局最小点 <em>x</em><sup>\*</sup>。

<a id="b9"></a>

从这个简单的例子可以看出两点。第一，梯度下降法收敛到局部极小点，未必是全局最小点。第二，它的收敛速度和行为与函数的性质、初始点以及算法的步长有关。

<a id="b10"></a>

过程 [GRADIENT-DESCENT](clrs-33-3.md#b11) 以函数 <em>f</em>、初始点 <strong>x</strong><sup><strong>(0)</strong></sup> ∈ ℝ<sup><em>n</em></sup>、固定的步长乘数 <em>γ</em> &gt; 0 和要走的步数 <em>T</em> &gt; 0 为输入。第 2～4 行的 <strong>for</strong> 循环每次迭代走一步，先计算点 <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> 处的 <em>n</em> 维梯度，再在 <em>n</em> 维空间中沿相反方向移动距离 <em>γ</em>。计算梯度的复杂度取决于函数 <em>f</em>，有时计算代价很高。第 3 行对访问过的点求和。循环终止后，第 6 行返回 x-avg，即除最后一个点 <strong>x</strong><sup><strong>(<em>T</em>)</strong></sup> 外所有访问过的点的平均值。返回 <strong>x</strong><sup><strong>(<em>T</em>)</strong></sup> 似乎更自然。事实上，在许多情况下，你或许更愿意让函数返回 <strong>x</strong><sup><strong>(<em>T</em>)</strong></sup>。不过，在我们将要分析的版本中，采用的是 x-avg。

<a id="b11"></a>

```
GRADIENT-DESCENT(f, x^{(0)}, γ, T)
1  sum = 0   // n 维向量，初始时各分量均为 0
2  for t = 0 to T – 1
3      sum = sum + x^{(t)}   // 将 n 个维度的分量分别累加到 sum 中
4      x^{(t+1)} = x^{(t)} – γ · (∇f)(x^{(t)})   // (∇f)(x^{(t)})、x^{(t+1)} 均为 n 维向量
5  x-avg = sum/T   // 将 n 个维度的分量分别除以 T
6  return x-avg
```

<a id="b12"></a>

[图 33.4](clrs-33-3.md#b17) 描绘了梯度下降法在一元凸函数上的理想运行过程。[<sup>1</sup>](clrs-33-notes.md#b7) 稍后我们会更正式地定义凸性。从图中可以看到，每次迭代都沿梯度的反方向移动，移动的距离与梯度的大小成正比。随着迭代的进行，梯度逐渐减小，因而沿水平轴移动的距离也逐渐减小。每次迭代后，到最优点 x\* 的距离都会缩短。一般来说，无法保证这种理想情况一定出现，但本节余下的分析将严格说明它在什么条件下出现，并定量给出所需的迭代次数。不过，梯度下降法并不总是奏效。我们已经看到，如果函数不是凸函数，梯度下降法可能会收敛到一个局部极小点，达不到全局最小点。我们也看到，如果步长过大，GRADIENT-DESCENT 可能会越过最小点，反而离它更远。（也有可能越过最小点后，离最优点更近。）

<a id="b13"></a>

### 凸函数的无约束梯度下降法分析

<a id="b14"></a>

我们对梯度下降法的分析集中在凸函数上。第 1194 页的不等式 (C.29) 给出了一元凸函数的定义，如[图 33.5](clrs-33-3.md#b19) 所示。我们可以把这一定义推广到函数 <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ。若对所有 <strong>x</strong>，<strong>y</strong> ∈ ℝ<sup><em>n</em></sup> 和所有 0 ≤ λ ≤ 1 均有下式成立，就称 <em>f</em> 为凸函数。

<a id="b15"></a>

$$
f(\lambda x + (1 - \lambda )y) \le  \lambda f(x) + (1 - \lambda ) f(y).\tag{33.18}
$$

<a id="b16"></a>

（除了 <strong>x</strong> 和 <strong>y</strong> 的维数外，不等式 (33.18) 与 (C.29) 完全相同。）我们还假设所考察的凸函数都是闭的[<sup>2</sup>](clrs-33-notes.md#b8) 且可微。

<a id="b17"></a>

![Figure 33.4 An example of running gradient descent on a convex function f : ℝ → ℝ, show…](../../assets/credC4/fig-33-4.svg)

<a id="b18"></a>

<strong>[图 33.4](clrs-33-3.md#b17)</strong> 在凸函数 <em>f</em> : ℝ → ℝ（蓝色曲线）上运行梯度下降法的例子。从点 <strong>x</strong><sup><strong>(0)</strong></sup> 出发，每次迭代都沿梯度的反方向移动，移动的距离与梯度的大小成正比。橙色线段表示各点处的负梯度按步长 <em>γ</em> 缩放后的结果。随着迭代的进行，梯度逐渐减小，移动的距离也相应减小。每次迭代后，到最优点 x\* 的距离都会缩短。

<a id="b19"></a>

![Figure 33.5 A convex function f : ℝ → ℝ, shown in blue, with local and global minimizer…](../../assets/credC4/fig-33-5.svg)

<a id="b20"></a>

<strong>[图 33.5](clrs-33-3.md#b19)</strong> 蓝色曲线表示凸函数 <em>f</em> : ℝ → ℝ，x\* 既是局部极小点，也是全局最小点。由于 <em>f</em> 是凸函数，对任意两个值 <strong>x</strong> 和 <strong>y</strong> 以及所有 0 ≤ <em>λ</em> ≤ 1，都有 <em>f</em>(<em>λ</em><strong>x</strong> + (1 – <em>λ</em>)<strong>y</strong>) ≤ <em>λf</em>(<strong>x</strong>) + (1 – <em>λ</em>)<em>f</em>(<strong>y</strong>)。图中画出了 <em>λ</em> 取某个特定值的情形。橙色线段表示 0 ≤ <em>λ</em> ≤ 1 时 <em>λf</em>(<strong>x</strong>) + (1 – <em>λ</em>)<em>f</em>(<strong>y</strong>) 的所有取值，位于蓝色曲线上方。

<a id="b21"></a>

凸函数具有这样一个性质，任意局部极小点也都是全局最小点。为了验证这一性质，考虑不等式 (33.18)。用反证法，假设 <strong>x</strong> 是局部极小点但不是全局最小点，而 <strong>y</strong> ≠ <strong>x</strong> 是全局最小点，于是 <em>f</em>(<strong>y</strong>) &lt; <em>f</em>(<strong>x</strong>)。那么有

<a id="b22"></a>

<em>f</em>(<em>λ</em><strong>x</strong> + (1 – <em>λ</em>)<strong>y</strong>) ≤ <em>λf</em>(<strong>x</strong>) + (1 – <em>λ</em>)<em>f</em>(<strong>y</strong>)（由不等式 (33.18)）<br> &lt; <em>λf</em>(<strong>x</strong>) + (1 – <em>λ</em>)<em>f</em>(<strong>x</strong>)<br> = <em>f</em>(<strong>x</strong>)。

<a id="b23"></a>

因此，令其趋近于 1，可见在 <strong>x</strong> 附近还有另一个点，不妨记作 <strong>x</strong>′，满足 <em>f</em>(<strong>x</strong>′) &lt; <em>f</em>(<strong>x</strong>)，所以 <strong>x</strong> 不是局部极小点。

> 校注　原页在 letting 和 approach 之间留空。上式中的插值参数是 λ，这里是让 λ 趋近于 1。

<a id="b24"></a>

凸函数有几个有用的性质。第一个性质是，凸函数的图像总在其切超平面上方。我们把它的证明留作[练习 33.3-1](clrs-33-3.md#b115)。讨论梯度下降法时，尖括号表示第 1219 页定义的内积，不再表示序列。

<a id="b25"></a>

> 引理 33.6

<a id="b26"></a>

对任意可微凸函数 <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ 和所有 <em>x</em>, <em>y</em> ∈ ℝ<sup><em>n</em></sup>，均有

$$
f(\mathbf{x})\le f(\mathbf{y})+\langle(\nabla f)(\mathbf{x}),\mathbf{x}-\mathbf{y}\rangle\text{。}
$$

▪

> 校注　底本在 f(x) 前多印了一个 ≤。结合上文的切平面说明及式 (33.30) 下方引用，本行从 f(x) ≤ f(y) 开始读。本页已据此改排。

<a id="b27"></a>

第二个性质是反复应用不等式 (33.18) 中的凸性定义得到的。[练习 33.3-2](clrs-33-3.md#b116) 要求你证明这一性质。

<a id="b28"></a>

> 引理 33.7

<a id="b29"></a>

对任意凸函数 <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ、任意整数 <em>T</em> ≥ 1 和所有 <strong>x</strong><sup><strong>(0)</strong></sup>，…，<strong>x</strong><sup><strong>(<em>T</em>–1)</strong></sup> ∈ ℝ<sup><em>n</em></sup>，均有

<a id="b30"></a>

$$
f\left(\frac{\mathbf x^{(0)}+\cdots+\mathbf x^{(T-1)}}{T}\right)\le\frac{f(\mathbf x^{(0)})+\cdots+f(\mathbf x^{(T-1)})}{T}.\tag{33.19}
$$

▪

<a id="b31"></a>

不等式 (33.19) 的左端是 <em>f</em> 在 GRADIENT-DESCENT 返回的向量 x-avg 处的值。

<a id="b32"></a>

现在开始分析 GRADIENT-DESCENT。它返回的结果可能并不恰好是全局最小点 <strong>x</strong><sup>\*</sup>。我们给定误差界 <em>ϵ</em>，希望选取 <em>T</em>，使得过程终止时满足 <em>f</em>(x-avg) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>ϵ</em>。<em>ϵ</em> 的值取决于迭代次数 <em>T</em> 和另外两个量。首先，考虑到从靠近全局最小点的位置出发有望获得更好的效果，<em>ϵ</em> 是下列量的函数

<a id="b33"></a>

$$
R = \Vert x^{(0)} - x^{*}\Vert ,\allowbreak \tag{33.20}
$$

<a id="b34"></a>

即 <strong>x</strong><sup><strong>(0)</strong></sup> 与 <strong>x</strong><sup>\*</sup> 之差的欧几里得范数（也就是两点间的距离，定义见第 1219 页）。误差界 <em>ϵ</em> 还取决于另一个量，记作 <em>L</em>，它是梯度大小 ∥(∇<em>f</em>)(<strong>x</strong>)∥ 的一个上界，即

<a id="b35"></a>

$$
\Vert (∇f)(x)\Vert  \le  L,\allowbreak \tag{33.21}
$$

<a id="b36"></a>

其中 <strong>x</strong> 遍历 GRADIENT-DESCENT 计算过梯度的所有点 <strong>x</strong><sup><strong>(0)</strong></sup>，…，<strong>x</strong><sup><strong>(<em>T</em>–1)</strong></sup>。当然，我们并不知道 <em>L</em> 和 <em>R</em> 的值，不过暂且假设已知。稍后我们会讨论如何去掉这些假设。下面的定理概括了对 GRADIENT-DESCENT 的分析结果。

<a id="b37"></a>

> 定理 33.8

<a id="b38"></a>

设 <strong>x</strong><sup>\*</sup> ∈ ℝ<sup><em>n</em></sup> 是凸函数 <em>f</em> 的最小点，且执行 GRADIENT-DESCENT(<em>f</em>, <strong>x</strong><sup><strong>(0)</strong></sup>, <em>γ</em>, <em>T</em>) 返回 x-avg，其中 γ = R/(L√T)，<em>R</em> 和 <em>L</em> 分别由式 (33.20) 和式 (33.21) 定义。令 ϵ = RL/√T。则有 <em>f</em>(x-avg) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>ϵ</em>。▪

<a id="b39"></a>

现在证明这一定理。我们不对每次迭代取得的进展给出绝对界，而是像[第 16.3 节](clrs-16-3.md)那样使用势函数。这里，在计算出 <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> 后定义势 Φ(<em>t</em>)，使得对 <em>t</em> = 0，…，<em>T</em> 均有 Φ(<em>t</em>) ≥ 0。将计算 <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> 的那次迭代所取得的摊还进展定义为

<a id="b40"></a>

$$
p(t) = f(x^{(t)}) - f(x^{*}) + \Phi (t + 1) - \Phi (t).\tag{33.22}
$$

<a id="b41"></a>

式 (33.22) 除了包含势的变化量 (Φ(<em>t</em> + 1) – Φ(<em>t</em>))，还减去了最小值 <em>f</em>(<strong>x</strong><sup>\*</sup>)，因为你最终关心的是 <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>) 这些值离 <em>f</em>(<strong>x</strong><sup>\*</sup>) 有多近。假设我们能证明，存在某个值 <em>B</em>，使得对 <em>t</em> = 0，…，<em>T</em> – 1 都有 <em>p</em>(<em>t</em>) ≤ <em>B</em>。那么用式 (33.22) 代入 <em>p</em>(<em>t</em>)，得到

<a id="b42"></a>

$$
f(x^{(t)}) - f(x^{*}) \le  B - \Phi (t + 1) + \Phi (t).\tag{33.23}
$$

<a id="b43"></a>

对不等式 (33.23) 从 <em>t</em> = 0 到 <em>T</em> – 1 求和，得到

<a id="b44"></a>

$$
\sum_{t=0}^{T-1}(f(\mathbf{x}^{(t)})-f(\mathbf{x}^*))\le\sum_{t=0}^{T-1}(B-\Phi(t+1)+\Phi(t)).
$$

<a id="b45"></a>

注意到右端是一个各项依次相消的级数，重新组合各项，得到

<a id="b46"></a>

$$
\left(\sum_{t=0}^{T-1}f(\mathbf{x}^{(t)})\right)-T\cdot f(\mathbf{x}^*)\le TB-\Phi(T)+\Phi(0).
$$

<a id="b47"></a>

两边同除以 <em>T</em>，并去掉正项 Φ(<em>T</em>)，得到

<a id="b48"></a>

$$
\frac{\sum_{t=0}^{T-1}f(\mathbf{x}^{(t)})}{T}-f(\mathbf{x}^*)\le B+\frac{\Phi(0)}{T},\tag{33.24}
$$

<a id="b49"></a>

于是有

<a id="b50"></a>

$$
\begin{aligned}f(\textbf{x-avg})-f(\mathbf{x}^*)&=f\left(\frac{\sum_{t=0}^{T-1}\mathbf{x}^{(t)}}{T}\right)-f(\mathbf{x}^*)&&\text{(由} \textbf{x-avg}\text{ 的定义)}\\&\le\frac{\sum_{t=0}^{T-1}f(\mathbf{x}^{(t)})}{T}-f(\mathbf{x}^*)&&\text{(由引理 33.7)}\\&\le B+\frac{\Phi(0)}{T}&&\text{(由不等式（33.24）)}.\end{aligned}\tag{33.25}
$$

<a id="b51"></a>

换句话说，如果能证明存在某个值 <em>B</em> 使得 <em>p</em>(<em>t</em>) ≤ <em>B</em>，并选取一个使 Φ(0) 不太大的势函数，那么不等式 (33.25) 就能告诉我们，经过 <em>T</em> 次迭代后，函数值 <em>f</em>(x-avg) 离函数值 <em>f</em>(<strong>x</strong><sup>\*</sup>) 有多近。也就是说，可以把误差界 <em>ϵ</em> 取为 <em>B</em> + Φ(0)/<em>T</em>。

<a id="b52"></a>

为了给摊还进展确定一个界，需要构造一个具体的势函数。定义势函数 Φ(<em>t</em>) 如下

<a id="b53"></a>

$$
\Phi(t)=\frac{\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2}{2\gamma},\tag{33.26}
$$

<a id="b54"></a>

也就是说，势函数与当前点到最小点 <strong>x</strong><sup>\*</sup> 的距离的平方成正比。有了这个势函数，下面的引理就给出了 GRADIENT-DESCENT 任一次迭代所取得的摊还进展的一个界。

<a id="b55"></a>

> 引理 33.9

<a id="b56"></a>

设 <strong>x</strong><sup>\*</sup> ∈ ℝ<sup><em>n</em></sup> 是凸函数 <em>f</em> 的最小点，考虑一次 GRADIENT-DESCENT(<em>f</em>, <strong>x</strong><sup><strong>(0)</strong></sup>, <em>γ</em>, <em>T</em>) 的执行。则对该过程计算出的每个点 <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>，均有

<a id="b57"></a>

$$
p(t)=f(\mathbf{x}^{(t)})-f(\mathbf{x}^*)+\Phi(t+1)-\Phi(t)\le \frac{\gamma L^2}{2}.
$$

<a id="b58"></a>

证明　首先给出势的变化量 Φ(<em>t</em> + 1) – Φ(<em>t</em>) 的界。利用式 (33.26) 中 Φ(<em>t</em>) 的定义，有

<a id="b59"></a>

$$
\Phi(t+1)-\Phi(t)=\frac{1}{2\gamma}\lVert \mathbf{x}^{(t+1)}-\mathbf{x}^*\rVert^2-\frac{1}{2\gamma}\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2.\tag{33.27}
$$

<a id="b60"></a>

由 GRADIENT-DESCENT 的第 4 行可知

<a id="b61"></a>

$$
x^{(t+1)} - x^{(t)} = -\gamma  \cdot  (∇f)(x^{(t)}),\allowbreak \tag{33.28}
$$

<a id="b62"></a>

因此，我们希望改写式 (33.27)，使其中出现 <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup> – <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> 这样的项。[练习 33.3-3](clrs-33-3.md#b117) 要求你证明，对任意两个向量 a，<strong>b</strong> ∈ ℝ<sup><em>n</em></sup>，均有

<a id="b63"></a>

$$
\Vert a + b\Vert ^{2} - \Vert a\Vert ^{2} = 2\langle b,\allowbreak  a\rangle  + \Vert b\Vert ^{2}.\tag{33.29}
$$

<a id="b64"></a>

令 a = <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> – <strong>x</strong><sup>\*</sup>，<strong>b</strong> = <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup> – <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>，就可以将式 (33.27) 的右端写成

$$
\begin{aligned}&\frac{1}{2\gamma}\left(\lVert\mathbf{a}+\mathbf{b}\rVert^2-\lVert\mathbf{a}\rVert^2\right)\,.\end{aligned}
$$

于是势的变化量可以表示为

<a id="b65"></a>

$$
\begin{aligned}&\Phi(t+1)-\Phi(t)\\&\quad=\frac{1}{2\gamma}\lVert \mathbf{x}^{(t+1)}-\mathbf{x}^*\rVert^2-\frac{1}{2\gamma}\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2&& \text{(由式（33.27）)}\\&\quad=\frac{1}{2\gamma}\left(2\langle \mathbf{x}^{(t+1)}-\mathbf{x}^{(t)},\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\lVert \mathbf{x}^{(t+1)}-\mathbf{x}^{(t)}\rVert^2\right)&& \text{(由式（33.29）)}\\&\quad=\frac{1}{2\gamma}\left(2\langle-\gamma\cdot (\nabla f)(\mathbf{x}^{(t)}),\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\lVert-\gamma\cdot (\nabla f)(\mathbf{x}^{(t)})\rVert^2\right)\\&\qquad \text{(由式（33.28）)}\\&\quad=-\langle (\nabla f)(\mathbf{x}^{(t)}),\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2\\&\qquad\text{(由第 1219 页式（D.3）)}\\&\quad\le-(f(\mathbf{x}^{(t)})-f(\mathbf{x}^*))+\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2&& \text{(由引理 33.6)},\end{aligned}\tag{33.30}
$$

<a id="b66"></a>

于是有

<a id="b67"></a>

<math displaystyle="true"><mi>Φ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo>+</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>−</mo><mi>Φ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mo>−</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>𝐱</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>𝐱</mi><mo lspace="0" rspace="0">∗</mo></msup><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><mfrac><mi>γ</mi><mn>2</mn></mfrac><msup><mrow><mo stretchy="false" lspace="0" rspace="0">‖</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><mo lspace="0" rspace="0">∇</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>𝐱</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">‖</mo></mrow><mn>2</mn></msup></math>(33.31)

<a id="b68"></a>

现在可以进一步给出 <em>p</em>(<em>t</em>) 的界。根据不等式 (33.31) 中势的变化量的界，并利用 <em>L</em> 的定义（不等式 (33.21)），有

<a id="b69"></a>

$$
\begin{aligned}p(t)&= f(\mathbf{x}^{(t)})-f(\mathbf{x}^*)+\Phi(t+1)-\Phi(t)&& \text{(由式（33.22）)}\\&\le f(\mathbf{x}^{(t)})-f(\mathbf{x}^*)-(f(\mathbf{x}^{(t)})-f(\mathbf{x}^*))+\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2\\&\qquad \text{(由不等式（33.31）)}\\&=\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2\\&\le \frac{\gamma L^2}{2}&& \text{(由不等式（33.21）)}.\end{aligned}
$$

▪

<a id="b70"></a>

下面定理中的结果

> 校注　此处仅剩一个残句，原页和下一段之间没有更多文字。可直接接着读对定理 33.8 的证明。

<a id="b71"></a>

给出了单步摊还进展的界之后，我们现在来分析整个 GRADIENT-DESCENT 过程，完成[定理 33.8](clrs-33-3.md#b37) 的证明。

<a id="b72"></a>

[定理 33.8](clrs-33-3.md#b37) 的证明　由不等式 (33.25) 可知，若 <em>B</em> 是 <em>p</em>(<em>t</em>) 的一个上界，则还有界 <em>f</em>(x-avg) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>B</em> + Φ(0)/<em>T</em>。由式 (33.20) 和式 (33.26) 可得 Φ(0) = <em>R</em><sup>2</sup>/(2<em>γ</em>)。[引理 33.9](clrs-33-3.md#b55) 给出了上界 <em>B</em> = <em>γL</em><sup>2</sup>/2，于是有

<a id="b73"></a>

$$
\begin{aligned}f(\textbf{x-avg})-f(\mathbf{x}^*)&\le B+\frac{\Phi(0)}{T}&& \text{(由不等式（33.25）)}\\&=\frac{\gamma L^2}{2}+\frac{R^2}{2\gamma T}.\end{aligned}
$$

<a id="b74"></a>

在[定理 33.8](clrs-33-3.md#b37) 的陈述中选取 γ = R/(L√T)，使两项达到平衡，得到

<a id="b75"></a>

$$
\begin{aligned}\frac{\gamma L^2}{2}+\frac{R^2}{2\gamma T}&=\frac{R}{L\sqrt T}\cdot\frac{L^2}{2}+\frac{R^2}{2T}\cdot\frac{L\sqrt T}{R}\\&=\frac{RL}{2\sqrt T}+\frac{RL}{2\sqrt T}\\&=\frac{RL}{\sqrt T}.\end{aligned}
$$

<a id="b76"></a>

由于在定理的陈述中选取了 ϵ = RL/√T，证明完毕。▪

<a id="b77"></a>

继续假设我们知道 <em>R</em>（来自式 (33.20)）和 <em>L</em>（来自不等式 (33.21)），可以换个角度来看这个分析。可以先设定一个目标精度 <em>ϵ</em>，再计算所需的迭代次数。也就是说，可以由 ϵ = RL/√T 解出 <em>T</em>，得到 <em>T</em> = <em>R</em><sup>2</sup><em>L</em><sup>2</sup>/<em>ϵ</em><sup>2</sup>。因此，迭代次数取决于 <em>R</em> 和 <em>L</em> 的平方，最重要的是还取决于 1/<em>ϵ</em><sup>2</sup>。（不等式 (33.21) 中 <em>L</em> 的定义依赖于 <em>T</em>，但我们可能知道 <em>L</em> 的一个不依赖于 <em>T</em> 的具体取值的上界。）因此，如果想把误差界减半，就需要把迭代次数增加到原来的 4 倍。

<a id="b78"></a>

实际上，我们很可能并不知道 <em>R</em> 和 <em>L</em>，因为要知道 <em>R</em>，就得知道 <strong>x</strong><sup>\*</sup>（由于 <em>R</em> = ∥<strong>x</strong><sup><strong>(0)</strong></sup> – <strong>x</strong><sup>\*</sup>∥），而且可能也没有能用来确定 <em>L</em> 的显式梯度上界。不过，可以把对梯度下降法的分析理解为证明了存在某个步长，使过程能朝最小点推进。于是可以计算出一个步长，使 <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>) – <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>) 足够大。事实上，在实践中不固定步长乘数反倒可能有益，因为你可以自由选取任何能使 <em>f</em> 的值充分减小的步长 <em>s</em>。要寻找能使函数值大幅下降的步长，可以采用一种类似于二分查找的方法，通常称为线搜索。给定函数 <em>f</em> 和步长 <em>s</em>，定义函数 <em>g</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, <em>s</em>) = <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>) – <em>s</em>(∇<em>f</em>)(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>)。先取一个满足 <em>g</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, <em>s</em>) ≤ <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>) 的较小步长 <em>s</em>，再反复将 <em>s</em> 加倍，直到 <em>g</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, 2<em>s</em>) ≥ <em>g</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, <em>s</em>)，然后在区间 \[<em>s</em>, 2<em>s</em>\] 内进行二分查找。这个过程可以找出能使目标函数值显著下降的步长。 不过，在另一些情况下，你可能知道 <em>R</em> 和 <em>L</em> 的良好上界，通常可以从问题特有的信息中获得这些上界，这或许就够了。

<a id="b79"></a>

第 2～4 行的 <strong>for</strong> 循环每次迭代中，计算量最大的步骤是计算梯度。求出梯度及计算其值的复杂度因具体应用而异，差别可能很大。稍后我们将讨论几个应用。

<a id="b80"></a>

### 有约束梯度下降法

<a id="b81"></a>

可以对梯度下降法加以改动，用它来求解带约束的最小化问题，即在附加约束 <strong>x</strong> ∈ <em>K</em> 下最小化闭凸函数 <em>f</em>(<strong>x</strong>)，其中 <em>K</em> 是闭凸体。若对所有 <strong>x</strong>，<strong>y</strong> ∈ <em>K</em> 和所有 0 ≤ <em>λ</em> ≤ 1，凸组合都满足 <em>λ</em><strong>x</strong> +(1–<em>λ</em>)<strong>y</strong> ∈ <em>K</em>，就称几何体 <em>K</em> ⊆ ℝ<sup><em>n</em></sup> 是凸的。闭凸体包含自身的极限点。略显意外的是，把问题限制为带约束的情形，并不会显著增加梯度下降法的迭代次数。思路是照常运行同一个算法，只在每次迭代时检查当前点 <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> 是否仍位于凸体 <em>K</em> 中。如果已经离开，就移到 <em>K</em> 中距离它最近的点。这种移到最近点的操作称为投影。形式上，<em>n</em> 维空间中点 <strong>x</strong> 在凸体 <em>K</em> 上的投影 ∏<sub><em>K</em></sub>(<strong>x</strong>) 定义为满足 ∥<strong>x</strong> – <strong>y</strong>∥ = min {∥<strong>x</strong> – <strong>z</strong>∥ : <em>z</em> ∈ <em>K</em>} 的点 <strong>y</strong> ∈ <em>K</em>。若 <strong>x</strong> ∈ <em>K</em>，则 ∏<sub><em>K</em></sub>(<strong>x</strong>) = <strong>x</strong>。

<a id="b82"></a>

只需这一处改动就得到过程 GRADIENT-DESCENT-CONSTRAINED，其中用两行代码替换了 GRADIENT-DESCENT 的第 4 行。该过程假设 <strong>x</strong><sup><strong>(0)</strong></sup> ∈ <em>K</em>。GRADIENT-DESCENT-CONSTRAINED 的第 4 行沿负梯度方向移动，第 5 行再投影回 <em>K</em>。下面的引理有助于说明，当 <strong>x</strong><sup>\*</sup> ∈ <em>K</em> 时，若第 5 行的投影步骤从 <em>K</em> 外的一点移到 <em>K</em> 中的一点，就不会使该点离 <strong>x</strong><sup>\*</sup> 更远。

<a id="b83"></a>

```
GRADIENT-DESCENT-CONSTRAINED(f, x^{(0)}, γ, T, K)
1  sum = 0   // n 维向量，初始时各分量均为 0
2  for t = 0 to T – 1
3      sum = sum + x^{(t)}   // 将 n 个维度的分量分别累加到 sum 中
4      x′^{(t+1)} = x^{(t)} – γ · (∇f)(x^{(t)})   // (∇f)(x^{(t)}) 和 x′^{(t+1)} 都是 n 维向量
5      x^{(t+1)} = ∏_{K}(x^{(t+1)})   // 投影到 K 上
6  x-avg = sum/T   // 将 n 个维度的分量分别除以 T
7  return x-avg
```

<a id="b84"></a>

> 引理 33.10

<a id="b85"></a>

考虑凸体 <em>K</em> ⊆ ℝ<sup><em>n</em></sup> 以及点 a ∈ <em>K</em> 和 <strong>b</strong>′ ∈ ℝ<sup><em>n</em></sup>。令 <strong>b</strong> = ∏<sub><em>K</em></sub>(<strong>b</strong>′)。则 ∥<strong>b</strong> – a∥<sup>2</sup> ≤ ∥<strong>b</strong>′ – a∥<sup>2</sup>。

<a id="b86"></a>

证明　若 <strong>b</strong>′ ∈ <em>K</em>，则 <strong>b</strong> = <strong>b</strong>′，结论成立。否则，<strong>b</strong>′ ≠ <strong>b</strong>。如[图 33.6](clrs-33-3.md#b87) 所示，可以把连接 <strong>b</strong> 和 <strong>b</strong>′ 的线段延长为直线 ℓ。设 <strong>c</strong> 是 a 在 ℓ 上的投影。点 <strong>c</strong> 可能在 <em>K</em> 中，也可能不在。如果 a 位于 <em>K</em> 的边界上，<strong>c</strong> 还可能与 <strong>b</strong> 重合。若 <strong>c</strong> 与 <strong>b</strong> 重合（图 (c)），则 abb′ 是直角三角形，因而 ∥<strong>b</strong> – a∥<sup>2</sup> ≤ ∥<strong>b</strong>′ – a∥<sup>2</sup>。若 <strong>c</strong> 与 <strong>b</strong> 不重合（图 (a) 和 (b)），则由凸性可知，∠abb′ 必为钝角。由于 ∠abb′ 是钝角，故在直线 ℓ 上，<strong>b</strong> 位于 <strong>c</strong> 和 <strong>b</strong>′ 之间。此外，由于 <strong>c</strong> 是 a 在直线 ℓ 上的投影，acb 和 acb′ 必为直角三角形。根据勾股定理，有 ∥b′ – a∥<sup>2</sup> = ∥a – <strong>c</strong>∥<sup>2</sup>+∥<strong>c</strong> – <strong>b</strong>′∥<sup>2</sup> 和 ∥<strong>b</strong> – a∥<sup>2</sup> = ∥a – <strong>c</strong>∥<sup>2</sup>+∥<strong>c</strong> – <strong>b</strong>∥<sup>2</sup>。两式相减，得 ∥<strong>b</strong>′ – a∥<sup>2</sup> – ∥<strong>b</strong> – a∥<sup>2</sup> = ∥<strong>c</strong> – <strong>b</strong>′∥<sup>2</sup> – ∥<strong>c</strong> – <strong>b</strong>∥<sup>2</sup>。由于 <strong>b</strong> 位于 <strong>c</strong> 和 <strong>b</strong>′ 之间，必有 ∥<strong>c</strong> – <strong>b</strong>′∥<sup>2</sup> ≥ ∥<strong>c</strong> – <strong>b</strong>∥<sup>2</sup>，因而 ∥<strong>b</strong>′ – a∥<sup>2</sup> – ∥<strong>b</strong> – a∥<sup>2</sup> ≥ 0。引理得证。

<a id="b87"></a>

![Figure 33.6 Projecting a point b′ outside the convex body K to the closest point b = ∏K…](../../assets/credC4/fig-33-6.svg)

<a id="b88"></a>

<strong>[图 33.6](clrs-33-3.md#b87)</strong> 将凸体 <em>K</em> 外的一点 <strong>b</strong>′ 投影到 <em>K</em> 中离它最近的点 <strong>b</strong> = ∏<sub><em>K</em></sub>(<strong>b</strong>′)。直线 ℓ 经过 <strong>b</strong> 和 <strong>b</strong>′，点 <strong>c</strong> 是 a 在 ℓ 上的投影。(a) <strong>c</strong> 在 <em>K</em> 中的情形。(b) <strong>c</strong> 不在 <em>K</em> 中的情形。(c) a 在 <em>K</em> 的边界上，且 <strong>c</strong> 与 <strong>b</strong> 重合的情形。▪

<a id="b89"></a>

现在可以重复无约束情形的整个证明，得到相同的界。在[引理 33.10](clrs-33-3.md#b84) 中取 a = <strong>x</strong><sup>\*</sup>、<strong>b</strong> = <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup> 和 <strong>b</strong>′ = <strong>x</strong><strong>′</strong><sup><strong>(<em>t</em>+1)</strong></sup>，便知 ∥<strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup> – <strong>x</strong><sup>\*</sup>∥<sup>2</sup> ≤ ∥<strong>x</strong><strong>′</strong><sup><strong>(<em>t</em>+1)</strong></sup> – <strong>x</strong><sup>\*</sup>∥<sup>2</sup>。因此，我们可以推导出与不等式 (33.31) 相同的上界。仍按式 (33.26) 定义 Φ(<em>t</em>)，但要注意，这里在 GRADIENT-DESCENT-CONSTRAINED 第 5 行计算的 <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup> 与不等式 (33.31) 中的含义不同。于是有

<a id="b90"></a>

$$
\begin{aligned}&\Phi(t+1)-\Phi(t)\\&\quad=\frac{1}{2\gamma}\lVert \mathbf{x}^{(t+1)}-\mathbf{x}^*\rVert^2-\frac{1}{2\gamma}\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2&& \text{(由式（33.27）)}\\&\quad\le \frac{1}{2\gamma}\lVert \mathbf{x}^{\prime(t+1)}-\mathbf{x}^*\rVert^2-\frac{1}{2\gamma}\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2&& \text{(由引理 33.10)}\\&\quad=\frac{1}{2\gamma}\left(2\langle \mathbf{x}^{\prime(t+1)}-\mathbf{x}^{(t)},\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\lVert \mathbf{x}^{\prime(t+1)}-\mathbf{x}^{(t)}\rVert^2\right)\\&\qquad \text{(由式（33.29）)}\\&\quad=\frac{1}{2\gamma}\left(2\langle-\gamma\cdot (\nabla f)(\mathbf{x}^{(t)}),\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\lVert-\gamma\cdot (\nabla f)(\mathbf{x}^{(t)})\rVert^2\right)\\&\qquad\text{(由 GRADIENT-DESCENT-CONSTRAINED 第 4 行)}\\&\quad=-\langle (\nabla f)(\mathbf{x}^{(t)}),\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2.\end{aligned}
$$

> 校注　用式（33.29）展开时，括号内的最后一项应为 ‖x′⁽ᵗ⁺¹⁾ − x⁽ᵗ⁾‖²，即投影前这一步的位移的平方范数。原式把这里的 x⁽ᵗ⁾ 印成了 x\*。本页已据此改排。

<a id="b91"></a>

有了与式 (33.30) 相同的势函数变化量上界，[引理 33.9](clrs-33-3.md#b55) 的整个证明便可照原样进行。因此可以断定，过程 GRADIENT-DESCENT-CONSTRAINED 与 GRADIENT-DESCENT 的渐近复杂度相同。下面的定理概括了这一结果。

<a id="b92"></a>

> 定理 33.11

<a id="b93"></a>

设 <em>K</em> ⊆ ℝ<sup><em>n</em></sup> 为凸体，<strong>x</strong><sup>\*</sup> ∈ ℝ<sup><em>n</em></sup> 为凸函数 <em>f</em> 在 <em>K</em> 上的最小点，且 γ = R/(L√T)，其中 <em>R</em> 和 <em>L</em> 分别由式 (33.20) 和式 (33.21) 定义。假设执行 GRADIENT-DESCENT-CONSTRAINED(<em>f</em>, <strong>x</strong><sup><strong>(0)</strong></sup>, <em>γ</em>, <em>T</em>, <em>K</em>) 返回向量 x-avg。令 ϵ = RL/√T。则有 <em>f</em>(x-avg) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>ϵ</em>。▪

<a id="b94"></a>

### 梯度下降法的应用

<a id="b95"></a>

梯度下降法在求函数最小值方面有许多应用，在优化和机器学习中也有广泛的用途。这里先简要介绍如何用它求解线性方程组，再讨论它在机器学习中的一个应用，即利用线性回归进行预测。

<a id="b96"></a>

在[第 28 章](clrs-28.md)中，我们学习了如何用高斯消元法求解线性方程组 <em>A</em><strong>x</strong> = <strong>b</strong>，从而算出 <strong>x</strong> = <em>A</em><sup>−1</sup><strong>b</strong>。若 <em>A</em> 是一个 <em>n</em> × <em>n</em> 矩阵，<strong>b</strong> 是一个长度为 <em>n</em> 的向量，则高斯消元法的运行时间为 Θ(<em>n</em><sup>3</sup>)。对于大型矩阵，这一代价可能高得令人难以承受。不过，如果可以接受近似解，就可以采用梯度下降法。

<a id="b97"></a>

首先来看看如何利用梯度下降法，绕个弯子求出标量方程 <em>ax</em> = <em>b</em> 中的 <em>x</em>，其中 <em>a</em>, <em>x</em>, <em>b</em> ∈ ℝ。这种方法的效率确实不高。该方程等价于 <em>ax</em> – <em>b</em> = 0。如果 <em>ax</em> – <em>b</em> 是某个凸函数 <em>f</em>(<em>x</em>) 的导数，那么对于使 <em>f</em>(<em>x</em>) 取最小值的 <em>x</em>，就有 <em>ax</em> – <em>b</em> = 0。给定 <em>f</em>(<em>x</em>)，便可用梯度下降法确定这个最小点。当然，<em>f</em>(<em>x</em>) 就是 <em>ax</em> – <em>b</em> 的积分，即 f(x) = ½ax<sup>2</sup> − bx。当 <em>a</em> ≥ 0 时，这个函数是凸函数。因此，在 <em>a</em> ≥ 0 的情况下求解 <em>ax</em> = <em>b</em> 的一种方法，就是用梯度下降法求 ½ax<sup>2</sup> − bx 的最小点。

<a id="b98"></a>

现在把这个想法推广到更高维的情形，在这种情况下，使用梯度下降法实际上有可能得到更快的算法。一个类似的 <em>n</em> 维函数为 f(x) = ½x<sup>T</sup>Ax − b<sup>T</sup>x，其中 <em>A</em> 是 <em>n</em> × <em>n</em> 矩阵。<em>f</em> 关于 <strong>x</strong> 的梯度是函数 <em>A</em><strong>x</strong> – <strong>b</strong>。为了找出使 <em>f</em> 最小的 <strong>x</strong> 值，令 <em>f</em> 的梯度为 0，解出 <strong>x</strong>。由 <em>A</em><strong>x</strong> – <strong>b</strong> = 0 解出 <strong>x</strong>，得到 <strong>x</strong> = <em>A</em><sup>−1</sup><strong>b</strong>。因此，最小化 <em>f</em>(<strong>x</strong>) 等价于求解 <em>A</em><strong>x</strong> = <strong>b</strong>。如果 <em>f</em>(<strong>x</strong>) 是凸函数，就可以用梯度下降法近似计算这个最小值。

<a id="b99"></a>

一维函数的二阶导数为正时，该函数是凸函数。对于多维函数，相应的定义是，当函数的海森矩阵为半正定矩阵（定义见第 1222 页）时，该函数是凸函数。函数 <em>f</em>(<strong>x</strong>) 的海森矩阵 (∇<sup>2</sup><em>f</em>)(<strong>x</strong>) 是这样一个矩阵，其中第 (<em>i</em>, <em>j</em>) 项为 <em>f</em> 对 <em>i</em> 和 <em>j</em> 的二阶偏导数，即

<a id="b100"></a>

$$
(\nabla^2 f)(\mathbf{x})=\begin{bmatrix}\dfrac{\partial^2 f}{\partial x_1\partial x_1}&\dfrac{\partial^2 f}{\partial x_1\partial x_2}&\cdots&\dfrac{\partial^2 f}{\partial x_1\partial x_n}\\[5pt]\dfrac{\partial^2 f}{\partial x_2\partial x_1}&\dfrac{\partial^2 f}{\partial x_2\partial x_2}&\cdots&\dfrac{\partial^2 f}{\partial x_2\partial x_n}\\ \vdots&\vdots&\ddots&\vdots\\[4pt]\dfrac{\partial^2 f}{\partial x_n\partial x_1}&\dfrac{\partial^2 f}{\partial x_n\partial x_2}&\cdots&\dfrac{\partial^2 f}{\partial x_n\partial x_n}\end{bmatrix}.
$$

<a id="b101"></a>

与一维情形类似，<em>f</em> 的海森矩阵就是 <em>A</em>。因此，若 <em>A</em> 为半正定矩阵，就可以用梯度下降法找到一个点 <strong>x</strong>，使得 <em>A</em><strong>x</strong> ≈ <strong>b</strong>。若 <em>R</em> 和 <em>L</em> 不太大，这种方法比高斯消元法更快。

<a id="b102"></a>

### 机器学习中的梯度下降法

<a id="b103"></a>

作为利用监督学习做预测的一个具体例子，假设你想预测一位患者是否会患上心脏病。对于 <em>m</em> 位患者中的每一位，你都掌握 <em>n</em> 个不同的属性。例如，可以有 <em>n</em> = 4，这 4 项数据分别是年龄、身高、血压以及近亲中患有心脏病的人数。将患者 <em>i</em> 的数据表示为向量 <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> ∈ ℝ<sup><em>n</em></sup>，其中 x<sub>j</sub><sup>(i)</sup> 表示向量 <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> 的第 <em>j</em> 个分量。患者 <em>i</em> 的标签用标量 <em>y</em><sup>(<em>i</em>)</sup> ∈ ℝ 表示，反映该患者心脏病的严重程度。假设应当能刻画 <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> 的各个取值与 <em>y</em><sup>(<em>i</em>)</sup> 之间的关系。在这个例子中，建模时假定这种关系是线性的，因此目标是计算 <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> 的各个取值与 <em>y</em><sup>(<em>i</em>)</sup> 之间“最好”的线性关系，即一个线性函数 <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ，使得对每位患者 <em>i</em> 都有 <em>f</em>(<strong>x</strong><sup><strong>(<em>i</em>)</strong></sup>) ≈ <em>y</em><sup>(<em>i</em>)</sup>。当然，这样的函数可能并不存在，但你希望找到一个尽可能接近这一要求的函数。可以用权重向量 <strong>w</strong> = (<em>w</em><sub>0</sub>, <em>w</em><sub>1</sub>, …, <em>w</em><sub><em>n</em></sub>) 定义线性函数 <em>f</em>，使得

<a id="b104"></a>

$$
f(\mathbf{x})=w_0+\sum_{j=1}^n w_jx_j.\tag{33.32}
$$

<a id="b105"></a>

评估机器学习模型时，需要衡量每个值 <em>f</em>(<strong>x</strong><sup><strong>(<em>i</em>)</strong></sup>) 与对应标签 <em>y</em><sup>(<em>i</em>)</sup> 的接近程度。在本例中，把与患者 <em>i</em> 对应的误差 <em>e</em><sup>(<em>i</em>)</sup> ∈ ℝ 定义为 <em>e</em><sup>(<em>i</em>)</sup> = <em>f</em>(<strong>x</strong><sup><strong>(<em>i</em>)</strong></sup>) – <em>y</em><sup>(<em>i</em>)</sup>。我们选择的目标函数是要使之最小的误差平方和，即

<a id="b106"></a>

$$
\begin{aligned}\sum_{i=1}^m(e^{(i)})^2&=\sum_{i=1}^m(f(\mathbf{x}^{(i)})-y^{(i)})^2\\&=\sum_{i=1}^m\left(w_0+\sum_{j=1}^n w_jx_j^{(i)}-y^{(i)}\right)^2.\end{aligned}\tag{33.33}
$$

<a id="b107"></a>

目标函数通常称为损失函数。式 (33.33) 给出的最小二乘误差只是众多可能的损失函数中的一个例子。于是，目标便是在给定 <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> 和 <em>y</em><sup>(<em>i</em>)</sup> 的值的情况下，计算使式 (33.33) 中的损失函数达到最小值的权重 <em>w</em><sub>0</sub>, <em>w</em><sub>1</sub>，…，<em>w</em><sub><em>n</em></sub>。这里的变量是权重 <em>w</em><sub>0</sub>, <em>w</em><sub>1</sub>，…，<em>w</em><sub><em>n</em></sub>，<strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> 和 <em>y</em><sup>(<em>i</em>)</sup> 的值则是给定的。

<a id="b108"></a>

这一特定目标有时称为最小二乘拟合，而寻找一个线性函数来拟合数据、使最小二乘误差达到最小值的问题称为线性回归。[第 28.3 节](clrs-28-3.md)也讨论了如何求最小二乘拟合。

<a id="b109"></a>

当函数 <em>f</em> 为线性函数时，式 (33.33) 定义的损失函数是凸函数，因为它是若干线性函数的平方和，而各个平方项本身就是凸函数。因此，可以应用梯度下降法计算一组权重，使最小二乘误差近似达到最小值。学习的具体目标是能够对新数据做出预测。直观地说，如果特征都用相同的单位表示，且取值范围相同（或许经过了归一化），那么权重往往有很自然的解释，因为数据中越能准确预测标签的特征，其对应的权重就越大。例如，可以预期，经过归一化后，患心脏病的亲属人数所对应的权重会大于身高所对应的权重。

<a id="b110"></a>

算得的权重构成了数据的一个模型。有了模型，就可以做出预测，即给定新数据后可以预测其标签。在本例中，对于一名未出现在原始训练数据集中的新患者 <strong>x</strong>′，你仍然希望能预测这名患者患心脏病的可能性。为此，只需代入梯度下降法算出的权重，计算标签 <em>f</em>(<strong>x</strong>′) 即可。

<a id="b111"></a>

对于这个线性回归问题，目标是使式 (33.33) 中的表达式最小化。该表达式关于 <em>n</em>+1 个权重 <em>w</em><sub><em>j</em></sub> 中的每一个都是二次函数。因此，梯度的第 <em>j</em> 个分量是 <em>w</em><sub><em>j</em></sub> 的线性函数。[练习 33.3-5](clrs-33-3.md#b119) 要求你显式求出梯度，并说明可在 <em>O</em>(<em>nm</em>) 时间内算出梯度，这一时间与输入规模成线性关系。与[第 28 章](clrs-28.md)中需要对矩阵求逆的精确求解式 (33.33) 的方法相比，梯度下降法通常要快得多。

<a id="b112"></a>

[第 33.1 节](clrs-33-1.md)简要讨论了正则化，其思想是对复杂的假设施加惩罚，以免过拟合训练数据。正则化通常在目标函数中添加一项，也可以通过增加约束来实现。在本例中，一种正则化方法是显式限制权重向量的范数，即对某个界 <em>B</em> &gt; 0 增加约束 ∥<strong>w</strong>∥ ≤ <em>B</em>。（再次提醒，本应用中的变量是向量 <strong>w</strong> 的各个分量。）添加这一约束可以控制模型的复杂度，因为此时绝对值较大的 <em>w</em><sub><em>j</em></sub> 的个数受到了限制。

<a id="b113"></a>

对任何问题运行 GRADIENT-DESCENT-CONSTRAINED，都需要实现投影步骤，还要计算 <em>R</em> 和 <em>L</em> 的界。本节最后介绍在约束 ∥<strong>w</strong>∥ ≤ <em>B</em> 下用梯度下降法时如何进行这些计算。先考虑第 5 行的投影步骤。假设第 4 行更新后得到向量 <strong>w</strong>′。要实现投影，就计算 ∏<sub><em>k</em></sub>(<strong>w</strong>′)，其中 <em>K</em> 由 ∥<strong>w</strong>∥ ≤ <em>B</em> 定义。这里的投影只需缩放 <strong>w</strong>′ 就能完成，因为我们知道，<em>K</em> 中距离 <strong>w</strong>′ 最近的点必定是沿该向量方向且范数恰好为 <em>B</em> 的点。要使 <strong>w</strong>′ 落在 <em>K</em> 的边界上，所需的缩放因子 <em>z</em> 是方程 <em>z</em> ∥<strong>w</strong>′∥ = <em>B</em> 的解，解得 <em>z</em> = <em>B</em>/∥<strong>w</strong>′∥。因此，第 5 行可通过计算 <strong>w</strong> = <strong>w</strong>′<em>B</em>/∥<strong>w</strong>′∥ 来实现。由于始终有 ∥<strong>w</strong>∥ ≤ <em>B</em>，[练习 33.3-6](clrs-33-3.md#b120) 要求你证明，梯度大小的上界 <em>L</em> 为 <em>O</em>(<em>B</em>)。我们还可以按以下方式求得 <em>R</em> 的界。由约束 ∥<strong>w</strong>∥ ≤ <em>B</em> 可知，∥<strong>w</strong><sup><strong>(0)</strong></sup>∥ ≤ <em>B</em> 且 ∥<strong>w</strong><sup>\*</sup>∥ ≤ <em>B</em>，因此 ∥<strong>w</strong><sup><strong>(0)</strong></sup> – <strong>w</strong><sup>\*</sup>∥ ≤ 2<em>B</em>。利用式 (33.20) 中 <em>R</em> 的定义，可得 <em>R</em> = <em>O</em>(<em>B</em>)。于是，[定理 33.11](clrs-33-3.md#b92) 中迭代 <em>T</em> 次后解的精度界 RL/√T 变为 O(B)L/√T = O(B<sup>2</sup>/√T)。

<a id="b114"></a>

### 练习

<a id="b115"></a>

<strong>33.3-1</strong> 从式 (33.18) 给出的凸函数定义出发，证明[引理 33.6](clrs-33-3.md#b25)。（提示：可以先证明 <em>n</em> = 1 时的结论。对一般的 <em>n</em>，证明方法类似。）

<a id="b116"></a>

<strong>33.3-2</strong> 证明[引理 33.7](clrs-33-3.md#b28)。

<a id="b117"></a>

<strong>33.3-3</strong> 证明式 (33.29)。（提示：在 <em>n</em> = 1 维的情形下，证明很直接。一般的 <em>n</em> 维情形可用类似的思路证明。）

<a id="b118"></a>

<strong>33.3-4</strong> 证明式 (33.32) 中的函数 <em>f</em> 是关于变量 <em>w</em><sub>0</sub>, <em>w</em><sub>1</sub>，…，<em>w</em><sub><em>n</em></sub> 的凸函数。

<a id="b119"></a>

<strong>33.3-5</strong> 求表达式 (33.33) 的梯度，并说明如何在 <em>O</em>(<em>nm</em>) 时间内算出这个梯度的值。

<a id="b120"></a>

<strong>33.3-6</strong> 考虑式 (33.32) 定义的函数 <em>f</em>。与讨论正则化时一样，假设有界 ∥<strong>w</strong>∥ ≤ <em>B</em>。证明在这种情况下 <em>L</em> = <em>O</em>(<em>B</em>)。

<a id="b121"></a>

<strong>33.3-7</strong> 第 1009 页的式 (33.2) 给出了一个函数，将它最小化就能得到 <em>k</em> 均值问题的一个最优解。说明如何用梯度下降法求解 <em>k</em> 均值问题。
