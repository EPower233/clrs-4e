# 有根树的表示

原版第 228–229 页 · [English](../en/clrs-sup-2-l-10-4.md) · [目录](../目录.md)

[教材](clrs-10-3.md#b0)

<a id="b0"></a>

链表很适合表示线性关系。但如何处理非线性关系呢？

<a id="b1"></a>

用链式数据结构表示有根树。和链表元素一样，树的每个结点都是一个具有 key 属性的对象，还具有一些指向其他结点的指针属性。

<a id="b2"></a>

### 二叉树

<a id="b3"></a>

为二叉树的每个结点设置以下属性：<em>p</em>（父结点）、left、right。

<a id="b4"></a>

若 x.p = `NIL`，则 x 是根结点。树 T 的根为 T.root。若 T.root = `NIL`，则 T 为空树。

<a id="b5"></a>

若 x 没有左孩子，则 x.left = `NIL`。右孩子的情况类似。

<a id="b6"></a>

![Diagram from Representing rooted trees](../../assets/supfig/c030.svg)

<a id="b7"></a>

每个结点 x 都有属性 x.p（上方）、x.left（左下方）和 x.right（右下方）。图中未画出 key 属性。

<a id="b8"></a>

### 分支数不受限的有根树

<a id="b9"></a>

在二叉树中，每个结点至多有两个孩子。可以扩展这种表示法，使每个结点至多有 k 个孩子：将 left 和 right 属性替换为 child<sub>1</sub>, child<sub>2</sub>, …, child<sub>k</sub>。

<a id="b10"></a>

这种表示法存在以下问题：

<a id="b11"></a>

- 若结点的孩子个数没有上界，就无法预先确定应分配多少个属性。

<a id="b12"></a>

- 即使孩子个数有上界，如果大部分结点的孩子都很少，也可能浪费大量内存。

<a id="b13"></a>

解决方法：左孩子右兄弟表示法。每个结点仍有属性 <em>p</em>，此外还有两个指针：

<a id="b14"></a>

1\. x.left-child 指向结点 x 最左边的孩子，

<a id="b15"></a>

2\. x.right-sibling 指向紧邻 x 右侧的兄弟结点。

<a id="b16"></a>

![Diagram from Representing rooted trees](../../assets/supfig/c031.svg)

<a id="b17"></a>

每个结点 x 都有属性 x.p（上方）、x.left-child（左下方）和 x.right-sibling（右下方）。图中未画出 key 属性。

<a id="b18"></a>

### 树的其他表示方法

<a id="b19"></a>

有根树还有其他表示方法。例如：

<a id="b20"></a>

- [第 6 章](clrs-6.md)详述的堆是一棵完全二叉树，用单个数组表示，另用一个属性给出堆中最后一个结点的下标。

<a id="b21"></a>

- [第 19 章](clrs-19.md)中使用的树只有指向父结点的指针，没有指向孩子的指针，因为遍历这些树时只沿着通往根结点的方向前进。

<a id="b22"></a>

最佳表示方案取决于树的具体用途。
