# 12.1 什么是二叉搜索树？

原版第 418–423 页 · [English](../en/clrs-12-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 12.1 什么是二叉搜索树](../../references/clrs.pdf#page=175)

<a id="b0"></a>

顾名思义，二叉搜索树按二叉树的形式组织，如[图 12.1](clrs-12-1.md#b1) 所示。可以像[第 10.3 节](clrs-10-3.md)那样，用链式数据结构来表示这种树。除 <em>key</em> 和附属数据外，每个结点对象还包含属性 <em>left</em>, <em>right</em> 和 <em>p</em>，分别指向其左孩子、右孩子和父结点。如果某个孩子或父结点不存在，则相应属性的值为 NIL。树本身有一个属性 <em>root</em>，指向根结点，若树为空则取值 NIL。在树 <em>T</em> 中，根结点 <em>T</em>.<em>root</em> 是唯一父结点为 NIL 的结点。

<a id="b1"></a>

![Figure 12.1 Binary search trees. For any node x, the keys in the left subtree of x are …](../../assets/clrs/i7000.jpg)

<a id="b2"></a>

<strong>[图 12.1](clrs-12-1.md#b1)</strong> 二叉搜索树。对于任意结点 <em>x</em>，<em>x</em> 的左子树中的键都不大于 <em>x</em>.<em>key</em>，<em>x</em> 的右子树中的键都不小于 <em>x</em>.<em>key</em>。不同的二叉搜索树可以表示同一组值。大多数搜索树操作的最坏情况运行时间与树高成正比。(a) 一棵有 6 个结点、高度为 2 的二叉搜索树。上图表示这棵树在概念上的结构，下图按第 266 页[图 10.6](clrs-10-3.md#b10) 的方式展示每个结点中的 <em>left</em>, <em>right</em> 和 <em>p</em> 属性。(b) 一棵效率较低的二叉搜索树，所含的键完全相同，高度为 4。

<a id="b3"></a>

二叉搜索树中键的存放方式始终满足以下二叉搜索树性质。

<a id="b4"></a>

> 设 <em>x</em> 是二叉搜索树中的一个结点。若 <em>y</em> 是 <em>x</em> 的左子树中的结点，则 <em>y</em>.<em>key</em> ≤ <em>x</em>.<em>key</em>。若 <em>y</em> 是 <em>x</em> 的右子树中的结点，则 <em>y</em>.<em>key</em> ≥ <em>x</em>.<em>key</em>。

<a id="b5"></a>

因此，在[图 12.1](clrs-12-1.md#b1)(a) 中，根的键是 6，其左子树中的键 2、5 和 5 都不大于 6，右子树中的键 7 和 8 都不小于 6。树中的每个结点都满足同样的性质。例如，把根的左孩子看作一棵子树的根，这个子树根的键是 5，其左子树中的键 2 不大于 5，右子树中的键 5 不小于 5。

<a id="b6"></a>

由于二叉搜索树性质，可以用一种简单的递归算法按序打印二叉搜索树中的所有键。这个算法称为中序遍历，由过程 INORDER-TREE-WALK 给出。之所以这样命名，是因为打印一棵子树的根的键是在打印完其左子树的值之后、打印其右子树的值之前进行的。（类似地，先序遍历在打印左、右子树的值之前打印根，后序遍历则在打印完左、右子树的值之后打印根。）要打印二叉搜索树 <em>T</em> 中的所有元素，可调用 INORDER-TREE-WALK(<em>T.root</em>)。例如，对[图 12.1](clrs-12-1.md#b1) 中的两棵二叉搜索树分别做中序遍历，都会按 2, 5, 5, 6, 7, 8 的顺序打印各键。根据二叉搜索树性质，直接用归纳法即可证明算法的正确性。

<a id="b7"></a>

```
INORDER-TREE-WALK(x)
1  if x ≠ NIL
2      INORDER-TREE-WALK(x.left)
3      print x.key
4      INORDER-TREE-WALK(x.right)
```

<a id="b8"></a>

遍历一棵有 <em>n</em> 个结点的二叉搜索树需要 Θ(<em>n</em>) 时间，因为初始调用之后，该过程对树中每个结点都恰好递归调用自身两次，分别对左孩子和右孩子调用一次。下面的定理给出中序遍历一棵树需要线性时间的形式化证明。

<a id="b9"></a>

> 定理 12.1

<a id="b10"></a>

如果 <em>x</em> 是一棵含 <em>n</em> 个结点的子树的根，则调用 INORDER-TREE-WALK(<em>x</em>) 需要 Θ(<em>n</em>) 时间。

<a id="b11"></a>

证明　用 <em>T</em>(<em>n</em>) 表示以含 <em>n</em> 个结点的子树的根为参数调用 INORDER-TREE-WALK 所需的时间。由于 INORDER-TREE-WALK 访问子树中全部 <em>n</em> 个结点，故 <em>T</em>(<em>n</em>) = Ω(<em>n</em>)。只需再证明 <em>T</em>(<em>n</em>) = <em>O</em>(<em>n</em>)。

<a id="b12"></a>

由于 INORDER-TREE-WALK 在空子树上只需很短的常量时间（用于测试 <em>x</em> ≠ NIL），因此存在某个常数 <em>c</em> &gt; 0，使得 <em>T</em>(0) = <em>c</em>。

<a id="b13"></a>

对于 <em>n</em> &gt; 0，假设以结点 <em>x</em> 为参数调用 INORDER-TREE-WALK，且该结点的左子树有 <em>k</em> 个结点，右子树有 <em>n</em> − <em>k</em> − 1 个结点。执行 INORDER-TREE-WALK(<em>x</em>) 所需的时间满足 <em>T</em>(<em>n</em>) ≤ <em>T</em>(<em>k</em>) + <em>T</em>(<em>n</em> − <em>k</em> − 1) + <em>d</em>，其中常数 <em>d</em> &gt; 0 表示执行 INORDER-TREE-WALK(<em>x</em>) 的过程体所需时间的一个上界，不计递归调用花费的时间。

<a id="b14"></a>

我们用代入法证明 <em>T</em>(<em>n</em>) ≤ (<em>c</em> + <em>d</em>)<em>n</em> + <em>c</em>，从而证明 <em>T</em>(<em>n</em>) = <em>O</em>(<em>n</em>)。当 <em>n</em> = 0 时，有 (<em>c</em> + <em>d</em>) · 0 + <em>c</em> = <em>c</em> = <em>T</em>(0)。当 <em>n</em> &gt; 0 时，有

<a id="b15"></a>

<em>T</em>(<em>n</em>) ≤ <em>T</em>(<em>k</em>) + <em>T</em>(<em>n</em> − <em>k</em> − 1) + <em>d</em><br>≤ ((<em>c</em> + <em>d</em>)<em>k</em> + <em>c</em>) + ((<em>c</em> + <em>d</em>)(<em>n</em> − <em>k</em> − 1) + <em>c</em>) + <em>d</em><br>= (<em>c</em> + <em>d</em>)<em>n</em> + <em>c</em> − (<em>c</em> + <em>d</em>) + <em>c</em> + <em>d</em><br>= (<em>c</em> + <em>d</em>)<em>n</em> + <em>c</em>,

<a id="b16"></a>

证毕。▪

<a id="b17"></a>

### 练习

<a id="b18"></a>

<strong>12.1-1</strong> 对键的集合 {1, 4, 5, 10, 16, 17, 21}，分别画出高度为 2、3、4、5 和 6 的二叉搜索树。

<a id="b19"></a>

<strong>12.1-2</strong> 二叉搜索树性质与第 163 页的最小堆性质有何区别？能否利用最小堆性质，在 <em>O</em>(<em>n</em>) 时间内按序打印一棵有 <em>n</em> 个结点的树中的所有键？若能，说明方法；若不能，解释原因。

[答案](clrs-sup-3-s-12-1-2.md#b0) · [手册](clrs-sup-2-s-12-1-2.md#b0)

<a id="b20"></a>

<strong>12.1-3</strong> 给出一个对树进行中序遍历的非递归算法。（提示：一种简单的解法用栈作为辅助数据结构。另一种解法较复杂但很巧妙，它无须使用栈，但假设可以测试两个指针是否相等。）

[答案](clrs-sup-3-s-12-1-3.md#b0) · [手册](clrs-sup-2-s-12-1-3.md#b0)

<a id="b21"></a>

<strong>12.1-4</strong> 给出分别对树进行先序和后序遍历的递归算法，要求在一棵有 <em>n</em> 个结点的树上运行时间为 Θ(<em>n</em>)。

[答案](clrs-sup-3-s-12-1-4.md#b0) · [手册](clrs-sup-2-s-12-1-4.md#b0)

<a id="b22"></a>

<strong>12.1-5</strong> 在比较模型中，对 <em>n</em> 个元素排序的最坏情况时间为 Ω(<em>n</em> lg <em>n</em>)。据此论证，给定一个含 <em>n</em> 个元素的任意序列，用任何基于比较的算法由其构建二叉搜索树，最坏情况下都需要 Ω(<em>n</em> lg <em>n</em>) 时间。

[答案](clrs-sup-3-s-12-1-5.md#b0) · [手册](clrs-sup-2-s-12-1-5.md#b0)
