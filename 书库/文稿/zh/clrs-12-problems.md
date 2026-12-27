# 思考题

原版第 436–440 页 · [English](../en/clrs-12-problems.md) · [目录](../目录.md)

<a id="b0"></a>

12-1 具有相同键的二叉搜索树

<a id="b1"></a>

相同的键给二叉搜索树的实现带来了一个问题。

<a id="b2"></a>

a. 用 TREE-INSERT 将 <em>n</em> 个键相同的项插入一棵初始为空的二叉搜索树，渐近性能如何？

<a id="b3"></a>

考虑修改 TREE-INSERT，在第 5 行之前检查是否有 <em>z</em>.<em>key</em> = <em>x</em>.<em>key</em>，并在第 11 行之前检查是否有 <em>z</em>.<em>key</em> = <em>y</em>.<em>key</em>。如果相等，就采用下列策略之一。对于每种策略，求将 <em>n</em> 个键相同的项插入一棵初始为空的二叉搜索树的渐近性能。（下列策略针对第 5 行描述，该行比较 <em>z</em> 和 <em>x</em> 的键。将 <em>x</em> 换成 <em>y</em>，就得到针对第 11 行的策略。）

<a id="b4"></a>

b. 在结点 <em>x</em> 中保存一个布尔标志 <em>x</em>.<em>b</em>，根据 <em>x</em>.<em>b</em> 的值将 <em>x</em> 设为 <em>x</em>.<em>left</em> 或 <em>x</em>.<em>right</em>。每当 TREE-INSERT 在插入与 <em>x</em> 的键相同的结点时访问 <em>x</em>，就让该标志在 FALSE 和 TRUE 之间切换一次。

<a id="b5"></a>

c. 在 <em>x</em> 处维护一个由键相同的结点组成的链表，将 <em>z</em> 插入该链表。

<a id="b6"></a>

d. 随机地把 <em>x</em> 设为 <em>x</em>.<em>left</em> 或 <em>x</em>.<em>right</em>。（给出最坏情况性能，并非形式化地推导期望运行时间。）

<a id="b7"></a>

12-2 基数树

[答案](clrs-sup-3-s-12-2.md#b0) · [手册](clrs-sup-2-s-12-2.md#b0)

<a id="b8"></a>

给定两个字符串 <em>a</em> = <em>a</em><sub>0</sub><em>a</em><sub>1</sub> … <em>a</em><sub><em>p</em></sub> 和 <em>b</em> = <em>b</em><sub>0</sub><em>b</em><sub>1</sub> … <em>b</em><sub><em>q</em></sub>，其中每个 <em>a</em><sub><em>i</em></sub> 和每个 <em>b</em><sub><em>j</em></sub> 都属于某个有序字符集。若以下两个条件之一成立，就称字符串 <em>a</em> 按字典序小于字符串 <em>b</em>

<a id="b9"></a>

1\. 存在整数 <em>j</em>，满足 0 ≤ <em>j</em> ≤ min {<em>p</em>, <em>q</em>}，使得对所有 <em>i</em> = 0, 1，…，<em>j</em> − 1 都有 <em>a</em><sub><em>i</em></sub> = <em>b</em><sub><em>i</em></sub>，并且 <em>a</em><sub><em>j</em></sub> &lt; <em>b</em><sub><em>j</em></sub>；或者

<a id="b10"></a>

2\. <em>p</em> &lt; <em>q</em>，并且对所有 <em>i</em> = 0, 1，…，<em>p</em> 都有 <em>a</em><sub><em>i</em></sub> = <em>b</em><sub><em>i</em></sub>。

<a id="b11"></a>

例如，若 <em>a</em> 和 <em>b</em> 是位串，则由规则 1（取 <em>j</em> = 3）可得 10100 &lt; 10110，由规则 2 可得 10100 &lt; 101000。这种次序与英语词典采用的次序类似。

<a id="b12"></a>

[图 12.5](clrs-12-problems.md#b13) 所示的基数树（也称为字典树）这种数据结构存储了位串 1011、10、011、100 和 0。查找键 <em>a</em> = <em>a</em><sub>0</sub><em>a</em><sub>1</sub> … <em>a</em><sub><em>p</em></sub> 时，在深度为 <em>i</em> 的结点处，若 <em>a</em><sub><em>i</em></sub> = 0 就向左走，若 <em>a</em><sub><em>i</em></sub> = 1 就向右走。设 <em>S</em> 为一组互异的位串，其长度之和为 <em>n</em>。说明如何用基数树在 Θ(<em>n</em>) 时间内将 <em>S</em> 按字典序排序。对于[图 12.5](clrs-12-problems.md#b13) 中的例子，排序的输出应为序列 0、011、10、100、1011。

<a id="b13"></a>

![Figure 12.5 A radix tree storing the bit strings 1011, 10, 011, 100, and 0. To determin…](../../assets/clrs/i7062.jpg)

<a id="b14"></a>

<strong>[图 12.5](clrs-12-problems.md#b13)</strong> 一棵存储位串 1011、10、011、100 和 0 的基数树。沿从根到某结点的简单路径走一遍，就可以确定该结点的键。因此，无需把键存储在结点中。这里标出键仅为便于说明。蓝色结点对应的键不在树中。设置这些结点只是为了构成通向其他结点的路径。

<a id="b15"></a>

12-3 随机构建的二叉搜索树中结点的平均深度

[答案](clrs-sup-3-s-12-3.md#b0) · [手册](clrs-sup-2-s-12-3.md#b0)

<a id="b16"></a>

一棵由 <em>n</em> 个键随机构建的二叉搜索树，是从空树开始按随机次序插入各个键而得到的二叉搜索树，其中这些键的 <em>n</em>! 种排列出现的概率都相同。在本题中，你将证明，在一棵随机构建的含 <em>n</em> 个结点的二叉搜索树中，结点的平均深度为 <em>O</em>(lg <em>n</em>)。证明所用的技巧揭示了构建二叉搜索树的过程与执行[第 7.3 节](clrs-7-3.md)中的 RANDOMIZED-QUICKSORT 的过程之间一个令人惊讶的相似之处。

<a id="b17"></a>

用 <em>d</em>(<em>x</em>, <em>T</em>) 表示树 <em>T</em> 中任意结点 <em>x</em> 的深度。于是，树 <em>T</em> 的总路径长度 <em>P</em>(<em>T</em>) 就是对 <em>T</em> 中所有结点 <em>x</em> 的 <em>d</em>(<em>x</em>, <em>T</em>) 求和所得的结果。

<a id="b18"></a>

a. 说明 <em>T</em> 中结点的平均深度为

<a id="b19"></a>

$$
\frac1n\sum_{x\in T}d(x,T)=\frac1n P(T)\,.
$$

<a id="b20"></a>

因此，你需要证明 <em>P</em>(<em>T</em>) 的期望值为 <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b21"></a>

b. 分别用 <em>T</em><sub><em>L</em></sub> 和 <em>T</em><sub><em>R</em></sub> 表示树 <em>T</em> 的左、右子树。说明若 <em>T</em> 有 <em>n</em> 个结点，则

<a id="b22"></a>

<em>P</em>(<em>T</em>) = <em>P</em>(<em>T</em><sub><em>L</em></sub>) + <em>P</em>(<em>T</em><sub><em>R</em></sub>) + <em>n</em> − 1.

<a id="b23"></a>

c. 用 <em>P</em>(<em>n</em>) 表示随机构建的含 <em>n</em> 个结点的二叉搜索树的平均总路径长度。证明

<a id="b24"></a>

$$
P(n)=\frac1n\sum_{i=0}^{n-1}(P(i)+P(n-i-1)+n-1)\,.
$$

<a id="b25"></a>

d. 说明如何将 <em>P</em>(<em>n</em>) 改写为

<a id="b26"></a>

$$
P(n)=\frac2n\sum_{k=1}^{n-1}P(k)+\Theta(n)\,.
$$

<a id="b27"></a>

e. 回顾[思考题 7-3](clrs-7-problems.md#b21) 中对随机化版本的快速排序所做的另一种分析，由此得出 <em>P</em>(<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b28"></a>

随机化快速排序的每次递归调用都会随机选取一个主元，用它来划分待排序的元素集合。二叉搜索树的每个结点则对落入以该结点为根的子树中的元素集合进行划分。

<a id="b29"></a>

f. 描述快速排序的一种实现方式，使其对一组元素排序时所做的比较与将这些元素插入二叉搜索树时所做的比较完全相同。（比较的先后次序可以不同，但所做的比较必须相同。）

<a id="b30"></a>

12-4 不同二叉树的数目

<a id="b31"></a>

用 <em>b</em><sub><em>n</em></sub> 表示含有 <em>n</em> 个结点的不同二叉树的数目。在本题中，你将求出 <em>b</em><sub><em>n</em></sub> 的一个公式和一个渐近估计。

<a id="b32"></a>

a. 证明 <em>b</em><sub>0</sub> = 1，并证明当 <em>n</em> ≥ 1 时，

<a id="b33"></a>

$$
b_n=\sum_{k=0}^{n-1}b_k b_{n-1-k}\,.
$$

<a id="b34"></a>

b. 参照第 121 页[思考题 4-5](clrs-4-problems.md#b43) 中生成函数的定义，令 <em>B</em>(<em>x</em>) 为生成函数

<a id="b35"></a>

$$
B(x)=\sum_{n=0}^\infty b_nx^n\,.
$$

<a id="b36"></a>

证明 <em>B</em>(<em>x</em>) = <em>xB</em>(<em>x</em>)<sup>2</sup> + 1，进而说明 <em>B</em>(<em>x</em>) 的一种闭式表达式为

<a id="b37"></a>

$$
B(x)=\frac1{2x}\left(1-\sqrt{1-4x}\right)\,.
$$

<a id="b38"></a>

<em>f</em>(<em>x</em>) 在点 <em>x</em> = <em>a</em> 处的泰勒展开式为

<a id="b39"></a>

$$
f(x)=\sum_{k=0}^\infty\frac{f^{(k)}(a)}{k!}(x-a)^k\,,
$$

<a id="b40"></a>

其中，<em>f</em><sup>(<em>k</em>)</sup>(<em>x</em>) 是 <em>f</em> 的 <em>k</em> 阶导数在 <em>x</em> 处的值。

<a id="b41"></a>

c. 证明

<a id="b42"></a>

$$
b_n=\frac1{n+1}\binom{2n}{n}
$$

<a id="b43"></a>

（第 <em>n</em> 个卡塔兰数）。为此，使用 √(1 − 4x) 在 <em>x</em> = 0 处的泰勒展开式。（如果愿意，也可以不用泰勒展开式，而把二项式定理，即第 1181 页的式 (C.4)，推广到非整数指数 <em>n</em>。此时，对任意实数 <em>n</em> 和任意整数 <em>k</em>，可将 $\binom nk$ 理解为当 <em>k</em> ≥ 0 时取 <em>n</em>(<em>n</em> − 1) … (<em>n</em> − <em>k</em> + 1)/<em>k</em>!，否则取 0。）

<a id="b44"></a>

d. 证明下式

<a id="b45"></a>

$$
b_n=\frac{4^n}{\sqrt{\pi}\,n^{3/2}}(1+O(1/n))\,.
$$
