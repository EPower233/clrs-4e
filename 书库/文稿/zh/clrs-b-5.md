# B.5 树

原版第 1503–1511 页 · [English](../en/clrs-b-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · B.5 树 · 第 701 页

<a id="b0"></a>

与图一样，树也有许多相互关联但略有不同的概念。本节介绍几种树的定义和数学性质。[第 10.3 节](clrs-10-3.md)和[第 20.1 节](clrs-20-1.md)说明了如何在计算机存储器中表示树。

<a id="b1"></a>

### B.5.1 无根树

<a id="b2"></a>

根据[第 B.4 节](clrs-b-4.md)的定义，无根树是连通的无环无向图。说一个图是树时，我们常常省略修饰语“无根”。如果一个无向图无环，但不一定连通，它就是森林。许多适用于树的算法也适用于森林。[图 B.4](clrs-b-5.md#b5)(a) 给出一棵无根树，[图 B.4](clrs-b-5.md#b5)(b) 给出一个森林。[图 B.4](clrs-b-5.md#b5)(b) 中的森林不连通，因此不是树。[图 B.4](clrs-b-5.md#b5)(c) 中的图虽然连通，但含有环，所以既不是树也不是森林。

<a id="b3"></a>

下面的定理概括了无根树的许多重要性质。

<a id="b4"></a>

> 定理 B.2（无根树的性质）

<a id="b5"></a>

![Figure B.4 (a) A free tree. (b) A forest. (c) A graph that contains a cycle and is ther…](../../assets/clrs/i21452.jpg)

<a id="b6"></a>

[图 B.4](clrs-b-5.md#b5) (a) 一棵无根树。(b) 一个森林。(c) 一个含有环的图，因而既不是树也不是森林。

<a id="b7"></a>

设 <em>G</em> = (<em>V</em>, <em>E</em>) 为无向图。下列命题等价。

<a id="b8"></a>

1\. <em>G</em> 是一棵无根树。

<a id="b9"></a>

2\. <em>G</em> 中任意两个顶点之间都有唯一一条简单路径相连。

<a id="b10"></a>

3\. <em>G</em> 连通，但从 <em>E</em> 中删去任意一条边后，所得的图都不连通。

<a id="b11"></a>

4\. <em>G</em> 连通，且 |<em>E</em>| = |<em>V</em> | − 1。

<a id="b12"></a>

5\. <em>G</em> 无环，且 |<em>E</em>| = |<em>V</em> | − 1。

<a id="b13"></a>

6\. <em>G</em> 无环，但向 <em>E</em> 中添加任意一条边后，所得的图都含有环。

<a id="b14"></a>

![Figure B.5 A step in the proof of Theorem B.2: if (1) G is a free tree, then (2) any tw…](../../assets/credC4/fig-B-5.svg)

<a id="b15"></a>

[图 B.5](clrs-b-5.md#b14) [定理 B.2](clrs-b-5.md#b4) 证明中的一个步骤：若 (1) <em>G</em> 是一棵无根树，则 (2) <em>G</em> 中任意两个顶点之间都有唯一一条简单路径相连。为导出矛盾，假设顶点 <em>u</em> 和 <em>v</em> 由两条不同的简单路径相连。这两条路径在顶点 <em>w</em> 处首次分叉，又在顶点 <em>z</em> 处首次会合。将路径 <em>p</em>′ 与路径 <em>p</em>″ 的反向路径连接起来就构成一个环，从而得到矛盾。

<a id="b16"></a>

证明 (1) ⇒ (2)：由于树是连通的，<em>G</em> 中任意两个顶点之间都至少有一条简单路径相连。为导出矛盾，假设顶点 <em>u</em> 和 <em>v</em> 由两条不同的简单路径相连，如[图 B.5](clrs-b-5.md#b14) 所示。设 <em>w</em> 是两条路径首次分叉的顶点。也就是说，若将这两条路径记为 <em>p</em><sub>1</sub> 和 <em>p</em><sub>2</sub>，则 <em>w</em> 是 <em>p</em><sub>1</sub> 和 <em>p</em><sub>2</sub> 上第一个后继不同的公共顶点，它在 <em>p</em><sub>1</sub> 上的后继为 <em>x</em>，在 <em>p</em><sub>2</sub> 上的后继为 <em>y</em>，且 <em>x</em> ≠ <em>y</em>。设 <em>z</em> 是两条路径首次重新会合的顶点，即 <em>z</em> 是 <em>p</em><sub>1</sub> 上位于 <em>w</em> 之后且也在 <em>p</em><sub>2</sub> 上的第一个顶点。设 <em>p</em>′ = <em>w</em> → <em>x</em> ⇝ <em>z</em> 是 <em>p</em><sub>1</sub> 上从 <em>w</em> 经 <em>x</em> 到 <em>z</em> 的子路径，因而 $p_1=u\rightsquigarrow w\overset{p'}{\rightsquigarrow}z\rightsquigarrow v$，再设 <em>p</em>″ = <em>w</em> → <em>y</em> ⇝ <em>z</em> 是 <em>p</em><sub>2</sub> 上从 <em>w</em> 经 <em>y</em> 到 <em>z</em> 的子路径，因而 $p_2=u\rightsquigarrow w\overset{p''}{\rightsquigarrow}z\rightsquigarrow v$。除端点外，路径 <em>p</em>′ 和 <em>p</em>″ 没有公共顶点。于是，如[图 B.5](clrs-b-5.md#b14) 所示，把 <em>p</em>′ 与 <em>p</em>″ 的反向路径连接起来所得的路径是一个环，这与 <em>G</em> 是树的假设矛盾。因此，若 <em>G</em> 是树，任意两个顶点之间就至多有一条简单路径。

<a id="b17"></a>

(2) ⇒ (3)：如果 <em>G</em> 中任意两个顶点之间都有唯一一条简单路径相连，那么 <em>G</em> 连通。设 (<em>u</em>, <em>v</em>) 是 <em>E</em> 中的任意一条边。这条边本身就是从 <em>u</em> 到 <em>v</em> 的一条路径，因而必定是从 <em>u</em> 到 <em>v</em> 的唯一路径。如果从 <em>G</em> 中删去 (<em>u</em>, <em>v</em>)，就不再有从 <em>u</em> 到 <em>v</em> 的路径，<em>G</em> 也就不连通了。

<a id="b18"></a>

(3) ⇒ (4)：由假设，图 <em>G</em> 连通，因此由[练习 B.4-3](clrs-b-4.md#b26) 得 |<em>E</em>| ≥ |<em>V</em>| − 1。下面对 |<em>V</em>| 用归纳法证明 |<em>E</em>| ≤ |<em>V</em>| − 1。基本情形为 |<em>V</em>| = 1 或 |<em>V</em>| = 2，在这两种情况下都有 |<em>E</em>| = |<em>V</em>| − 1。归纳步骤如下。假设图 <em>G</em> 满足 |<em>V</em>| ≥ 3，并且对任意满足 |<em>V</em>′| &lt; |<em>V</em>| 的图 <em>G</em>′ = (<em>V</em>′, <em>E</em>′)，只要它满足 (3)，就也满足 |<em>E</em>′| ≤ |<em>V</em>′| − 1。从 <em>G</em> 中删去任意一条边，将图分成 <em>k</em> ≥ 2 个连通分量（实际上 <em>k</em> = 2）。每个分量都满足 (3)，否则 <em>G</em> 就不会满足 (3)。将每个连通分量 <em>V</em><sub><em>i</em></sub> 及其边集 <em>E</em><sub><em>i</em></sub> 看作一棵独立的无根树。由于每个连通分量的顶点数都少于 |<em>V</em>|，由归纳假设有 |<em>E</em><sub><em>i</em></sub>| ≤ |<em>V</em><sub><em>i</em></sub>| − 1。因此，全部 <em>k</em> 个连通分量中的边数之和至多为 |<em>V</em>| − <em>k</em> ≤ |<em>V</em>| − 2。加回删去的那条边，就得到 |<em>E</em>| ≤ |<em>V</em>| − 1。

<a id="b19"></a>

(4) ⇒ (5)：假设 <em>G</em> 连通，且 |<em>E</em>| = |<em>V</em>| − 1。我们要证明 <em>G</em> 无环。假设 <em>G</em> 有一个包含 <em>k</em> 个顶点 <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>，…，<em>v</em><sub><em>k</em></sub> 的环。不失一般性，假设这是一个简单环。设 <em>G</em><sub><em>k</em></sub> = (<em>V</em><sub><em>k</em></sub><em>, E</em><sub><em>k</em></sub>) 是 <em>G</em> 中由这个环构成的子图，于是 |<em>V</em><sub><em>k</em></sub>| = |<em>E</em><sub><em>k</em></sub>| = <em>k</em>。如果 <em>k</em> &lt; |<em>V</em>|，那么由于 <em>G</em> 连通，必有一个顶点 <em>v</em><sub><em>k</em>+1</sub>∈ <em>V</em> − <em>V</em><sub><em>k</em></sub> 与某个顶点 <em>v</em><sub><em>i</em></sub> ∈ <em>V</em><sub><em>k</em></sub> 相邻。定义 <em>G</em><sub><em>k</em>+1</sub> = (<em>V</em><sub><em>k</em>+1</sub>, <em>E</em><sub><em>k</em>+1</sub>) 为 <em>G</em> 中满足 <em>V</em><sub><em>k</em>+1</sub> = <em>V</em><sub><em>k</em></sub> ∪ {<em>v</em><sub><em>k</em>+1</sub>} 和 <em>E</em><sub><em>k</em>+1</sub> = <em>E</em><sub><em>k</em></sub> ∪ {(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>k</em>+1</sub>)} 的子图。注意 |<em>V</em><sub><em>k</em>+1</sub>| = |<em>E</em><sub><em>k</em>+1</sub>| = <em>k</em> + 1。如果 <em>k</em> + 1 &lt; |<em>V</em>|，则继续用同样的方式定义 <em>G</em><sub><em>k</em>+2</sub>，依此类推，直到得到 <em>G</em><sub><em>n</em></sub> = (<em>V</em><sub><em>n</em></sub><em>, E</em><sub><em>n</em></sub>)，其中 <em>n</em> = |<em>V</em>|、<em>V</em><sub><em>n</em></sub> = <em>V</em> 且 |<em>E</em><sub><em>n</em></sub>| = |<em>V</em><sub><em>n</em></sub>| = |<em>V</em>|。由于 <em>G</em><sub><em>n</em></sub> 是 <em>G</em> 的子图，有 <em>E</em><sub><em>n</em></sub> ⊆ <em>E</em>，因而 |<em>E</em>| ≥ |<em>E</em><sub><em>n</em></sub>| = |<em>V</em><sub><em>n</em></sub>| = |<em>V</em>|，这与假设 |<em>E</em>| = |<em>V</em>| − 1 矛盾。因此，<em>G</em> 无环。

<a id="b20"></a>

(5) ⇒ (6)：假设 <em>G</em> 无环，且 |<em>E</em>| = |<em>V</em>| − 1。设 <em>k</em> 是 <em>G</em> 的连通分量数。根据定义，每个连通分量都是一棵无根树。由于 (1) 蕴含 (5)，<em>G</em> 的所有连通分量中的边数之和为 |<em>V</em>| − <em>k</em>。因此，<em>k</em> 必须等于 1，<em>G</em> 实际上是一棵树。由于 (1) 蕴含 (2)，<em>G</em> 中任意两个顶点之间都有唯一一条简单路径相连。因此，向 <em>G</em> 中添加任意一条边都会产生一个环。

<a id="b21"></a>

(6) ⇒ (1)：假设 <em>G</em> 无环，但向 <em>E</em> 中添加任意一条边都会产生一个环。我们要证明 <em>G</em> 连通。设 <em>u</em> 和 <em>v</em> 是 <em>G</em> 中任意两个顶点。如果 <em>u</em> 和 <em>v</em> 原来不相邻，那么添加边 (<em>u</em>, <em>v</em>) 就会产生一个环，其中除 (<em>u</em>, <em>v</em>) 外的所有边都属于 <em>G</em>。于是，从这个环中删去边 (<em>u</em>, <em>v</em>) 后必定有一条从 <em>u</em> 到 <em>v</em> 的路径。由于 <em>u</em> 和 <em>v</em> 是任意选取的，<em>G</em> 连通。▪

<a id="b22"></a>

### B.5.2 有根树与有序树

<a id="b23"></a>

有根树是从无根树中指定一个与其他顶点相区别的顶点而得到的树。称这个特殊顶点为树的根。我们常把有根树的顶点称为树的结点（[<strong><em>node</em></strong>](clrs-b-5.md#b24)）[<sup>5</sup>](clrs-b-notes.md#b6)。[图 B.6](clrs-b-5.md#b24)(a) 给出了一棵有 12 个结点、根为 7 的有根树。

<a id="b24"></a>

![Figure B.6 Rooted and ordered trees. (a) A rooted tree with height 4. The tree is drawn…](../../assets/clrs/i21466.jpg)

<a id="b25"></a>

[图 B.6](clrs-b-5.md#b24) 有根树与有序树。(a) 一棵高度为 4 的有根树。图中采用树的标准画法，根（结点 7）在最上方，它的孩子（深度为 1 的结点）在它下方，孩子的孩子（深度为 2 的结点）又在各自的双亲下方，依此类推。如果树是有序的，结点的各个孩子从左到右的相对次序就很重要，否则次序无关紧要。(b) 另一棵有根树。作为有根树，它与 (a) 中的树相同，但作为有序树，两者并不相同，因为结点 3 的孩子的排列次序不同。

<a id="b26"></a>

考虑以 <em>r</em> 为根的有根树 <em>T</em> 中的一个结点 <em>x</em>。从 <em>r</em> 到 <em>x</em> 的唯一简单路径上的任意结点 <em>y</em> 都称为 <em>x</em> 的祖先。如果 <em>y</em> 是 <em>x</em> 的祖先，那么 <em>x</em> 是 <em>y</em> 的后代。（每个结点既是自己的祖先，也是自己的后代。）如果 <em>y</em> 是 <em>x</em> 的祖先且 <em>x</em> ≠ <em>y</em>，那么 <em>y</em> 是 <em>x</em> 的真祖先，<em>x</em> 是 <em>y</em> 的真后代。以 x 为根的子树是由 <em>x</em> 的后代诱导、以 <em>x</em> 为根的树。例如，[图 B.6](clrs-b-5.md#b24)(a) 中以结点 8 为根的子树包含结点 8、6、5 和 9。

<a id="b27"></a>

如果从树 <em>T</em> 的根 <em>r</em> 到结点 <em>x</em> 的简单路径上的最后一条边是 (<em>y</em>, <em>x</em>)，则 <em>y</em> 是 <em>x</em> 的父结点，<em>x</em> 是 <em>y</em> 的孩子。根是 <em>T</em> 中唯一没有父结点的结点。如果两个结点有相同的父结点，就称它们为兄弟结点。没有孩子的结点称为叶结点或外部结点。非叶结点称为内部结点。

<a id="b28"></a>

有根树 <em>T</em> 中结点 <em>x</em> 的孩子数称为 <em>x</em> 的度。[<sup>6</sup>](clrs-b-notes.md#b7) 从根 <em>r</em> 到结点 <em>x</em> 的简单路径的长度称为 <em>x</em> 在 <em>T</em> 中的深度。树中深度相同的所有结点组成树的一层。树中一个结点的高度是从该结点向下到达某个叶结点的最长简单路径上的边数，树的高度则是其根的高度。树的高度也等于树中各结点的最大深度。

<a id="b29"></a>

有序树是每个结点的所有孩子都有次序的有根树。也就是说，若一个结点有 <em>k</em> 个孩子，就有第一个孩子、第二个孩子，依此类推，直到第 <em>k</em> 个孩子。[图 B.6](clrs-b-5.md#b24) 中的两棵树作为有序树看是不同的，但若只看作有根树，则是相同的。

<a id="b30"></a>

### B.5.3 二叉树与位置树

<a id="b31"></a>

我们递归地定义二叉树。二叉树 <em>T</em> 是在一个有限结点集上定义的结构，它有以下两种情形：

<a id="b32"></a>

- 不含任何结点，或者

<a id="b33"></a>

- 由 3 个互不相交的结点集组成，分别是一个根结点、一棵称为左子树的二叉树和一棵称为右子树的二叉树。

<a id="b34"></a>

不含任何结点的二叉树称为空树，有时记作 NIL。如果左子树非空，它的根就称为整棵树的根的左孩子。同样，非空右子树的根是整棵树的根的右孩子。如果一棵子树是空树 NIL，就说相应的孩子不存在或缺失。[图 B.7](clrs-b-5.md#b37)(a) 给出了一棵二叉树。

<a id="b35"></a>

二叉树并不简单地等同于每个结点的度至多为 2 的有序树。例如，在二叉树中，如果一个结点只有一个孩子，这个孩子的位置就很重要，要区分它是左孩子还是右孩子。在有序树中，唯一的孩子没有左右之分。[图 B.7](clrs-b-5.md#b37)(b) 中的二叉树与[图 B.7](clrs-b-5.md#b37)(a) 中的二叉树因一个结点的位置不同而有别。但若看作有序树，两棵树完全相同。

<a id="b36"></a>

表示二叉树中位置信息的一种方法是利用有序树的内部结点，如[图 B.7](clrs-b-5.md#b37)(c) 所示。做法是在二叉树中每个缺失的孩子处补上一个没有孩子的结点。图中用方框表示这些叶结点。这样得到的树是一棵严格二叉树，即每个结点要么是叶结点，要么度恰好为 2。没有度为 1 的结点。因此，结点的孩子的次序保留了位置信息。

<a id="b37"></a>

![Figure B.7 Binary trees. (a) A binary tree drawn in a standard way. The left child of a…](../../assets/clrs/i21478.jpg)

<a id="b38"></a>

[图 B.7](clrs-b-5.md#b37) 二叉树。(a) 按标准方式画出的一棵二叉树。结点的左孩子画在它的左下方，右孩子画在它的右下方。(b) 一棵不同于图 (a) 的二叉树。在图 (a) 中，结点 7 的左孩子是 5，右孩子缺失。在图 (b) 中，结点 7 的左孩子缺失，右孩子是 5。作为有序树，这两棵树相同，作为二叉树，它们则不同。(c) 用一棵严格二叉树的内部结点表示图 (a) 中的二叉树。这里的严格二叉树是每个内部结点的度都为 2 的有序树。树中的叶结点用方框表示。

<a id="b39"></a>

区分二叉树与有序树的位置信息也可以推广到一个结点可以有三个或更多孩子的树。在位置树中，一个结点的各个孩子用互异的正整数标记。如果没有孩子标以整数 <em>i</em>，就说这个结点的第 <em>i</em> 个孩子缺失。k 叉树是一种位置树，其中每个结点的所有标号大于 <em>k</em> 的孩子都缺失。因此，二叉树就是 <em>k</em> = 2 时的 <em>k</em> 叉树。

<a id="b40"></a>

完美 k 叉树是所有叶结点深度相同，且所有内部结点的度都为 <em>k</em> 的 <em>k</em> 叉树。[图 B.8](clrs-b-5.md#b43) 给出了一棵高度为 3 的完美二叉树。高度为 <em>h</em> 的完美 <em>k</em> 叉树有多少个叶结点？根有 <em>k</em> 个深度为 1 的孩子，每个孩子又有 <em>k</em> 个深度为 2 的孩子，依此类推。因此，深度为 <em>d</em> 的结点数为 <em>k</em><sup><em>d</em></sup>。在高度为 <em>h</em> 的完美 <em>k</em> 叉树中，叶结点的深度为 <em>h</em>，所以共有 <em>k</em><sup><em>h</em></sup> 个叶结点。由此可知，有 <em>n</em> 个叶结点的完美 <em>k</em> 叉树的高度为 log<sub><em>k</em></sub><em>n</em>。高度为 <em>h</em> 的完美 <em>k</em> 叉树共有

<a id="b41"></a>

$$
\begin{aligned}1+k+k^2+\cdots+k^{h-1}&=\sum_{d=0}^{h-1}k^d\\&=\frac{k^h-1}{k-1}&&\text{(由第 1142 页式（A.6）)}\end{aligned}
$$

<a id="b42"></a>

个内部结点。因此，一棵完美二叉树有 2<sup><em>h</em></sup> − 1 个内部结点。

<a id="b43"></a>

![Figure B.8 A complete binary tree of height 3 with 8 leaves and 7 internal nodes.](../../assets/clrs/i21483.jpg)

<a id="b44"></a>

[图 B.8](clrs-b-5.md#b43) 一棵高度为 3 的完美二叉树，有 8 个叶结点和 7 个内部结点。

<a id="b45"></a>

### 练习

<a id="b46"></a>

<strong>B.5-1</strong> 画出由 <em>x</em>, <em>y</em> 和 <em>z</em> 这 3 个顶点组成的所有无根树。画出结点为 <em>x</em>, <em>y</em> 和 <em>z</em>、根为 <em>x</em> 的所有有根树。画出结点为 <em>x</em>, <em>y</em> 和 <em>z</em>、根为 <em>x</em> 的所有有序树。画出结点为 <em>x</em>, <em>y</em> 和 <em>z</em>、根为 <em>x</em> 的所有二叉树。

<a id="b47"></a>

<strong>B.5-2</strong> 设 <em>G</em> = (<em>V</em>, <em>E</em>) 是一个有向无环图，其中有一个顶点 <em>v</em><sub>0</sub> ∈ <em>V</em>，满足从 <em>v</em><sub>0</sub> 到每个顶点 <em>v</em> ∈ <em>V</em> 都存在唯一的路径。证明 <em>G</em> 对应的无向图构成一棵树。

<a id="b48"></a>

<strong>B.5-3</strong> 用归纳法证明，任何非空二叉树中度为 2 的结点数都比叶结点数少 1。由此推出，严格二叉树的内部结点数比叶结点数少 1。

<a id="b49"></a>

<strong>B.5-4</strong> 证明对于任意整数 <em>k</em> ≥ 1，都存在一棵有 <em>k</em> 个叶结点的严格二叉树。

<a id="b50"></a>

<strong>B.5-5</strong> 用归纳法证明，含 <em>n</em> 个结点的非空二叉树的高度至少为 ⌊lg <em>n</em>⌋。

<a id="b51"></a>

★ B.5-6 严格二叉树的内部路径长度是树中所有内部结点的深度之和。类似地，外部路径长度是树中所有叶结点的深度之和。考虑一棵有 <em>n</em> 个内部结点、内部路径长度为 <em>i</em>、外部路径长度为 <em>e</em> 的严格二叉树。证明 <em>e</em> = <em>i</em> + 2<em>n</em>。

<a id="b52"></a>

★ B.5-7 在二叉树 <em>T</em> 中，给每个深度为 <em>d</em> 的叶结点 <em>x</em> 赋予一个“权重”<em>w</em>(<em>x</em>) = 2<sup>−<em>d</em></sup>，并设 <em>L</em> 为 <em>T</em> 的叶结点集合。证明克拉夫特不等式 Σ<sub><em>x</em>∈<em>L</em></sub> <em>w</em>(<em>x</em>) ≤ 1。

<a id="b53"></a>

★ B.5-8 证明若 <em>L</em> ≥ 2，则任何有 <em>L</em> 个叶结点的二叉树都包含一棵子树，其叶结点数介于 <em>L</em>/3 和 2<em>L</em>/3 之间（含两端）。
