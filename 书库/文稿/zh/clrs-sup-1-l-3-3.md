# 渐近记号的形式化定义

原版第 32–37 页 · [English](../en/clrs-sup-1-l-3-3.md) · [目录](../目录.md)

[教材](clrs-3-2.md#b0)

<a id="b0"></a>

### 大 O 记号

<a id="b1"></a>

O(g(n)) = {f(n): 存在正常数 c 和 n<sub>0</sub>，使得 0 ≤ f(n) ≤ cg(n) 对所有满足下述条件的自变量均成立：n ≥ n<sub>0</sub>}.

<a id="b2"></a>

![Diagram from Asymptotic notation: formal definitions](../../assets/supfig/c009.svg)

<a id="b3"></a>

g(n) 是 f(n) 的渐近上界。

<a id="b4"></a>

若 f(n) ∈ O(g(n))，就写成 f(n) = O(g(n))（稍后将给出确切解释）。

<a id="b5"></a>

#### 例

<a id="b6"></a>

2n<sup>2</sup> = O(n<sup>3</sup>)，取 c = 1，n<sub>0</sub> = 2。

<a id="b7"></a>

属于 O(n<sup>2</sup>) 的函数示例：

<a id="b8"></a>

$$
n^{2}
$$

<a id="b9"></a>

$$
\begin{aligned}&n^{2}+n\\&n^{2}+1000n\\&1000n^{2}+1000n\end{aligned}
$$

<a id="b10"></a>

还有 n

<a id="b11"></a>

$$
\begin{aligned}&\frac{n}{1000}\\&n^{1.99999}\end{aligned}
$$

<a id="b12"></a>

$$
\frac{n^{2}}{\lg \lg \lg n}
$$

<a id="b13"></a>

### 大 Ω 记号

<a id="b14"></a>

Ω(g(n)) = {f(n): 存在正常数 c 和 n<sub>0</sub>，使得 0 ≤ cg(n) ≤ f(n) 对所有满足下述条件的自变量均成立：n ≥ n<sub>0</sub>}.

<a id="b15"></a>

![Diagram from Asymptotic notation: formal definitions](../../assets/supfig/c010.svg)

<a id="b16"></a>

g(n) 是 f(n) 的渐近下界。

<a id="b17"></a>

#### 例

<a id="b18"></a>

$\sqrt{n}=\Omega(\lg n)$，取 c = 1，n<sub>0</sub> = 16。

<a id="b19"></a>

属于 Ω(n<sup>2</sup>) 的函数示例：

<a id="b20"></a>

$$
n^{2}
$$

<a id="b21"></a>

$$
\begin{aligned}&n^{2}+n\\&n^{2}-n\\&1000n^{2}+1000n\\&1000n^{2}-1000n\end{aligned}
$$

<a id="b22"></a>

还有 n<sup>3</sup>

<a id="b23"></a>

$$
n^{2.00001}
$$

<a id="b24"></a>

$$
n^{2} \lg  \lg  \lg  n   2^{2^{n}}
$$

<a id="b25"></a>

### Θ 记号

<a id="b26"></a>

Θ(g(n)) = {f(n): 存在正常数 c<sub>1</sub>、c<sub>2</sub> 和 n<sub>0</sub>，使得 0 ≤ c<sub>1</sub>g(n) ≤ f(n) ≤ c<sub>2</sub>g(n) 对所有满足下述条件的自变量均成立：n ≥ n<sub>0</sub>}.

<a id="b27"></a>

![Diagram from Asymptotic notation: formal definitions](../../assets/supfig/c011.svg)

<a id="b28"></a>

g(n) 是 f(n) 的渐近紧确界。

<a id="b29"></a>

#### 例

<a id="b30"></a>

n<sup>2</sup>/2 − 2n = Θ(n<sup>2</sup>)，取 c<sub>1</sub> = 1/4、c<sub>2</sub> = 1/2 和 n<sub>0</sub> = 8。

<a id="b31"></a>

#### 定理

<a id="b32"></a>

f(n) = Θ(g(n)) 当且仅当 f = O(g(n)) 且 f = Ω(g(n)).

<a id="b33"></a>

最高阶项的系数和低阶项都无关紧要。

<a id="b34"></a>

常数因子可以写成 O(1) 或 Θ(1)，因为它与 1 只相差一个常数因子。

<a id="b35"></a>

### 渐近记号与运行时间

<a id="b36"></a>

刻画运行时间时，要注意正确使用渐近记号。渐近记号描述函数，而函数又描述运行时间。一定要指明所描述的是哪种情况下的运行时间。

<a id="b37"></a>

例如，把插入排序的最坏情况运行时间写成 O(n<sup>2</sup>)、Ω(n<sup>2</sup>) 或 Θ(n<sup>2</sup>) 都是正确的。这里最好用 Θ(n<sup>2</sup>)，因为它最精确。插入排序的最好情况运行时间可以写成 O(n)、Ω(n) 或 Θ(n)，最好用 Θ(n)。

<a id="b38"></a>

但不能省略“最坏情况”，笼统地说插入排序的运行时间为 Θ(n<sup>2</sup>)。省略具体情况意味着所作的陈述适用于所有情况，而插入排序并非在所有情况下都要花费 Θ(n<sup>2</sup>) 时间。

<a id="b39"></a>

可以笼统地说插入排序的运行时间为 O(n<sup>2</sup>)，或说它为 Ω(n)，因为这两种渐近运行时间的表述对所有情况都成立。

<a id="b40"></a>

对于归并排序，所有情况下的运行时间均为 Θ(n lg n)，因此可以省略具体情况。

<a id="b41"></a>

常见错误：混淆 O 记号与 Θ 记号，用 O 记号表示渐近紧确界。O 记号仅给出渐近上界。“运行时间为 O(n lg n) 的算法比运行时间为 O(n<sup>2</sup>) 的算法快”这一说法未必正确。运行时间为 Θ(n) 的算法，其运行时间也是 O(n<sup>2</sup>)。如果确实要表示渐近紧确界，就应使用 Θ 记号。

<a id="b42"></a>

应使用适用的渐近记号中最简单、最精确的一种。假设某算法的运行时间为 3n<sup>2</sup> + 20n。最好说它是 Θ(n<sup>2</sup>)。也可以说它是 O(n<sup>3</sup>)，但不够精确。还可以说它是 Θ(3n<sup>2</sup> + 20n)，但这会掩盖其增长量级。

<a id="b43"></a>

### 等式中的渐近记号

<a id="b44"></a>

#### 出现在等式右端时

<a id="b45"></a>

O(n<sup>2</sup>) 代表集合 O(n<sup>2</sup>) 中的某个匿名函数。

<a id="b46"></a>

2n<sup>2</sup> + 3n + 1 = 2n<sup>2</sup> + Θ(n) 表示对于某个 f(n) ∈ Θ(n)，有 2n<sup>2</sup> + 3n + 1 = 2n<sup>2</sup> + f(n)。具体来说，f(n) = 3n + 1。

<a id="b47"></a>

匿名函数的个数按渐近记号出现的次数来计算：

<a id="b48"></a>

$$
\sum_{i=1}^n O(i)
$$

可以这样写：只有 1 个匿名函数

<a id="b49"></a>

$$
O(1)+O(2)+\cdots+O(n)
$$

不宜这样写：有 n 个隐含常数 ⇒ 无法给出简明的解释

<a id="b50"></a>

#### 出现在等式左端时

<a id="b51"></a>

无论等式左边的匿名函数如何选取，总能在等式右边适当选取匿名函数，使等式成立。

<a id="b52"></a>

2n<sup>2</sup> + Θ(n) = Θ(n<sup>2</sup>) 的含义是，对所有函数 f(n) ∈ Θ(n)，都存在函数 g(n) ∈ Θ(n<sup>2</sup>)，使得 2n<sup>2</sup> + f(n) = g(n)。

<a id="b53"></a>

可以把等式串联起来：

<a id="b54"></a>

$$
\begin{aligned}2n^{2}+3n+1&=2n^{2}+\Theta(n)\\&=\Theta(n^{2}).\end{aligned}
$$

<a id="b55"></a>

解释如下：

<a id="b56"></a>

- 第一个等式：存在 f(n) ∈ Θ(n)，使得 2n<sup>2</sup> + 3n + 1 = 2n<sup>2</sup> + f(n)。

<a id="b57"></a>

- 第二个等式：对于所有 g(n) ∈ Θ(n)（例如使第一个等式成立的 f(n)），都存在 h(n) ∈ Θ(n<sup>2</sup>)，使得 2n<sup>2</sup> + g(n) = h(n)。

<a id="b58"></a>

### 渐近记号的几种惯用简写

<a id="b59"></a>

渐近记号中哪个变量趋于 ∞，通常是一目了然的。例如，在 O(g(n)) 中，我们考察 g(n) 随着 n 增大而增长的情况。

<a id="b60"></a>

那么 O(1) 呢？这个渐近记号中没有出现变量。可以根据上下文消除歧义。例如，在 f(n) = O(1) 中，变量是 n，尽管它没有出现在等式右边。

<a id="b61"></a>

#### 一个容易忽略的细节：递归式中的渐近记号

<a id="b62"></a>

写递归式时，我们常常不严格地使用渐近记号，例如当 n &lt; 3 时有 T(n) = O(1)。严格地说，这个陈述没有意义。根据 O 记号的定义，存在某个 n<sub>0</sub> &gt; 0，使得当 n ≥ n<sub>0</sub> 时，T(n) 以常数 c &gt; 0 为上界。当 n &lt; n<sub>0</sub> 时，T(n) 的值可能无界。因此，当我们说 n &lt; 3 时 T(n) = O(1)，并不能确定当 n &lt; 3 时 T(n) 受到什么约束，因为可能有 n<sub>0</sub> &gt; 3。

<a id="b63"></a>

我们真正想说的是，存在常数 c &gt; 0，使得当 n &lt; 3 时有 T(n) ≤ c。采用这一约定，就不必给作为上界的常数起名，从而可以把注意力集中在递归式中更重要的部分。

<a id="b64"></a>

#### 仅在子集上定义的渐近记号

<a id="b65"></a>

假设某个算法要求输入规模是 2 的幂。我们仍可以用渐近记号描述其运行时间的增长。一般来说，即使 f(n) 只定义在 ℕ 或 ℝ 的一个子集上，也可以对它使用渐近记号。

<a id="b66"></a>

### 小 o 记号

<a id="b67"></a>

o(g(n)) = {f(n): 对任意常数 c &gt; 0，存在常数 n<sub>0</sub> &gt; 0，使得 0 ≤ f(n) &lt; cg(n) 对所有满足下述条件的自变量均成立：n ≥ n<sub>0</sub>}.

<a id="b68"></a>

$$
\begin{aligned}&\text{另一种可能更方便的表述是：}\lim_{n\to\infty}\frac{f(n)}{g(n)}=0.\\&n^{1.9999}=o(n^2)\\&\frac{n^2}{\lg n}=o(n^2)\end{aligned}
$$

<a id="b69"></a>

$$
n^2\ne o(n^2)
$$

（正如 $2\not<2$）

<a id="b70"></a>

$$
\frac{n^{2}}{1000} \ne o(n^{2})
$$

<a id="b71"></a>

### 小 ω 记号

<a id="b72"></a>

ω(g(n)) = {f(n): 对任意常数 c &gt; 0，存在常数 n<sub>0</sub> &gt; 0，使得 0 ≤ cg(n) &lt; f(n) 对所有满足下述条件的自变量均成立：n ≥ n<sub>0</sub>}.

<a id="b73"></a>

同样，换个角度来看，使用起来可能更方便：$\lim_{n\to\infty}\frac{f(n)}{g(n)}=\infty$。

<a id="b74"></a>

$$
\begin{aligned}&n^{2.0001}=\omega(n^{2})\\&n^{2}\lg n=\omega(n^{2})\\&n^{2}\ne\omega(n^{2})\end{aligned}
$$

<a id="b75"></a>

### 函数的比较

<a id="b76"></a>

关系的性质：

<a id="b77"></a>

### 传递性

<a id="b78"></a>

f(n) = Θ(g(n)) 且 g(n) = Θ(h(n)) ⇒ f(n) = Θ(h(n))。

<a id="b79"></a>

对 O, Ω, o, 和 ω 也成立。

<a id="b80"></a>

### 自反性

<a id="b81"></a>

$$
f(n) = \Theta (f(n)) .
$$

<a id="b82"></a>

对 O 和 Ω 也成立。

<a id="b83"></a>

### 对称性

<a id="b84"></a>

f(n) = Θ(g(n)) 当且仅当 g(n) = Θ(f(n))。

<a id="b85"></a>

### 转置对称性

<a id="b86"></a>

f(n) = O(g(n)) 当且仅当 g(n) = Ω(f(n))。f(n) = o(g(n)) 当且仅当 g(n) = ω(f(n))。

<a id="b87"></a>

比较：

<a id="b88"></a>

- 若 f(n) = o(g(n))，则称 f(n) 渐近小于 g(n)。

<a id="b89"></a>

- 若 f(n) = ω(g(n))，则称 f(n) 渐近大于 g(n)。

<a id="b90"></a>

三歧性不成立。尽管直观上可以把 O 类比为 ≤，把 Ω 类比为 ≥，等等，但实数之间总有 a &lt; b、a = b 或 a &gt; b 之一成立，函数之间却未必能比较。

<a id="b91"></a>

例：n<sup>1+sin n</sup> 和 n，因为 1 + sin n 在 0 和 2 之间振荡。
