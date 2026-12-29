# 思考题 9-3 解答

原版第 211–215 页 · [English](../en/clrs-sup-2-s-9-3.md) · [目录](../目录.md)

[原题](clrs-9-problems.md#b10)

<a id="b0"></a>

a. 元素 x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> 的中位数 x 是满足 |{x<sub>i</sub>: 1 ≤ i ≤ n 且 x<sub>i</sub> &lt; x}| ≤ n/2 以及 |{x<sub>i</sub>: 1 ≤ i ≤ n 且 x<sub>i</sub> &gt; x}| ≤ n/2 的元素 x = x<sub>k</sub>。若赋予每个元素 x<sub>i</sub> 权重 w<sub>i</sub> = 1/n，则有

<a id="b1"></a>

$$
\begin{aligned}\sum_{x_i<x}w_i&=\sum_{x_i<x}\frac{1}{n}\\&=\frac{1}{n}\cdot\sum_{x_i<x}1\\&=\frac{1}{n}\cdot\lvert\{x_i:1\le i\le n\text{ 且 }x_i<x\}\rvert\\&\le\frac{1}{n}\cdot\frac{n}{2}\\&=\frac{1}{2},\end{aligned}
$$

<a id="b2"></a>

以及

<a id="b3"></a>

$$
\begin{aligned}\sum_{x_i>x}w_i&=\sum_{x_i>x}\frac{1}{n}\\&=\frac{1}{n}\cdot\sum_{x_i>x}1\\&=\frac{1}{n}\cdot\lvert\{x_i:1\le i\le n\text{ 且 }x_i>x\}\rvert\\&\le\frac{1}{n}\cdot\frac{n}{2}\\&=\frac{1}{2},\end{aligned}
$$

<a id="b4"></a>

这就证明了 x 也是 x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> 在下列权重下的加权中位数：

<a id="b5"></a>

$$
w_i=\frac1n,\qquad i=1,2,\ldots,n.
$$

<a id="b6"></a>

b. 首先，将 n 个元素按 x<sub>i</sub> 的值递增排序。然后，从最小元素开始扫描排好序的 x<sub>i</sub> 数组，边扫描边累加权重，直到总权重超过 1/2。使总权重超过 1/2 的最后一个元素（记为 x<sub>k</sub>）就是加权中位数。注意，所有小于 x<sub>k</sub> 的元素的总权重小于 1/2，因为 x<sub>k</sub> 是第一个使总权重超过 1/2 的元素。同样，所有大于 x<sub>k</sub> 的元素的总权重也小于 1/2，因为直到 x<sub>k</sub> 为止（含该元素）的所有元素的总权重超过 1/2。

<a id="b7"></a>

排序阶段的最坏情况时间可达 O(n lg n)（采用归并排序或堆排序），扫描阶段需要 O(n) 时间。因此，最坏情况下的总运行时间为 O(n lg n)。

<a id="b8"></a>

c. 要在最坏情况下用 Θ(n) 时间求出加权中位数，可采用[第 9.3 节](clrs-9-3.md)中最坏情况运行时间为 Θ(n) 的中位数算法。（尽管该节第一段仅给出了 O(n) 的上界，但由于 `SELECT` 的第 1、2 和 4 步实际上需要 Θ(n) 时间，很容易看出更精确的运行时间 Θ(n) 也成立。）

<a id="b9"></a>

加权中位数算法的工作过程如下。如果 n ≤ 2，直接返回暴力求解的结果。否则，按下述步骤进行。先找出这 n 个元素的普通中位数 x<sub>k</sub>，再以它为主元进行划分。然后，计算两半各自的总权重。若两半的总权重都严格小于 1/2，则加权中位数就是 x<sub>k</sub>。否则，加权中位数应在总权重超过 1/2 的那一半中。把较“轻”的一半的总权重并入 x<sub>k</sub> 的权重，然后在权重超过 1/2 的那一半中继续查找。下面给出伪代码，其输入为集合

<a id="b10"></a>

$$
X = \{ x_{1},\allowbreak  x_{2},\allowbreak  \ldots ,\allowbreak  x_{n}\} :
$$

<a id="b11"></a>

```
WEIGHTED-MEDIAN(X)
  if n == 1
    return x₁
  elseif n == 2
    if w₁ ≥ w₂
      return x₁
    else return x₂
  else find the median x_{k} of X = {x₁, x₂, …, x_{n}}
    partition the set X around x_{k}
    compute W_{L}=\sum_{x_{i}<x_{k}}w_{i} and W_{G}=\sum_{x_{i}>x_{k}}w_{i}
    if W_{L} < 1/2 and W_{G} < 1/2
      return x_{k}
    elseif W_{L} > 1/2
      w_{k} = w_{k} + W_{G}
      X′ = {x_{i} ∈ X : x_{i} ≤ x_{k}}
      return WEIGHTED-MEDIAN(X′)
    else w_{k} = w_{k} + W_{L}
      X′ = {x_{i} ∈ X : x_{i} ≥ x_{k}}
      return WEIGHTED-MEDIAN(X′)
```

<a id="b12"></a>

`WEIGHTED-MEDIAN` 的最坏情况运行时间满足递归式 T(n) = T(n/2 + 1) + Θ(n)，因为至多进行一次递归调用，处理一半元素再加上中位数 x<sub>k</sub>，且递归调用之前的全部工作需要 Θ(n) 时间。该递归式的解为 T(n) = Θ(n)。

<a id="b13"></a>

d. 用坐标 x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> 表示这 n 个点，设相应的权重为 w<sub>1</sub>, w<sub>2</sub>, …, w<sub>n</sub>，加权中位数为 x = x<sub>k</sub>。对任意点 p，令 $f(p)=\sum^{n}_{i=1}w_{i}|p-x_{i}|$。我们要找出一个点 p，使 f(p) 最小。设 y 为不同于 x 的任意点（实数）。我们通过证明 f(y) − f(x) ≥ 0 来说明加权中位数 x 的最优性。下面分别考察 y &gt; x 和 x &gt; y 两种情形。对任意 x 和 y，有

<a id="b14"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^n w_i\lvert y-x_i\rvert-\sum_{i=1}^n w_i\lvert x-x_i\rvert\\&=\sum_{i=1}^n w_i(\lvert y-x_i\rvert-\lvert x-x_i\rvert).\end{aligned}
$$

<a id="b15"></a>

当 y &gt; x 时，我们分三种情况求量 |y − x<sub>i</sub>| − |x − x<sub>i</sub>| 的下界：

<a id="b16"></a>

1\. x &lt; y ≤ x<sub>i</sub>。此时 |x − y| + |y − x<sub>i</sub>| = |x − x<sub>i</sub>| 且 |x − y| = y − x，故 |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = − |x − y| = x − y。

<a id="b17"></a>

2\. x &lt; x<sub>i</sub> ≤ y。此时 |y − x<sub>i</sub>| ≥ 0 且 |x<sub>i</sub> − x| ≤ y − x，故

<a id="b18"></a>

$$
|y - x_{i}| - |x - x_{i}| \ge  -(y - x) = x - y .
$$

<a id="b19"></a>

3\. x<sub>i</sub> ≤ x &lt; y。此时 |x − x<sub>i</sub>| + |y − x| = |y − x<sub>i</sub>| 且 |y − x| = y − x，故 |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = |y − x| = y − x。

<a id="b20"></a>

将满足 x &lt; x<sub>i</sub> 的前两种情况与满足 x ≥ x<sub>i</sub> 的第三种情况分开，就得到

<a id="b21"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^nw_i(|y-x_i|-|x-x_i|)\\ &\ge\sum_{x<x_i}w_i(x-y)+\sum_{x\ge x_i}w_i(y-x)\\ &=(y-x)\left(\sum_{x\ge x_i}w_i-\sum_{x<x_i}w_i\right).\end{aligned}
$$

<a id="b22"></a>

由性质 $\sum_{x_{i}<x}w_{i}<1/2$ 可推出 $\sum_{x\ge x_{i}}w_{i}\ge1/2$。结合 y − x &gt; 0，得到 f(y) − f(x) ≥ 0。在第三种情况下，x ≥ x<sub>i</sub> 且 |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = |y − x| = y − x &gt; 0，得到

<a id="b23"></a><a id="b24"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^n w_i(\lvert y-x_i\rvert-\lvert x-x_i\rvert)\\&=\sum_{i=1}^n w_i(y-x)\\&\ge  0.\end{aligned}
$$

<a id="b25"></a>

当 x &gt; y 时，我们仍分三种情况求量 |y − x<sub>i</sub>| − |x − x<sub>i</sub>| 的下界：

<a id="b26"></a>

1\. x<sub>i</sub> ≤ y &lt; x。此时 |y − x<sub>i</sub>| + |x − y| = |x − x<sub>i</sub>| 且 |x − y| = x − y，故 |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = − |x − y| = y − x。

<a id="b27"></a>

2\. y ≤ x<sub>i</sub> &lt; x。此时 |y − x<sub>i</sub>| ≥ 0 且 |x − x<sub>i</sub>| ≤ x − y，故

<a id="b28"></a>

$$
|y - x_{i}| - |x - x_{i}| \ge  -(x - y) = y - x .
$$

<a id="b29"></a>

3\. y &lt; x ≤ x<sub>i</sub>。此时 |x − y| + |x − x<sub>i</sub>| = |y − x<sub>i</sub>| 且 |x − y| = x − y，故 |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = |x − y| = x − y。

<a id="b30"></a>

将满足 x &gt; x<sub>i</sub> 的前两种情况与满足 x ≤ x<sub>i</sub> 的第三种情况分开，就得到

<a id="b31"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^nw_i(|y-x_i|-|x-x_i|)\\ &\ge\sum_{x>x_i}w_i(y-x)+\sum_{x\le x_i}w_i(x-y)\\ &=(x-y)\left(\sum_{x\le x_i}w_i-\sum_{x>x_i}w_i\right).\end{aligned}
$$

<a id="b32"></a>

由性质 $\sum_{x_{i}>x}w_{i}\le1/2$ 可推出 $\sum_{x\le x_{i}}w_{i}\ge1/2$。结合 x − y &gt; 0，得到 f(y) − f(x) &gt; 0。在第三种情况下，x ≤ x<sub>i</sub> 且 |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = |x − y| = x − y &gt; 0，得到

<a id="b33"></a><a id="b34"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^n w_i(\lvert y-x_i\rvert-\lvert x-x_i\rvert)\\&=\sum_{i=1}^n w_i(x-y)\\&\ge  0.\end{aligned}
$$

<a id="b35"></a>

e. 给定 n 个二维点 p<sub>1</sub>, p<sub>2</sub>, …, p<sub>n</sub> 和正权重 w<sub>1</sub>, w<sub>2</sub>, …, w<sub>n</sub>，其中每个 p<sub>i</sub> 都是一个实数对 p<sub>i</sub> = (x<sub>i</sub>, y<sub>i</sub>)。目标是找出一个点 p = (x, y)，使下列和式最小：

<a id="b36"></a>

$$
f(x,y)=\sum^{n}_{i=1}w_{i}(|x-x_{i}|+|y-y_{i}|).
$$

<a id="b37"></a>

可以把二元代价函数 f(x, y) 表示成两个一元函数之和，即 f(x, y) = g(x) + h(y)，其中 g(x) = $\sum^{n}_{i=1}w_{i}|x-x_{i}|$，$h(y)=\sum^{n}_{i=1}w_{i}|y-y_{i}|$。由于 g 与 y 无关，h 与 x 无关，可以独立处理每个维度，从而找到使 f(x, y) 取最小值的点 p = (x, y)。因此，

<a id="b38"></a>

$$
\begin{aligned}\min_{x,y}\{f(x,y)\}&=\min_{x,y}\{g(x)+h(y)\}\\ &=\min_x\left\{\min_y\{g(x)+h(y)\}\right\}\\ &=\min_x\left\{g(x)+\min_y\{h(y)\}\right\}\\ &=\min_x\{g(x)\}+\min_y\{h(y)\}.\end{aligned}
$$

<a id="b39"></a>

于是，要在二维空间中找到最佳位置，只需求出 x 坐标的加权中位数 x<sub>k</sub>，再求出 y 坐标的加权中位数 y<sub>j</sub>。点 (x<sub>k</sub>, y<sub>j</sub>) 就是二维邮局选址问题的一个最优解。
