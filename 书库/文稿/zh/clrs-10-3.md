# 10.3 有根树的表示

原版第 359–363 页 · [English](../en/clrs-10-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 10.4 有根树的表示](../../references/clrs.pdf#page=151)

<a id="b0"></a>

链表很适合表示线性关系，但并非所有关系都是线性的。本节专门讨论如何用链式数据结构表示有根树。我们先考察二叉树，随后介绍一种表示有根树的方法，其中每个结点都可以有任意多个孩子。

<a id="b1"></a>

我们用一个对象表示树中的一个结点。与链表一样，假设每个结点都含有一个 <em>key</em> 属性。其余需要关注的属性是指向其他结点的指针，它们随树的类型而异。

<a id="b2"></a>

### 二叉树

<a id="b3"></a>

[图 10.6](clrs-10-3.md#b10) 展示了如何利用属性 <em>p</em>, <em>left</em> 和 <em>right</em>，分别存储指向二叉树 <em>T</em> 中每个结点的双亲、左孩子和右孩子的指针。若 <em>x</em>.<em>p</em> = NIL，则 <em>x</em> 是根结点。若结点 <em>x</em> 没有左孩子，则 <em>x</em>.<em>left</em> = NIL，右孩子的情形类似。属性 <em>T</em>.<em>root</em> 指向整棵树 <em>T</em> 的根。若 <em>T</em>.<em>root</em> = NIL，则树为空。

<a id="b4"></a>

### 分支数不受限的有根树

<a id="b5"></a>

若一类树中每个结点的孩子数都不超过某个常数 <em>k</em>，就很容易把二叉树的表示方法推广到这类树上，只需将属性 <em>left</em> 和 <em>right</em> 替换为 <em>child</em><sub>1</sub>, <em>child</em><sub>2</sub>, …, <em>child</em><sub><em>k</em></sub> 即可。但如果结点的孩子数没有上界，这种方法就不再适用，因为我们不知道应该预先分配多少个属性。此外，若孩子数 <em>k</em> 的上界是一个很大的常数，但大多数结点的孩子很少，就可能浪费大量内存。

<a id="b6"></a>

幸运的是，有一种巧妙的方法可以表示结点的孩子数任意的树。它的优点是，对任何一棵含 <em>n</em> 个结点的有根树，都只需 <em>O</em>(<em>n</em>) 空间。[图 10.7](clrs-10-3.md#b12) 给出了这种左孩子右兄弟表示法。与前面一样，每个结点都含有一个双亲指针 <em>p</em>，且 <em>T</em>.<em>root</em> 指向树 <em>T</em> 的根。不过，每个结点 <em>x</em> 不再为每个孩子各设一个指针，而只设以下两个指针。

<a id="b7"></a>

1\. <em>x</em>.<em>left-child</em> 指向结点 <em>x</em> 最左边的孩子。

<a id="b8"></a>

2\. <em>x</em>.<em>right</em>-sibling 指向紧邻 <em>x</em> 右侧的兄弟结点。

<a id="b9"></a>

若结点 <em>x</em> 没有孩子，则 <em>x</em>.<em>left-child</em> = NIL；若结点 <em>x</em> 是其双亲最右边的孩子，则 <em>x</em>.<em>right</em>-sibling = NIL。

<a id="b10"></a>

![Figure 10.6 The representation of a binary tree T. Each node x has the attributes x.p (…](../../assets/clrs/i6052.jpg)

<a id="b11"></a>

<strong>[图 10.6](clrs-10-3.md#b10)</strong> 二叉树 <em>T</em> 的表示。每个结点 <em>x</em> 都有属性 <em>x</em>.<em>p</em>（上）、<em>x</em>.<em>left</em>（左下）和 <em>x</em>.<em>right</em>（右下）。图中未画出 <em>key</em> 属性。

<a id="b12"></a>

![Figure 10.7 The left-child, right-sibling representation of a tree T. Each node x has a…](../../assets/clrs/i6053.jpg)

<a id="b13"></a>

<strong>[图 10.7](clrs-10-3.md#b12)</strong> 树 <em>T</em> 的左孩子右兄弟表示法。每个结点 <em>x</em> 都有属性 <em>x</em>.<em>p</em>（上）、<em>x</em>.<em>left-child</em>（左下）和 <em>x</em>.<em>right</em>-sibling（右下）。图中未画出 <em>key</em> 属性。

<a id="b14"></a>

### 树的其他表示方法

<a id="b15"></a>

有时我们还用其他方法表示有根树。例如，在[第 6 章](clrs-6.md)中，我们用单个数组加上一个给出堆中最后一个结点下标的属性来表示堆，堆的基础是一棵完全二叉树。[第 19 章](clrs-19.md)出现的树只沿着朝向根的方向遍历，因此只设指向双亲的指针，没有指向孩子的指针。还可以采用许多其他表示方法。哪种方法最好，取决于具体应用。

<a id="b16"></a>

### 练习

<a id="b17"></a>

<strong>10.3-1</strong> 画出由下列属性表示、根结点下标为 6 的二叉树。

<a id="b18"></a>

| 索引 | <em>key</em> | <em>left</em> | <em>right</em> |
| --- | --- | --- | --- |
| 1 | 17 | 8 | 9 |
| 2 | 14 | NIL | NIL |
| 3 | 12 | NIL | NIL |
| 4 | 20 | 10 | NIL |
| 5 | 33 | 2 | NIL |
| 6 | 15 | 1 | 4 |
| 7 | 28 | NIL | NIL |
| 8 | 22 | NIL | NIL |
| 9 | 13 | 3 | 7 |
| 10 | 25 | NIL | 5 |

<a id="b19"></a>

<strong>10.3-2</strong> 编写一个运行时间为 <em>O</em>(<em>n</em>) 的递归过程，给定一棵含 <em>n</em> 个结点的二叉树，打印树中每个结点的键。

[答案](clrs-sup-3-s-10-3-2.md#b0) · [手册](clrs-sup-2-s-10-3-2.md#b0)

<a id="b20"></a>

<strong>10.3-3</strong> 编写一个运行时间为 <em>O</em>(<em>n</em>) 的非递归过程，给定一棵含 <em>n</em> 个结点的二叉树，打印树中每个结点的键。用栈作为辅助数据结构。

[答案](clrs-sup-3-s-10-3-3.md#b0) · [手册](clrs-sup-2-s-10-3-3.md#b0)

<a id="b21"></a>

<strong>10.3-4</strong> 编写一个运行时间为 <em>O</em>(<em>n</em>) 的过程，打印任意一棵含 <em>n</em> 个结点的有根树中的所有键，树采用左孩子右兄弟表示法存储。

[答案](clrs-sup-3-s-10-3-4.md#b0) · [手册](clrs-sup-2-s-10-3-4.md#b0)

<a id="b22"></a>

★ 10.3-5 编写一个运行时间为 <em>O</em>(<em>n</em>) 的非递归过程，给定一棵含 <em>n</em> 个结点的二叉树，打印每个结点的键。除树本身外，至多使用常量的额外空间，且过程执行期间不得修改树，哪怕是临时修改也不允许。

[答案](clrs-sup-3-s-10-3-5.md#b0) · [手册](clrs-sup-2-s-10-3-5.md#b0)

<a id="b23"></a>

★ 10.3-6 任意有根树的左孩子右兄弟表示法在每个结点中使用 3 个指针，即 <em>left-child</em>, <em>right</em>-sibling 和 <em>parent</em>。从任意结点出发，可以在常量时间内访问其双亲，也可以在与其孩子数成线性关系的时间内访问其所有孩子。说明如何在每个结点 <em>x</em> 中只用两个指针和一个布尔值，就能在与 <em>x</em> 的孩子数成线性关系的时间内访问 <em>x</em> 的双亲或 <em>x</em> 的所有孩子。

[答案](clrs-sup-3-s-10-3-6.md#b0) · [手册](clrs-sup-2-s-10-3-6.md#b0)
