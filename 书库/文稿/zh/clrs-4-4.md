# 4.4 用递归树法求解递归式

原版第 144–153 页 · [English](../en/clrs-4-4.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 4.4 用递归树方法求解递归式 · 第 64 页

<a id="b0"></a>

虽然你可以用代入法证明递归式的某个解是正确的，但要作出合理的猜测却可能有些困难。这时，像我们在[第 2.3.2 节](clrs-2-3.md#b25)分析归并排序的递归式那样画出一棵递归树，会有所帮助。在递归树中，每个结点表示所有递归函数调用中某个子问题自身的代价。通常，先将树中每一层各结点的代价相加，得到每层的代价，再将各层的代价相加，求出所有递归层次的总代价。不过，有时要算出总代价还得多动点脑筋。

<a id="b1"></a>

递归树最适合用来培养直觉，帮助你作出合理的猜测，随后再用代入法验证。当然，如果在画递归树和求代价之和时一丝不苟，也可以直接用递归树证明递归式的解。不过，如果只是用它来作出合理的猜测，往往可以容许少许“马虎”，从而简化数学推导。之后用代入法验证猜测时，数学推导就应当严谨了。本节将展示如何用递归树求解递归式、作出合理的猜测，并培养对递归式的直觉。

<a id="b2"></a>

### 示例

<a id="b3"></a>

下面来看看如何利用递归树对下列递归式的解的上界作出合理的猜测：

<a id="b4"></a>

$$
T(n) = 3T\left(\frac{n}{4}\right) + \Theta (n^{2}).\tag{4.13}
$$

<a id="b5"></a>

[图 4.1](clrs-4-4.md#b7) 展示了如何为 <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/4) + <em>cn</em><sup>2</sup> 构造递归树，其中常数 <em>c</em> &gt; 0 是 Θ(<em>n</em><sup>2</sup>) 项中的上界常数。图 (a) 给出 <em>T</em> (<em>n</em>)，图 (b) 则把它展开成一棵表示该递归式的等价树。根结点处的 <em>cn</em><sup>2</sup> 项表示递归最顶层的代价，根的 3 棵子树分别表示规模为 <em>n</em>/4 的子问题产生的代价。图

<a id="b6"></a>

(c) 将图 (b) 中代价为 <em>T</em> (<em>n</em>/4) 的每个结点展开，展示了这一过程再向前推进一步的情形。根的 3 个孩子各自的代价均为 <em>c</em>(<em>n</em>/4)<sup>2</sup>。我们继续展开树中的每个结点，按照递归式将其分解为各个组成部分。

<a id="b7"></a>

![Figure 4.1 Constructing a recursion tree for the recurrence T (n) = 3T (n/4) + cn2. Par…](../../assets/credA/i2768-zh.svg)

<a id="b8"></a>

<strong>[图 4.1](clrs-4-4.md#b7)</strong> 为递归式 <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/4) + <em>cn</em><sup>2</sup> 构造递归树。图 (a) 给出 <em>T</em> (<em>n</em>)，在图 (b)–(d) 中将它逐步展开，形成递归树。图 (d) 中完全展开的树的高度为 log<sub>4</sub> <em>n</em>。

<a id="b9"></a>

由于每下降一层，子问题的规模就缩小到原来的 1/4，因此递归最终一定会到达满足 <em>n</em> &lt; <em>n</em><sub>0</sub> 的基本情况。按照约定，基本情况是当 <em>n</em> &lt; <em>n</em><sub>0</sub> 时有 <em>T</em> (<em>n</em>) = Θ(1)，其中 <em>n</em><sub>0</sub> &gt; 0 可以是任何足够大、能使递归式有明确定义的阈值常数。不过，为了便于直观理解，我们稍微简化一下数学推导。假设 <em>n</em> 恰好是 4 的整数次幂，且基本情况为 <em>T</em> (1) = Θ(1)。事实表明，这些假设不影响渐近解。

<a id="b10"></a>

这棵递归树有多高？深度为 <em>i</em> 的结点所对应的子问题规模为 <em>n</em>/4<sup><em>i</em></sup>。从根开始沿树向下走，当 <em>n</em>/4<sup><em>i</em></sup> = 1 时，或者等价地说，当 <em>i</em> = log<sub>4</sub> <em>n</em> 时，子问题的规模就达到 <em>n</em> = 1。因此，树的内部结点位于深度 0，1，2，…，log<sub>4</sub> <em>n</em> – 1 处，叶结点位于深度 log<sub>4</sub> <em>n</em> 处。

<a id="b11"></a>

[图 4.1](clrs-4-4.md#b7)(d) 给出了树中每一层的代价。每一层的结点数都是上一层的 3 倍，因此深度为 <em>i</em> 的结点有 3<sup><em>i</em></sup> 个。由于每远离根一层，子问题的规模就缩小到原来的 1/4，因此在深度 <em>i</em> = 0, 1, 2，…，log<sub>4</sub> <em>n</em> – 1 处，每个内部结点的代价为 <em>c</em>(<em>n</em>/4<sup><em>i</em></sup>)<sup>2</sup>。两者相乘可知，给定深度 <em>i</em> 处所有结点的总代价为 3<sup><em>i</em></sup><em>c</em>(<em>n</em>/4<sup><em>i</em></sup>)<sup>2</sup> = (3/16)<sup><em>i</em></sup><em>cn</em><sup>2</sup>。最底层的深度为 log<sub>4</sub> <em>n</em>，有 3<sup>log<sub>4</sub> n</sup> = n<sup>log<sub>4</sub> 3</sup> 个叶结点（利用了第 66 页的式 (3.21)）。每个叶结点贡献 Θ(1) 的代价，因此叶结点的总代价为 Θ(n<sup>log<sub>4</sub> 3</sup>)。

<a id="b12"></a>

现在将所有层的代价相加，求得整棵树的代价：

<a id="b13"></a>

$$
\begin{aligned}T(n)&=cn^2+\frac3{16}cn^2+\left(\frac3{16}\right)^2cn^2+\cdots+\left(\frac3{16}\right)^{\log_4 n}cn^2+\Theta(n^{\log_4 3})\\&=\sum_{i=0}^{\log_4 n}\left(\frac3{16}\right)^i cn^2+\Theta(n^{\log_4 3})\\&<\sum_{i=0}^{\infty}\left(\frac3{16}\right)^i cn^2+\Theta(n^{\log_4 3})\\&=\frac{1}{1-\left(\frac{3}{16}\right)}cn^2+\Theta(n^{\log_4 3})\qquad\text{（由第 1142 页的式（A.7））}\\&=\frac{16}{13}cn^2+\Theta(n^{\log_4 3})\\&=O(n^2)\qquad(\Theta(n^{\log_4 3})=O(n^{0.8})=O(n^2))\,.\end{aligned}
$$

<a id="b14"></a>

我们由此猜测原递归式的解为 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>)。在这个例子中，<em>cn</em><sup>2</sup> 的系数构成一个递减的等比级数。由式 (A.7) 可知，这些系数之和以常数 16/13 为上界。由于根结点对总代价的贡献为 <em>cn</em><sup>2</sup>，根结点的代价在整棵树的总代价中占主导地位。

<a id="b15"></a>

事实上，如果 <em>O</em>(<em>n</em><sup>2</sup>) 确实是这个递归式的上界（我们马上就会验证这一点），那么它一定是紧界。为什么呢？第一次递归调用贡献了 Θ(<em>n</em><sup>2</sup>) 的代价，因此 Ω(<em>n</em><sup>2</sup>) 一定是这个递归式的下界。

<a id="b16"></a>

现在用代入法验证我们的猜测是正确的，即 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>) 是递归式 <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/4)+Θ(<em>n</em><sup>2</sup>) 的上界。我们想证明，对于某个常数 <em>d</em> &gt; 0，有 <em>T</em> (<em>n</em>) ≤ <em>dn</em><sup>2</sup>。沿用先前的常数 <em>c</em> &gt; 0，得到

<a id="b17"></a>

$$
\begin{aligned}T (n) &\le 3T \left(\frac{n}{4}\right) + cn^{2}\\&\le 3d\left(\frac{n}{4}\right)^{2} + cn^{2}\\&= {\frac3{16}dn^2+cn^2}\end{aligned}
$$

<a id="b18"></a>

$$
\le  dn^{2},\allowbreak
$$

<a id="b19"></a>

其中，只要选取 <em>d</em> ≥ (16/13)<em>c</em>，最后一步就成立。

<a id="b20"></a>

对于归纳的基本情况，令 <em>n</em><sub>0</sub> &gt; 0 为足够大的阈值常数，使得在规定当 <em>n</em> &lt; <em>n</em><sub>0</sub> 时 <em>T</em> (<em>n</em>) = Θ(1) 之后，递归式有明确定义。我们可以选取足够大的 <em>d</em>，使 <em>d</em> 不小于 Θ 所隐藏的常数。这样，当 1 ≤ <em>n</em> &lt; <em>n</em><sub>0</sub> 时就有 <em>dn</em><sup>2</sup> ≥ <em>d</em> ≥ <em>T</em> (<em>n</em>)，从而完成了对基本情况的证明。

<a id="b21"></a>

刚才的代入法证明涉及两个明确给出名称的常数 <em>c</em> 和 <em>d</em>。我们用 <em>c</em> 来表示 Θ 记号所隐藏并保证存在的上界常数。<em>c</em> 是给定的，不能随意选取。不过，对于任何这样的 <em>c</em>，任意常数 <em>c</em><sup>′</sup> ≥ <em>c</em> 也都符合要求。我们还给常数 <em>d</em> 起了名字，但可以根据需要自由地为它选取任何合适的值。在本例中，<em>d</em> 的值恰好依赖于 <em>c</em> 的值，这没有问题，因为只要 <em>c</em> 是常数，<em>d</em> 就也是常数。

<a id="b22"></a>

### 一个不规则的例子

<a id="b23"></a>

下面再看一个更不规则的例子，求出它的渐近上界。[图 4.2](clrs-4-4.md#b27) 给出了下列递归式的递归树：

<a id="b24"></a>

$$
T(n) = T\left(\frac{n}{3}\right) + T\left(\frac{2n}{3}\right) + \Theta (n).\tag{4.14}
$$

<a id="b25"></a>

这棵递归树不平衡，从根到不同叶结点的路径长度各不相同。在任意一个结点处，向左走得到的子问题规模是原来的 1/3，向右走得到的子问题规模是原来的 2/3。

<a id="b26"></a>

设 <em>n</em><sub>0</sub> &gt; 0 为隐含的阈值常数，使得 <em>T</em>(<em>n</em>) = Θ(1)（当 0 &lt; <em>n</em> &lt; <em>n</em><sub>0</sub> 时），并用 <em>c</em> 表示在 <em>n</em> ≥ <em>n</em><sub>0</sub> 时 Θ(<em>n</em>) 项所隐含的上界常量。这里其实有两个常量 <em>n</em><sub>0</sub>，其中一个是递归式的阈值，另一个是 Θ 记号的阈值，因此我们取两者中较大的一个作为 <em>n</em><sub>0</sub>。

<a id="b27"></a>

![Figure 4.2 A recursion tree for the recurrence T (n) = T (n/3) + T (2n/3) + cn.](../../assets/clrs/i2784.jpg)

<a id="b28"></a>

<strong>[图 4.2](clrs-4-4.md#b27)</strong> 递归式 <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/3) + <em>T</em> (2<em>n</em>/3) + <em>cn</em> 的递归树。

<a id="b29"></a>

沿树的最右侧从上往下就能确定树的高度。这条路径对应的子问题规模依次为 <em>n</em>, (2/3)<em>n</em>, (4/9)<em>n</em>，…，Θ(1)，代价的上界分别为 <em>cn</em>, <em>c</em>(2<em>n</em>/3), <em>c</em>(4<em>n</em>/9)，…，Θ(1)。当 (2/3)<sup><em>h</em></sup><em>n</em> &lt; <em>n</em><sub>0</sub> ≤ (2/3)<sup><em>h</em>–1</sup><em>n</em> 时，我们就到达了最右侧的叶结点。此时 <em>h</em> = ⌊log<sub>3/2</sub>(<em>n</em>/<em>n</em><sub>0</sub>)⌋ + 1，因为令 <em>x</em> = log<sub>3/2</sub> (<em>n</em>/<em>n</em><sub>0</sub>)，利用第 64 页式 (3.2) 中向下取整的界，可得 (2/3)<sup><em>h</em></sup><em>n</em> = (2/3)<sup>⌊<em>x</em>⌋+1</sup><em>n</em> &lt; (2/3)<sup><em>x</em></sup><em>n</em> = (<em>n</em><sub>0</sub>/<em>n</em>)<em>n</em> = <em>n</em><sub>0</sub> 和 (2/3)<sup><em>h</em>–1</sup><em>n</em> = (2/3)<sup>⌊<em>x</em>⌋</sup><em>n</em> &gt; (2/3)<sup><em>x</em></sup><em>n</em> = (<em>n</em><sub>0</sub>/<em>n</em>)<em>n</em> = <em>n</em><sub>0</sub>。因此，树高为 <em>h</em> = Θ(lg <em>n</em>)。

<a id="b30"></a>

现在可以看出上界了。暂且把叶结点放在一边。对每层所有内部结点的代价求和，每层至多为 <em>cn</em>，再乘以树高 Θ(lg <em>n</em>)，得到全部内部结点的总代价为 <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b31"></a>

剩下要处理的是递归树的叶结点，它们代表基本情形，每个的代价为 Θ(1)。叶结点有多少个呢？由于这棵递归树包含在一棵高度为 <em>h</em> = ⌊log<sub>3/2</sub>(<em>n</em>/<em>n</em><sub>0</sub>)⌋ + 1 的完美二叉树中，自然会想到用这棵完美二叉树的叶结点数作为上界。但这样得到的界并不好。完美二叉树在根处有 1 个结点，在深度 1 处有 2 个结点，一般地，在深度 <em>k</em> 处有 2<sup><em>k</em></sup> 个结点。由于高度为 <em>h</em> = ⌊log<sub>3/2</sub> <em>n</em>⌋ + 1，完美二叉树共有 2<sup>h</sup> = 2<sup>⌊log<sub>3/2</sub> n⌋+1</sup> ≤ 2n<sup>log<sub>3/2</sub> 2</sup> 个叶结点，这就是递归树的叶结点数的一个上界。由于每个叶结点的代价为 Θ(1)，按这一分析，递归树中所有叶结点的总代价为 O(n<sup>log<sub>3/2</sub> 2</sup>) = O(n<sup>1.71</sup>)，这个界的渐近量级高于全部内部结点的代价 <em>O</em>(<em>n</em> lg <em>n</em>)。事实上，我们马上就会看到，这个界并不紧。递归树中所有叶结点的代价为 <em>O</em>(<em>n</em>)，渐近量级低于 <em>O</em>(<em>n</em> lg <em>n</em>)。换句话说，占主导地位的是内部结点的代价，而非叶结点的代价。

<a id="b32"></a>

我们也可以就此打住，直接用代入法证明 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)，无须分析叶结点。这种方法行得通（见[练习 4.4-3](clrs-4-4.md#b47)），但弄清这棵递归树有多少个叶结点仍然很有启发。你可能会遇到叶结点的代价超过内部结点的代价、占据主导地位的递归式。到那时，有过分析叶结点数量的经验，处理起来就会更有把握。

<a id="b33"></a>

为了弄清实际有多少个叶结点，我们为 <em>T</em> (<em>n</em>) 的递归树中的叶结点数写出递归式 <em>L</em>(<em>n</em>)。由于 <em>T</em> (<em>n</em>) 的递归树中的叶结点要么属于根的左子树，要么属于根的右子树，因此有

<a id="b34"></a>

$$
L(n)=\begin{cases}1&\text{若 }n<n_0\,,\\L\left(\frac{n}{3}\right)+L\left(\frac{2n}{3}\right)&\text{若 }n\ge n_0\,.\end{cases}\tag{4.15}
$$

<a id="b35"></a>

这个递归式与递归式 (4.14) 相似，但少了 Θ(<em>n</em>) 项，并且明确给出了基本情形。正因为省去了 Θ(<em>n</em>) 项，这个递归式容易求解得多。下面用代入法证明其解为 <em>L</em>(<em>n</em>) = <em>O</em>(<em>n</em>)。取归纳假设为 <em>L</em>(<em>n</em>) ≤ <em>dn</em>，其中 <em>d</em> &gt; 0 是某个常量，并假设该归纳假设对所有小于 <em>n</em> 的值都成立，则有

<a id="b36"></a>

$$
\begin{aligned}L(n) &= L\left(\frac{n}{3}\right) + L\left(\frac{2n}{3}\right)\\&\le \frac{dn}{3} + 2\frac{(dn)}{3}\\&\le  dn,\allowbreak\end{aligned}
$$

<a id="b37"></a>

这对任意 <em>d</em> &gt; 0 都成立。现在可以选取足够大的 <em>d</em> 使基本情形（当 0 &lt; <em>n</em> &lt; <em>n</em><sub>0</sub> 时 <em>L</em>(<em>n</em>) = 1）也成立，这里取 <em>d</em> = 1 即可。至此，我们就用代入法证明了叶结点数的上界。（[练习 4.4-2](clrs-4-4.md#b46) 要求你证明 <em>L</em>(<em>n</em>) = Θ(<em>n</em>)。）

<a id="b38"></a>

回到关于 <em>T</em> (<em>n</em>) 的递归式 (4.14)，现在很明显，各层叶结点的总代价必为 <em>L</em>(<em>n</em>) · Θ(1) = Θ(<em>n</em>)。我们已经推导出内部结点的代价的界为 <em>O</em>(<em>n</em> lg <em>n</em>)，因此递归式 (4.14) 的解为 <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>) + Θ(<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>)。（[练习 4.4-3](clrs-4-4.md#b47) 要求你证明 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。）

<a id="b39"></a>

对于用递归树得到的任何界，最好都用代入法验证一下，尤其是在做了简化假设的情况下。另一种截然不同的策略是使用更有力的数学工具，通常是下一节的主方法（遗憾的是，它不适用于递归式 (4.14)）或 Akra-Bazzi 方法（它适用于该递归式，但需要用到微积分）。即使采用了强有力的方法，递归树仍能帮助你更直观地理解复杂数学推导背后的原理。

<a id="b40"></a>

### 练习

<a id="b41"></a>

<strong>4.4-1</strong> 对下面每个递归式，画出递归树的草图，猜测其解的一个较好的渐近上界，再用代入法验证你的答案。

[答案](clrs-sup-3-s-4-4-1.md#b0) · [手册](clrs-sup-2-s-4-4-1.md#b0)

<a id="b42"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + <em>n</em><sup>3</sup>.

<a id="b43"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/3) + <em>n</em>.

<a id="b44"></a>

<strong><em>c.</em></strong> <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2) + <em>n</em>.

<a id="b45"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em> – 1) + 1.

<a id="b46"></a>

<strong>4.4-2</strong> 用代入法证明递归式 (4.15) 的渐近下界为 <em>L</em>(<em>n</em>) = Ω(<em>n</em>)。由此得出 <em>L</em>(<em>n</em>) = Θ(<em>n</em>)。

[答案](clrs-sup-3-s-4-4-2.md#b0) · [手册](clrs-sup-2-s-4-4-2.md#b0)

<a id="b47"></a>

<strong>4.4-3</strong> 用代入法证明递归式 (4.14) 的解满足 <em>T</em> (<em>n</em>) = Ω(<em>n</em> lg <em>n</em>)。由此得出 <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)。

[答案](clrs-sup-3-s-4-4-3.md#b0) · [手册](clrs-sup-2-s-4-4-3.md#b0)

<a id="b48"></a>

<strong>4.4-4</strong> 利用递归树对递归式 <em>T</em> (<em>n</em>) = <em>T</em> (<em>αn</em>)+<em>T</em> ((1–<em>α</em>)<em>n</em>)+Θ(<em>n</em>) 的解做出合理猜测，并说明依据，其中 <em>α</em> 是满足 0 &lt; <em>α</em> &lt; 1 的常量。

[答案](clrs-sup-3-s-4-4-4.md#b0) · [手册](clrs-sup-2-s-4-4-4.md#b0)
