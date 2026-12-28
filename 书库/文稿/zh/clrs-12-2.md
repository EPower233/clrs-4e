# 12.2 二叉搜索树的查询

原版第 423–429 页 · [English](../en/clrs-12-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 12.2 查询二叉搜索树 · 第 177 页

<a id="b0"></a>

除 SEARCH 外，二叉搜索树还支持 MINIMUM、MAXIMUM、SUCCESSOR 和 PREDECESSOR 查询。本节将考察这些操作，并说明如何在任意一棵高度为 <em>h</em> 的二叉搜索树上用 <em>O</em>(<em>h</em>) 时间实现每项操作。

<a id="b1"></a>

### 查找

<a id="b2"></a>

要在二叉搜索树中查找具有给定键的结点，可调用 TREE-SEARCH 过程。给定指向一棵子树的根的指针 <em>x</em> 和一个键 <em>k</em>，若该子树中存在键为 <em>k</em> 的结点，TREE-SEARCH(<em>x</em>, <em>k</em>) 就返回指向这样一个结点的指针，否则返回 NIL。要在整棵二叉搜索树 <em>T</em> 中查找键 <em>k</em>，可调用 TREE-SEARCH(<em>T.root</em>, <em>k</em>)。

<a id="b3"></a>

```
TREE-SEARCH(x, k)
1  if x == NIL or k == x.key
2      return x
3  if k < x.key
4      return TREE-SEARCH(x.left, k)
5  else return TREE-SEARCH(x.right, k)
```

<a id="b4"></a>

```
ITERATIVE-TREE-SEARCH(x, k)
1  while x ≠ NIL and k ≠ x.key
2      if k < x.key
3          x = x.left
4      else x = x.right
5  return x
```

<a id="b5"></a>

如[图 12.2](clrs-12-2.md#b6)(a) 所示，TREE-SEARCH 过程从根开始查找，沿树中的一条简单路径向下行进。每遇到一个结点 <em>x</em>，就将键 <em>k</em> 与 <em>x</em>.<em>key</em> 比较。若两键相等，查找就终止。若 <em>k</em> 小于 <em>x</em>.<em>key</em>，则在 <em>x</em> 的左子树中继续查找，因为由二叉搜索树性质可知，<em>k</em> 不可能在右子树中。对称地，若 <em>k</em> 大于 <em>x</em>.<em>key</em>，则在右子树中继续查找。递归过程中遇到的结点形成一条从树根向下的简单路径，因此 TREE-SEARCH 的运行时间为 <em>O</em>(<em>h</em>)，其中 <em>h</em> 是树的高度。

<a id="b6"></a>

![Figure 12.2 Queries on a binary search tree. Nodes and paths followed in each query are…](../../assets/clrs/i7018.jpg)

<a id="b7"></a>

<strong>[图 12.2](clrs-12-2.md#b6)</strong> 二叉搜索树上的查询。蓝色标出了每次查询经过的结点和路径。（a）在树中查找键 13 时，从根开始沿路径 15 → 6 → 7 → 13 前进。（b）从根开始沿 <em>left</em> 指针就能找到树中的最小键 2。从根开始沿 <em>right</em> 指针就能找到最大键 20。（c）键为 15 的结点的后继是键为 17 的结点，因为 17 是 15 的右子树中的最小键。（d）键为 13 的结点没有右子树，因此其后继是满足如下条件的最低祖先：该祖先的左孩子也是这个结点的祖先。在本例中，键为 15 的结点就是它的后继。

<a id="b8"></a>

由于 TREE-SEARCH 过程每次只对左子树和右子树中的一棵进行递归调用，因此可以改写算法，把递归“展开”为一个 <strong>while</strong> 循环。在大多数计算机上，[ITERATIVE-TREE-SEARCH](clrs-12-2.md#b4) 过程效率更高。

<a id="b9"></a>

### 最小值与最大值

<a id="b10"></a>

要在二叉搜索树中找到键最小的元素，只需从根开始沿 <em>left</em> 孩子指针前进，直至遇到 NIL，如[图 12.2](clrs-12-2.md#b6)(b) 所示。给定一个结点 <em>x</em>，假设它不是 NIL，过程 TREE-MINIMUM 返回指向以该结点为根的子树中最小元素的指针。

<a id="b11"></a>

```
TREE-MINIMUM(x)
1  while x.left ≠ NIL
2      x = x.left
3  return x
```

<a id="b12"></a>

```
TREE-MAXIMUM(x)
1  while x.right ≠ NIL
2      x = x.right
3  return x
```

<a id="b13"></a>

二叉搜索树性质保证了 TREE-MINIMUM 的正确性。若结点 <em>x</em> 没有左子树，则由于 <em>x</em> 的右子树中的每个键都不小于 <em>x</em>.<em>key</em>，以 <em>x</em> 为根的子树中的最小键就是 <em>x</em>.<em>key</em>。若结点 <em>x</em> 有左子树，则由于右子树中的键都不小于 <em>x</em>.<em>key</em>，且左子树中的每个键都不大于 <em>x</em>.<em>key</em>，因此以 <em>x</em> 为根的子树的最小键就位于以 <em>x</em>.<em>left</em> 为根的子树中。

<a id="b14"></a>

TREE-MAXIMUM 的伪代码与之对称。在高度为 <em>h</em> 的树上，TREE-MINIMUM 和 TREE-MAXIMUM 的运行时间均为 <em>O</em>(<em>h</em>)，因为与 TREE-SEARCH 一样，它们遇到的结点序列形成一条从根向下的简单路径。

<a id="b15"></a>

### 后继与前驱

<a id="b16"></a>

给定二叉搜索树中的一个结点，如何找出按中序遍历所确定的有序次序排在它后面的那个结点，即它的后继？如果所有键互不相同，结点 <em>x</em> 的后继就是键大于 <em>x</em>.<em>key</em> 的所有结点中键最小的那个。无论各键是否互不相同，我们都把一个结点的后继定义为中序遍历时下一个访问的结点。利用二叉搜索树的结构，无须比较键就能确定一个结点的后继。[TREE-SUCCESSOR](clrs-12-2.md#b19) 过程返回二叉搜索树中结点 <em>x</em> 的后继（若存在）。若 <em>x</em> 是中序遍历时最后访问的结点，则返回 NIL。

<a id="b17"></a>

TREE-SUCCESSOR 的代码分两种情况处理。若结点 <em>x</em> 的右子树非空，则 <em>x</em> 的后继就是 <em>x</em> 的右子树中最左边的结点，第 2 行通过调用 TREE-MINIMUM(<em>x.right</em>) 找到它。例如，[图 12.2](clrs-12-2.md#b6)(c) 中键为 15 的结点的后继是键为 17 的结点。

<a id="b18"></a>

另一方面，正如[练习 12.2-6](clrs-12-2.md#b35) 要求证明的那样，如果结点 <em>x</em> 的右子树为空且 <em>x</em> 有后继 <em>y</em>，那么 <em>y</em> 就是 <em>x</em> 的所有祖先中左孩子也是 <em>x</em> 的祖先的最低者。在[图 12.2](clrs-12-2.md#b6)(d) 中，键为 13 的结点的后继是键为 15 的结点。要找出 <em>y</em>，从 <em>x</em> 开始沿树向上走，直至遇到根或某个是其双亲的左孩子的结点。TREE-SUCCESSOR 的第 4～8 行处理这种情况。

<a id="b19"></a>

```
TREE-SUCCESSOR(x)
1  if x.right ≠ NIL
2      return TREE-MINIMUM(x.right)   // 右子树中最左边的结点
3  else   // 在 x 的祖先中，找出满足“其左孩子也是 x 的祖先”这一条件的最低结点
4      y = x.p
5      while y ≠ NIL and x == y.right
6          x = y
7          y = y.p
8      return y
```

<a id="b20"></a>

在高度为 <em>h</em> 的树上，TREE-SUCCESSOR 的运行时间为 <em>O</em>(<em>h</em>)，因为它要么沿树中的一条简单路径向上走，要么沿一条简单路径向下走。与 TREE-SUCCESSOR 对称的过程 TREE-PREDECESSOR 的运行时间也为 <em>O</em>(<em>h</em>)。

<a id="b21"></a>

综上所述，我们证明了以下定理。

<a id="b22"></a>

> 定理 12.2

<a id="b23"></a>

可以这样实现动态集合操作 SEARCH、MINIMUM、MAXIMUM、SUCCESSOR 和 PREDECESSOR，使每项操作在高度为 <em>h</em> 的二叉搜索树上都只需 <em>O</em>(<em>h</em>) 时间。▪

<a id="b24"></a>

### 练习

<a id="b25"></a>

<strong>12.2-1</strong> 你在一棵存有 1 到 1000 之间的数的二叉搜索树中查找数 363。下列哪些序列不可能是依次检查的结点序列？

[答案](clrs-sup-3-s-12-2-1.md#b0) · [手册](clrs-sup-2-s-12-2-1.md#b0)

<a id="b26"></a>

<strong><em>a.</em></strong> 2, 252, 401, 398, 330, 344, 397, 363.

<a id="b27"></a>

<strong><em>b.</em></strong> 924, 220, 911, 244, 898, 258, 362, 363.

<a id="b28"></a>

<strong><em>c.</em></strong> 925, 202, 911, 240, 912, 245, 363.

<a id="b29"></a>

<strong><em>d.</em></strong> 2, 399, 387, 219, 266, 382, 381, 278, 363.

<a id="b30"></a>

<strong><em>e.</em></strong> 935, 278, 347, 621, 299, 392, 358, 363.

<a id="b31"></a>

<strong>12.2-2</strong> 写出 TREE-MINIMUM 和 TREE-MAXIMUM 的递归版本。

[答案](clrs-sup-3-s-12-2-2.md#b0) · [手册](clrs-sup-2-s-12-2-2.md#b0)

<a id="b32"></a>

<strong>12.2-3</strong> 写出 TREE-PREDECESSOR 过程。

[答案](clrs-sup-3-s-12-2-3.md#b0) · [手册](clrs-sup-2-s-12-2-3.md#b0)

<a id="b33"></a>

<strong>12.2-4</strong> Kilmer 教授声称发现了二叉搜索树的一个非凡性质。假设在二叉搜索树中查找键 <em>k</em>，最终到达某个叶结点。考虑 3 个集合，<em>A</em> 是查找路径左边的键的集合，<em>B</em> 是查找路径上的键的集合，<em>C</em> 是查找路径右边的键的集合。Kilmer 教授声称，任意 3 个键 <em>a</em> ∈ <em>A</em>, <em>b</em> ∈ <em>B</em> 和 <em>c</em> ∈ <em>C</em> 都必定满足 <em>a</em> ≤ <em>b</em> ≤ <em>c</em>。给出一个尽可能小的反例来反驳教授的说法。

[答案](clrs-sup-3-s-12-2-4.md#b0) · [手册](clrs-sup-2-s-12-2-4.md#b0)

<a id="b34"></a>

<strong>12.2-5</strong> 证明如果二叉搜索树中的一个结点有两个孩子，那么它的后继没有左孩子，前驱没有右孩子。

[答案](clrs-sup-3-s-12-2-5.md#b0) · [手册](clrs-sup-2-s-12-2-5.md#b0)

<a id="b35"></a>

<strong>12.2-6</strong> 考虑一棵键互不相同的二叉搜索树 <em>T</em>。证明若 <em>T</em> 中结点 <em>x</em> 的右子树为空，且 <em>x</em> 有后继 <em>y</em>，则 <em>y</em> 是 <em>x</em> 的所有祖先中左孩子也是 <em>x</em> 的祖先的最低者。（回顾一下，每个结点都是自己的祖先。）

[答案](clrs-sup-3-s-12-2-6.md#b0) · [手册](clrs-sup-2-s-12-2-6.md#b0)

<a id="b36"></a>

<strong>12.2-7</strong> 对一棵含 <em>n</em> 个结点的二叉搜索树做中序遍历，还有一种方法是先调用 TREE-MINIMUM 找出树中的最小元素，再调用 <em>n</em> − 1 次 TREE-SUCCESSOR。证明这一算法的运行时间为 Θ(<em>n</em>)。

[答案](clrs-sup-3-s-12-2-7.md#b0) · [手册](clrs-sup-2-s-12-2-7.md#b0)

<a id="b37"></a>

<strong>12.2-8</strong> 证明在一棵高度为 <em>h</em> 的二叉搜索树中，无论从哪个结点开始，连续调用 <em>k</em> 次 TREE-SUCCESSOR 都只需 <em>O</em>(<em>k</em> + <em>h</em>) 时间。

[答案](clrs-sup-3-s-12-2-8.md#b0) · [手册](clrs-sup-2-s-12-2-8.md#b0)

<a id="b38"></a>

<strong>12.2-9</strong> 设 <em>T</em> 是一棵键互不相同的二叉搜索树，<em>x</em> 是一个叶结点，<em>y</em> 是它的双亲。证明 <em>y</em>.<em>key</em> 要么是 <em>T</em> 中大于 <em>x</em>.<em>key</em> 的最小键，要么是 <em>T</em> 中小于 <em>x</em>.<em>key</em> 的最大键。

[答案](clrs-sup-3-s-12-2-9.md#b0) · [手册](clrs-sup-2-s-12-2-9.md#b0)
