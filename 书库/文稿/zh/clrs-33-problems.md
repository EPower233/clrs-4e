# 思考题

原版第 1338–1340 页 · [English](../en/clrs-33-problems.md) · [目录](../目录.md)

<a id="b0"></a>

33-1 牛顿法

<a id="b1"></a>

梯度下降法通过迭代逐步逼近函数的目标值（最小值）。另一种思路相近的算法称为牛顿法，这是一种求函数的根的迭代算法。这里考察的牛顿法给定函数 <em>f</em> : ℝ → ℝ，求一个值 <em>x</em><sup>\*</sup>，使 <em>f</em>(<em>x</em><sup>\*</sup> ) = 0。算法依次经过一系列点 <em>x</em><sup>(0)</sup>, <em>x</em><sup>(1)</sup>，…。若算法当前位于点 <em>x</em><sup>(<em>t</em>)</sup>，那么为了求出点 <em>x</em><sup>(<em>t</em>+1)</sup>，它先写出曲线在 <em>x</em> = <em>x</em><sup>(<em>t</em>)</sup> 处的切线方程

<a id="b2"></a>

<em>y</em> = <em>f</em>′(<em>x</em><sup>(<em>t</em>)</sup>)(<em>x</em> – <em>x</em><sup>(<em>t</em>)</sup>) + <em>f</em>(<em>x</em><sup>(<em>t</em>)</sup>).

<a id="b3"></a>

然后取这条直线在 <em>x</em> 轴上的截距作为下一点 <em>x</em><sup>(<em>t</em>+1)</sup>。

<a id="b4"></a>

a. 证明上述算法可以用如下更新规则概括。

<a id="b5"></a>

$$
x^{(t+1)}=x^{(t)}-\frac{f(x^{(t)})}{f'(x^{(t)})}.
$$

<a id="b6"></a>

我们将讨论范围限于某个定义域 <em>I</em>，并假设对所有 <em>x</em> ∈ <em>I</em> 都有 <em>f</em>′(<em>x</em>) ≠ 0，且 <em>f</em>″(<em>x</em>) 连续。还假设初始点 <em>x</em><sup>(0)</sup> 离 <em>x</em><sup>\*</sup> 足够近。这里的“足够近”是指只需要用到 <em>f</em>(<em>x</em><sup>\*</sup>) 在 <em>x</em><sup>(0)</sup> 处的泰勒展开式的前两项，即

<a id="b7"></a>

<math displaystyle="true"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mo lspace="0" rspace="0">∗</mo></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><mi>f</mi><mo lspace="0" rspace="0">′</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mo lspace="0" rspace="0">∗</mo></msup><mo>−</mo><msup><mi>x</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>f</mi><mo lspace="0" rspace="0">″</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>γ</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><msup><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mo lspace="0" rspace="0">∗</mo></msup><mo>−</mo><msup><mi>x</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mn>2</mn></msup><mo>,</mo></math>(33.34)

<a id="b8"></a>

其中，<em>γ</em><sup>(0)</sup> 是介于 <em>x</em><sup>(0)</sup> 和 <em>x</em><sup>\*</sup> 之间的某个值。如果式 (33.34) 中的近似对 <em>x</em><sup>(0)</sup> 成立，那么对离 <em>x</em><sup>\*</sup> 更近的任意点也成立。

<a id="b9"></a>

b. 假设函数 <em>f</em> 恰有一个点 <em>x</em><sup>\*</sup> 满足 <em>f</em>(<em>x</em><sup>\*</sup>) = 0。

<a id="b10"></a>

令 <em>ϵ</em><sup>(<em>t</em>)</sup> = |<em>x</em><sup>(<em>t</em>)</sup> – <em>x</em><sup>\*</sup>|。利用式 (33.34) 中的泰勒展开式，证明

<a id="b11"></a>

$$
\epsilon^{(t+1)}=\frac{|f''(\gamma^{(t)})|}{2|f'(\gamma^{(t)})|}\epsilon^{(t)},
$$

> 校注　由牛顿迭代式和式（33.34），分母应为 2|f′(x⁽ᵗ⁾)|，最右侧的因子应为 (ε⁽ᵗ⁾)²。只有二阶导数取在中间点 γ⁽ᵗ⁾。

<a id="b12"></a>

其中，<em>γ</em><sup>(<em>t</em>)</sup> 是介于 <em>x</em><sup>(<em>t</em>)</sup> 和 <em>x</em><sup>\*</sup> 之间的某个值。

<a id="b13"></a>

c. 如果

<a id="b14"></a>

$$
\frac{|f''(\gamma^{(t)})|}{2|f'(\gamma^{(t)})|}\le c
$$

<a id="b15"></a>

对某个常数 <em>c</em> 成立，且 <em>ϵ</em><sup>(0)</sup> &lt; 1，就称函数 <em>f</em> 具有二次收敛性，因为误差按二次方的速度减小。假设 <em>f</em> 具有二次收敛性，要以精度 <em>δ</em> 求出 <em>f</em>(<em>x</em>) 的一个根，需要迭代多少次？答案中应包含 <em>δ</em>。

<a id="b16"></a>

d. 假设要从 <em>x</em><sup>(0)</sup> = 3.5 出发，求函数 <em>f</em>(<em>x</em>) = (<em>x</em> – 3)<sup>2</sup> 的根，这个根也是函数的极小点。比较梯度下降法求极小点与牛顿法求根所需的迭代次数。

<a id="b17"></a>

33-2 Hedge 算法

<a id="b18"></a>

乘法权重框架中的另一个变体称为 HEDGE。它与 WEIGHTED MAJORITY 有两处不同。第一，HEDGE 随机做出预测。在第 <em>t</em> 次迭代中，它赋予专家 <em>E</em><sub><em>i</em></sub> 概率 p<sub>i</sub><sup>(t)</sup> = w<sub>i</sub><sup>(t)</sup>/Z<sup>(t)</sup>，其中 Z<sup>(t)</sup> = ∑<sub>i=1</sub><sup>n</sup> w<sub>i</sub><sup>(t)</sup>。然后它按这个概率分布选取一位专家 <em>E</em><sub><em>i</em>′</sub>，并依照 <em>E</em><sub><em>i</em>′</sub> 的预测做出预测。第二，更新规则有所不同。如果一位专家出错，第 16 行就按规则 w<sub>i</sub><sup>(t+1)</sup> = w<sub>i</sub><sup>(t)</sup>e<sup>−ϵ</sup> 更新该专家的权重，其中 0 &lt; <em>ϵ</em> &lt; 1。证明 HEDGE 运行 <em>T</em> 轮的出错次数的期望值至多为 <em>m</em><sup>\*</sup> + (ln <em>n</em>)/<em>ϵ</em> + <em>ϵT</em>。

<a id="b19"></a>

33-3 一维情形下 Lloyd 过程的非最优性

<a id="b20"></a>

举例说明，即使在一维情形下，用于聚类的 Lloyd 过程也不一定返回最优结果。也就是说，即使 <em>S</em> 是一条直线上的点集，Lloyd 过程也可能在终止时返回一个未使 <em>f</em>(<em>S</em>, <em>C</em>) 达到最小值的簇集合 <em>C</em>。

<a id="b21"></a>

33-4 随机梯度下降法

<a id="b22"></a>

考虑[第 33.3 节](clrs-33-3.md)介绍的问题。给定一组点和相应的值组成的数对 <em>S</em> = {(<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), …, (<em>x</em><sub><em>T</em></sub>, <em>y</em><sub><em>T</em></sub>)}，用直线 <em>f</em>(<em>x</em>) = <em>ax</em> + <em>b</em> 拟合这组数据，利用梯度下降法优化参数 <em>a</em> 和 <em>b</em> 的选择，以求得最小二乘意义下的最佳拟合。这里考虑 <em>x</em> 为实值变量而非向量的情形。

<a id="b23"></a>

假设 <em>S</em> 中的数对以在线方式逐个给出，无法一次得到全部数对。此外，各点以随机次序给出。也就是说，你知道共有 <em>n</em> 个点，但在第 <em>t</em> 次迭代中只能得到 (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>)，其中 <em>i</em> 是从 {1, …, <em>T</em>} 中独立随机选出的。

<a id="b24"></a>

可以用梯度下降法求出对该函数的估计。每考察一个点 (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>)，就取目标函数中依赖于 (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>) 的那一项，分别对 <em>a</em> 和 <em>b</em> 求偏导数，借以更新 <em>a</em> 和 <em>b</em> 的当前值。这样就得到了梯度的一个随机估计，然后可以沿这个估计的反方向走一小步。

<a id="b25"></a>

给出实现这一梯度下降法变体的伪代码。误差的期望值是 <em>T</em>, <em>L</em> 和 <em>R</em> 的什么函数？（提示：对这个变体仿照[第 33.3 节](clrs-33-3.md)对 GRADIENT-DESCENT 的分析进行推导。）

<a id="b26"></a>

这个过程及其变体统称为随机梯度下降法。
