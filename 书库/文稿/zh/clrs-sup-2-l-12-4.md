# 插入与删除

原版第 275–279 页 · [English](../en/clrs-sup-2-l-12-4.md) · [目录](../目录.md)

[教材](clrs-12-3.md#b0)

<a id="b0"></a>

插入和删除可以改变二叉搜索树所表示的动态集合。改变后必须保持二叉搜索树性质。插入比删除更直观。

<a id="b1"></a>

### 插入

<a id="b2"></a>

```
TREE-INSERT(T, z)
  x = T.root  // 正在与 z 比较的结点
  y = NIL  // y 将成为 z 的父结点
  while x ≠ NIL  // 向下走，直到到达叶结点
    y = x
    if z.key < x.key
      x = x.left
    else x = x.right
  z.p = y  // 已找到位置，插入 z，令其父结点为 y
  if y == NIL
    T.root = z  // 树 T 原先为空
  elseif z.key < y.key
    y.left = z
  else y.right = z
```

<a id="b3"></a>

- 要将值 v 插入二叉搜索树，需向过程传入结点 z，其中 z.key 已填好，z.left = `NIL`，且 z.right = `NIL`。

<a id="b4"></a>

- 从树根开始沿一条路径向下走，同时维护两个指针。

<a id="b5"></a>

- 指针 x：沿路径向下移动。

<a id="b6"></a>

- 指针 y：作为“尾随指针”，跟踪 x 的父结点。

<a id="b7"></a>

- 向下遍历树，比较 x.key 与 z.key，据此移向左孩子或右孩子。

<a id="b8"></a>

- 当 x 为 `NIL` 时，就到达了结点 z 的正确插入位置。

<a id="b9"></a>

- 比较 z.key 和 y.key，据此将 z 插入 y 的左侧或右侧。

<a id="b10"></a>

#### 例

<a id="b11"></a>

对第一个示例二叉搜索树运行 `TREE-INSERT` (T, C)。结果如下：

<a id="b12"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c039.svg)

<a id="b13"></a>

#### 时间

<a id="b14"></a>

与 `TREE-SEARCH` 相同。在高度为 h 的树上，该过程耗时 O(h)。

<a id="b15"></a>

将 `TREE-INSERT` 与 `INORDER-TREE-WALK` 结合起来，可以对给定的一组数排序。（见[练习 12.3-3](clrs-12-3.md#b33)。）

<a id="b16"></a>

### 删除

<a id="b17"></a>

> ［第 3 版修改了二叉搜索树的删除方法。在前两版中，如果传给 `TREE-DELETE` 的结点 z 有两个孩子，那么实际移除的是 z 的后继 y，而 y 的内容则被复制到 z 中。这种方法的问题在于，如果存在从外部指向二叉搜索树内部的指针，那么树外指向 y 的指针就会失效。在第 3 版中，传给 `TREE-DELETE` 的结点 z 始终就是实际移除的结点，因此，指向 z 以外其他结点的所有外部指针依然有效。第 4 版沿用了第 3 版的处理方式。］

<a id="b18"></a>

从概念上讲，从二叉搜索树 T 中删除结点 z 可分为三种情况：

<a id="b19"></a>

1\. 若 z 没有孩子，只须让 z 的父结点将原本指向 z 的指针改为指向 `NIL`，即可将其移除。

<a id="b20"></a>

2\. 若 z 只有一个孩子，就让这个孩子取代 z 在树中的位置。具体做法是让 z 的父结点将原本指向 z 的指针改为指向 z 的孩子，孩子的整棵子树也随之移过来。

<a id="b21"></a>

3\. 若 z 有两个孩子，就找出 z 的后继 y，并在树中用 y 替换 z。y 必定位于 z 的右子树中，且没有左孩子。z 原右子树的剩余部分成为 y 的新右子树，z 的左子树成为 y 的新左子树。

<a id="b22"></a>

这种情况稍有些棘手，因为具体的操作步骤取决于 y 是否为 z 的右孩子。

<a id="b23"></a>

代码对各种情况的划分略有不同。由于需要在二叉搜索树内部移动子树，因此使用一个子过程 `TRANSPLANT`，将父结点下的一棵子树替换为另一棵子树。

<a id="b24"></a>

```
TRANSPLANT(T, u, v)
  if u.p == NIL
    T.root = v
  elseif u == u.p.left
    u.p.left = v
  else u.p.right = v
  if v ≠ NIL
    v.p = u.p
```

<a id="b25"></a>

`TRANSPLANT` (T, u, v) 用以 v 为根的子树替换以 u 为根的子树：

<a id="b26"></a>

- 让 u 的父结点成为 v 的父结点（除非 u 是根，此时就让 v 成为根）。

<a id="b27"></a>

- 根据 u 原来是左孩子还是右孩子，让 v 成为 u 的父结点的左孩子或右孩子。

<a id="b28"></a>

- 不更新 v.left 或 v.right，留给 `TRANSPLANT` 的调用者处理。

<a id="b29"></a>

`TREE-DELETE` (T, z) 从二叉搜索树 T 中删除结点 z 时分四种情况：

<a id="b30"></a>

- 若 z 没有左孩子，则用其右孩子替换 z。右孩子可能是 `NIL`，也可能不是。（若 z 的右孩子为 `NIL`，此情形处理的就是 z 没有孩子的情况。）

<a id="b31"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c152.svg)

<a id="b32"></a>

- 若 z 只有一个孩子，而且是左孩子，则用其左孩子替换 z。

<a id="b33"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c153.svg)

<a id="b34"></a>

- 否则，z 有两个孩子。找出 z 的后继 y。y 一定位于 z 的右子树中，且没有左孩子。（本手册第 12-13 页[练习 12.2-5](clrs-12-2.md#b34) 的解答说明了原因。）

<a id="b35"></a>

目标是将 y 从当前位置摘下，用 y 替换 z。

<a id="b36"></a>

- 若 y 是 z 的右孩子，则用 y 替换 z，保持 y 的右孩子不变。

<a id="b37"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c042.svg)

<a id="b38"></a>

- 否则，y 位于 z 的右子树中，但不是这棵子树的根。先用 y 自己的右孩子取代它，再用 y 替换 z。

<a id="b39"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c043.svg)

<a id="b40"></a>

```
TREE-DELETE(T, z)
  if z.left == NIL
    TRANSPLANT(T, z, z.right)  // 用 z 的右孩子替换 z
  elseif z.right == NIL
    TRANSPLANT(T, z, z.left)  // 用 z 的左孩子替换 z
  else y = TREE-MINIMUM(z.right)  // y 是 z 的后继
    if y ≠ z.right  // y 在树中的位置是否更靠下？
      TRANSPLANT(T, y, y.right)  // 用 y 的右孩子替换 y
      y.right = z.right  // z 的右孩子成为
      y.right.p = y  //  y 的右孩子
    TRANSPLANT(T, z, y)  // 用 z 的后继 y 替换 z
    y.left = z.left  // 并将 z 的左孩子交给 y，
    y.left.p = y  //  它原来没有左孩子
```

<a id="b41"></a>

注意，只要 z 有两个孩子，无论 y 是否为 z 的右孩子，最后三行都会执行。

<a id="b42"></a>

#### 例

<a id="b43"></a>

在这棵二叉搜索树 T 上，

<a id="b44"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c044.svg)

<a id="b45"></a>

执行以下操作。［每次调用既可以从原树开始，也可以从上一次调用的结果开始。这棵树经过专门设计，两种方式都能呈现全部四种情况。］

<a id="b46"></a>

- `TREE-DELETE` (T, I) 展示了被删除结点没有左孩子的情况。

<a id="b47"></a>

- `TREE-DELETE` (T, G) 展示了被删除结点有左孩子但没有右孩子的情况。

<a id="b48"></a>

- `TREE-DELETE` (T, K) 展示了被删除结点有两个孩子，且后继是其右孩子的情况。

<a id="b49"></a>

- `TREE-DELETE` (T, B) 展示了被删除结点有两个孩子，且后继不是其右孩子的情况。

<a id="b50"></a>

#### 时间

<a id="b51"></a>

在高度为 h 的树上，运行时间为 O(h)。除调用 `TREE-MINIMUM` 外，其他操作都只需 O(1) 时间。

<a id="b52"></a>

> ［一直以来，我们都是用 h（二叉搜索树的高度）来分析运行时间的，尚未用到 n（树中的结点个数）。

<a id="b53"></a>

- 问题：二叉搜索树的最坏情况运行时间为 Θ(n)，与链表一样差。

<a id="b54"></a>

- 解决方法：保证树高较小（平衡树），即 h = O(lg n)。

<a id="b55"></a>

在后面的章节中，我们将改变二叉搜索树的某些性质，从而能够用 n 来分析运行时间。

<a id="b56"></a>

- 方法：必要时调整树的结构。查询无须特殊处理，但改变树的结构（插入或删除）时可能需要做额外的工作。

<a id="b57"></a>

红黑树是一类特殊的二叉树，可以避免“普通”二叉搜索树中可能出现的 O(n) 最坏情况。[第 13 章](clrs-13.md)将详细介绍红黑树。］
