# 本章注记

原版第 476–477 页 · [English](../en/clrs-13-notes.md) · [目录](../目录.md)

<a id="b0"></a>

使搜索树保持平衡的思想由 Adel’son-Vel’skiĭ 和 Landis [\[2\]](clrs-bibliography.md#b1) 提出。他们于 1962 年引入了一类称为“AVL 树”的平衡搜索树，见[思考题 13-3](clrs-13-problems.md#b20)。1970 年，J. E. Hopcroft 引入了另一类称为“2-3 树”的搜索树（未发表）。2-3 树通过调整树中结点的度来维持平衡，每个结点有两个或三个子结点。[第 18 章](clrs-18.md)将介绍由 Bayer 和 McCreight [\[39\]](clrs-bibliography.md#b38) 提出的 2-3 树的推广形式，称为“B 树”。

<a id="b1"></a>

红黑树由 Bayer [\[38\]](clrs-bibliography.md#b37) 发明，最初称为“对称二叉 B 树”。Guibas 和 Sedgewick [\[202\]](clrs-bibliography-201.md#b1) 深入研究了红黑树的性质，并引入了红黑两色的约定。Andersson [\[16\]](clrs-bibliography.md#b15) 给出了一种更易于编码实现的红黑树变体。Weiss [\[451\]](clrs-bibliography-451.md#b0) 称这种变体为 AA 树。AA 树与红黑树相似，只是左子结点绝不能为红色。

<a id="b2"></a>

Sedgewick 和 Wayne [\[402\]](clrs-bibliography-401.md#b1) 将红黑树描述为 2-3 树的一种变体，其中有三个孩子的结点被拆成两个各有两个孩子的结点。一个结点成为另一个结点的左孩子，而且只有左孩子才可以是红色的。他们将这种结构称为“左倾红黑二叉搜索树”。虽然左倾红黑二叉搜索树的代码比本章的红黑树伪代码更为简洁，但在左倾红黑二叉搜索树上执行操作时，每次操作的旋转次数没有常数上界。这一区别在[第 17 章](clrs-17.md)中会很重要。

<a id="b3"></a>

树堆是二叉搜索树和堆的混合体，由 Seidel 和 Aragon [\[404\]](clrs-bibliography-401.md#b3) 提出。LEDA [\[324\]](clrs-bibliography-301.md#b23) 是一个实现精良的数据结构与算法库，默认使用树堆来实现字典。

<a id="b4"></a>

平衡二叉树还有许多其他变体，包括权重平衡树 [\[344\]](clrs-bibliography-301.md#b43)、<em>k</em>-邻居树 [\[318\]](clrs-bibliography-301.md#b17) 和替罪羊树 [\[174\]](clrs-bibliography-151.md#b23)。其中最引人入胜的或许是 Sleator 和 Tarjan [\[418\]](clrs-bibliography-401.md#b17) 提出的、能“自我调整”的“伸展树”。（Tarjan [\[429\]](clrs-bibliography-401.md#b28) 对伸展树作了很好的介绍。）伸展树在维持平衡时无须颜色之类的显式平衡条件，每次访问都会在树中执行“伸展操作”（其中包括旋转）。在含有 <em>n</em> 个结点的树上，每次操作的摊还代价（见[第 16 章](clrs-16.md)）为 <em>O</em>(lg <em>n</em>)。有人猜想，伸展树的性能与最优的基于旋转的离线树至多相差一个常数因子。在基于旋转的树中，已知竞争比（见[第 27 章](clrs-27.md)）最好的是 Demaine 等人 [\[109\]](clrs-bibliography-101.md#b8) 的探戈树。

<a id="b5"></a>

除平衡二叉树外，还可以使用跳表 [\[369\]](clrs-bibliography-351.md#b18)。跳表是在链表中增添若干指针得到的数据结构。在含有 <em>n</em> 个元素的跳表上，每种字典操作的期望运行时间都是 <em>O</em>(lg <em>n</em>)。

<a id="b6"></a>

> [<sup>1</sup>](../../original/0.pdf#page=453) 虽然本书尽量避免使用带有性别色彩的措辞，但英语中没有一个性别中立的词可以指代父亲或母亲的兄弟姐妹。

<a id="b7"></a>

> [<sup>2</sup>](../../original/0.pdf#page=467) 如果性质 5 成立，就可以假定，从 <em>γ</em>, <em>δ</em>, <em>ϵ</em> 和 <em>ζ</em> 的根到叶结点的路径，比从 <em>α</em> 和 <em>β</em> 的根到叶结点的路径多一个黑色结点。
