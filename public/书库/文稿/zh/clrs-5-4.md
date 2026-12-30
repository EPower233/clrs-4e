# ★ 5.4 概率分析与指示随机变量的进一步应用

原版第 202–219 页 · [English](../en/clrs-5-4.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 5.4 概率分析和指示器随机变量的进一步使用 · 第 87 页

<a id="b0"></a>

本节是进阶内容，将通过 4 个例子进一步阐明概率分析。第一个例子确定一个有 <em>k</em> 个人的房间里有两个人生日相同的概率。第二个例子考察将球随机投入箱子时会出现什么情况。第三个例子研究抛硬币时连续出现正面的“一连串”结果。最后一个例子分析雇用问题的一种变体，在这个变体中，你必须在尚未面试完所有候选人时就作出决定。

<a id="b1"></a>

### 5.4.1 生日悖论

<a id="b2"></a>

第一个例子是生日悖论。一个房间里要有多少人，其中有两个人在一年中的同一天出生的概率才会达到 50%？答案小得令人惊讶。我们将会看到，悖论之处就在于，这个人数实际上远少于一年的天数，甚至远少于一年天数的一半。

<a id="b3"></a>

为了回答这个问题，我们用整数 1，2，…，<em>k</em> 给房间里的人编号，其中 <em>k</em> 为房间里的人数。我们不考虑闰年，假设每年都有 <em>n</em> = 365 天。对于 <em>i</em> = 1, 2，…，<em>k</em>，令 <em>b</em><sub><em>i</em></sub> 表示第 <em>i</em> 个人的生日在一年中的第几天，其中 1 ≤ <em>b</em><sub><em>i</em></sub> ≤ <em>n</em>。我们还假设生日均匀分布在一年中的 <em>n</em> 天里，因此对于 <em>i</em> = 1, 2，…，<em>k</em> 和 <em>r</em> = 1, 2，…，<em>n</em>，都有 Pr {<em>b</em><sub><em>i</em></sub> = <em>r</em>} = 1/<em>n</em>。

<a id="b4"></a>

给定两个人，例如 <em>i</em> 和 <em>j</em>，他们生日相同的概率取决于生日的随机选取是否相互独立。从现在起，我们假设各人的生日相互独立，因此 <em>i</em> 和 <em>j</em> 的生日都在第 <em>r</em> 天的概率为

<a id="b5"></a>

$$
\begin{aligned}\Pr\{b_i=r\text{ 且 }b_j=r\}&=\Pr\{b_i=r\}\Pr\{b_j=r\}\\&=\frac1{n^2}\,.\end{aligned}
$$

<a id="b6"></a>

于是，两人的生日在同一天的概率为

<a id="b7"></a>

$$
\begin{aligned}\Pr\{b_i=b_j\}&=\sum_{r=1}^n\Pr\{b_i=r\text{ 且 }b_j=r\}\\&=\sum_{r=1}^n\frac1{n^2}\\&=\frac1n\,.\end{aligned}\tag{5.7}
$$

<a id="b8"></a>

更直观地说，一旦选定了 <em>b</em><sub><em>i</em></sub>，选出的 <em>b</em><sub><em>j</em></sub> 恰好是同一天的概率就是 1/<em>n</em>。只要生日相互独立，<em>i</em> 和 <em>j</em> 生日相同的概率就等于其中一人的生日落在某一给定日期的概率。

<a id="b9"></a>

要分析 <em>k</em> 个人中至少有 2 个人生日相同的概率，可以考察其对立事件。至少有两个人生日相同的概率，等于 1 减去所有人的生日各不相同的概率。<em>k</em> 个人生日各不相同这一事件 <em>B</em><sub><em>k</em></sub> 为

<a id="b10"></a>

$$
B_k=\bigcap_{i=1}^k A_i\,,
$$

<a id="b11"></a>

其中 <em>A</em><sub><em>i</em></sub> 表示这样的事件：对于所有 <em>j</em> &lt; <em>i</em>，第 <em>i</em> 个人的生日都与第 <em>j</em> 个人的生日不同。由于可以写成 <em>B</em><sub><em>k</em></sub> = <em>A</em><sub><em>k</em></sub> ∩ <em>B</em><sub><em>k</em>–1</sub>，由第 1189 页的式 (C.18) 得到递归式

<a id="b12"></a>

$$
\Pr \{ B_{k}\}  = \Pr \{ B_{k-1}\}  \Pr \{ A_{k} ∣ B_{k-1}\} ,\allowbreak \tag{5.8}
$$

<a id="b13"></a>

其中取 Pr {<em>B</em><sub>1</sub>} = Pr {<em>A</em><sub>1</sub>} = 1 为初始条件。换句话说，生日 <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>，…，<em>b</em><sub><em>k</em></sub> 各不相同的概率等于以下两个概率之积：生日 <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>，…，<em>b</em><sub><em>k</em>–1</sub> 各不相同的概率，以及在 <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>，…，<em>b</em><sub><em>k</em>–1</sub> 各不相同的条件下，对所有 <em>i</em> = 1, 2，…，<em>k</em> – 1 都有 <em>b</em><sub><em>k</em></sub> ≠ <em>b</em><sub><em>i</em></sub> 的概率。

<a id="b14"></a>

如果 <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>，…，<em>b</em><sub><em>k</em>–1</sub> 各不相同，那么对于所有 <em>i</em> = 1, 2，…，<em>k</em> – 1 都有 <em>b</em><sub><em>k</em></sub> ≠ <em>b</em><sub><em>i</em></sub> 的条件概率为 Pr {<em>A</em><sub><em>k</em></sub> | <em>B</em><sub><em>k</em>–1</sub>} = (<em>n</em> – <em>k</em> + 1)/<em>n</em>，因为 <em>n</em> 天中尚有 <em>n</em> – (<em>k</em> – 1) 天未被占用。反复应用递归式 (5.8)，得到

<a id="b15"></a>

$$
\begin{aligned}\Pr\{B_k\}&=\Pr\{B_{k-1}\}\Pr\{A_k\mid B_{k-1}\}\\&=\Pr\{B_{k-2}\}\Pr\{A_{k-1}\mid B_{k-2}\}\Pr\{A_k\mid B_{k-1}\}\\&\ \vdots\\&=\Pr\{B_1\}\Pr\{A_2\mid B_1\}\Pr\{A_3\mid B_2\}\cdots\Pr\{A_k\mid B_{k-1}\}\\&=1\cdot\left(\frac{n-1}n\right)\left(\frac{n-2}n\right)\cdots\left(\frac{n-k+1}n\right)\\&=1\cdot\left(1-\frac1n\right)\left(1-\frac2n\right)\cdots\left(1-\frac{k-1}n\right)\,.\end{aligned}
$$

<a id="b16"></a>

利用第 66 页的不等式 (3.14)，即 1 + <em>x</em> ≤ <em>e</em><sup><em>x</em></sup>，得到

<a id="b17"></a>

$$
\begin{aligned}\Pr\{B_k\}&\le e^{-\frac{1}{n}}e^{-\frac{2}{n}}\cdots e^{-\frac{(k-1)}{n}}\\&=e^{-\sum_{i=1}^{k-1}\frac{i}{n}}\\&=e^{-\frac{k(k-1)}{2n}}\\&\le\frac12\end{aligned}
$$

<a id="b18"></a>

其中 –<em>k</em>(<em>k</em> – 1)/2<em>n</em> ≤ ln(1/2)。当 <em>k</em>(<em>k</em> – 1) ≥ 2<em>n</em> ln 2，即解二次方程得到 k ≥ (1 + √(1 + (8 ln 2)n))/2 时，<em>k</em> 个人生日各不相同的概率至多为 1/2。若 <em>n</em> = 365，必须有 <em>k</em> ≥ 23。

<a id="b19"></a>

因此，如果房间里至少有 23 个人，那么其中至少有两个人生日相同的概率就至少为 1/2。由于火星上的一年有 669 个火星日，要达到同样的效果，需要 31 个火星人。

<a id="b20"></a>

### 用指示随机变量进行分析

<a id="b21"></a>

利用指示随机变量可以对生日悖论作出更简单但近似的分析。对于房间里的 <em>k</em> 个人中的每一对 (<em>i</em>, <em>j</em>)，其中 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>k</em>，将指示随机变量 <em>X</em><sub><em>ij</em></sub> 定义为

<a id="b22"></a>

$$
\begin{aligned}X_{ij}&=\mathrm I\{\text{第 }i\text{ 人和第 }j\text{ 人的生日相同}\}\\&=\begin{cases}1&\text{若第 }i\text{ 人和第 }j\text{ 人的生日相同}\,,\\0&\text{其他情况}\,.\end{cases}\end{aligned}
$$

<a id="b23"></a>

由式 (5.7)，两个人生日相同的概率是 1/<em>n</em>，因此根据第 130 页的[引理 5.1](clrs-5-2.md#b7)，有

<a id="b24"></a>

$$
\begin{aligned}\mathrm E[X_{ij}]&=\Pr\{\text{第 }i\text{ 个人与第 }j\text{ 个人生日相同}\}\\&=\frac1n.\end{aligned}
$$

<a id="b25"></a>

令随机变量 <em>X</em> 表示生日相同的人有多少对，则有

<a id="b26"></a>

$$
X=\sum_{i=1}^{k-1}\sum_{j=i+1}^k X_{ij}\,.
$$

<a id="b27"></a>

对两边取期望并应用期望的线性性质，得到

<a id="b28"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^{k-1}\sum_{j=i+1}^k X_{ij}\right]\\&=\sum_{i=1}^{k-1}\sum_{j=i+1}^k \mathrm E[X_{ij}]\\&=\binom k2\frac1n\\&=\frac{k(k-1)}{2n}\,.\end{aligned}
$$

<a id="b29"></a>

因此，当 <em>k</em>(<em>k</em> – 1) ≥ 2<em>n</em> 时，生日相同的人对数的期望至少为 1。于是，只要房间里至少有 √(2n) + 1 个人，就可以期望至少有两个人生日相同。取 <em>n</em> = 365，若 <em>k</em> = 28，则生日相同的人对数的期望为 (28 · 27)/(2 · 365) ≈ 1.0356。因此，至少有 28 个人时，就可以期望找到至少一对生日相同的人。在一年有 669 天的火星上，则至少需要 38 个火星人。

<a id="b30"></a>

第一次分析只用到了概率，确定了要使存在一对生日相同的人的概率超过 1/2 需要多少人。第二次分析用到了指示随机变量，确定了要使生日相同的人对数的期望达到 1 需要多少人。虽然两种情形的具体人数不同，但在渐近意义上相同，均为 Θ(√n)。

<a id="b31"></a>

### 5.4.2 投球入箱问题

<a id="b32"></a>

考虑这样一个过程，把相同的球随机投入 <em>b</em> 个箱子，箱子编号为 1，2，…，<em>b</em>。各次投球相互独立，每次投入的球落入各个箱子的可能性都相同。投出的球落入任一指定箱子的概率是 1/<em>b</em>。如果把投球过程看作一系列伯努利试验（见附录 C.4），把球落入指定箱子视为成功，那么每次试验成功的概率都是 1/<em>b</em>。这个模型对于分析散列（见[第 11 章](clrs-11.md)）特别有用。利用它还可以回答关于投球过程的各种有趣问题。（[思考题 C-2](clrs-c-problems.md#b28) 提出了更多关于球与箱子的问题。）

<a id="b33"></a>

- 有多少个球落入某个指定的箱子？落入指定箱子的球数服从二项分布 <em>b</em> (<em>k</em>;<em>n</em>, 1/<em>b</em>)。如果投出 <em>n</em> 个球，第 1199 页的式 (C.41) 告诉我们，落入指定箱子的球数的期望值为 <em>n</em>/<em>b</em>。

<a id="b34"></a>

- 平均要投多少个球，才能使某个指定的箱子里有球？直到指定箱子接到一个球为止的投球次数服从成功概率为 1/<em>b</em> 的几何分布。由第 1197 页的式 (C.36)，直到成功为止的投球次数的期望值为 1/(1/<em>b</em>) = <em>b</em>。

<a id="b35"></a>

- 需要投多少个球，才能使每个箱子里都至少有一个球？我们把球落入空箱子的一次投球称为一次“命中”。我们想知道，命中 <em>b</em> 次所需的投球次数的期望值 <em>n</em> 是多少。

<a id="b36"></a>

我们可以根据命中情况将 <em>n</em> 次投球划分为若干阶段。第 <em>i</em> 阶段包括第 (<em>i</em> – 1) 次命中之后直到第 <em>i</em> 次命中为止的所有投球，包括后一次命中在内。第 1 阶段只包含第一次投球，因为所有箱子都空着时，投球必定命中。第 <em>i</em> 阶段中每次投球前，都有 <em>i</em> – 1 个箱子装有球，另有 <em>b</em> – <em>i</em> + 1 个箱子是空的。因此，第 <em>i</em> 阶段中每次投球命中的概率都是 (<em>b</em> – <em>i</em> + 1)/<em>b</em>。

<a id="b37"></a>

令 <em>n</em><sub><em>i</em></sub> 表示第 <em>i</em> 阶段的投掷次数。命中 <em>b</em> 次所需的投掷次数为 n = ∑<sub>i=1</sub><sup>b</sup> n<sub>i</sub>。每个随机变量 <em>n</em><sub><em>i</em></sub> 都服从成功概率为 (<em>b</em> – <em>i</em> + 1)/<em>b</em> 的几何分布，因此由式 (C.36) 得

<a id="b38"></a>

$$
\mathrm E[n_i]=\frac b{b-i+1}\,.
$$

<a id="b39"></a>

由期望的线性性质，有

<a id="b40"></a>

$$
\begin{aligned}\mathrm E[n]&=\mathrm E\left[\sum_{i=1}^b n_i\right]\\&=\sum_{i=1}^b\mathrm E[n_i]\\&=\sum_{i=1}^b\frac b{b-i+1}\\&=b\sum_{i=1}^b\frac1i&&\text{（由第 1144 页的式（A.14））}\\&=b(\ln b+O(1))&&\text{（由第 1142 页的式（A.9））}\,.\end{aligned}
$$

<a id="b41"></a>

因此，大约要投 <em>b</em> ln <em>b</em> 次球，才能预期每个箱子里都有球。这个问题也称为集券问题。它告诉我们，如果想集齐 <em>b</em> 种不同的优惠券，预计需要随机获得大约 <em>b</em> ln <em>b</em> 张优惠券才能成功。

<a id="b42"></a>

### 5.4.3 连续出现正面的次数

<a id="b43"></a>

假设你抛掷一枚均匀硬币 <em>n</em> 次。你预期看到的最长连续正面序列有多长？我们将分别证明上界和下界，说明答案是 Θ(lg <em>n</em>)。

<a id="b44"></a>

首先证明最长连续正面序列的期望长度是 <em>O</em>(lg <em>n</em>)。每次抛掷硬币时正面朝上的概率为 1/2。令 <em>A</em><sub><em>ik</em></sub> 表示从第 <em>i</em> 次抛掷开始连续出现至少 <em>k</em> 次正面这一事件。更确切地说，它表示连续 <em>k</em> 次抛掷，即第 <em>i</em>, <em>i</em> + 1，…，<em>i</em> + <em>k</em> – 1 次抛掷，结果全为正面这一事件，其中 1 ≤ <em>k</em> ≤ <em>n</em> 且 1 ≤ <em>i</em> ≤ <em>n</em> – <em>k</em> + 1。由于各次抛掷相互独立，对任一给定事件 <em>A</em><sub><em>ik</em></sub>，<em>k</em> 次抛掷全部为正面的概率是

<a id="b45"></a>

$$
\begin{aligned}&\Pr\{A_{ik}\}=\frac1{2^k}\,.\\&\text{当 }k=2\lceil\lg n\rceil\,,\\&\begin{aligned}\Pr\{A_{i,2\lceil\lg n\rceil}\}&=\frac1{2^{2\lceil\lg n\rceil}}\\&\le\frac1{2^{2\lg n}}\\&=\frac1{n^2}\,,\end{aligned}\end{aligned}\tag{5.9}
$$

<a id="b46"></a>

因此，从位置 <em>i</em> 开始出现长度至少为 2 ⌈lg <em>n</em>⌉ 的连续正面序列的概率相当小。这样的序列至多可以从 <em>n</em> – 2 ⌈lg <em>n</em>⌉ + 1 个位置开始。因此，在任意位置开始出现长度至少为 2 ⌈lg <em>n</em>⌉ 的连续正面序列的概率为

<a id="b47"></a>

$$
\begin{aligned}&\Pr\left\{\bigcup_{i=1}^{n-2\lceil\lg n\rceil+1}A_{i,2\lceil\lg n\rceil}\right\}\\&\qquad\le\sum_{i=1}^{n-2\lceil\lg n\rceil+1}\Pr\{A_{i,2\lceil\lg n\rceil}\}&&\text{（由第 1190 页的布尔不等式（C.21））}\\&\qquad\le\sum_{i=1}^{n-2\lceil\lg n\rceil+1}\frac1{n^2}\\&\qquad<\sum_{i=1}^n\frac1{n^2}\\&\qquad=\frac1n\,.\end{aligned}\tag{5.10}
$$

<a id="b48"></a>

我们可以用不等式 (5.10) 为最长连续正面序列的长度定界。对于 <em>j</em> = 0, 1, 2，…，<em>n</em>，令 <em>L</em><sub><em>j</em></sub> 表示最长连续正面序列的长度恰好为 <em>j</em> 这一事件，令 <em>L</em> 表示最长连续正面序列的长度。由期望值的定义，有

<a id="b49"></a>

$$
\mathrm E[L]=\sum_{j=0}^n j\Pr\{L_j\}\,.\tag{5.11}
$$

<a id="b50"></a>

可以尝试像推导不等式 (5.10) 那样求出每个 Pr {<em>L</em><sub><em>j</em></sub>} 的上界，并用来估计这个和式。遗憾的是，这种方法得出的界较松。不过，凭借上述分析带来的一些直观认识，我们可以得到一个较好的界。式 (5.11) 的和式中，没有任何一项的两个因子 <em>j</em> 和 Pr {<em>L</em><sub><em>j</em></sub>} 都很大。为什么？当 <em>j</em> ≥ 2 ⌈lg <em>n</em>⌉ 时，Pr {<em>L</em><sub><em>j</em></sub>} 很小，而当 <em>j</em> &lt; 2 ⌈lg <em>n</em>⌉ 时，<em>j</em> 相当小。更准确地说，由于 <em>j</em> = 0, 1，…，<em>n</em> 所对应的事件 <em>L</em><sub><em>j</em></sub> 互不相交，因此从某个位置开始连续出现至少 2 ⌈lg <em>n</em>⌉ 次正面的概率为 ∑<sub>j=2⌈lg n⌉</sub><sup>n</sup> Pr{L<sub>j</sub>}。不等式 (5.10) 告诉我们，从某个位置开始连续出现至少 2 ⌈lg <em>n</em>⌉ 次正面的概率小于 1/<em>n</em>，这意味着 ∑<sub>j=2⌈lg n⌉</sub><sup>n</sup> Pr{L<sub>j</sub>} &lt; 1/n。此外，注意到 ∑<sub>j=0</sub><sup>n</sup> Pr{L<sub>j</sub>} = 1，可得 ∑<sub>j=0</sub><sup>2⌈lg n⌉−1</sup> Pr{L<sub>j</sub>} ≤ 1。于是得到

<a id="b51"></a>

$$
\begin{aligned}\mathrm E[L]&=\sum_{j=0}^n j\Pr\{L_j\}\\&=\sum_{j=0}^{2\lceil\lg n\rceil-1}j\Pr\{L_j\}+\sum_{j=2\lceil\lg n\rceil}^n j\Pr\{L_j\}\\&<\sum_{j=0}^{2\lceil\lg n\rceil-1}(2\lceil\lg n\rceil)\Pr\{L_j\}+\sum_{j=2\lceil\lg n\rceil}^n n\Pr\{L_j\}\\&=2\lceil\lg n\rceil\sum_{j=0}^{2\lceil\lg n\rceil-1}\Pr\{L_j\}+n\sum_{j=2\lceil\lg n\rceil}^n \Pr\{L_j\}\\&<2\lceil\lg n\rceil\cdot1+n\cdot\frac1n\\&=O(\lg n)\,.\end{aligned}
$$

<a id="b52"></a>

连续出现正面的次数超过 <em>r</em> ⌈lg <em>n</em>⌉ 的概率随着 <em>r</em> 增大而迅速减小。对于 <em>r</em> ≥ 1，我们来粗略估计连续出现至少 <em>r</em> ⌈lg <em>n</em>⌉ 次正面的概率的界。从位置 <em>i</em> 开始连续出现至少 <em>r</em> ⌈lg <em>n</em>⌉ 次正面的概率是

<a id="b53"></a>

$$
\begin{aligned}\Pr\{A_{i,r\lceil\lg n\rceil}\}&=\frac1{2^{r\lceil\lg n\rceil}}\\&\le\frac1{n^r}\,.\end{aligned}
$$

<a id="b54"></a>

连续至少 <em>r</em> ⌈lg <em>n</em>⌉ 次正面不可能从最后 <em>n</em> – <em>r</em> ⌈lg <em>n</em>⌉ + 1 次抛掷中的某一次开始，不过，为了高估这样的序列出现的概率，我们允许它从 <em>n</em> 次抛掷中的任意一次开始。这样，连续出现至少 <em>r</em> ⌈lg <em>n</em>⌉ 次正面的概率至多为

<a id="b55"></a>

$$
\begin{aligned}\Pr\left\{\bigcup_{i=1}^n A_{i,r\lceil\lg n\rceil}\right\}&\le\sum_{i=1}^n\Pr\{A_{i,r\lceil\lg n\rceil}\}&&\text{（由布尔不等式（C.21））}\\&\le\sum_{i=1}^n\frac1{n^r}\\&=\frac1{n^{r-1}}\,.\end{aligned}
$$

<a id="b56"></a>

等价地，最长连续正面序列的长度小于 <em>r</em> ⌈lg <em>n</em>⌉ 的概率至少为 1 – 1/<em>n</em><sup><em>r</em>–1</sup>。

<a id="b57"></a>

例如，在 <em>n</em> = 1000 次抛掷中，连续出现至少 2 ⌈lg <em>n</em>⌉ = 20 次正面的概率至多为 1/<em>n</em> = 1/1000。连续出现至少 3 ⌈lg <em>n</em>⌉ = 30 次正面的概率至多为 1/<em>n</em><sup>2</sup> = 1/1,000,000。

<a id="b58"></a>

现在来证明一个与上界相配的下界，即抛掷硬币 <em>n</em> 次，最长连续正面序列的期望长度为 Ω(lg <em>n</em>)。为了证明这个界，我们把 <em>n</em> 次抛掷划分成大约 <em>n</em>/<em>s</em> 组，每组 <em>s</em> 次，从中寻找长度为 <em>s</em> 的连续正面序列。我们将看到，如果取 <em>s</em> = ⌊(lg <em>n</em>)/2⌋，那么很有可能至少有一组全部为正面，这就意味着最长连续正面序列的长度很可能至少为 <em>s</em> = Ω(lg <em>n</em>)。接下来，我们将证明最长连续正面序列的期望长度为 Ω(lg <em>n</em>)。

<a id="b59"></a>

将 <em>n</em> 次抛掷划分为至少 ⌊<em>n</em>/ ⌊(lg <em>n</em>)/2⌋⌋ 组，每组包含连续的 ⌊(lg <em>n</em>)/2⌋ 次抛掷，下面来求没有一组全部为正面这一事件的概率的上界。由式 (5.9)，从位置 <em>i</em> 开始的一组全部为正面的概率为

<a id="b60"></a>

$$
\begin{aligned}\Pr\{A_{i,\left\lfloor\frac{(\lg n)}{2}\right\rfloor}\}&=\frac1{2^{\left\lfloor\frac{(\lg n)}{2}\right\rfloor}}\\&\ge\frac1{\sqrt n}\,.\end{aligned}
$$

<a id="b61"></a>

因此，从第 <em>i</em> 个位置开始没有出现长度至少为 ⌊(lg <em>n</em>)/2⌋ 的连续正面的概率至多为 1 − 1/√n。由于这 ⌊<em>n</em>/ ⌊(lg <em>n</em>)/2⌋⌋ 组由互不重叠且彼此独立的抛硬币试验组成，所有这些组都未能形成长度为 ⌊(lg <em>n</em>)/2⌋ 的连续正面的概率至多为

<a id="b62"></a>

$$
\begin{aligned}\left(1-\frac{1}{\sqrt n}\right)^{\left\lfloor \frac{n}{\left\lfloor\frac{(\lg n)}{2}\right\rfloor}\right\rfloor}&\le\left(1-\frac{1}{\sqrt n}\right)^{\frac{n}{\left\lfloor\frac{(\lg n)}{2}\right\rfloor}-1}\\&\le\left(1-\frac{1}{\sqrt n}\right)^{\frac{2n}{\lg n}-1}\\&\le e^{-\frac{\left(\frac{2n}{\lg n}-1\right)}{\sqrt n}}\\&=O(e^{-\ln n})\\&=O\left(\frac{1}{n}\right)\,.\end{aligned}\tag{5.12}
$$

<a id="b63"></a>

上述论证用到了第 66 页的不等式 (3.14), 1 + <em>x</em> ≤ <em>e</em><sup><em>x</em></sup>，以及如下事实：只要 <em>n</em> 充分大，就有 (2n/lg n − 1)/√n ≥ ln n。你可以自行验证后一事实。

<a id="b64"></a>

我们想为最长连续正面序列的长度达到或超过 ⌊(lg <em>n</em>)/2⌋ 的概率定界。为此，令 <em>L</em> 表示最长连续正面序列的长度达到或超过 <em>s</em> = ⌊(lg <em>n</em>)/2⌋ 这一事件。令 <span style="text-decoration:overline"><em>L</em></span> 为其对立事件，即最长连续正面序列的长度严格小于 <em>s</em>，于是 Pr {<em>L</em>} + Pr {<span style="text-decoration:overline"><em>L</em></span>} = 1。令 <em>F</em> 表示每组 <em>s</em> 次抛掷都未能连续出现 <em>s</em> 次正面这一事件。由不等式 (5.12)，有 Pr {<em>F</em>} = <em>O</em>(1/<em>n</em>)。如果最长连续正面序列的长度小于 <em>s</em>，那么每组 <em>s</em> 次抛掷当然都未能连续出现 <em>s</em> 次正面，这意味着事件 <span style="text-decoration:overline"><em>L</em></span> 蕴含事件 <em>F</em>。当然，即使事件 <span style="text-decoration:overline"><em>L</em></span> 不发生，事件 <em>F</em> 也可能发生（例如，连续 <em>s</em> 次或更多次正面横跨两组的分界时），因此有 Pr {<span style="text-decoration:overline"><em>L</em></span>} ≤ Pr {<em>F</em>} = <em>O</em>(1/<em>n</em>)。由于 Pr {<em>L</em>} + Pr {<span style="text-decoration:overline"><em>L</em></span>} = 1，可得

<a id="b65"></a>

$$
\begin{aligned}\Pr  \{ L\}  &= 1 - \Pr  \{ \overline{L}\}\\&\ge  1 - \Pr  \{ F\}\\&= 1 - O\left(\frac{1}{n}\right).\end{aligned}
$$

<a id="b66"></a>

也就是说，最长连续正面序列的长度达到或超过 ⌊(lg <em>n</em>)/2⌋ 的概率为

<a id="b67"></a>

$$
\sum_{j=\left\lfloor\frac{(\lg n)}{2}\right\rfloor}^n \Pr\{L_j\}\ge 1-O\left(\frac{1}{n}\right)\,.\tag{5.13}
$$

<a id="b68"></a>

现在可以计算最长连续正面序列的期望长度的下界了。我们从式 (5.11) 出发，采用与分析上界时类似的方法，得到

<a id="b69"></a>

$$
\begin{aligned}\mathrm E[L]&=\sum_{j=0}^n j\Pr\{L_j\}\\&=\sum_{j=0}^{\left\lfloor\frac{(\lg n)}{2}\right\rfloor-1}j\Pr\{L_j\}+\sum_{j=\left\lfloor\frac{(\lg n)}{2}\right\rfloor}^n j\Pr\{L_j\}\\&\ge\sum_{j=0}^{\left\lfloor\frac{(\lg n)}{2}\right\rfloor-1}0\cdot \Pr\{L_j\}+\sum_{j=\left\lfloor\frac{(\lg n)}{2}\right\rfloor}^n \left\lfloor\frac{(\lg n)}{2}\right\rfloor \Pr\{L_j\}\\&=0\cdot\sum_{j=0}^{\left\lfloor\frac{(\lg n)}{2}\right\rfloor-1}\Pr\{L_j\}+\left\lfloor\frac{(\lg n)}{2}\right\rfloor\sum_{j=\left\lfloor\frac{(\lg n)}{2}\right\rfloor}^n \Pr\{L_j\}\\&\ge 0+\left\lfloor\frac{(\lg n)}{2}\right\rfloor\left(1-O\left(\frac{1}{n}\right)\right)&&\text{（由不等式（5.13））}\\&=\Omega(\lg n)\,.\end{aligned}
$$

<a id="b70"></a>

与生日悖论一样，我们也可以用指示随机变量作出更简单但近似的分析。这里不直接确定最长连续正面序列的期望长度，而是求长度至少达到某个给定值的连续正面序列的期望个数。令 <em>X</em><sub><em>ik</em></sub> = I {<em>A</em><sub><em>ik</em></sub>} 为指示随机变量，对应于从第 <em>i</em> 次抛掷开始连续出现至少 <em>k</em> 次正面这一事件。为了统计这类序列的总数，定义

<a id="b71"></a>

$$
X_k=\sum_{i=1}^{n-k+1} X_{ik}\,.
$$

<a id="b72"></a>

取期望并应用期望的线性性质，有

<a id="b73"></a>

$$
\begin{aligned}\mathrm E[X_k]&=\mathrm E\left[\sum_{i=1}^{n-k+1} X_{ik}\right]\\&=\sum_{i=1}^{n-k+1}\mathrm E[X_{ik}]\\&=\sum_{i=1}^{n-k+1}\Pr\{A_{ik}\}\\&=\sum_{i=1}^{n-k+1}\frac1{2^k}\\&=\frac{n-k+1}{2^k}\,.\end{aligned}
$$

<a id="b74"></a>

代入 <em>k</em> 的不同取值，就可以计算长度至少为 <em>k</em> 的连续正面序列的期望个数。如果这个期望值很大（远大于 1），那么我们预期会出现许多长度为 <em>k</em> 的连续正面序列，出现一个这样的序列的概率很高。如果这个期望值很小（远小于 1），那么我们预期长度为 <em>k</em> 的连续正面序列寥寥无几，出现一个这样的序列的概率很低。对于某个正常数 <em>c</em>，若 <em>k</em> = <em>c</em> lg <em>n</em>，则得到

<a id="b75"></a>

$$
\begin{aligned}\mathrm E[X_{c\lg n}]&=\frac{n-c\lg n+1}{2^{c\lg n}}\\&=\frac{n-c\lg n+1}{n^c}\\&=\frac1{n^{c-1}}-\frac{\frac{(c\lg n-1)}{n}}{n^{c-1}}\\&=\Theta\left(\frac{1}{n^{c-1}}\right)\,.\end{aligned}
$$

<a id="b76"></a>

如果 <em>c</em> 很大，长度为 <em>c</em> lg <em>n</em> 的连续正面序列的期望个数就很小，可以断定这种序列不大可能出现。另一方面，如果 <em>c</em> = 1/2，就得到 E \[<em>X</em><sub>(1/2) lg <em>n</em></sub>\] = Θ(1/<em>n</em><sup>1/2–1</sup>) = Θ(<em>n</em><sup>1/2</sup>)，我们预期会有许多长度为 (1/2) lg <em>n</em> 的连续正面序列。因此，很可能会出现一个这样长度的序列。我们可以断定，最长连续正面序列的期望长度为 Θ(lg <em>n</em>)。

<a id="b77"></a>

### 5.4.4 在线雇用问题

<a id="b78"></a>

作为最后一个例子，我们来考虑雇用问题的一种变体。现在假设你不愿为了找到最佳人选而面试所有应聘者，也希望避免在不断发现更优秀的应聘者时反复雇人、解雇人。你愿意退而求其次，接受一个接近最佳的人选，以换取只雇用一次。你必须遵守公司的一项规定，每次面试结束后，必须立即决定录用还是拒绝这位应聘者。如何在尽量减少面试次数和尽量提高获聘者的素质之间作出权衡？

<a id="b79"></a>

我们可以按如下方式为这个问题建模。每面试完一位应聘者，你都能给他打一个分数。用 score(<em>i</em>) 表示你给第 <em>i</em> 位应聘者的评分，并假设任意两位应聘者的得分都不同。面试完 <em>j</em> 位应聘者后，你知道这 <em>j</em> 人中谁的得分最高，但不知道其余 <em>n</em> – <em>j</em> 位应聘者中是否有人会得到更高的分数。你决定采取如下策略：选取一个正整数 <em>k</em> &lt; <em>n</em>，面试前 <em>k</em> 位应聘者后将他们全部拒绝，再雇用此后第一位得分高于此前所有应聘者的人。如果最优秀的应聘者恰好在最先面试的 <em>k</em> 人之中，那么你就雇用第 <em>n</em> 位应聘者，也就是最后一位接受面试的人。我们用过程 ONLINE-MAXIMUM (<em>k</em>, <em>n</em>) 形式化地描述这一策略，它返回你打算雇用的应聘者的序号。

<a id="b80"></a>

```
ONLINE-MAXIMUM(k, n)
1  best-score = –∞
2  for i = 1 to k
3      if score(i) > best-score
4          best-score = score(i)
5  for i = k + 1 to n
6      if score(i) > best-score
7          return i
8  return n
```

<a id="b81"></a>

如果能对 <em>k</em> 的每个可能取值确定雇用到最优秀应聘者的概率，你就可以选取最优的 <em>k</em>，并用该值实施这一策略。暂且假设 <em>k</em> 固定。用 <em>M</em>(<em>j</em>) = max {score(<em>i</em>) : 1 ≤ <em>i</em> ≤ <em>j</em>} 表示第 1 到第 <em>j</em> 位应聘者中的最高分。设 <em>S</em> 为你成功选中最优秀应聘者这一事件，<em>S</em><sub><em>i</em></sub> 为最优秀的应聘者是第 <em>i</em> 个接受面试的人且你成功选中此人这一事件。由于各个 <em>S</em><sub><em>i</em></sub> 互斥，有 Pr{S} = ∑<sub>i=1</sub><sup>n</sup> Pr{S<sub>i</sub>}。注意，若最优秀的应聘者是前 <em>k</em> 人中的一位，你绝不可能成功，因此对 <em>i</em> = 1, 2，…，<em>k</em>，有 Pr {<em>S</em><sub><em>i</em></sub>} = 0。于是得到

<a id="b82"></a>

$$
\Pr\{S\}=\sum_{i=k+1}^n\Pr\{S_i\}\,.\tag{5.14}
$$

<a id="b83"></a>

现在计算 Pr {<em>S</em><sub><em>i</em></sub>}。要在最优秀的应聘者排第 <em>i</em> 位时成功选中此人，必须发生两件事。第一，最优秀的应聘者必须排在第 <em>i</em> 位，用 <em>B</em><sub><em>i</em></sub> 表示这个事件。第二，算法不能选中第 <em>k</em> + 1 位到第 <em>i</em> – 1 位中的任何一位应聘者。只有当对每个满足 <em>k</em> + 1 ≤ <em>j</em> ≤ <em>i</em> – 1 的 <em>j</em>，第 6 行都判定 score(<em>j</em>) &lt; <em>best</em>-score 时，才会出现这种情况。（由于得分互不相同，可以不考虑 score(<em>j</em>) = <em>best</em>-score 的可能性。）换句话说，从 score(<em>k</em> + 1) 到 score(<em>i</em> – 1) 的所有值都必须小于 <em>M</em>(<em>k</em>)。若其中有任何一个值大于 <em>M</em>(<em>k</em>)，算法就会返回第一个超过它的应聘者的序号。我们用 <em>O</em><sub><em>i</em></sub> 表示第 <em>k</em> + 1 位到第 <em>i</em> – 1 位的应聘者均未被选中这一事件。幸运的是，事件 <em>B</em><sub><em>i</em></sub> 和 <em>O</em><sub><em>i</em></sub> 相互独立。事件 <em>O</em><sub><em>i</em></sub> 只取决于第 1 位到第 <em>i</em> – 1 位的得分的相对次序，而 <em>B</em><sub><em>i</em></sub> 只取决于第 <em>i</em> 位的得分是否高于其他所有位置的得分。第 1 位到第 <em>i</em> – 1 位的得分次序不影响第 <em>i</em> 位的得分是否高于它们，反过来，第 <em>i</em> 位的得分也不影响第 1 位到第 <em>i</em> – 1 位的得分次序。 因此，应用第 1188 页的式 (C.17)，得到 Pr {<em>S</em><sub><em>i</em></sub>} = Pr {<em>B</em><sub><em>i</em></sub> ∩ <em>O</em><sub><em>i</em></sub>} = Pr {<em>B</em><sub><em>i</em></sub>} Pr {<em>O</em><sub><em>i</em></sub>}。

<a id="b84"></a>

由于最高分出现在 <em>n</em> 个位置中任一位置的可能性都相同，因此 Pr {<em>B</em><sub><em>i</em></sub>} = 1/<em>n</em>。要使事件 <em>O</em><sub><em>i</em></sub> 发生，第 1 位到第 <em>i</em> –1 位中的最高分必须出现在前 <em>k</em> 个位置之一，而这个最高分出现在这 <em>i</em> – 1 个位置中任一位置的可能性都相同。所以 Pr {<em>O</em><sub><em>i</em></sub>} = <em>k</em>/(<em>i</em> – 1)，且 Pr {<em>S</em><sub><em>i</em></sub>} = <em>k</em>/(<em>n</em>(<em>i</em> – 1))。利用式 (5.14)，有

<a id="b85"></a>

$$
\begin{aligned}\Pr\{S\}&=\sum_{i=k+1}^n\Pr\{S_i\}\\&=\sum_{i=k+1}^n\frac k{n(i-1)}\\&=\frac kn\sum_{i=k+1}^n\frac1{i-1}\\&=\frac kn\sum_{i=k}^{n-1}\frac1i\,.\end{aligned}
$$

<a id="b86"></a>

我们用积分近似来求这个和式的上界和下界。根据第 1150 页的不等式 (A.19)，有

<a id="b87"></a>

$$
\int_k^n\frac1x\,dx\le\sum_{i=k}^{n-1}\frac1i\le\int_{k-1}^{n-1}\frac1x\,dx\,.
$$

<a id="b88"></a>

计算这些定积分，得到以下界：

<a id="b89"></a>

$$
\frac kn(\ln n-\ln k)\le\Pr\{S\}\le\frac kn(\ln(n-1)-\ln(k-1))\,,
$$

<a id="b90"></a>

由此给出了 Pr {<em>S</em>} 相当紧确的界。由于你希望成功概率尽可能大，下面着重考察如何选择 <em>k</em> 的值，使 Pr {<em>S</em>} 的下界达到最大。（况且，求下界表达式的最大值比求上界表达式的最大值容易。）将表达式 (<em>k</em>/<em>n</em>)(ln <em>n</em> – ln <em>k</em>) 对 <em>k</em> 求导，得到

<a id="b91"></a>

$$
\frac1n(\ln n-\ln k-1)\,.
$$

<a id="b92"></a>

令此导数等于 0，可以看出当 ln <em>k</em> = ln <em>n</em> – 1 = ln(<em>n</em>/<em>e</em>)，或等价地当 <em>k</em> = <em>n</em>/<em>e</em> 时，概率的下界达到最大。因此，取 <em>k</em> = <em>n</em>/<em>e</em> 实施上述策略，你成功雇到最优秀应聘者的概率至少为 1/<em>e</em>。

<a id="b93"></a>

### 练习

<a id="b94"></a>

<strong>5.4-1</strong> 房间里至少要有多少人，才会使其中有人与你生日相同的概率至少为 1/2？至少要有多少人，才会使其中至少两人的生日都是 7 月 4 日的概率大于 1/2？

<a id="b95"></a>

<strong>5.4-2</strong> 房间里至少要有多少人，才会使其中有两人生日相同的概率至少为 0.99？在这一人数下，生日相同的人对数的期望是多少？

<a id="b96"></a>

<strong>5.4-3</strong> 你把球逐个投入 <em>b</em> 个箱子，直到某个箱子里出现两个球。每次投球相互独立，每个球落入任一箱子的可能性都相同。投球次数的期望是多少？

<a id="b97"></a>

★ 5.4-4 分析生日悖论时，生日相互独立这一条件重要吗？还是只要两两独立就够了？说明理由。

<a id="b98"></a>

★ 5.4-5 应当邀请多少人参加聚会，才很可能有三个人的生日相同？

<a id="b99"></a>

★ 5.4-6 在一个大小为 <em>n</em> 的集合上，长度为 <em>k</em> 的串（定义见第 1179 页）构成 <em>k</em> 排列的概率是多少？这个问题与生日悖论有何联系？

<a id="b100"></a>

★ 5.4-7 你把 <em>n</em> 个球投入 <em>n</em> 个箱子，每次投球相互独立，且球落入任一箱子的可能性都相同。空箱子个数的期望是多少？恰好有一个球的箱子个数的期望是多少？

[答案](clrs-sup-3-s-5-4-7.md#b0) · [手册](clrs-sup-2-s-5-4-7.md#b0)

<a id="b101"></a>

★ 5.4-8 证明抛掷一枚均匀硬币 <em>n</em> 次，出现连续 lg <em>n</em> – 2 lg lg <em>n</em> 次正面朝上的概率至少为 1 – 1/<em>n</em>，从而改进连续出现正面的长度的下界。
