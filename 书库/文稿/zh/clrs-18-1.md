# 18.1 B 树的定义

原版第 660–664 页 · [English](../en/clrs-18-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 18.1 B树的定义](../../references/clrs.pdf#page=293)

<a id="b0"></a>

为简单起见，和讨论二叉搜索树及红黑树时一样，我们假设与键关联的所有卫星信息都与键存放在同一个结点中。在实践中，与每个键一起存储的可能只是一个指向另一个磁盘块的指针，该磁盘块中存放着这个键的卫星信息。本章的伪代码隐含地假设，每当一个键从一个结点移到另一个结点时，与它关联的卫星信息或指向这些卫星信息的指针也随之移动。B 树有一种常见的变体，称为 <strong><em>B</em></strong><sup><strong>+</strong></sup> 树。它将所有卫星信息都存放在叶结点中，内部结点只存放键和指向子结点的指针，从而使内部结点的分支因子达到最大。

<a id="b1"></a>

B 树 <em>T</em> 是一棵根为 <em>T</em>.<em>root</em> 的有根树，具有以下性质。

<a id="b2"></a>

1\. 每个结点 <em>x</em> 都有以下属性。

<a id="b3"></a>

a. <em>x</em>.<em>n</em>，结点 <em>x</em> 中当前存储的键数。

<a id="b4"></a>

b. <em>x</em>.<em>n</em> 个键本身，即 <em>x</em>.<em>key</em><sub>1</sub>, <em>x</em>.<em>key</em><sub>2</sub>，…，<em>x</em>.<em>key</em><sub><em>x</em>.<em>n</em></sub>，按单调递增的顺序存储，使得 <em>x</em>.<em>key</em><sub>1</sub> ≤ <em>x</em>.<em>key</em><sub>2</sub> ≤ ⋯ ≤ <em>x</em>.<em>key</em><sub><em>x</em>.<em>n</em></sub>。

<a id="b5"></a>

c. <em>x</em>.leaf，一个布尔值。若 <em>x</em> 为叶结点，则取值 TRUE，若 <em>x</em> 为内部结点，则取值 FALSE。

<a id="b6"></a>

2\. 每个内部结点 <em>x</em> 还包含 <em>x</em>.<em>n</em> + 1 个指向其子结点的指针 <em>x</em>.<em>c</em><sub>1</sub>, <em>x</em>.<em>c</em><sub>2</sub>，…，<em>x</em>.<em>c</em><sub><em>x</em>.<em>n</em>+1</sub>。叶结点没有子结点，因此其 <em>c</em><sub><em>i</em></sub> 属性未定义。

<a id="b7"></a>

3\. 各个键 <em>x</em>.<em>key</em><sub><em>i</em></sub> 将每棵子树中存储的键的取值范围分隔开来。若 <em>k</em><sub><em>i</em></sub> 是存储在以 <em>x</em>.<em>c</em><sub><em>i</em></sub> 为根的子树中的任一键，则

<a id="b8"></a>

<em>k</em><sub>1</sub> ≤ <em>x</em>.<em>key</em><sub>1</sub> ≤ <em>k</em><sub>2</sub> ≤ <em>x</em>.<em>key</em><sub>2</sub> ≤ ⋯ ≤ <em>x</em>.<em>key</em><sub><em>x</em>.<em>n</em></sub> ≤ <em>k</em><sub><em>x</em>.<em>n</em>+1</sub>.

<a id="b9"></a>

4\. 所有叶结点的深度相同，这个深度就是树的高度 <em>h</em>。

<a id="b10"></a>

5\. 结点所能包含的键数有下界和上界，这两个界用一个称为 B 树最小度数的固定整数 <em>t</em> ≥ 2 来表示。

<a id="b11"></a>

a. 除根结点外，每个结点至少要有 <em>t</em> − 1 个键。因此，除根结点外，每个内部结点至少有 <em>t</em> 个子结点。如果树非空，根结点必须至少有一个键。

<a id="b12"></a>

b. 每个结点至多包含 2<em>t</em> − 1 个键。因此，一个内部结点至多有 2<em>t</em> 个子结点。若一个结点恰好包含 2<em>t</em> − 1 个键，就称该结点是满的。<sup>3</sup>

<a id="b13"></a>

当 <em>t</em> = 2 时，B 树最简单。此时每个内部结点有 2、3 或 4 个子结点，这样的树就是 2-3-4 树。不过在实践中，取大得多的 <em>t</em> 值可以使 B 树的高度更低。

<a id="b14"></a>

### B 树的高度

<a id="b15"></a>

B 树上的大多数操作所需的磁盘访问次数与 B 树的高度成正比。下面的定理给出了 B 树在最坏情况下的高度上界。

<a id="b16"></a>

![Figure 18.4 A B-tree of height 3 containing a minimum possible number of keys. Shown in…](../../assets/clrs/i10277.jpg)

<a id="b17"></a>

<strong>[图 18.4](clrs-18-1.md#b16)</strong> 一棵高度为 3、所含键数达到可能的最小值的 B 树。每个结点 <em>x</em> 内标出的数是 <em>x</em>.<em>n</em>。

<a id="b18"></a>

> 定理 18.1

<a id="b19"></a>

若 <em>n</em> ≥ 1，则对于任意一棵含 <em>n</em> 个键、高度为 <em>h</em>、最小度数为 <em>t</em> ≥ 2 的 B 树 <em>T</em>，都有

<a id="b20"></a>

$$
h\le\log_t\frac{n+1}2\,.
$$

<a id="b21"></a>

证明　根据定义，非空 B 树 <em>T</em> 的根至少含一个键，其他所有结点都至少含 <em>t</em> − 1 个键。设 <em>T</em> 的高度为 <em>h</em>。于是，<em>T</em> 在深度 1 处至少有 2 个结点，在深度 2 处至少有 2<em>t</em> 个结点，在深度 3 处至少有 2<em>t</em><sub>2</sub> 个结点，依此类推，直至深度 <em>h</em> 处至少有 2<em>t</em><sup><em>h</em>−1</sup> 个结点。[图 18.4](clrs-18-1.md#b16) 给出了 <em>h</em> = 3 时这样一棵树的例子。

<a id="b22"></a>

因此，键数 <em>n</em> 满足不等式

<a id="b23"></a>

$$
\begin{aligned}n&\ge1+(t-1)\sum_{i=1}^h2t^{i-1}\\&=1+2(t-1)\left(\frac{t^h-1}{t-1}\right)&&\text{（由第 1142 页的式（A.6））}\\&=2t^h-1\,,\end{aligned}
$$

<a id="b24"></a>

从而 <em>t</em><sup><em>h</em></sup> ≤ (<em>n</em> + 1)/2。两边取以 <em>t</em> 为底的对数，即可证明本定理。▪

<a id="b25"></a>

由此可以看出 B 树相比红黑树的优势。虽然两种树的高度都按 <em>O</em>(log <em>n</em>) 增长（回忆一下，<em>t</em> 是常数），但 B 树的对数底数可以大许多倍。因此，对于大多数树操作，红黑树所检查的结点数约为 B 树的 lg <em>t</em> 倍。由于检查树中任一结点通常都涉及磁盘访问，B 树可以省去大量磁盘访问。

<a id="b26"></a>

### 练习

<a id="b27"></a>

<strong>18.1-1</strong> 为什么不允许最小度数为 <em>t</em> = 1？

<a id="b28"></a>

<strong>18.1-2</strong> 当 <em>t</em> 取哪些值时，[图 18.1](clrs-18.md#b4) 中的树是合法的 B 树？

<a id="b29"></a>

<strong>18.1-3</strong> 画出存储键 1、2、3、4、5 且最小度数为 2 的所有合法 B 树。

<a id="b30"></a>

<strong>18.1-4</strong> 高度为 <em>h</em> 的 B 树最多能存储多少个键？将结果表示为最小度数 <em>t</em> 的函数。

<a id="b31"></a>

<strong>18.1-5</strong> 如果让红黑树中的每个黑色结点吸收它的红色子结点，将这些红色子结点的子结点并入自己的子结点中，描述所得的数据结构。
