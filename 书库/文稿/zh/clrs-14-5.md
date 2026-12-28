# 14.5 最优二叉搜索树

原版第 529–539 页 · [English](../en/clrs-14-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 15.5 最优二叉搜索树 · 第 240 页

<a id="b0"></a>

假设你正在设计一个将英文文本翻译成拉脱维亚语的程序。文本中的每个英文单词每出现一次，你都需要查找与之对应的拉脱维亚语单词。为了执行这些查找操作，可以构建一棵二叉搜索树，用 <em>n</em> 个英文单词作为键，对应的拉脱维亚语单词作为卫星数据。由于文本中的每个单词都要在树中查找，你希望查找所花的总时间尽可能少。使用红黑树或其他平衡二叉搜索树可以保证每次查找的时间为 <em>O</em>(lg <em>n</em>)。然而，各单词出现的频率不同，像 the 这样的常用词可能离根结点很远，像 naumachia 这样的生僻词却可能靠近根结点。这种组织方式会拖慢翻译速度，因为在二叉搜索树中查找一个键所访问的结点数，等于包含该键的结点的深度加 1。你希望文本中频繁出现的单词放在更靠近根结点的位置。[<sup>8</sup>](clrs-14-notes.md#b13) 此外，文本中有些单词可能没有对应的拉脱维亚语译词，[<sup>9</sup>](clrs-14-notes.md#b14) 这样的单词根本不会出现在二叉搜索树中。 已知每个单词出现的频率，如何组织一棵二叉搜索树，才能使所有查找操作访问的结点总数最少？

<a id="b1"></a>

你需要的是一棵最优二叉搜索树。形式化地说，给定由 <em>n</em> 个互不相同的键组成的序列 <em>K</em> = 〈<em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, …, <em>k</em><sub><em>n</em></sub>〉，且 <em>k</em><sub>1</sub> &lt; <em>k</em><sub>2</sub> &lt; … &lt; <em>k</em><sub><em>n</em></sub>，要求构造一棵包含这些键的二叉搜索树。对每个键 <em>k</em><sub><em>i</em></sub>，已知任意一次查找以键 <em>k</em><sub><em>i</em></sub> 为目标的概率 <em>p</em><sub><em>i</em></sub>。由于有些查找的目标值可能不在 <em>K</em> 中，另有 <em>n</em> + 1 个“虚拟”键 <em>d</em><sub>0</sub>, <em>d</em><sub>1</sub>, <em>d</em><sub>2</sub>, …, <em>d</em><sub><em>n</em></sub> 来代表这些值。具体来说，<em>d</em><sub>0</sub> 代表所有小于 <em>k</em><sub>1</sub> 的值，<em>d</em><sub><em>n</em></sub> 代表所有大于 <em>k</em><sub><em>n</em></sub> 的值，而对 <em>i</em> = 1, 2, …, <em>n</em> − 1，虚拟键 <em>d</em><sub><em>i</em></sub> 代表介于 <em>k</em><sub><em>i</em></sub> 和 <em>k</em><sub><em>i</em>+1</sub> 之间的所有值。对每个虚拟键 <em>d</em><sub><em>i</em></sub>，已知一次查找对应于 <em>d</em><sub><em>i</em></sub> 的概率 <em>q</em><sub><em>i</em></sub>。[图 14.9](clrs-14-5.md#b3) 给出了同一个含 <em>n</em> = 5 个键的集合的两棵二叉搜索树。每个键 <em>k</em><sub><em>i</em></sub> 对应一个内部结点，每个虚拟键 <em>d</em><sub><em>i</em></sub> 对应一个叶结点。由于每次查找要么成功（找到某个键 <em>k</em><sub><em>i</em></sub>），要么失败（找到某个虚拟键 <em>d</em><sub><em>i</em></sub>），故有

<a id="b2"></a>

$$
\sum_{i=1}^n p_i+\sum_{i=0}^n q_i=1\,.\tag{14.10}
$$

<a id="b3"></a>

(a)<br>![Tree (a)](../../assets/audit-clrs-native/bst-a.png)

| 结点 | 深度 | 概率 | 贡献 |
| --- | --- | --- | --- |
| k<sub>1</sub> | 1 | 0.15 | 0.30 |
| k<sub>2</sub> | 0 | 0.10 | 0.10 |
| k<sub>3</sub> | 2 | 0.05 | 0.15 |
| k<sub>4</sub> | 1 | 0.10 | 0.20 |
| k<sub>5</sub> | 2 | 0.20 | 0.60 |
| d<sub>0</sub> | 2 | 0.05 | 0.15 |
| d<sub>1</sub> | 2 | 0.10 | 0.30 |
| d<sub>2</sub> | 3 | 0.05 | 0.20 |
| d<sub>3</sub> | 3 | 0.05 | 0.20 |
| d<sub>4</sub> | 3 | 0.05 | 0.20 |
| d<sub>5</sub> | 3 | 0.10 | 0.40 |
| 合计 |   |   | 2.80 |



(b)<br>![Tree (b)](../../assets/audit-clrs-native/bst-b.png)

| 结点 | 深度 | 概率 | 贡献 |
| --- | --- | --- | --- |
| k<sub>1</sub> | 1 | 0.15 | 0.30 |
| k<sub>2</sub> | 0 | 0.10 | 0.10 |
| k<sub>3</sub> | 3 | 0.05 | 0.20 |
| k<sub>4</sub> | 2 | 0.10 | 0.30 |
| k<sub>5</sub> | 1 | 0.20 | 0.40 |
| d<sub>0</sub> | 2 | 0.05 | 0.15 |
| d<sub>1</sub> | 2 | 0.10 | 0.30 |
| d<sub>2</sub> | 4 | 0.05 | 0.25 |
| d<sub>3</sub> | 4 | 0.05 | 0.25 |
| d<sub>4</sub> | 3 | 0.05 | 0.20 |
| d<sub>5</sub> | 2 | 0.10 | 0.30 |
| 合计 |   |   | 2.75 |

<a id="b4"></a>

<strong>[图 14.9](clrs-14-5.md#b3)</strong> 由 <em>n</em> = 5 个键构成的集合所对应的两棵二叉搜索树，各概率如下

<a id="b5"></a>

| <em>i</em> | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| <em>p</em><sub><em>i</em></sub> |   | 0.15 | 0.10 | 0.05 | 0.10 | 0.20 |
| <em>q</em><sub><em>i</em></sub> | 0.05 | 0.10 | 0.05 | 0.05 | 0.05 | 0.10 |

<a id="b6"></a>

(a) 一棵期望查找代价为 2.80 的二叉搜索树。(b) 一棵期望查找代价为 2.75 的二叉搜索树。这棵树是最优的。

<a id="b7"></a>

知道了查找每个键和每个伪键的概率，就可以确定在给定二叉搜索树 <em>T</em> 中进行一次查找的期望代价。假设一次查找的实际代价等于检查的结点数，也就是所找到的结点在 <em>T</em> 中的深度加 1。那么，在 <em>T</em> 中进行一次查找的期望代价为

<a id="b8"></a>

$$
\begin{aligned}\mathrm E[T\text{ 中的查找代价}]&=\sum_{i=1}^n(\mathrm{depth}_T(k_i)+1)\cdot p_i+\sum_{i=0}^n(\mathrm{depth}_T(d_i)+1)\cdot q_i\\&=1+\sum_{i=1}^n\mathrm{depth}_T(k_i)\cdot p_i+\sum_{i=0}^n\mathrm{depth}_T(d_i)\cdot q_i\,,\end{aligned}\tag{14.11}
$$

<a id="b9"></a>

其中，depth<sub><em>T</em></sub> 表示结点在树 <em>T</em> 中的深度。最后一个等式由式 (14.10) 得出。[图 14.9](clrs-14-5.md#b3) 展示了如何逐个结点计算期望查找代价。

<a id="b10"></a>

给定一组概率，你的目标是构造一棵期望查找代价最小的二叉搜索树。我们称这样的树为最优二叉搜索树。对于图注中给出的各个概率，[图 14.9](clrs-14-5.md#b3)(a) 展示了一棵期望代价为 2.80 的二叉搜索树。图 (b) 展示了一棵最优二叉搜索树，期望代价为 2.75。这个例子说明，最优二叉搜索树的整体高度未必最小，根结点的键也未必具有最大的查找概率。这里，键 <em>k</em><sub>5</sub> 在所有键中查找概率最大，但图中最优二叉搜索树的根却是 <em>k</em><sub>2</sub>。（以 <em>k</em><sub>5</sub> 为根的所有二叉搜索树中，最低期望代价为 2.85。）

<a id="b11"></a>

与矩阵链乘法一样，穷尽所有可能性逐一检查无法得到高效的算法。对于任意一棵含 <em>n</em> 个结点的二叉树，都可以用键 <em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>，…，<em>k</em><sub><em>n</em></sub> 标记它的各个结点，构造一棵二叉搜索树，再添加伪键作为叶结点。在第 329 页的[思考题 12-4](clrs-12-problems.md#b30) 中，我们看到，含 <em>n</em> 个结点的二叉树共有 Ω(4<sup><em>n</em></sup>/<em>n</em><sup>3/2</sup>) 棵。因此，穷举搜索需要检查指数多棵二叉搜索树。我们将看到如何用动态规划更高效地解决这个问题。

<a id="b12"></a>

### 步骤 1 最优二叉搜索树的结构

<a id="b13"></a>

为了刻画最优二叉搜索树的最优子结构，我们先来观察子树。考虑二叉搜索树的任一子树。它所包含的键必定构成一个连续区间 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub>，其中 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>。此外，包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的子树还必须以伪键 <em>d</em><sub><em>i</em>−1</sub>，…，<em>d</em><sub><em>j</em></sub> 为叶结点。

<a id="b14"></a>

现在就可以描述最优子结构了。如果最优二叉搜索树 <em>T</em> 有一棵包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的子树 <em>T</em>′，那么对于由键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 和伪键 <em>d</em><sub><em>i</em>−1</sub>，…，<em>d</em><sub><em>j</em></sub> 构成的子问题，这棵子树 <em>T</em>′ 也必定是最优的。这里仍可用通常的剪切粘贴法来论证。如果存在一棵期望代价比 <em>T</em>′ 更低的子树 <em>T</em>″，那么从 <em>T</em> 中剪下 <em>T</em>′，再将 <em>T</em>″ 粘贴进去，就会得到一棵期望代价低于 <em>T</em> 的二叉搜索树，这与 <em>T</em> 的最优性矛盾。

<a id="b15"></a>

有了最优子结构，就可以按如下方式从子问题的最优解构造原问题的最优解。给定键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub>，其中某个键，记为 <em>k</em><sub><em>r</em></sub> (<em>i</em> ≤ <em>r</em> ≤ <em>j</em>)，是包含这些键的一棵最优子树的根。根结点 <em>k</em><sub><em>r</em></sub> 的左子树包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>r</em>−1</sub>（以及伪键 <em>d</em><sub><em>i</em>−1</sub>，…，<em>d</em><sub><em>r</em>−1</sub>），右子树包含键 <em>k</em><sub><em>r</em>+1</sub>，…，<em>k</em><sub><em>j</em></sub>（以及伪键 <em>d</em><sub><em>r</em></sub>，…，<em>d</em><sub><em>j</em></sub>）。只要考察所有候选根 <em>k</em><sub><em>r</em></sub>（其中 <em>i</em> ≤ <em>r</em> ≤ <em>j</em>），并分别求出包含 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>r</em>−1</sub> 和包含 <em>k</em><sub><em>r</em>+1</sub>，…，<em>k</em><sub><em>j</em></sub> 的所有最优二叉搜索树，就一定能找到一棵最优二叉搜索树。

<a id="b16"></a>

关于“空”子树，有一个技术细节值得弄清楚。假设在包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的子树中选择 <em>k</em><sub><em>i</em></sub> 作为根。根据上面的论证，<em>k</em><sub><em>i</em></sub> 的左子树包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>i</em>−1</sub>，也就是说，一个键也没有。但别忘了，子树还包含伪键。我们约定，包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>i</em>−1</sub> 的子树不含任何实际键，却包含唯一的伪键 <em>d</em><sub><em>i</em>−1</sub>。对称地，如果选择 <em>k</em><sub><em>j</em></sub> 作为根，那么 <em>k</em><sub><em>j</em></sub> 的右子树包含键 <em>k</em><sub><em>j</em>+1</sub>，…，<em>k</em><sub><em>j</em></sub>。这棵右子树不含实际键，但包含伪键 <em>d</em><sub><em>j</em></sub>。

<a id="b17"></a>

### 步骤 2 递归求解

<a id="b18"></a>

为了递归地定义最优解的值，我们所考虑的子问题是求一棵包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的最优二叉搜索树，其中 <em>i</em> ≥ 1, <em>j</em> ≤ <em>n</em> 且 <em>j</em> ≥ <em>i</em> − 1。（当 <em>j</em> = <em>i</em> − 1 时，只有伪键 <em>d</em><sub><em>i</em>−1</sub>，没有实际键。）用 <em>e</em>\[<em>i</em>, <em>j</em>\] 表示在一棵包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的最优二叉搜索树中查找的期望代价。你的目标是计算 <em>e</em>\[1, <em>n</em>\]，即在一棵包含所有实际键和伪键的最优二叉搜索树中查找的期望代价。

<a id="b19"></a>

最简单的情形是 <em>j</em> = <em>i</em> − 1。此时子问题仅包含伪键 <em>d</em><sub><em>i</em>−1</sub>，期望查找代价为 <em>e</em>\[<em>i</em>, <em>i</em> − 1\] = <em>q</em><sub><em>i</em>−1</sub>。

<a id="b20"></a>

当 <em>j</em> ≥ <em>i</em> 时，需要从 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 中选择一个根 <em>k</em><sub><em>r</em></sub>，然后以一棵包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>r</em>−1</sub> 的最优二叉搜索树为其左子树，以一棵包含键 <em>k</em><sub><em>r</em>+1</sub>，…，<em>k</em><sub><em>j</em></sub> 的最优二叉搜索树为其右子树。一棵树成为某个结点的子树后，它的期望查找代价会怎样变化？该子树中每个结点的深度都增加 1。由式 (14.11) 可知，该子树的期望查找代价增加了子树中所有概率之和。对于包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的子树，将这个概率之和记为

<a id="b21"></a>

$$
w(i,j)=\sum_{l=i}^{j}p_l+\sum_{l=i-1}^j q_l\,.\tag{14.12}
$$

<a id="b22"></a>

因此，如果 <em>k</em><sub><em>r</em></sub> 是包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的一棵最优子树的根，则有

<a id="b23"></a>

<em>e</em>\[<em>i</em>, <em>j</em>\] = <em>p</em><sub><em>r</em></sub> + (<em>e</em>\[<em>i</em>, <em>r</em> − 1\] + <em>w</em>(<em>i</em>, <em>r</em> − 1)) + (<em>e</em>\[<em>r</em> + 1, <em>j</em>\] + <em>w</em>(<em>r</em> + 1, <em>j</em>)).

<a id="b24"></a>

注意到

<a id="b25"></a>

<em>w</em>(<em>i</em>, <em>j</em>) = <em>w</em>(<em>i</em>, <em>r</em> − 1) + <em>p</em><sub><em>r</em></sub> + <em>w</em>(<em>r</em> + 1, <em>j</em>),

<a id="b26"></a>

我们将 <em>e</em>\[<em>i</em>, <em>j</em>\] 改写为

<a id="b27"></a>

e\[i, j\] = e\[i, r − 1\] + e\[r + 1, j\] + w(i, j).  (14.13)

<a id="b28"></a>

递归等式 (14.13) 假设你知道应选取哪个结点 <em>k</em><sub><em>r</em></sub> 作为根。当然，你会选择使期望查找代价最低的根，从而得到最终的递归表达式

<a id="b29"></a>

$$
e[i,j]=\begin{cases}q_{i-1}&\text{若 }j=i-1\,,\\\min\{e[i,r-1]+e[r+1,j]+w(i,j):i\le r\le j\}&\text{若 }i\le j\,.\end{cases}\tag{14.14}
$$

<a id="b30"></a>

各个 <em>e</em>\[<em>i</em>, <em>j</em>\] 的值给出了最优二叉搜索树中的期望查找代价。为了记录最优二叉搜索树的结构，对于 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>，定义 <em>root</em>\[<em>i</em>, <em>j</em>\] 为下标 <em>r</em>，使得 <em>k</em><sub><em>r</em></sub> 是包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的一棵最优二叉搜索树的根。我们将看到如何计算 <em>root</em>\[<em>i</em>, <em>j</em>\] 的值，而如何利用这些值构造一棵最优二叉搜索树则留作[练习 14.5-1](clrs-14-5.md#b43)。

<a id="b31"></a>

### 步骤 3 计算最优二叉搜索树的期望查找代价

<a id="b32"></a>

到这里，你可能已经注意到，我们对最优二叉搜索树和矩阵链乘法的刻画有一些相似之处。在这两个问题中，子问题都对应于连续的下标子区间。直接递归地实现式 (14.14)，效率会和直接采用递归的矩阵链乘法算法一样低。可以改用一张表 <em>e</em>\[1 : <em>n</em> + 1, 0 : <em>n</em>\] 来存储 <em>e</em>\[<em>i</em>, <em>j</em>\] 的值。第一个下标需要取到 <em>n</em> + 1，不能只取到 <em>n</em>，因为要表示仅含虚拟键 <em>d</em><sub><em>n</em></sub> 的子树，就需要计算并存储 <em>e</em>\[<em>n</em> + 1, <em>n</em>\]。第二个下标需要从 0 开始，因为要表示仅含虚拟键 <em>d</em><sub>0</sub> 的子树，就需要计算并存储 <em>e</em>\[1, 0\]。表中只填写满足 <em>j</em> ≥ <em>i</em> − 1 的表项 <em>e</em>\[<em>i</em>, <em>j</em>\]。表 <em>root</em>\[<em>i</em>, <em>j</em>\] 记录包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的子树的根，只使用满足 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em> 的表项。

<a id="b33"></a>

再用一张表可以让动态规划算法稍快一些。每次计算 <em>e</em>\[<em>i</em>, <em>j</em>\] 时，如果都从头计算 <em>w</em>(<em>i</em>, <em>j</em>) 的值，就需要做 Θ(<em>j</em> − <em>i</em>) 次加法。可以把这些值存储在表 <em>w</em>\[1 : <em>n</em> + 1, 0 : <em>n</em>\] 中。对于基本情形，当 1 ≤ <em>i</em> ≤ <em>n</em> + 1 时，计算 <em>w</em>\[<em>i</em>, <em>i</em> − 1\] = <em>q</em><sub><em>i</em>−1</sub>。当 <em>j</em> ≥ <em>i</em> 时，计算

<a id="b34"></a>

w\[i, j\] = w\[i, j − 1\] + p<sub>j</sub> + q<sub>j</sub>.  (14.15)

<a id="b35"></a>

这样，<em>w</em>\[<em>i</em>, <em>j</em>\] 共有 Θ(<em>n</em><sup>2</sup>) 个值，每个值都可以在 Θ(1) 时间内算出。

<a id="b36"></a>

过程 [OPTIMAL-BST](clrs-14-5.md#b37) 以概率 <em>p</em><sub>1</sub>，…，<em>p</em><sub><em>n</em></sub> 和 <em>q</em><sub>0</sub>，…，<em>q</em><sub><em>n</em></sub> 以及规模 <em>n</em> 为输入，返回表 <em>e</em> 和 <em>root</em>。根据上面的描述，再考虑到它与[第 14.2 节](clrs-14-2.md)中过程 MATRIX-CHAIN-ORDER 的相似之处，你应该会发现这个过程的执行方式相当直观。第 2–4 行的 <strong>for</strong> 循环初始化 <em>e</em>\[<em>i</em>, <em>i</em> − 1\] 和 <em>w</em>\[<em>i</em>, <em>i</em> − 1\] 的值。接着，第 5–14 行的 <strong>for</strong> 循环利用递归式 (14.14) 和 (14.15)，对所有 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em> 计算 <em>e</em>\[<em>i</em>, <em>j</em>\] 和 <em>w</em>\[<em>i</em>, <em>j</em>\]。第一次迭代时，<em>l</em> = 1，循环对 <em>i</em> = 1, 2，…，<em>n</em> 计算 <em>e</em>\[<em>i</em>, <em>i</em>\] 和 <em>w</em>\[<em>i</em>, <em>i</em>\]。第二次迭代时，<em>l</em> = 2，循环对 <em>i</em> = 1, 2，…，<em>n</em> − 1 计算 <em>e</em>\[<em>i</em>, <em>i</em> + 1\] 和 <em>w</em>\[<em>i</em>, <em>i</em> + 1\]，依此类推。最内层的 <strong>for</strong> 循环位于第 10–14 行，它尝试每个候选下标 <em>r</em>，以确定应将哪个键 <em>k</em><sub><em>r</em></sub> 用作包含键 <em>k</em><sub><em>i</em></sub>，…，<em>k</em><sub><em>j</em></sub> 的最优二叉搜索树的根。这个 <strong>for</strong> 循环每找到一个更适合作为根的键，就把下标 <em>r</em> 的当前值保存在 <em>root</em>\[<em>i</em>, <em>j</em>\] 中。

<a id="b37"></a>

```
OPTIMAL-BST(p, q, n)
 1  let e[1 : n + 1, 0 : n], w[1 : n + 1, 0 : n], and root[1 : n, 1 : n] be new tables
 2  for i = 1 to n + 1   // 基本情形
 3      e[i, i − 1] = q_{i−1}   // 式 (14.14)
 4      w[i, i − 1] = q_{i−1}
 5  for l = 1 to n
 6      for i = 1 to n − l + 1
 7          j = i + l − 1
 8          e[i, j] = ∞
 9          w[i, j] = w[i, j − 1] + p_{j} + q_{j}   // 式 (14.15)
10          for r = i to j   // 尝试所有可能的根 r
11              t = e[i, r − 1] + e[r + 1, j] + w[i, j]   // 式 (14.14)
12              if t < e[i, j]   // 是新的最小值吗？
13                  e[i, j] = t
14                  root[i, j] = r
15  return e and root
```

<a id="b38"></a>

[图 14.10](clrs-14-5.md#b40) 展示了过程 OPTIMAL-BST 对[图 14.9](clrs-14-5.md#b3) 所示的键分布计算得到的表 <em>e</em>\[<em>i</em>, <em>j</em>\], <em>w</em>\[<em>i</em>, <em>j</em>\] 和 <em>root</em>\[<em>i</em>, <em>j</em>\]。与[图 14.5](clrs-14-2.md#b42) 的矩阵链乘法例子一样，图中的表经过旋转，使对角线呈水平走向。OPTIMAL-BST 自底向上逐行计算，每行内则从左向右计算。

<a id="b39"></a>

过程 OPTIMAL-BST 与 MATRIX-CHAIN-ORDER 一样，都需要 Θ(<em>n</em><sup>3</sup>) 时间。它的运行时间为 <em>O</em>(<em>n</em><sup>3</sup>)，因为其 <strong>for</strong> 循环有三层嵌套，每个循环下标至多取 <em>n</em> 个值。OPTIMAL-BST 和 MATRIX-CHAIN-ORDER 中各个循环下标的取值范围不完全相同，但各处的上下界至多相差 1。因此，与 MATRIX-CHAIN-ORDER 一样，过程 OPTIMAL-BST 也需要 Ω(<em>n</em><sup>3</sup>) 时间。

<a id="b40"></a>

<table style="--n:14;--unit:3.1em"><thead><tr><th scope="colgroup" colspan="6" style="--x:7;--y:1"><i>e</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:13;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:7">0</th><th scope="col" style="--x:2;--y:6">1</th><th scope="col" style="--x:3;--y:5">2</th><th scope="col" style="--x:4;--y:4">3</th><th scope="col" style="--x:5;--y:3">4</th><th scope="col" style="--x:6;--y:2">5</th></tr></thead><tbody><tr><th scope="row" style="--x:8;--y:2">1</th><td style="--x:2;--y:8">0.05</td><td style="--x:3;--y:7">0.45</td><td style="--x:4;--y:6">0.90</td><td style="--x:5;--y:5">1.25</td><td style="--x:6;--y:4">1.75</td><td style="--x:7;--y:3">2.75</td></tr><tr><th scope="row" style="--x:9;--y:3">2</th><td style="--x:4;--y:8">0.10</td><td style="--x:5;--y:7">0.40</td><td style="--x:6;--y:6">0.70</td><td style="--x:7;--y:5">1.20</td><td style="--x:8;--y:4">2.00</td></tr><tr><th scope="row" style="--x:10;--y:4">3</th><td style="--x:6;--y:8">0.05</td><td style="--x:7;--y:7">0.25</td><td style="--x:8;--y:6">0.60</td><td style="--x:9;--y:5">1.30</td></tr><tr><th scope="row" style="--x:11;--y:5">4</th><td style="--x:8;--y:8">0.05</td><td style="--x:9;--y:7">0.30</td><td style="--x:10;--y:6">0.90</td></tr><tr><th scope="row" style="--x:12;--y:6">5</th><td style="--x:10;--y:8">0.05</td><td style="--x:11;--y:7">0.50</td></tr><tr><th scope="row" style="--x:13;--y:7">6</th><td style="--x:12;--y:8">0.10</td></tr></tbody></table>



<table style="--n:14;--unit:3.1em"><thead><tr><th scope="colgroup" colspan="6" style="--x:7;--y:1"><i>w</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:13;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:7">0</th><th scope="col" style="--x:2;--y:6">1</th><th scope="col" style="--x:3;--y:5">2</th><th scope="col" style="--x:4;--y:4">3</th><th scope="col" style="--x:5;--y:3">4</th><th scope="col" style="--x:6;--y:2">5</th></tr></thead><tbody><tr><th scope="row" style="--x:8;--y:2">1</th><td style="--x:2;--y:8">0.05</td><td style="--x:3;--y:7">0.30</td><td style="--x:4;--y:6">0.45</td><td style="--x:5;--y:5">0.55</td><td style="--x:6;--y:4">0.70</td><td style="--x:7;--y:3">1.00</td></tr><tr><th scope="row" style="--x:9;--y:3">2</th><td style="--x:4;--y:8">0.10</td><td style="--x:5;--y:7">0.25</td><td style="--x:6;--y:6">0.35</td><td style="--x:7;--y:5">0.50</td><td style="--x:8;--y:4">0.80</td></tr><tr><th scope="row" style="--x:10;--y:4">3</th><td style="--x:6;--y:8">0.05</td><td style="--x:7;--y:7">0.15</td><td style="--x:8;--y:6">0.30</td><td style="--x:9;--y:5">0.60</td></tr><tr><th scope="row" style="--x:11;--y:5">4</th><td style="--x:8;--y:8">0.05</td><td style="--x:9;--y:7">0.20</td><td style="--x:10;--y:6">0.50</td></tr><tr><th scope="row" style="--x:12;--y:6">5</th><td style="--x:10;--y:8">0.05</td><td style="--x:11;--y:7">0.35</td></tr><tr><th scope="row" style="--x:13;--y:7">6</th><td style="--x:12;--y:8">0.10</td></tr></tbody></table>



<table style="--n:12;--unit:2.7em"><thead><tr><th scope="colgroup" colspan="5" style="--x:6;--y:1"><i>root</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:11;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:6">1</th><th scope="col" style="--x:2;--y:5">2</th><th scope="col" style="--x:3;--y:4">3</th><th scope="col" style="--x:4;--y:3">4</th><th scope="col" style="--x:5;--y:2">5</th></tr></thead><tbody><tr><th scope="row" style="--x:7;--y:2">1</th><td style="--x:2;--y:7">1</td><td style="--x:3;--y:6">1</td><td style="--x:4;--y:5">2</td><td style="--x:5;--y:4">2</td><td style="--x:6;--y:3">2</td></tr><tr><th scope="row" style="--x:8;--y:3">2</th><td style="--x:4;--y:7">2</td><td style="--x:5;--y:6">2</td><td style="--x:6;--y:5">2</td><td style="--x:7;--y:4">4</td></tr><tr><th scope="row" style="--x:9;--y:4">3</th><td style="--x:6;--y:7">3</td><td style="--x:7;--y:6">4</td><td style="--x:8;--y:5">5</td></tr><tr><th scope="row" style="--x:10;--y:5">4</th><td style="--x:8;--y:7">4</td><td style="--x:9;--y:6">5</td></tr><tr><th scope="row" style="--x:11;--y:6">5</th><td style="--x:10;--y:7">5</td></tr></tbody></table>

<a id="b41"></a>

<strong>[图 14.10](clrs-14-5.md#b40)</strong> OPTIMAL-BST 根据[图 14.9](clrs-14-5.md#b3) 所示的键分布计算得到的表 <em>e</em>\[<em>i</em>, <em>j</em>\], <em>w</em>\[<em>i</em>, <em>j</em>\] 和 <em>root</em>\[<em>i</em>, <em>j</em>\]。各表均经过旋转，使对角线呈水平走向。

<a id="b42"></a>

### 练习

<a id="b43"></a>

<strong>14.5-1</strong> 为过程 CONSTRUCT-OPTIMAL-BST(root, n) 编写伪代码。该过程以表 <em>root</em>\[1 : <em>n</em>, 1 : <em>n</em>\] 为输入，输出一棵最优二叉搜索树的结构。对于[图 14.10](clrs-14-5.md#b40) 中的例子，你的过程应打印出如下结构

[答案](clrs-sup-3-s-14-5-1.md#b0) · [手册](clrs-sup-2-s-14-5-1.md#b0)

<a id="b44"></a>

> <em>k</em><sub>2</sub> 是根<br><em>k</em><sub>1</sub> 是 <em>k</em><sub>2</sub> 的左孩子<br><em>d</em><sub>0</sub> 是 <em>k</em><sub>1</sub> 的左孩子<br><em>d</em><sub>1</sub> 是 <em>k</em><sub>1</sub> 的右孩子<br><em>k</em><sub>5</sub> 是 <em>k</em><sub>2</sub> 的右孩子<br><em>k</em><sub>4</sub> 是 <em>k</em><sub>5</sub> 的左孩子<br><em>k</em><sub>3</sub> 是 <em>k</em><sub>4</sub> 的左孩子<br><em>d</em><sub>2</sub> 是 <em>k</em><sub>3</sub> 的左孩子<br><em>d</em><sub>3</sub> 是 <em>k</em><sub>3</sub> 的右孩子<br><em>d</em><sub>4</sub> 是 <em>k</em><sub>4</sub> 的右孩子<br><em>d</em><sub>5</sub> 是 <em>k</em><sub>5</sub> 的右孩子

<a id="b45"></a>

这对应于[图 14.9](clrs-14-5.md#b3)(b) 所示的最优二叉搜索树。

<a id="b46"></a>

<strong>14.5-2</strong> 对于含有 <em>n</em> = 7 个键、概率如下的集合，确定一棵最优二叉搜索树的代价和结构。

[答案](clrs-sup-3-s-14-5-2.md#b0) · [手册](clrs-sup-2-s-14-5-2.md#b0)

<a id="b47"></a>

| <em>i</em> | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>p</em><sub><em>i</em></sub> |   | 0.04 | 0.06 | 0.08 | 0.02 | 0.10 | 0.12 | 0.14 |
| <em>q</em><sub><em>i</em></sub> | 0.06 | 0.06 | 0.06 | 0.06 | 0.05 | 0.05 | 0.05 | 0.05 |

<a id="b48"></a>

<strong>14.5-3</strong> 假设不再维护表 <em>w</em>\[<em>i</em>, <em>j</em>\]，改为在 OPTIMAL-BST 的第 9 行直接用式 (14.12) 计算 <em>w</em>(<em>i</em>, <em>j</em>) 的值，并在第 11 行使用这个计算结果。这样改动对 OPTIMAL-BST 的渐近运行时间有何影响？

[答案](clrs-sup-3-s-14-5-3.md#b0) · [手册](clrs-sup-2-s-14-5-3.md#b0)

<a id="b49"></a>

★ 14.5-4 Knuth [\[264\]](clrs-bibliography-251.md#b13) 已经证明，总能选取各最优子树的根，使得对所有 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>n</em> 都有 <em>root</em>\[<em>i</em>, <em>j</em> − 1\] ≤ <em>root</em>\[<em>i</em>, <em>j</em>\] ≤ <em>root</em>\[<em>i</em> + 1, <em>j</em>\]。利用这个事实修改过程 OPTIMAL-BST，使其运行时间为 Θ(<em>n</em><sup>2</sup>)。
