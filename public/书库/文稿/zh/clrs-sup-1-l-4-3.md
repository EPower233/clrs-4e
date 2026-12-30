# 代入法

原版第 46–49 页 · [English](../en/clrs-sup-1-l-4-3.md) · [目录](../目录.md)

[教材](clrs-4-3.md#b0)

<a id="b0"></a>

1\. 猜测解。

<a id="b1"></a>

2\. 用归纳法确定常数，并证明所猜的解成立。

<a id="b2"></a>

通常用代入法来证明上界（O 界）或下界（Ω 界）。

<a id="b3"></a>

#### 例

<a id="b4"></a>

确定 T(n) = 2T(⌊n/2⌋) + Θ(n) 的一个渐近上界。除了向下取整函数之外，它与归并排序的递归式相似。（向下取整确保 T(n) 定义在整数上。）

<a id="b5"></a>

猜测其渐近上界与归并排序递归式的相同，即 T(n) = O(n lg n)。

<a id="b6"></a>

归纳假设：对于所有 n ≥ n<sub>0</sub>，都有 T(n) ≤ cn lg n。等弄清常数 c, n<sub>0</sub> &gt; 0 受到的约束后，再选定它们的值。

<a id="b7"></a>

归纳步骤：假设对所有既 ≥ n<sub>0</sub> 又 &lt; n 的数，都有 T(n) ≤ cn lg n。若 n ≥ 2n<sub>0</sub>，则归纳假设适用于 ⌊n/2⌋ ⇒ T(⌊n/2⌋) ≤ c ⌊n/2⌋ lg ⌊n/2⌋。代入递归式：

<a id="b8"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left\lfloor\frac n2\right\rfloor\lg\!\left(\left\lfloor\frac n2\right\rfloor\right)\right)+\Theta(n)\\&\le 2\left(c\left(\frac n2\right)\lg\!\left(\frac n2\right)\right)+\Theta(n)\\&=cn\lg\!\left(\frac n2\right)+\Theta(n)\\&=cn\lg n-cn\lg 2+\Theta(n)\\&=cn\lg n-cn+\Theta(n)\\&\le cn\lg n.\end{aligned}
$$

<a id="b9"></a>

只要 c, n<sub>0</sub> 足够大，使得当 n ≥ 2n<sub>0</sub> 时 cn 足以抵消 Θ(n) 项，最后一步就成立。

<a id="b10"></a>

基本情形：需证明当 n<sub>0</sub> ≤ n &lt; 2n<sub>0</sub> 时有 T(n) ≤ cn lg n。增加一个约束：n<sub>0</sub> &gt; 1 ⇒ lg n &gt; 0 ⇒ n lg n &gt; 0。取 n<sub>0</sub> = 2。递归式未给出基本情形，因而是算法递归式 ⇒ T(2), T(3) 都是常数。选取

<a id="b11"></a>

c = max {T(2), T(3)} ⇒ T(2) ≤ c &lt; (2 lg 2)c 且 T(3) ≤ c &lt; (3 lg 3)c ⇒

<a id="b12"></a>

归纳假设在基本情形下成立。

<a id="b13"></a>

总结：有 T(n) ≤ cn lg n，适用于所有 n ≥ 2 ⇒ T(n) = O(n lg n)。

<a id="b14"></a>

在实践中：代入法证明通常不必写得这么详细，特别是基本情形。对于大多数算法递归式，基本情形的处理方法都一样。

<a id="b15"></a>

### 如何作出合理的猜测

<a id="b16"></a>

没有一种通用方法能保证作出好的猜测。经验会有所帮助。也可以画出递归树。

<a id="b17"></a>

如果递归式与以前见过的某个递归式相似，不妨猜测它们有类似的解。例如，T(n) = 2T(n/2 + 17) + Θ(n)。除了多出的 17 之外，它看起来很像归并排序的递归式 T(n) = 2T(n/2) + Θ(n)。当 n 很大时，n/2 和 n/2+17 的相对差别很小，因为它们都把 n 大致减半了。猜测归并排序递归式的解 T(n) = O(n lg n) 在这里也成立。（确实如此。）

<a id="b18"></a>

### 当加法项使用渐近记号时

<a id="b19"></a>

- 为加法项中的常数指定一个符号。

<a id="b20"></a>

- 分别证明上界（O）和下界（Ω）。两者可能需要使用不同的常数。

<a id="b21"></a>

> \[教材直到[第 4.4 节](clrs-4-4.md)才说明如何处理这种情况。\]

<a id="b22"></a>

#### 例

<a id="b23"></a>

T(n) = 2T(n/2) + Θ(n)。若要证明上界 T(n) = 2T(n/2) + O(n)，则对于某个正常数 c，写成 T(n) ≤ 2T(n/2) + cn。

<a id="b24"></a>

要点：我们可以给渐近记号中隐含的常数（这里是 c）指定符号，但不能选择它的值，只能假设它足够大，能涵盖递归的基本情形。

<a id="b25"></a>

1\. 上界

<a id="b26"></a>

猜测：存在某个正常数 d，使得 T(n) ≤ dn lg n。这就是归纳假设。

<a id="b27"></a>

要点：对于归纳假设中的常数（这里是 d），我们既可以指定符号，也可以选择其值。归纳假设中的常数（d）可以依赖于渐近记号中隐含的常数（c）。

<a id="b28"></a>

代入：

<a id="b29"></a>

$$
\begin{aligned}T(n)&\le 2T\left(\frac{n}{2}\right)+cn\\&=2\left(d\frac n2\lg\frac n2\right)+cn\\&=dn\lg\frac n2+cn\\&=dn\lg n-dn+cn\\&\le dn\lg n\qquad\text{若 }-dn+cn\le 0,\end{aligned}
$$

<a id="b30"></a>

$$
d \ge  c
$$

<a id="b31"></a>

因此，T(n) = O(n lg n)。

<a id="b32"></a>

2\. 下界：对于某个正常数 c，写成 T(n) ≥ 2T(n/2) + cn。

<a id="b33"></a>

猜测：存在某个正常数 d，使得 T(n) ≥ dn lg n。

<a id="b34"></a>

代入：

<a id="b35"></a>

$$
\begin{aligned}T(n)&\ge 2T\left(\frac{n}{2}\right)+cn\\&=2\left(d\frac n2\lg\frac n2\right)+cn\\&=dn\lg\frac n2+cn\\&=dn\lg n-dn+cn\\&\ge dn\lg n\qquad\text{若 }-dn+cn\ge 0,\end{aligned}
$$

<a id="b36"></a>

$$
d \le  c
$$

<a id="b37"></a>

因此，T(n) = Ω(n lg n)。

<a id="b38"></a>

因此，T(n) = Θ(n lg n)。\[对于这个特定的递归式，证明上界和下界时都可以取 d = c。但并非总是如此。\] ∎

<a id="b39"></a>

### 减去一个低阶项

<a id="b40"></a>

有时猜对了渐近界，但证明时数学推导进行不下去。可以通过减去一个低阶项来解决这个问题。

<a id="b41"></a>

#### 例

<a id="b42"></a>

T(n) = 2T(n/2) + Θ(1)。猜测 T(n) = O(n)，并尝试证明当 n ≥ n<sub>0</sub> 时有 T(n) ≤ cn，其中 c, n<sub>0</sub> 由我们选取：

<a id="b43"></a>

$$
\begin{aligned}T(n)&\le2\left(c\left(\frac{n}{2}\right)\right)+\Theta(1)\\&=cn+\Theta(1).\end{aligned}
$$

<a id="b44"></a>

但无论如何选取 c，都不能由此得出 T(n) ≤ cn。

<a id="b45"></a>

可以尝试猜一个更大的上界，例如 T(n) = O(n<sup>2</sup>)，但没有必要。我们只差了一个低阶项 Θ(1)。试着在猜测中减去一个低阶项：T(n) ≤ cn − d，其中 d ≥ 0 是常数：

<a id="b46"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left(\frac{n}{2}\right)-d\right)+\Theta(1)\\&=cn-2d+\Theta(1)\\&\le cn-d-(d-\Theta(1))\\&\le cn-d\end{aligned}
$$

<a id="b47"></a>

只要 d 大于 Θ(1) 中的常数即可。

<a id="b48"></a>

为什么要减去一个低阶项，而不加上它？注意，这一项被减了两次。如果加上两次低阶项，结果就会离归纳假设更远。减去两次则得到 T(n) ≤ cn − d −(d − Θ(1))，很容易选取 d 使该不等式成立。

<a id="b49"></a>

要点：同样，我们既能给归纳假设中的常数 c 指定符号，也能选择它的值。对于要减去的常数 d，我们也可以指定符号并选择其值。

<a id="b50"></a>

### 使用渐近记号时要小心

<a id="b51"></a>

对递归式 T(n) = 2T(⌊n/2⌋) + Θ(n)，下面错误地证明了 T(n) = O(n)：

<a id="b52"></a>

$$
\begin{aligned}T(n)&\le2\cdot O\left(\left\lfloor \frac{n}{2}\right\rfloor\right)+\Theta(n)\\&=2\cdot O(n)+\Theta(n)\end{aligned}
$$

<a id="b53"></a>

$$
=O(n).
$$

⟸ 错误！

<a id="b54"></a>

这个“证明”改变了 Θ 记号中的常数。显式写出常数即可看出这一点。假设对所有 n ≥ n<sub>0</sub> 都有 T(n) ≤ cn：

<a id="b55"></a>

$$
\begin{aligned}T(n)&\le2\left(c\left\lfloor \frac{n}{2}\right\rfloor\right)+\Theta(n)\\&\le cn+\Theta(n),\end{aligned}
$$

<a id="b56"></a>

但 cn + Θ(n) &gt; cn。
