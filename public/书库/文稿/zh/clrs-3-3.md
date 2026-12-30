# 3.3 标准记号与常用函数

原版第 103–113 页 · [English](../en/clrs-3-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-3-4.md#b0) · [手册](clrs-sup-2-l-3-4.md#b0)

参校 · 中文第 3 版 · 3.2 标准记号与常用函数 · 第 44 页

<a id="b0"></a>

本节回顾一些标准数学函数和记号，探讨它们之间的关系，并举例说明渐近记号的用法。

<a id="b1"></a>

### 单调性

<a id="b2"></a>

若 <em>m</em> ≤ <em>n</em> 蕴含 <em>f</em> (<em>m</em>) ≤ <em>f</em> (<em>n</em>)，则函数 <em>f</em> (<em>n</em>) 单调递增。类似地，若 <em>m</em> ≤ <em>n</em> 蕴含 <em>f</em> (<em>m</em>) ≥ <em>f</em> (<em>n</em>)，则它单调递减。若 <em>m</em> &lt; <em>n</em> 蕴含 <em>f</em> (<em>m</em>) &lt; <em>f</em> (<em>n</em>)，则函数 <em>f</em> (<em>n</em>) 严格递增，若 <em>m</em> &lt; <em>n</em> 蕴含 <em>f</em> (<em>m</em>) &gt; <em>f</em> (<em>n</em>)，则它严格递减。

<a id="b3"></a>

### 向下取整与向上取整

<a id="b4"></a>

对任意实数 <em>x</em>，用 ⌊<em>x</em>⌋（读作“<em>x</em> 向下取整”）表示小于或等于 <em>x</em> 的最大整数，用 ⌈<em>x</em>⌉（读作“<em>x</em> 向上取整”）表示大于或等于 <em>x</em> 的最小整数。向下取整函数和向上取整函数都是单调递增的。

<a id="b5"></a>

向下取整和向上取整具有以下性质。对任意整数 <em>n</em>，有

<a id="b6"></a>

$$
\lfloor n\rfloor  = n = \lceil n\rceil .\tag{3.1}
$$

<a id="b7"></a>

对任意实数 <em>x</em>，有

<a id="b8"></a>

$$
x - 1 < \lfloor x\rfloor  \le  x \le  \lceil x\rceil  < x + 1.\tag{3.2}
$$

<a id="b9"></a>

还有

<a id="b10"></a>

$$
-\lfloor x\rfloor  = \lceil -x\rceil ,\allowbreak \tag{3.3}
$$

<a id="b11"></a>

或等价地，

<a id="b12"></a>

$$
-\lceil x\rceil  = \lfloor -x\rfloor .\tag{3.4}
$$

<a id="b13"></a>

对任意实数 <em>x</em> ≥ 0 和整数 <em>a</em>, <em>b</em> &gt; 0，有

<a id="b14"></a>

$$
\begin{aligned}\left\lceil\frac{\left\lceil \frac{x}{a}\right\rceil}b\right\rceil&=\left\lceil\frac{x}{ab}\right\rceil\,,&\qquad&(3.5)\\\left\lfloor\frac{\left\lfloor \frac{x}{a}\right\rfloor}b\right\rfloor&=\left\lfloor\frac{x}{ab}\right\rfloor\,,&&(3.6)\\\left\lceil\frac ab\right\rceil&\le\frac{a+(b-1)}b\,,&&(3.7)\\\left\lfloor\frac ab\right\rfloor&\ge\frac{a-(b-1)}b\,.&&(3.8)\end{aligned}
$$

<a id="b15"></a>

对任意整数 <em>n</em> 和实数 <em>x</em>，有

<a id="b16"></a>

$$
\lfloor n + x\rfloor  = n + \lfloor x\rfloor ,\allowbreak \tag{3.9}
$$



$$
\lceil n + x\rceil  = n + \lceil x\rceil .\tag{3.10}
$$

<a id="b17"></a>

### 模运算

<a id="b18"></a>

对任意整数 <em>a</em> 和任意正整数 <em>n</em>，<em>a</em> mod <em>n</em> 的值是计算商 <em>a</em>/<em>n</em> 时的余数（也称剩余）：

<a id="b19"></a>

$$
a \bmod n = a - n\left\lfloor \frac{a}{n}\right\rfloor .\tag{3.11}
$$

<a id="b20"></a>

由此可得

<a id="b21"></a>

$$
0 \le  a \bmod  n < n,\allowbreak \tag{3.12}
$$

<a id="b22"></a>

即使 <em>a</em> 为负数也成立。

<a id="b23"></a>

明确定义了一个整数除以另一个整数所得的余数后，采用专门的记号来表示余数相等就很方便。如果 (<em>a</em> mod <em>n</em>) = (<em>b</em> mod <em>n</em>)，就记作 <em>a</em> = <em>b</em> (mod <em>n</em>)，并称 <em>a</em> 与 <em>b</em> 模 <em>n</em> 同余。换句话说，如果 <em>a</em> 和 <em>b</em> 除以 <em>n</em> 所得的余数相同，则 <em>a</em> = <em>b</em> (mod <em>n</em>)。等价地，<em>a</em> = <em>b</em> (mod <em>n</em>) 当且仅当 <em>n</em> 是 <em>b</em> – <em>a</em> 的约数。如果 <em>a</em> 与 <em>b</em> 模 <em>n</em> 不同余，则记作 <em>a</em> ≠ <em>b</em> (mod <em>n</em>)。

<a id="b24"></a>

### 多项式

<a id="b25"></a>

给定非负整数 <em>d</em>，关于 n 的 d 次多项式是如下形式的函数 <em>p</em>(<em>n</em>)：

<a id="b26"></a>

$$
p(n)=\sum_{i=0}^d a_i n^i\,,
$$

<a id="b27"></a>

其中常量 <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>，…，<em>a</em><sub><em>d</em></sub> 是多项式的系数，且 <em>a</em><sub><em>d</em></sub> ≠ 0。多项式渐近为正当且仅当 <em>a</em><sub><em>d</em></sub> &gt; 0。对于渐近为正的 <em>d</em> 次多项式 <em>p</em>(<em>n</em>)，有 <em>p</em>(<em>n</em>) = Θ(<em>n</em><sup><em>d</em></sup>)。对任意实常量 <em>a</em> ≥ 0，函数 <em>n</em><sup><em>a</em></sup> 单调递增，对任意实常量 <em>a</em> ≤ 0，函数 <em>n</em><sup><em>a</em></sup> 单调递减。如果存在常量 <em>k</em> 使得 <em>f</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup><em>k</em></sup>)，就称函数 <em>f</em> (<em>n</em>) 有多项式上界。

<a id="b28"></a>

### 指数函数

<a id="b29"></a>

对任意实数 <em>a</em> &gt; 0, <em>m</em> 和 <em>n</em>，有下列恒等式：

<a id="b30"></a>

$$
\begin{aligned}a^{0} &= 1 ,\\a^{1} &= a ,\\a^{-1} &= \frac{1}{a} ,\\(a^{m})^{n} &= a^{mn} ,\\(a^{m})^{n} &= (a^{n})^{m} ,\\a^{m}a^{n} &= a^{m+n} .\end{aligned}
$$

<a id="b31"></a>

对所有 <em>n</em> 和 <em>a</em> ≥ 1，函数 <em>a</em><sup><em>n</em></sup> 关于 <em>n</em> 单调递增。为方便起见，在需要时我们假定 0<sup>0</sup> = 1。

<a id="b32"></a>

下面的事实揭示了多项式函数与指数函数的增长率之间的关系。对任意实常量 <em>a</em> &gt; 1 和 <em>b</em>，有

<a id="b33"></a>

$$
\lim_{n\to\infty}\frac{n^b}{a^n}=0\,,
$$

<a id="b34"></a>

由此可得

<a id="b35"></a>

$$
n^{b} = o(a^{n}).\tag{3.13}
$$

<a id="b36"></a>

因此，任何底数严格大于 1 的指数函数都比任何多项式函数增长得快。

<a id="b37"></a>

用 <em>e</em> 表示自然对数函数的底数 2.71828…，则对任意实数 <em>x</em>，有

<a id="b38"></a>

$$
e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots=\sum_{i=0}^{\infty}\frac{x^i}{i!}\,,
$$

<a id="b39"></a>

其中“!”表示本节稍后定义的阶乘函数。对任意实数 <em>x</em>，有如下不等式

<a id="b40"></a>

$$
1 + x \le  e^{x},\allowbreak \tag{3.14}
$$

<a id="b41"></a>

其中等号仅当 <em>x</em> = 0 时成立。当 |<em>x</em>| ≤ 1 时，有近似式

<a id="b42"></a>

$$
1 + x \le  e^{x} \le  1 + x + x^{2}.\tag{3.15}
$$

<a id="b43"></a>

当 <em>x</em> → 0 时，用 1 + <em>x</em> 近似 <em>e</em><sup><em>x</em></sup> 的效果相当好：

<a id="b44"></a>

$$
e^{x} = 1 + x + \Theta (x^{2}).
$$

<a id="b45"></a>

（在这个等式中，渐近记号描述的是 <em>x</em> → 0 时的极限行为，而非 <em>x</em> → ∞ 时的极限行为。）对所有 <em>x</em>，有

<a id="b46"></a>

<math displaystyle="true"><munder><mi>lim</mi><mrow><mi>n</mi><mo>→</mo><mo lspace="0" rspace="0">∞</mo></mrow></munder><msup><mrow><mo>(</mo><mrow><mn>1</mn><mo>+</mo><mfrac><mi>x</mi><mi>n</mi></mfrac></mrow><mo>)</mo></mrow><mi>n</mi></msup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msup><mi>e</mi><mi>x</mi></msup><mo lspace="0" rspace="0">.</mo></math>(3.16)

<a id="b47"></a>

### 对数

<a id="b48"></a>

我们采用以下记号：

<a id="b49"></a>

|   |   |   |
| --- | --- | --- |
| lg <em>n</em> = | log<sub>2</sub> <em>n</em> | （二进对数）， |
| ln <em>n</em> = | log<sub><em>e</em></sub> <em>n</em> | （自然对数）， |
| lg<sup><em>k</em></sup> <em>n</em> = | (lg <em>n</em>)<sup><em>k</em></sup> | （求幂）， |
| lg lg <em>n</em> = | lg(lg <em>n</em>) | （函数复合）。 |

<a id="b50"></a>

我们采用如下记号约定：没有括号时，对数函数只作用于公式中紧随其后的那一项，因此 lg <em>n</em> + 1 表示 (lg <em>n</em>) + 1，而非 lg(<em>n</em> + 1)。

<a id="b51"></a>

对任意常量 <em>b</em> &gt; 1，函数 log<sub><em>b</em></sub> <em>n</em> 在 <em>n</em> ≤ 0 时无定义，在 <em>n</em> &gt; 0 时严格递增，在 0 &lt; <em>n</em> &lt; 1 时为负，在 <em>n</em> &gt; 1 时为正，在 <em>n</em> = 1 时为 0。对任意实数 <em>a</em> &gt; 0, <em>b</em> &gt; 0, <em>c</em> &gt; 0 和 <em>n</em>，有

<a id="b52"></a>

$$
\begin{aligned}a&=b^{\log_b a}\,,&\qquad&(3.17)\\\log_c(ab)&=\log_c a+\log_c b\,,&&(3.18)\\\log_b a^n&=n\log_b a\,,\\\log_b a&=\frac{\log_c a}{\log_c b}\,,&&(3.19)\\\log_b\left(\frac{1}{a}\right)&=-\log_b a\,,&&(3.20)\\\log_b a&=\frac{1}{\log_a b}\,,\\a^{\log_b c}&=c^{\log_b a}\,,&&(3.21)\end{aligned}
$$

<a id="b53"></a>

在上面各等式中，对数的底数均不为 1。

<a id="b54"></a>

由式 [(3.19)](clrs-3-3.md#b52) 可知，将对数的底数从一个常数换成另一个常数，对数值只会相差一个常数因子。因此，当我们不关心常数因子时，例如在 <em>O</em> 记号中，常常使用“lg <em>n</em>”这一记法。计算机科学家认为 2 是最自然的对数底数，因为许多算法和数据结构都涉及将问题一分为二。

<a id="b55"></a>

当 |<em>x</em>| &lt; 1 时，ln(1 + <em>x</em>) 有一个简单的级数展开式：

<a id="b56"></a>

$$
\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\frac{x^4}4+\frac{x^5}5-\cdots\,.\tag{3.22}
$$

<a id="b57"></a>

当 <em>x</em> &gt; – 1 时，还有如下不等式：

<a id="b58"></a>

<math displaystyle="true"><mfrac><mi>x</mi><mrow><mn>1</mn><mo>+</mo><mi>x</mi></mrow></mfrac></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mi mathvariant="normal">ln</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>1</mn><mo>+</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mi>x</mi><mo>,</mo></math>(3.23)

<a id="b59"></a>

其中等号仅在 <em>x</em> = 0 时成立。

<a id="b60"></a>

如果对某个常数 <em>k</em> 有 <em>f</em> (<em>n</em>) = <em>O</em>(lg<sup><em>k</em></sup> <em>n</em>)，就称函数 <em>f</em> (<em>n</em>) 有多对数界。在式 [(3.13)](clrs-3-3.md#b35) 中用 lg <em>n</em> 替换 <em>n</em>，用 2<sup><em>a</em></sup> 替换 <em>a</em>，就可以建立多项式与多对数的增长速度之间的联系。对于任意实常数 <em>a</em> &gt; 0 和 <em>b</em>，都有

<a id="b61"></a>

$$
\lg ^{b} n = o(n^{a}).\tag{3.24}
$$

<a id="b62"></a>

因此，任何正多项式函数都比任何多对数函数增长得快。

<a id="b63"></a>

### 阶乘

<a id="b64"></a>

对于整数 <em>n</em> ≥ 0，记号 <em>n</em>!（读作“<em>n</em> 的阶乘”）定义为

<a id="b65"></a>

$$
n!=\begin{cases}1&\text{若 }n=0\,,\\n\cdot(n-1)!&\text{若 }n>0\,.\end{cases}
$$

<a id="b66"></a>

因此，<em>n</em>! = 1 · 2 · 3 ⋯ <em>n</em>。

<a id="b67"></a>

阶乘函数有一个较松的上界，即 <em>n</em>! ≤ <em>n</em><sup><em>n</em></sup>，因为乘积中有 <em>n</em> 个因子，每个因子都至多为 <em>n</em>。斯特林近似公式如下。

<a id="b68"></a>

$$
n!=\sqrt{2\pi n}\left(\frac ne\right)^n\left(1+\Theta\left(\frac1n\right)\right)\,,\tag{3.25}
$$

<a id="b69"></a>

其中 <em>e</em> 是自然对数的底数。这个公式给出了一个更紧的上界，同时也给出了一个下界。[练习 3.3-4](clrs-3-3.md#b108) 要求你证明以下 3 个事实：

<a id="b70"></a>

$$
n! = o(n^{n}),\allowbreak \tag{3.26}
$$



$$
n! = \omega (2^{n}),\allowbreak \tag{3.27}
$$



$$
\lg (n!) = \Theta (n \lg  n),\allowbreak \tag{3.28}
$$

<a id="b71"></a>

其中，斯特林近似公式有助于证明式 [(3.28)](clrs-3-3.md#b70)。对于所有 <em>n</em> ≥ 1，还成立以下等式：

<a id="b72"></a>

<math displaystyle="true"><mi>n</mi><mo>!</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msqrt><mrow><mn>2</mn><mi>π</mi><mi>n</mi></mrow></msqrt><msup><mrow><mo>(</mo><mrow><mfrac><mi>n</mi><mi>e</mi></mfrac></mrow><mo>)</mo></mrow><mi>n</mi></msup><msup><mi>e</mi><mrow><msub><mi>α</mi><mi>n</mi></msub></mrow></msup><mo lspace="0" rspace="0">.</mo></math>(3.29)

<a id="b73"></a>

其中

<a id="b74"></a>

$$
\frac{1}{12n+1}<\alpha_n<\frac{1}{12n}\,.
$$

<a id="b75"></a>

### 函数迭代

<a id="b76"></a>

我们用记号 <em>f</em><sup>(<em>i</em>)</sup> (<em>n</em>) 表示从初值 <em>n</em> 开始，迭代应用函数 <em>f</em> (<em>n</em>) 共 <em>i</em> 次所得的结果。形式化地，设 <em>f</em> (<em>n</em>) 是实数集上的一个函数。对于非负整数 <em>i</em>，递归地定义

<a id="b77"></a>

$$
f^{(i)}(n)=\begin{cases}n&\text{若 }i=0\,,\\f(f^{(i-1)}(n))&\text{若 }i>0\,.\end{cases}\tag{3.30}
$$

<a id="b78"></a>

例如，如果 <em>f</em> (<em>n</em>) = 2<em>n</em>，那么 <em>f</em><sup>(<em>i</em>)</sup> (<em>n</em>) = 2<sup><em>i</em></sup><em>n</em>。

<a id="b79"></a>

### 迭代对数函数

<a id="b80"></a>

我们用记号 lg<sup>\*</sup><em>n</em>（读作“log 星 <em>n</em>”）表示迭代对数，其定义如下。令 <em>f</em> (<em>n</em>) = lg <em>n</em>，按上文的方式定义 lg<sup>(<em>i</em>)</sup> <em>n</em>。由于非正数的对数无定义，只有在 lg<sup>(<em>i</em>–1)</sup> <em>n</em> &gt; 0 时，lg<sup><em>(i)</em></sup> <em>n</em> 才有定义。务必区分 lg<sup>(<em>i</em>)</sup> <em>n</em>（从自变量 <em>n</em> 开始连续应用 <em>i</em> 次对数函数）与 lg<sup><em>i</em></sup> <em>n</em>（<em>n</em> 的对数的 <em>i</em> 次幂）。现在将迭代对数函数定义为

<a id="b81"></a>

$$
\lg ^{*}n = \min  \{ i \ge  0 : \lg ^{(i)} n \le  1\} .
$$

<a id="b82"></a>

迭代对数是一个增长极其缓慢的函数：

<a id="b83"></a>

$$
\begin{aligned}\lg ^{*} 2 &= 1,\allowbreak\\\lg ^{*} 4 &= 2,\allowbreak\\\lg ^{*} 16 &= 3,\allowbreak\end{aligned}
$$

<a id="b84"></a>

$$
\lg ^{*} 65536 = 4,\allowbreak
$$



$$
\lg ^{*} (2^{65536}) = 5.
$$

<a id="b85"></a>

据估计，可观测宇宙中的原子数约为 10<sup>80</sup>，远小于 2<sup>65536</sup> = 10<sup>65536/lg 10</sup> ≈ 10<sup>19,728</sup>，因此我们很少会遇到满足 lg<sup>\*</sup> <em>n</em> &gt; 5 的输入规模 <em>n</em>。

<a id="b86"></a>

### 斐波那契数

<a id="b87"></a>

对于 <em>i</em> ≥ 0，我们将斐波那契数 <em>F</em><sub><em>i</em></sub> 定义如下：

<a id="b88"></a>

$$
F_i=\begin{cases}0&\text{若 }i=0\,,\\1&\text{若 }i=1\,,\\F_{i-1}+F_{i-2}&\text{若 }i\ge2\,.\end{cases}\tag{3.31}
$$

<a id="b89"></a>

因此，从第 3 项起，每个斐波那契数都是前两项之和，由此得到数列

<a id="b90"></a>

0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ….

<a id="b91"></a>

斐波那契数与黄金分割比 <em>ϕ</em> 及其共轭数 ϕ̂ 有关，它们是下列方程的两个根

<a id="b92"></a>

$$
x^{2} = x + 1.
$$

<a id="b93"></a>

正如[练习 3.3-7](clrs-3-3.md#b114) 要求你证明的那样，黄金分割比为

<a id="b94"></a>

$$
\begin{aligned}\phi&=\frac{1+\sqrt5}2\\&=1.61803\ldots\,,\end{aligned}\tag{3.32}
$$

<a id="b95"></a>

其共轭数为

<a id="b96"></a>

$$
\begin{aligned}\widehat\phi&=\frac{1-\sqrt5}2\\&=-.61803\ldots\,.\end{aligned}\tag{3.33}
$$

<a id="b97"></a>

具体来说，有

<a id="b98"></a>

$$
F_i=\frac{\phi^i-\widehat\phi^i}{\sqrt5}\,,
$$

<a id="b99"></a>

这一点可以用归纳法证明（[练习 3.3-8](clrs-3-3.md#b115)）。由于 |ϕ̂| &lt; 1，有

<a id="b100"></a>

$$
\begin{aligned}\frac{|\widehat\phi^i|}{\sqrt5}&<\frac1{\sqrt5}\\&<\frac12\,,\end{aligned}
$$

<a id="b101"></a>

由此可得

<a id="b102"></a>

$$
F_i=\left\lfloor\frac{\phi^i}{\sqrt5}+\frac12\right\rfloor\,,\tag{3.34}
$$

<a id="b103"></a>

也就是说，第 <em>i</em> 个斐波那契数 <em>F</em><sub><em>i</em></sub> 等于将 ϕ<sup>i</sup>/√5 舍入到最接近的整数所得的值。因此，斐波那契数按指数级增长。

<a id="b104"></a>

### 练习

<a id="b105"></a>

<strong>3.3-1</strong> 证明：如果 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 都是单调递增函数，那么函数 <em>f</em> (<em>n</em>) + <em>g</em>(<em>n</em>) 和 <em>f</em> (<em>g</em>(<em>n</em>)) 也都单调递增。如果 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 还都是非负的，那么 <em>f</em> (<em>n</em>) · <em>g</em>(<em>n</em>) 也单调递增。

<a id="b106"></a>

<strong>3.3-2</strong> 证明：对于任意整数 <em>n</em> 和范围在 0 ≤ <em>α</em> ≤ 1 内的任意实数 <em>α</em>，都有 ⌊<em>αn</em>⌋ + ⌈(1 – <em>α</em>)<em>n</em>⌉ = <em>n</em>。

[答案](clrs-sup-3-s-3-3-2.md#b0) · [手册](clrs-sup-2-s-3-3-2.md#b0)

<a id="b107"></a>

<strong>3.3-3</strong> 利用式 [(3.14)](clrs-3-3.md#b40) 或其他方法证明，对于任意实常数 <em>k</em>，都有 (<em>n</em> + <em>o</em>(<em>n</em>))<sup><em>k</em></sup> = Θ(<em>n</em><sup><em>k</em></sup>)。由此推出 ⌈<em>n</em>⌉<sup><em>k</em></sup> = Θ(<em>n</em><sup><em>k</em></sup>) 和 ⌊<em>n</em>⌋<sup><em>k</em></sup> = Θ(<em>n</em><sup><em>k</em></sup>)。

<a id="b108"></a>

<strong>3.3-4</strong> 证明下列等式：

<a id="b109"></a>

a. 式 [(3.21)](clrs-3-3.md#b52)。

<a id="b110"></a>

b. 式 [(3.26)–(3.28)](clrs-3-3.md#b70)。

<a id="b111"></a>

<strong><em>c.</em></strong>

$$
\lg(\Theta(n))=\Theta(\lg n).
$$

<a id="b112"></a>

★ 3.3-5 函数 ⌈lg <em>n</em>⌉! 有多项式界吗？函数 ⌈lg lg <em>n</em>⌉! 有多项式界吗？

[答案](clrs-sup-3-s-3-3-5.md#b0) · [手册](clrs-sup-2-s-3-3-5.md#b0)

<a id="b113"></a>

★ 3.3-6 从渐近意义上说，lg(lg<sup>\*</sup> <em>n</em>) 和 lg<sup>\*</sup>(lg <em>n</em>) 哪一个更大？

[答案](clrs-sup-3-s-3-3-6.md#b0) · [手册](clrs-sup-2-s-3-3-6.md#b0)

<a id="b114"></a>

<strong>3.3-7</strong> 证明黄金分割比 <em>ϕ</em> 及其共轭数 ϕ̂ 都满足方程 <em>x</em><sup>2</sup> = <em>x</em> + 1。

[答案](clrs-sup-3-s-3-3-7.md#b0) · [手册](clrs-sup-2-s-3-3-7.md#b0)

<a id="b115"></a>

<strong>3.3-8</strong> 用归纳法证明，第 <em>i</em> 个斐波那契数满足等式

[答案](clrs-sup-3-s-3-3-8.md#b0) · [手册](clrs-sup-2-s-3-3-8.md#b0)

<a id="b116"></a>

$$
F_{i} = \frac{(\phi ^{i} - \hat{\phi}^{i})}{\sqrt{5}},
$$

<a id="b117"></a>

其中，<em>ϕ</em> 是黄金分割比，ϕ̂ 是它的共轭数。

<a id="b118"></a>

<strong>3.3-9</strong> 证明由 <em>k</em> lg <em>k</em> = Θ(<em>n</em>) 可推出 <em>k</em> = Θ(<em>n</em>/lg <em>n</em>)。

[答案](clrs-sup-3-s-3-3-9.md#b0) · [手册](clrs-sup-2-s-3-3-9.md#b0)
