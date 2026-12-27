# 思考题

原版第 473–476 页 · [English](../en/clrs-13-problems.md) · [目录](../目录.md)

<a id="b0"></a>

13-1 可持久化动态集合

[答案](clrs-sup-3-s-13-1.md#b0) · [手册](clrs-sup-2-s-13-1.md#b0)

<a id="b1"></a>

在算法执行过程中，有时会发现，更新动态集合时还需要保留它过去的各个版本。我们称这样的集合是可持久化的。实现可持久化集合的一种方法是每次修改时都复制整个集合，但这样做既可能减慢程序的运行速度，又会耗费大量空间。有时，你可以做得好得多。

<a id="b2"></a>

考虑一个支持 INSERT、DELETE 和 SEARCH 操作的可持久化集合 <em>S</em>，用[图 13.8](clrs-13-problems.md#b5)(a) 所示的二叉搜索树来实现。集合的每个版本都单独维护一个根结点。为了将键 5 插入集合，先创建一个键为 5 的新结点。由于不能修改已有的键为 7 的结点，这个新结点就成为一个键为 7 的新结点的左子结点。同样，键为 7 的新结点成为一个键为 8 的新结点的左子结点，而后者的右子结点是已有的键为 10 的结点。键为 8 的新结点又成为键为 4 的新根结点 <em>r</em>′ 的右子结点，其左子结点是已有的键为 3 的结点。这样，只需复制树的一部分，其余一些结点则与原树共享，如[图 13.8](clrs-13-problems.md#b5)(b) 所示。

<a id="b3"></a>

假设每个树结点具有属性 <em>key</em>, <em>left</em> 和 <em>right</em>，但没有指向父结点的属性。（另见第 346 页的[练习 13.3-6](clrs-13-3.md#b54)。）

<a id="b4"></a>

a. 对于一棵可持久化二叉搜索树（只是普通二叉搜索树，不是红黑树），指出插入或删除一个结点时需要改变哪些结点。

<a id="b5"></a>

![Figure 13.8 (a) A binary search tree with keys 2, 3, 4, 7, 8, 10. (b) The persistent bi…](../../assets/clrs/i7494.jpg)

<a id="b6"></a>

[图 13.8](clrs-13-problems.md#b5)　(a) 一棵含键 2、3、4、7、8、10 的二叉搜索树。(b) 插入键 5 后得到的可持久化二叉搜索树。集合的最新版本由从根结点 <em>r</em>′ 可达的结点组成，上一版本则由从 <em>r</em> 可达的结点组成。蓝色结点是在插入键 5 时添加的。

<a id="b7"></a>

b. 编写过程 PERSISTENT-TREE-INSERT(<em>T</em>, <em>z</em>)。给定一棵可持久化二叉搜索树 <em>T</em> 和一个待插入的结点 <em>z</em>，该过程返回一棵新的可持久化树 <em>T</em>′，它是将 <em>z</em> 插入 <em>T</em> 的结果。假设已有过程 COPY-NODE(<em>x</em>)，可复制结点 <em>x</em> 及其所有属性。

<a id="b8"></a>

c. 若可持久化二叉搜索树 <em>T</em> 的高度为 <em>h</em>，你实现的 PERSISTENT-TREE-INSERT 需要多少时间和空间？（所需空间与复制的结点数成正比。）

<a id="b9"></a>

d. 假设在每个结点中都加入指向父结点的属性。这时，过程 PERSISTENT-TREE-INSERT 需要做额外的复制工作。证明此时 PERSISTENT-TREE-INSERT 的时间和空间需求均为 Ω(<em>n</em>)，其中 <em>n</em> 为树中的结点数。

<a id="b10"></a>

e. 说明如何使用红黑树来保证每次插入或删除在最坏情况下的运行时间和空间需求均为 <em>O</em>(lg <em>n</em>)。可以假设所有键都互不相同。

<a id="b11"></a>

13-2 红黑树上的连接操作

[答案](clrs-sup-3-s-13-2.md#b0) · [手册](clrs-sup-2-s-13-2.md#b0)

<a id="b12"></a>

连接操作的输入是两个动态集合 <em>S</em><sub>1</sub> 和 <em>S</em><sub>2</sub> 以及一个元素 <em>x</em>，它们满足对任意 <em>x</em><sub>1</sub> ∈ <em>S</em><sub>1</sub> 和 <em>x</em><sub>2</sub> ∈ <em>S</em><sub>2</sub>，都有 <em>x</em><sub>1</sub>.<em>key</em> ≤ <em>x</em>.<em>key</em> ≤ <em>x</em><sub>2</sub>.<em>key</em>。该操作返回集合 <em>S</em> = <em>S</em><sub>1</sub> ⋃ {<em>x</em>} ⋃ <em>S</em><sub>2</sub>。在本题中，我们研究如何在红黑树上实现连接操作。

<a id="b13"></a>

a. 假设将红黑树 <em>T</em> 的黑高存储为一个新属性 <em>T</em>.<em>bh</em>。说明 RB-INSERT 和 RB-DELETE 能维护 <em>bh</em> 属性，既无须在树的结点中增加存储空间，也不会增加渐近运行时间。说明沿着 <em>T</em> 向下走时，如何用每个结点 <em>O</em>(1) 的时间确定所访问的每个结点的黑高。

<a id="b14"></a>

设 <em>T</em><sub>1</sub> 和 <em>T</em><sub>2</sub> 是两棵红黑树，<em>x</em> 是一个键值，且对 <em>T</em><sub>1</sub> 中的任一结点 <em>x</em><sub>1</sub> 和 <em>T</em><sub>2</sub> 中的任一结点 <em>x</em><sub>2</sub>，都有 <em>x</em><sub>1</sub>.<em>key</em> ≤ <em>x</em>.<em>key</em> ≤ <em>x</em><sub>2</sub>.<em>key</em>。你将说明如何实现操作 RB-JOIN(<em>T</em><sub>1</sub>, <em>x</em>, <em>T</em><sub>2</sub>)，它会破坏 <em>T</em><sub>1</sub> 和 <em>T</em><sub>2</sub>，并返回一棵红黑树 <em>T</em> = <em>T</em><sub>1</sub> ⋃ {<em>x</em>} ⋃ <em>T</em><sub>2</sub>。令 <em>n</em> 为 <em>T</em><sub>1</sub> 和 <em>T</em><sub>2</sub> 中的结点总数。

<a id="b15"></a>

b. 假设 <em>T</em><sub>1</sub>.<em>bh</em> ≥ <em>T</em><sub>2</sub>.<em>bh</em>。描述一个运行时间为 <em>O</em>(lg <em>n</em>) 的算法，在 <em>T</em><sub>1</sub> 中黑高为 <em>T</em><sub>2</sub>.<em>bh</em> 的黑色结点中找出键最大的结点 <em>y</em>。

<a id="b16"></a>

c. 设 <em>T</em><sub><em>y</em></sub> 是以 <em>y</em> 为根的子树。说明如何在 <em>O</em>(1) 时间内用 <em>T</em><sub><em>y</em></sub> ⋃ {<em>x</em>} ⋃ <em>T</em><sub>2</sub> 替换 <em>T</em><sub><em>y</em></sub>，同时保持二叉搜索树性质。

<a id="b17"></a>

d. 应将 <em>x</em> 着为什么颜色才能保持红黑性质 1、3 和 5？说明如何在 <em>O</em>(lg <em>n</em>) 时间内使性质 2 和 4 成立。

<a id="b18"></a>

e. 说明作出 (b) 中的假设不失一般性。描述 <em>T</em><sub>1</sub>.<em>bh</em> ≤ <em>T</em><sub>2</sub>.<em>bh</em> 时出现的对称情形。

<a id="b19"></a>

f. 说明 RB-JOIN 的运行时间为 <em>O</em>(lg <em>n</em>)。

<a id="b20"></a>

13-3 AVL 树

[答案](clrs-sup-3-s-13-3.md#b0) · [手册](clrs-sup-2-s-13-3.md#b0)

<a id="b21"></a>

AVL 树是一棵高度平衡的二叉搜索树，即对于每个结点 <em>x</em>，<em>x</em> 的左、右子树的高度之差至多为 1。为了实现 AVL 树，在每个结点中维护一个额外属性 <em>h</em>，使 <em>x</em>.<em>h</em> 为结点 <em>x</em> 的高度。与其他二叉搜索树 <em>T</em> 一样，假设 <em>T</em>.<em>root</em> 指向根结点。

<a id="b22"></a>

a. 证明含 <em>n</em> 个结点的 AVL 树的高度为 <em>O</em>(lg <em>n</em>)。（提示：证明高度为 <em>h</em> 的 AVL 树至少有 <em>F</em><sub><em>h</em></sub> 个结点，其中 <em>F</em><sub><em>h</em></sub> 为第 <em>h</em> 个斐波那契数。）

<a id="b23"></a>

b. 向 AVL 树中插入结点时，先按二叉搜索树的次序将结点放在适当的位置。此后，这棵树可能不再高度平衡。具体来说，某个结点的左、右子结点的高度可能相差 2。描述一个过程 BALANCE(<em>x</em>)，其输入是一棵以 <em>x</em> 为根的子树，左、右子结点各自都高度平衡，且高度之差至多为 2，即 |<em>x</em>.<em>right</em>.<em>h</em> − <em>x</em>.<em>left</em>.<em>h</em>| ≤ 2。该过程将以 <em>x</em> 为根的子树调整为高度平衡，并应返回指向调整后子树根结点的指针。（提示：使用旋转。）

<a id="b24"></a>

c. 利用 (b) 的结果，描述一个递归过程 AVL-INSERT(<em>T</em>, <em>z</em>)。该过程的输入是一棵 AVL 树 <em>T</em> 和一个新建的结点 <em>z</em>（其键已赋值），它将 <em>z</em> 加入 <em>T</em>，同时保持 <em>T</em> 为 AVL 树。与[第 12.3 节](clrs-12-3.md)的 TREE-INSERT 一样，假设 <em>z</em>.<em>key</em> 已经赋值，且 <em>z</em>.<em>left</em> = NIL、<em>z</em>.<em>right</em> = NIL。另假设 <em>z</em>.<em>h</em> = 0。

<a id="b25"></a>

d. 证明在含 <em>n</em> 个结点的 AVL 树上运行 AVL-INSERT 需要 <em>O</em>(lg <em>n</em>) 时间，并执行 <em>O</em>(lg <em>n</em>) 次旋转。
