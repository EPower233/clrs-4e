# 14.2 矩阵链乘法

原版第 495–506 页 · [English](../en/clrs-14-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 15.2 矩阵链乘法 · 第 224 页

<a id="b0"></a>

动态规划的下一个例子是求解矩阵链乘法问题的算法。给定由 <em>n</em> 个待相乘的矩阵组成的序列（链）〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, …, <em>A</em><sub><em>n</em></sub>〉，其中各矩阵不一定是方阵，目标是计算乘积

<a id="b1"></a>

A<sub>1</sub>A<sub>2</sub> ⋯ A<sub>n</sub>.  (14.5)

<a id="b2"></a>

使用的是下面即将介绍的矩形矩阵相乘的标准算法[<sup>3</sup>](clrs-14-notes.md#b8)，同时要使标量乘法的次数最少。

<a id="b3"></a>

只要给表达式 (14.5) 加上括号，消除各矩阵相乘次序的所有歧义，就能以两个矩形矩阵相乘的算法为子程序，求出该表达式的值。矩阵乘法满足结合律，因此各种加括号方式产生的乘积都相同。如果一个矩阵乘积是单个矩阵，或是两个已完全加括号的矩阵乘积相乘且整体再用一对括号括起来，就称这个矩阵乘积已完全加括号。例如，若矩阵链为 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, <em>A</em><sub>3</sub>, <em>A</em><sub>4</sub>〉，则乘积 <em>A</em><sub>1</sub><em>A</em><sub>2</sub><em>A</em><sub>3</sub><em>A</em><sub>4</sub> 有五种不同的完全加括号方式：

<a id="b4"></a>

(<em>A</em><sub>1</sub>(<em>A</em><sub>2</sub>(<em>A</em><sub>3</sub><em>A</em><sub>4</sub>))), (<em>A</em><sub>1</sub>((<em>A</em><sub>2</sub><em>A</em><sub>3</sub>)<em>A</em><sub>4</sub>)), ((<em>A</em><sub>1</sub><em>A</em><sub>2</sub>)(<em>A</em><sub>3</sub><em>A</em><sub>4</sub>)), ((<em>A</em><sub>1</sub>(<em>A</em><sub>2</sub><em>A</em><sub>3</sub>))<em>A</em><sub>4</sub>), (((<em>A</em><sub>1</sub><em>A</em><sub>2</sub>)<em>A</em><sub>3</sub>)<em>A</em><sub>4</sub>).

<a id="b5"></a>

矩阵链的加括号方式会显著影响计算乘积的代价。先考虑两个矩形矩阵相乘的代价。标准算法由过程 RECTANGULAR-MATRIX-MULTIPLY 给出，它是方阵乘法过程 [MATRIX-MULTIPLY](clrs-4-1.md#b4) 的推广。给定三个矩阵 <em>A</em> = (<em>a</em><sub><em>ij</em></sub>), <em>B</em> = (<em>b</em><sub><em>ij</em></sub>) 和 <em>C</em> = (<em>c</em><sub><em>ij</em></sub>)，其中 <em>A</em> 的维数为 <em>p</em> × <em>q</em>, <em>B</em> 的维数为 <em>q</em> × <em>r</em>，<em>C</em> 的维数为 <em>p</em> × <em>r</em>，过程 RECTANGULAR-MATRIX-MULTIPLY 计算 <em>C</em> = <em>C</em> + <em>A</em> ·<em>B</em>。

<a id="b6"></a>

```
RECTANGULAR-MATRIX-MULTIPLY(A, B, C, p, q, r)
1  for i = 1 to p
2      for j = 1 to r
3          for k = 1 to q
4              c_{ij} = c_{ij} + a_{ik} · b_{kj}
```

<a id="b7"></a>

RECTANGULAR-MATRIX-MULTIPLY 的运行时间主要取决于第 4 行执行的标量乘法次数，即 pqr。因此，我们将以标量乘法次数来衡量矩阵相乘的代价。（即使只计算 <em>C</em> = <em>A</em> ·<em>B</em>，因而要计入将 <em>C</em> = 0 作为初值的开销，标量乘法次数仍占主导地位。）

<a id="b8"></a>

为了说明矩阵乘积的不同加括号方式会产生不同的代价，考虑由三个矩阵组成的链 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, <em>A</em><sub>3</sub>〉。假设三个矩阵的维数分别为 10 × 100, 100 × 5 和 5 × 50。按 ((<em>A</em><sub>1</sub><em>A</em><sub>2</sub>)<em>A</em><sub>3</sub>) 的方式相乘，先执行 10 · 100 · 5 = 5000 次标量乘法，算出维数为 10 × 5 的矩阵乘积 <em>A</em><sub>1</sub><em>A</em><sub>2</sub>，再执行 10 · 5 · 50 = 2500 次标量乘法，将此矩阵与 <em>A</em><sub>3</sub> 相乘，总共执行 7500 次标量乘法。若按另一种加括号方式 (<em>A</em><sub>1</sub>(<em>A</em><sub>2</sub><em>A</em><sub>3</sub>)) 相乘，则先执行 100 · 5 · 50 = 25,000 次标量乘法，算出维数为 100 × 50 的矩阵乘积 <em>A</em><sub>2</sub><em>A</em><sub>3</sub>，再执行 10 · 100 · 50 = 50,000 次标量乘法，将 <em>A</em><sub>1</sub> 与此矩阵相乘，总共执行 75,000 次标量乘法。因此，按第一种加括号方式计算乘积的速度是按第二种的 10 倍。

<a id="b9"></a>

矩阵链乘法问题可表述如下。给定由 <em>n</em> 个矩阵组成的链 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, …, <em>A</em><sub><em>n</em></sub>〉，其中对于 <em>i</em> = 1, 2，…，<em>n</em>，矩阵 <em>A</em><sub><em>i</em></sub> 的维数为 <em>p</em><sub><em>i</em>−1</sub> × <em>p</em><sub><em>i</em></sub>。求乘积 <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>n</em></sub> 的一种完全加括号方式，使标量乘法次数最少。输入为维数序列 〈<em>p</em><sub>0</sub>, <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>n</em></sub>〉。

<a id="b10"></a>

求解矩阵链乘法问题并不需要实际执行矩阵乘法。目标只是确定一种代价最低的矩阵相乘次序。通常，随后实际执行矩阵乘法时节省的时间（例如只需做 7500 次标量乘法，而原本要做 75,000 次）足以抵消确定这一最优次序所花费的时间，且绰绰有余。

<a id="b11"></a>

### 计算加括号方案的数量

<a id="b12"></a>

在用动态规划求解矩阵链乘法问题之前，先让我们看看为什么穷举所有可能的加括号方式并逐一检查并不高效。用 <em>P</em>(<em>n</em>) 表示由 <em>n</em> 个矩阵组成的序列的不同加括号方式的数目。当 <em>n</em> = 1 时，序列只有一个矩阵，因此矩阵乘积只有一种完全加括号方式。当 <em>n</em> ≥ 2 时，一个完全加括号的矩阵乘积是两个完全加括号的矩阵子乘积之积。两个子乘积的分界可以落在第 <em>k</em> 个矩阵和第 (<em>k</em> + 1) 个矩阵之间，其中 <em>k</em> = 1, 2，…，<em>n</em> − 1 均可。于是得到递归式

<a id="b13"></a>

$$
P(n)=\begin{cases}1&\text{若 }n=1\,,\\\displaystyle\sum_{k=1}^{n-1}P(k)P(n-k)&\text{若 }n\ge2\,.\end{cases}\tag{14.6}
$$

<a id="b14"></a>

第 329 页的[思考题 12-4](clrs-12-problems.md#b30) 要求你证明一个类似递归式的解是卡特兰数序列，其增长率为 Ω(4<sup><em>n</em></sup>/<em>n</em><sup>3/2</sup>)。一个更简单的练习（见[练习 14.2-3](clrs-14-2.md#b53)）是证明递归式 (14.6) 的解为 Ω(2<sup><em>n</em></sup>)。因此，解的数目随 <em>n</em> 呈指数增长，在确定矩阵链的最优加括号方式时，采用穷举搜索的蛮力法并非良策。

<a id="b15"></a>

### 运用动态规划

<a id="b16"></a>

现在按照本章开头列出的四个步骤，用动态规划方法确定如何给矩阵链最优地加括号：

<a id="b17"></a>

1\. 刻画最优解的结构。

<a id="b18"></a>

2\. 递归地定义最优解的值。

<a id="b19"></a>

3\. 计算最优解的值。

<a id="b20"></a>

4\. 根据计算得到的信息构造一个最优解。

<a id="b21"></a>

下面依次介绍这些步骤，说明如何将每一步应用于该问题。

<a id="b22"></a>

### 步骤 1 最优加括号方案的结构

<a id="b23"></a>

动态规划方法的第一步是找出最优子结构，再利用它从子问题的最优解构造出原问题的最优解。要对矩阵链乘法问题完成这一步，先引入一些记号会很方便。用 <em>A</em><sub><em>i</em>:<em>j</em></sub>（其中 <em>i</em> ≤ <em>j</em>）表示计算乘积 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 所得的矩阵。若问题非平凡，即 <em>i</em> &lt; <em>j</em>，则要给乘积 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 加括号，必定要在范围 <em>i</em> ≤ <em>k</em> &lt; <em>j</em> 内选取某个整数 <em>k</em>，在 <em>A</em><sub><em>k</em></sub> 与 <em>A</em><sub><em>k</em>+1</sub> 之间分开这个乘积。也就是说，对于某个 <em>k</em>，先计算矩阵 <em>A</em><sub><em>i</em>:<em>k</em></sub> 和 <em>A</em><sub><em>k</em>+1:<em>j</em></sub>，再将二者相乘，得到最终乘积 <em>A</em><sub><em>i</em>:<em>j</em></sub>。按这种方式加括号，代价等于计算矩阵 <em>A</em><sub><em>i</em>:<em>k</em></sub> 的代价、计算 <em>A</em><sub><em>k</em>+1:<em>j</em></sub> 的代价以及将二者相乘的代价之和。

<a id="b24"></a>

这个问题的最优子结构如下。假设在给 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 最优地加括号时，乘积在 <em>A</em><sub><em>k</em></sub> 与 <em>A</em><sub><em>k</em>+1</sub> 之间分开。那么，在 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的这种最优加括号方式中，“前缀”子链 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> 的加括号方式必定是 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> 的一种最优加括号方式。为什么？假如 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> 还有一种代价更低的加括号方式，就可以用它替换 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的最优加括号方式中的相应部分，从而得到 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的另一种加括号方式，其代价低于最优值，这就产生了矛盾。类似地，在 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的最优加括号方式中，子链 <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的加括号方式也必定是 <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的一种最优加括号方式。

<a id="b25"></a>

现在利用最优子结构来说明如何从子问题的最优解构造原问题的最优解。矩阵链乘法问题的任何非平凡实例的解都必须将乘积分开，且任何最优解都包含子问题实例的最优解。因此，要构造矩阵链乘法问题某个实例的最优解，可以把问题分为两个子问题（分别给 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> 和 <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub> 最优地加括号），求出这两个子问题实例的最优解，再把它们组合起来。为了确保考察到最优分割点，必须考虑所有可能的分割点。

<a id="b26"></a>

### 步骤 2 递归求解

<a id="b27"></a>

下一步是用子问题的最优解递归地定义最优解的代价。对于矩阵链乘法问题，子问题是确定给 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 加括号所能达到的最小代价，其中 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>。给定输入的维数序列 〈<em>p</em><sub>0</sub>, <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>n</em></sub>〉，一对下标 <em>i</em>, <em>j</em> 就确定了一个子问题。设 <em>m</em>\[<em>i</em>, <em>j</em>\] 为计算矩阵 <em>A</em><sub><em>i</em>:<em>j</em></sub> 所需的最少标量乘法次数。于是，对于原问题，计算 <em>A</em><sub>1:<em>n</em></sub> 的最小代价就是 <em>m</em>\[1, <em>n</em>\]。

<a id="b28"></a>

我们可以如下递归地定义 <em>m</em>\[<em>i</em>, <em>j</em>\]。当 <em>i</em> = <em>j</em> 时，问题很简单，矩阵链只包含一个矩阵 <em>A</em><sub><em>i</em>:<em>i</em></sub> = <em>A</em><sub><em>i</em></sub>，因而计算乘积无须做任何标量乘法。所以，对 <em>i</em> = 1, 2，…，<em>n</em>，都有 <em>m</em>\[<em>i</em>, <em>i</em>\] = 0。当 <em>i</em> &lt; <em>j</em> 时，为了计算 <em>m</em>\[<em>i</em>, <em>j</em>\]，我们利用步骤 1 中得到的最优解的结构。假设某个最优加括号方案在 <em>A</em><sub><em>k</em></sub> 和 <em>A</em><sub><em>k</em>+1</sub> 之间将乘积 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 分开，其中 <em>i</em> ≤ <em>k</em> &lt; <em>j</em>。那么，<em>m</em>\[<em>i</em>, <em>j</em>\] 等于计算子乘积 <em>A</em><sub><em>i</em>:<em>k</em></sub> 的最小代价 <em>m</em>\[<em>i</em>, <em>k</em>\]，加上计算子乘积 <em>A</em><sub><em>k</em>+1:<em>j</em></sub> 的最小代价 <em>m</em>\[<em>k</em>+1, <em>j</em>\]，再加上将这两个矩阵相乘的代价。由于每个矩阵 <em>A</em><sub><em>i</em></sub> 的维数为 <em>p</em><sub><em>i</em>−1</sub> × <em>p</em><sub><em>i</em></sub>，计算矩阵乘积 <em>A</em><sub><em>i</em>:<em>k</em></sub><em>A</em><sub><em>k</em>+1:<em>j</em></sub> 需要做 <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub> 次标量乘法。于是得到

<a id="b29"></a>

<em>m</em>\[<em>i</em>, <em>j</em>\] = <em>m</em>\[<em>i</em>, <em>k</em>\] + <em>m</em>\[<em>k</em> + 1, <em>j</em>\] + <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub>.

<a id="b30"></a>

这个递归等式假设你知道 <em>k</em> 的值。但你并不知道，至少现在还不知道。你必须尝试 <em>k</em> 的所有可能取值。这样的值有多少个呢？只有 <em>j</em> − <em>i</em> 个，即 <em>k</em> = <em>i</em>, <em>i</em> + 1，…，<em>j</em> − 1。由于最优加括号方案中的 <em>k</em> 必定取其中一个值，只需逐一检查这些值，就能找到最优值。因此，给乘积 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 加括号的最小代价的递归定义为

<a id="b31"></a>

$$
m[i,j]=\begin{cases}0&\text{若 }i=j\,,\\\min\{m[i,k]+m[k+1,j]+p_{i-1}p_k p_j:i\le k<j\}&\text{若 }i<j\,.\end{cases}\tag{14.7}
$$

<a id="b32"></a>

<em>m</em>\[<em>i</em>, <em>j</em>\] 的值给出了各子问题最优解的代价，但尚未提供构造最优解所需的全部信息。为了帮助构造最优解，定义 <em>s</em>\[<em>i</em>, <em>j</em>\] 为某个最优加括号方案中将乘积 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 分开的下标 <em>k</em> 的值。也就是说，<em>s</em>\[<em>i</em>, <em>j</em>\] 等于满足 <em>m</em>\[<em>i</em>, <em>j</em>\] = <em>m</em>\[<em>i</em>, <em>k</em>\] + <em>m</em>\[<em>k</em> + 1, <em>j</em>\] + <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub> 的某个值 <em>k</em>。

<a id="b33"></a>

### 步骤 3 计算最优代价

<a id="b34"></a>

现在，你已经可以根据递归式 (14.7) 编写一个递归算法，计算矩阵链 <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>n</em></sub> 相乘的最小代价 <em>m</em>\[1, <em>n</em>\]。但正如我们在钢条切割问题中已经看到、并将在[第 14.3 节](clrs-14-3.md)中再次看到的那样，这个递归算法需要指数时间，并不比逐一检查乘积的所有加括号方案的蛮力法更好。

<a id="b35"></a>

幸运的是，不同的子问题并不多。每一对满足 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em> 的 <em>i</em> 和 <em>j</em> 只对应一个子问题，因此总共只有 $\binom n2+n=\Theta(n^2)$ 个子问题。[<sup>4</sup>](clrs-14-notes.md#b9) 在递归树的不同分支中，递归算法可能多次遇到同一个子问题。子问题重叠这一性质是适用动态规划的第二个标志（第一个标志是最优子结构）。

<a id="b36"></a>

我们不递归地求解递归式 (14.7)，而是像过程 MATRIX-CHAIN-ORDER 那样，用自底向上的填表法计算最优代价。（[第 14.3 节](clrs-14-3.md)将介绍相应的自顶向下的记忆化方法。）输入是矩阵的维数序列 <em>p</em> = 〈<em>p</em><sub>0</sub>, <em>p</em><sub>1</sub>, …, <em>p</em><sub><em>n</em></sub>〉 和 <em>n</em>，对于 <em>i</em> = 1, 2，…，<em>n</em>，矩阵 <em>A</em><sub><em>i</em></sub> 的维数为 <em>p</em><sub><em>i</em>−1</sub> × <em>p</em><sub><em>i</em></sub>。过程用辅助表 <em>m</em>\[1 : <em>n</em>, 1 : <em>n</em>\] 存储各项代价 <em>m</em>\[<em>i</em>, <em>j</em>\]，另用辅助表 <em>s</em>\[1 : <em>n</em> − 1, 2 : <em>n</em>\] 记录计算 <em>m</em>\[<em>i</em>, <em>j</em>\] 时使代价达到最优的下标 <em>k</em>。表 <em>s</em> 将用于构造最优解。

<a id="b37"></a>

```
MATRIX-CHAIN-ORDER(p, n)
 1  let m[1 : n, 1 : n] and s[1 : n − 1, 2 : n] be new tables
 2  for i = 1 to n   // 链长为 1
 3      m[i, i] = 0
 4  for l = 2 to n   // l 是链长
 5      for i = 1 to n − l + 1   // 链始于 A_{i}
 6          j = i + l − 1   // 链止于 A_{j}
 7          m[i, j] = ∞
 8          for k = i to j − 1   // 尝试 A_{i:k} A_{k+1:j}
 9              q = m[i, k] + m[k + 1, j] + p_{i−1}p_{k} p_{j}
10              if q < m[i, j]
11                  m[i, j] = q   // 记录这个代价
12                  s[i, j] = k   // 记录这个下标
13  return m and s
```

<a id="b38"></a>

算法应按什么顺序填写各个表项？为了回答这个问题，先来看看计算代价 <em>m</em>\[<em>i</em>, <em>j</em>\] 时需要访问表中的哪些项。式 (14.7) 告诉我们，为了计算矩阵乘积 <em>A</em><sub><em>i</em>:<em>j</em></sub> 的代价，必须事先对所有 <em>k</em> = <em>i</em>, <em>i</em> + 1，…，<em>j</em> − 1，算出乘积 <em>A</em><sub><em>i</em>:<em>k</em></sub> 和 <em>A</em><sub><em>k</em>+1:<em>j</em></sub> 的代价。矩阵链 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 含有 <em>j</em> − <em>i</em> + 1 个矩阵，而矩阵链 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> … <em>A</em><sub><em>k</em></sub> 和 <em>A</em><sub><em>k</em>+1</sub> <em>A</em><sub><em>k</em>+2</sub> … <em>A</em><sub><em>j</em></sub> 分别含有 <em>k</em> − <em>i</em> + 1 和 <em>j</em> − <em>k</em> 个矩阵。由于 <em>k</em> &lt; <em>j</em>，含 <em>k</em> − <em>i</em> + 1 个矩阵的链中矩阵个数少于 <em>j</em> − <em>i</em> + 1。同样，由于 <em>k</em> ≥ <em>i</em>，含 <em>j</em> − <em>k</em> 个矩阵的链中矩阵个数也少于 <em>j</em> − <em>i</em> + 1。因此，算法填写表 <em>m</em> 时应按矩阵链从短到长的顺序进行。也就是说，对于求矩阵链 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的最优加括号方案这一子问题，用链长 <em>j</em> − <em>i</em> + 1 作为子问题的规模是合理的。

<a id="b39"></a>

现在来看看过程 MATRIX-CHAIN-ORDER 如何按链长递增的顺序填写各个表项 <em>m</em>\[<em>i</em>, <em>j</em>\]。由于只含一个矩阵的矩阵链无须做任何标量乘法，第 2～3 行对 <em>i</em> = 1, 2，…，<em>n</em> 初始化 <em>m</em>\[<em>i</em>, <em>i</em>\] = 0。在第 4～12 行的 <strong>for</strong> 循环中，循环变量 <em>l</em> 表示当前正在计算最小代价的矩阵链的长度。每次迭代都利用递归式 (14.7) 对 <em>i</em> = 1, 2，…，<em>n</em> − <em>l</em> + 1 计算 <em>m</em>\[<em>i</em>, <em>i</em> + <em>l</em> − 1\]。第一次迭代时，<em>l</em> = 2，因而循环对 <em>i</em> = 1, 2，…，<em>n</em> − 1 计算 <em>m</em>\[<em>i</em>, <em>i</em> + 1\]，即长度为 <em>l</em> = 2 的链的最小代价。第二次迭代时，循环对 <em>i</em> = 1, 2，…，<em>n</em> − 2 计算 <em>m</em>\[<em>i</em>, <em>i</em> + 2\]，即长度为 <em>l</em> = 3 的链的最小代价。依此类推，最后只剩一条长度为 <em>l</em> = <em>n</em> 的矩阵链，此时计算 <em>m</em>\[1, <em>n</em>\]。第 7～12 行计算代价 <em>m</em>\[<em>i</em>, <em>j</em>\] 时，只依赖于已经算出的表项 <em>m</em>\[<em>i</em>, <em>k</em>\] 和 <em>m</em>\[<em>k</em> + 1, <em>j</em>\]。

<a id="b40"></a>

[图 14.5](clrs-14-2.md#b42) 展示了过程 MATRIX-CHAIN-ORDER 对一条包含 <em>n</em> = 6 个矩阵的链填出的表 <em>m</em> 和表 <em>s</em>。由于 <em>m</em>\[<em>i</em>, <em>j</em>\] 仅在 <em>i</em> ≤ <em>j</em> 时有定义，表 <em>m</em> 只用到主对角线及其上方的部分。图中将表旋转，使主对角线呈水平方向。矩阵链列在底部。按照这样的布局，将矩阵子链 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 中的矩阵相乘的最小代价 <em>m</em>\[<em>i</em>, <em>j</em>\] 就位于从 <em>A</em><sub><em>i</em></sub> 向右上方和从 <em>A</em><sub><em>j</em></sub> 向左上方引出的两条线的交点处。横向看去，表的每条对角线上都是长度相同的矩阵链所对应的表项。MATRIX-CHAIN-ORDER 自下而上逐行计算，每行内从左到右计算。计算每个表项 <em>m</em>\[<em>i</em>, <em>j</em>\] 时，用到的是 <em>k</em> = <em>i</em>, <em>i</em> + 1，…，<em>j</em> − 1 对应的乘积 <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub>，以及从 <em>m</em>\[<em>i</em>, <em>j</em>\] 向左下方和右下方沿线的所有表项。

<a id="b41"></a>

只需简单考察 MATRIX-CHAIN-ORDER 的嵌套循环结构，就能得出算法的运行时间为 <em>O</em>(<em>n</em><sup>3</sup>)。循环共嵌套三层，每个循环下标（<em>l</em>, <em>i</em> 和 <em>k</em>）至多取 <em>n</em> − 1 个值。[练习 14.2-5](clrs-14-2.md#b55) 要求你证明，这个算法的运行时间实际上也是 Ω(<em>n</em><sup>3</sup>)。算法需要 Θ(<em>n</em><sup>2</sup>) 空间来存储表 <em>m</em> 和表 <em>s</em>。因此，与枚举所有可能的加括号方案并逐一检查的指数时间方法相比，MATRIX-CHAIN-ORDER 的效率高得多。

<a id="b42"></a>

<table style="--n:14;--unit:4.2em"><thead><tr><th scope="colgroup" colspan="6" style="--x:7;--y:1"><i>m</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:13;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:7">1</th><th scope="col" style="--x:2;--y:6">2</th><th scope="col" style="--x:3;--y:5">3</th><th scope="col" style="--x:4;--y:4">4</th><th scope="col" style="--x:5;--y:3">5</th><th scope="col" style="--x:6;--y:2">6</th></tr></thead><tbody><tr><th scope="row" style="--x:8;--y:2">1</th><td style="--x:2;--y:8">0</td><td style="--x:3;--y:7">15,750</td><td style="--x:4;--y:6">7,875</td><td style="--x:5;--y:5">9,375</td><td style="--x:6;--y:4">11,875</td><td style="--x:7;--y:3">15,125</td></tr><tr><th scope="row" style="--x:9;--y:3">2</th><td style="--x:4;--y:8">0</td><td style="--x:5;--y:7">2,625</td><td style="--x:6;--y:6">4,375</td><td style="--x:7;--y:5">7,125</td><td style="--x:8;--y:4">10,500</td></tr><tr><th scope="row" style="--x:10;--y:4">3</th><td style="--x:6;--y:8">0</td><td style="--x:7;--y:7">750</td><td style="--x:8;--y:6">2,500</td><td style="--x:9;--y:5">5,375</td></tr><tr><th scope="row" style="--x:11;--y:5">4</th><td style="--x:8;--y:8">0</td><td style="--x:9;--y:7">1,000</td><td style="--x:10;--y:6">3,500</td></tr><tr><th scope="row" style="--x:12;--y:6">5</th><td style="--x:10;--y:8">0</td><td style="--x:11;--y:7">5,000</td></tr><tr><th scope="row" style="--x:13;--y:7">6</th><td style="--x:12;--y:8">0</td></tr><tr><th scope="col" style="--x:2;--y:10"><i>A</i><sub>1</sub></th><th scope="col" style="--x:4;--y:10"><i>A</i><sub>2</sub></th><th scope="col" style="--x:6;--y:10"><i>A</i><sub>3</sub></th><th scope="col" style="--x:8;--y:10"><i>A</i><sub>4</sub></th><th scope="col" style="--x:10;--y:10"><i>A</i><sub>5</sub></th><th scope="col" style="--x:12;--y:10"><i>A</i><sub>6</sub></th></tr></tbody></table>



<table style="--n:12;--unit:2.7em"><thead><tr><th scope="colgroup" colspan="5" style="--x:6;--y:1"><i>s</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:11;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:6">2</th><th scope="col" style="--x:2;--y:5">3</th><th scope="col" style="--x:3;--y:4">4</th><th scope="col" style="--x:4;--y:3">5</th><th scope="col" style="--x:5;--y:2">6</th></tr></thead><tbody><tr><th scope="row" style="--x:7;--y:2">1</th><td style="--x:2;--y:7">1</td><td style="--x:3;--y:6">1</td><td style="--x:4;--y:5">3</td><td style="--x:5;--y:4">3</td><td style="--x:6;--y:3">3</td></tr><tr><th scope="row" style="--x:8;--y:3">2</th><td style="--x:4;--y:7">2</td><td style="--x:5;--y:6">3</td><td style="--x:6;--y:5">3</td><td style="--x:7;--y:4">3</td></tr><tr><th scope="row" style="--x:9;--y:4">3</th><td style="--x:6;--y:7">3</td><td style="--x:7;--y:6">3</td><td style="--x:8;--y:5">3</td></tr><tr><th scope="row" style="--x:10;--y:5">4</th><td style="--x:8;--y:7">4</td><td style="--x:9;--y:6">5</td></tr><tr><th scope="row" style="--x:11;--y:6">5</th><td style="--x:10;--y:7">5</td></tr></tbody></table>

<a id="b43"></a>

<strong>[图 14.5](clrs-14-2.md#b42)</strong> 当 <em>n</em> = 6 且各矩阵具有如下维数时，MATRIX-CHAIN-ORDER 计算得到的表 <em>m</em> 和表 <em>s</em>

<a id="b44"></a>

| 矩阵 | <em>A</em><sub>1</sub> | <em>A</em><sub>2</sub> | <em>A</em><sub>3</sub> | <em>A</em><sub>4</sub> | <em>A</em><sub>5</sub> | <em>A</em><sub>6</sub> |
| --- | --- | --- | --- | --- | --- | --- |
| 维数 | 30 × 35 | 35 × 15 | 15 × 5 | 5 × 10 | 10 × 20 | 20 × 25 |

<a id="b45"></a>

两张表都经过旋转，使主对角线呈水平方向。表 <em>m</em> 只用到主对角线和上三角部分，表 <em>s</em> 只用到上三角部分。将这 6 个矩阵相乘所需的最少标量乘法次数为 <em>m</em>\[1, 6\] = 15,125。在浅褐色以外的表项中，每一对颜色相同的表项都在第 9 行一起使用，用于计算

<a id="b46"></a>

$$
\begin{aligned}m[2,5]&=\min\left\{\begin{aligned}m[2,2]+m[3,5]+p_1p_2p_5&=0+2500+35\cdot15\cdot20&&=13{,}000\,,\\m[2,3]+m[4,5]+p_1p_3p_5&=2625+1000+35\cdot5\cdot20&&=7125\,,\\m[2,4]+m[5,5]+p_1p_4p_5&=4375+0+35\cdot10\cdot20&&=11{,}375\end{aligned}\right.\\&=7125\,.\end{aligned}
$$

<a id="b47"></a>

### 步骤 4 构造最优解

<a id="b48"></a>

虽然 MATRIX-CHAIN-ORDER 确定了计算矩阵链乘积所需的最少标量乘法次数，却没有直接指出这些矩阵应如何相乘。表 <em>s</em>\[1 : <em>n</em> − 1, 2 : <em>n</em>\] 提供了所需的信息。每个表项 <em>s</em>\[<em>i</em>, <em>j</em>\] 都记录了 <em>k</em> 的一个值，使得 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的某个最优加括号方案在 <em>A</em><sub><em>k</em></sub> 和 <em>A</em><sub><em>k</em>+1</sub> 之间将乘积分开。按最优方式计算 <em>A</em><sub>1:<em>n</em></sub> 时，最后一次矩阵乘法为 <em>A</em><sub>1:<em>s</em>\[1,<em>n</em>\]</sub><em>A</em><sub><em>s</em>\[1,<em>n</em>\]+1:<em>n</em></sub>。表 <em>s</em> 也包含递归确定较早各次矩阵乘法所需的信息。<em>s</em>\[1, <em>s</em>\[1, <em>n</em>\]\] 确定计算 <em>A</em><sub>1:<em>s</em>\[1,<em>n</em>\]</sub> 时的最后一次矩阵乘法，<em>s</em>\[<em>s</em>\[1,<em>n</em>\] + 1, <em>n</em>\] 则确定计算 <em>A</em><sub><em>s</em>\[1,<em>n</em>\]+1:<em>n</em></sub> 时的最后一次矩阵乘法。给定由 MATRIX-CHAIN-ORDER 计算出的表 <em>s</em> 和下标 <em>i</em>、<em>j</em>，递归过程 [PRINT-OPTIMAL-PARENS](clrs-14-2.md#b49) 打印矩阵链乘积 <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> 的一个最优加括号方案。初始调用 PRINT-OPTIMAL-PARENS(<em>s</em>, 1, <em>n</em>) 打印整个矩阵链乘积 <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>n</em></sub> 的一个最优加括号方案。在[图 14.5](clrs-14-2.md#b42) 的例子中，调用 PRINT-OPTIMAL-PARENS(<em>s</em>, 1, 6) 打印出最优加括号方案 ((<em>A</em><sub>1</sub>(<em>A</em><sub>2</sub><em>A</em><sub>3</sub>))((<em>A</em><sub>4</sub><em>A</em><sub>5</sub>)<em>A</em><sub>6</sub>))。

<a id="b49"></a>

```
PRINT-OPTIMAL-PARENS(s, i, j)
1  if i == j
2      print “A”_{i}
3  else print “(”
4      PRINT-OPTIMAL-PARENS(s, i, s[i, j])
5      PRINT-OPTIMAL-PARENS(s, s[i, j] + 1, j)
6      print “)”
```

<a id="b50"></a>

### 练习

<a id="b51"></a>

<strong>14.2-1</strong> 求维数序列为 〈5, 10, 3, 12, 5, 50, 6〉 的矩阵链乘积的一个最优加括号方案。

[答案](clrs-sup-3-s-14-2-1.md#b0) · [手册](clrs-sup-2-s-14-2-1.md#b0)

<a id="b52"></a>

<strong>14.2-2</strong> 给定矩阵序列 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, …, <em>A</em><sub><em>n</em></sub>〉、由 MATRIX-CHAIN-ORDER 计算出的表 <em>s</em> 以及下标 <em>i</em> 和 <em>j</em>，给出一个递归算法 MATRIX-CHAIN-MULTIPLY(<em>A</em>, <em>s</em>, <em>i</em>, <em>j</em>)，实际按最优方式执行矩阵链乘法。（初始调用为 MATRIX-CHAIN-MULTIPLY(<em>A</em>, <em>s</em>, 1, <em>n</em>)。）假设调用 RECTANGULAR-MATRIX-MULTIPLY(<em>A</em>, <em>B</em>) 返回矩阵 <em>A</em> 和 <em>B</em> 的乘积。

[答案](clrs-sup-3-s-14-2-2.md#b0) · [手册](clrs-sup-2-s-14-2-2.md#b0)

<a id="b53"></a>

<strong>14.2-3</strong> 用代入法证明递归式 (14.6) 的解为 Ω(2<sup><em>n</em></sup>)。

[答案](clrs-sup-3-s-14-2-3.md#b0) · [手册](clrs-sup-2-s-14-2-3.md#b0)

<a id="b54"></a>

<strong>14.2-4</strong> 描述输入链长为 <em>n</em> 的矩阵链乘法问题的子问题图。它有多少个顶点？有多少条边？具体是哪些边？

[答案](clrs-sup-3-s-14-2-4.md#b0) · [手册](clrs-sup-2-s-14-2-4.md#b0)

<a id="b55"></a>

<strong>14.2-5</strong> 设 <em>R</em>(<em>i</em>, <em>j</em>) 表示一次调用 MATRIX-CHAIN-ORDER 时，计算其他表项的过程中引用表项 <em>m</em>\[<em>i</em>, <em>j</em>\] 的次数。证明整张表的引用总次数为

[答案](clrs-sup-3-s-14-2-5.md#b0) · [手册](clrs-sup-2-s-14-2-5.md#b0)

<a id="b56"></a>

$$
\sum_{i=1}^n\sum_{j=i}^n R(i,j)=\frac{n^3-n}3\,.
$$

<a id="b57"></a>

（提示：第 1141 页的式 (A.4) 可能有用。）

<a id="b58"></a>

<strong>14.2-6</strong> 证明给含 <em>n</em> 个元素的表达式完全加括号，恰好需要 <em>n</em> − 1 对括号。

[答案](clrs-sup-3-s-14-2-6.md#b0) · [手册](clrs-sup-2-s-14-2-6.md#b0)
