# 12.3 插入与删除

原版第 429–436 页 · [English](../en/clrs-12-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 12.3 插入和删除](../../references/clrs.pdf#page=179)

<a id="b0"></a>

插入和删除操作会改变二叉搜索树所表示的动态集合。必须修改数据结构来反映这种变化，同时还要保持二叉搜索树性质。我们将看到，为插入新元素而修改树比较直接，从二叉搜索树中删除结点则要复杂一些。

<a id="b1"></a>

### 插入

<a id="b2"></a>

过程 TREE-INSERT 将一个新结点插入二叉搜索树。该过程的输入是一棵二叉搜索树 <em>T</em> 和一个结点 <em>z</em>，其中 <em>z</em>.<em>key</em> 已经赋值，<em>z</em>.<em>left</em> = NIL 且 <em>z</em>.<em>right</em> = NIL。该过程修改 <em>T</em> 和 <em>z</em> 的某些属性，从而将 <em>z</em> 插入树中适当的位置。

<a id="b3"></a>

```
TREE-INSERT(T, z)
 1  x = T.root   // 正在与 z 比较的结点
 2  y = NIL   // y 将成为 z 的父结点
 3  while x ≠ NIL   // 向下走，直到到达叶结点
 4      y = x
 5      if z.key < x.key
 6          x = x.left
 7      else x = x.right
 8  z.p = y   // 找到位置，将 z 插入，父结点为 y
 9  if y == NIL
10      T.root = z   // 树 T 原来为空
11  elseif z.key < y.key
12      y.left = z
13  else y.right = z
```

<a id="b4"></a>

[图 12.3](clrs-12-3.md#b5) 展示了 TREE-INSERT 的工作过程。与 TREE-SEARCH 和 ITERATIVE-TREE-SEARCH 过程一样，TREE-INSERT 从树根开始，指针 <em>x</em> 沿一条简单路径向下移动，寻找一个可用输入结点 <em>z</em> 替换的 NIL。该过程维护一个尾随指针 <em>y</em>，使它始终指向 <em>x</em> 的父结点。初始化之后，第 3–7 行的 <strong>while</strong> 循环使这两个指针沿树向下移动，根据 <em>z</em>.<em>key</em> 与 <em>x</em>.<em>key</em> 的比较结果决定向左还是向右，直到 <em>x</em> 变为 NIL。这个 NIL 所在的位置就是要插入结点 <em>z</em> 的位置。更确切地说，这个 NIL 是即将成为 <em>z</em> 的父结点的那个结点的 <em>left</em> 或 <em>right</em> 属性，若树 <em>T</em> 当前为空，则是 <em>T</em>.<em>root</em>。之所以需要尾随指针 <em>y</em>，是因为找到 <em>z</em> 所应占据的 NIL 时，查找已经越过了需要修改的结点一步。第 8–13 行设置相应的指针，将 <em>z</em> 插入树中。

<a id="b5"></a>

![Figure 12.3 Inserting a node with key 13 into a binary search tree. The simple path fro…](../../assets/credA/i7037.svg)

<a id="b6"></a>

<strong>[图 12.3](clrs-12-3.md#b5)</strong> 将键为 13 的结点插入二叉搜索树。从根结点向下到插入位置的简单路径用蓝色表示。新结点及其与父结点之间的链接用橙色突出显示。

<a id="b7"></a>

与搜索树上的其他基本操作一样，过程 TREE-INSERT 在高度为 <em>h</em> 的树上的运行时间为 <em>O</em>(<em>h</em>)。

<a id="b8"></a>

### 删除

<a id="b9"></a>

从二叉搜索树 <em>T</em> 中删除结点 <em>z</em> 的总体策略分为三种基本情形。我们将看到，其中一种情形稍有些棘手。

<a id="b10"></a>

- 如果 <em>z</em> 没有子结点，只需修改其父结点，将指向子结点 <em>z</em> 的指针改为 NIL，就能将它删除。

<a id="b11"></a>

- 如果 <em>z</em> 只有一个子结点，就将这个子结点提升到树中 <em>z</em> 的位置。具体做法是修改 <em>z</em> 的父结点，用 <em>z</em> 的子结点替换 <em>z</em>。

<a id="b12"></a>

- 如果 <em>z</em> 有两个子结点，就找出 <em>z</em> 的后继 <em>y</em>，它一定位于 <em>z</em> 的右子树中。将 <em>y</em> 移到树中 <em>z</em> 的位置。<em>z</em> 原右子树的其余部分成为 <em>y</em> 的新右子树，<em>z</em> 的左子树成为 <em>y</em> 的新左子树。由于 <em>y</em> 是 <em>z</em> 的后继，它不可能有左子结点。<em>y</em> 原来的右子结点移到 <em>y</em> 原来的位置，<em>y</em> 原右子树的其余部分也随之移动。这种情形之所以棘手，是因为我们将看到，处理方式取决于 <em>y</em> 是否为 <em>z</em> 的右子结点。

<a id="b13"></a>

从二叉搜索树 <em>T</em> 中删除给定结点 <em>z</em> 的过程以指向 <em>T</em> 和 <em>z</em> 的指针为参数。它对各种情形的划分与前面概述的三种情形略有不同，具体考虑的是[图 12.4](clrs-12-3.md#b14) 所示的四种情形。

<a id="b14"></a>

![Figure 12.4 Deleting a node z, in blue, from a binary search tree. Node z may be the ro…](../../assets/clrs/i7041.jpg)

<a id="b15"></a>

<strong>[图 12.4](clrs-12-3.md#b14)</strong> 从二叉搜索树中删除蓝色结点 <em>z</em>。结点 <em>z</em> 可能是根结点、结点 <em>q</em> 的左子结点或 <em>q</em> 的右子结点。将在树中取代结点 <em>z</em> 的结点用橙色表示。(a) 结点 <em>z</em> 没有左子结点。用 <em>z</em> 的右子结点 <em>r</em> 替换它，该右子结点可能是 NIL，也可能不是。(b) 结点 <em>z</em> 有左子结点 <em>l</em>，但没有右子结点。用 <em>l</em> 替换 <em>z</em>。(c) 结点 <em>z</em> 有两个子结点，左子结点为 <em>l</em>，右子结点是它的后继 <em>y</em>（没有左子结点），而 <em>y</em> 的右子结点为 <em>x</em>。用 <em>y</em> 替换 <em>z</em>，将 <em>y</em> 的左子结点改为 <em>l</em>，仍让 <em>x</em> 作为 <em>y</em> 的右子结点。(d) 结点 <em>z</em> 有两个子结点（左子结点 <em>l</em> 和右子结点 <em>r</em>），其后继 <em>y</em> ≠ <em>r</em> 位于以 <em>r</em> 为根的子树中。先用 <em>y</em> 自己的右子结点 <em>x</em> 替换它，并令 <em>y</em> 成为 <em>r</em> 的父结点。然后令 <em>y</em> 成为 <em>q</em> 的子结点和 <em>l</em> 的父结点。

<a id="b16"></a>

- 如果 <em>z</em> 没有左子结点，就如图 (a) 所示，用 <em>z</em> 的右子结点替换它，该右子结点可能是 NIL，也可能不是。当 <em>z</em> 的右子结点为 NIL 时，这种情形处理的是 <em>z</em> 没有子结点的情况。当 <em>z</em> 的右子结点不为 NIL 时，这种情形处理的是 <em>z</em> 只有一个右子结点的情况。

<a id="b17"></a>

- 否则，如果 <em>z</em> 只有一个子结点，那么它必定是左子结点。如图 (b) 所示，用 <em>z</em> 的左子结点替换它。

<a id="b18"></a>

- 否则，<em>z</em> 同时有左、右子结点。找出 <em>z</em> 的后继 <em>y</em>，它位于 <em>z</em> 的右子树中，且没有左子结点（见[练习 12.2-5](clrs-12-2.md#b34)）。将结点 <em>y</em> 从当前位置摘下，在树中用 <em>y</em> 替换 <em>z</em>。具体做法取决于 <em>y</em> 是否为 <em>z</em> 的右子结点。

<a id="b19"></a>

- 如果 <em>y</em> 是 <em>z</em> 的右子结点，就如图 (c) 所示，用 <em>y</em> 替换 <em>z</em>，保持 <em>y</em> 的右子结点不变。

<a id="b20"></a>

- 否则，<em>y</em> 位于 <em>z</em> 的右子树中，但并非 <em>z</em> 的右子结点。这时，如图 (d) 所示，先用 <em>y</em> 自己的右子结点替换它，再用 <em>y</em> 替换 <em>z</em>。

<a id="b21"></a>

在删除结点的过程中，需要在二叉搜索树内移动子树。子程序 TRANSPLANT 用另一棵子树替换某个父结点下的一棵子树。当 TRANSPLANT 用以结点 <em>v</em> 为根的子树替换以结点 <em>u</em> 为根的子树时，结点 <em>u</em> 的父结点成为结点 <em>v</em> 的父结点，而 <em>u</em> 的父结点在相应位置上的子结点也就变成了 <em>v</em>。TRANSPLANT 允许 <em>v</em> 取值 NIL，而无须指向某个结点。

<a id="b22"></a>

```
TRANSPLANT(T, u, v)
1  if u.p == NIL
2      T.root = v
3  elseif u == u.p.left
4      u.p.left = v
5  else u.p.right = v
6  if v ≠ NIL
7      v.p = u.p
```

<a id="b23"></a>

TRANSPLANT 的工作原理如下。第 1～2 行处理 <em>u</em> 是 <em>T</em> 的根结点的情况。否则，<em>u</em> 要么是其父结点的左子结点，要么是右子结点。若 <em>u</em> 是左子结点，第 3～4 行更新 <em>u</em>.<em>p</em>.<em>left</em>。若 <em>u</em> 是右子结点，第 5 行更新 <em>u</em>.<em>p</em>.<em>right</em>。由于 <em>v</em> 可能为 NIL，第 6～7 行仅当 <em>v</em> 不为 NIL 时才更新 <em>v</em>.<em>p</em>。过程 TRANSPLANT 不会尝试更新 <em>v</em>.<em>left</em> 和 <em>v</em>.<em>right</em>。是否更新以及如何更新这些属性，由 TRANSPLANT 的调用者负责。

<a id="b24"></a>

对页的过程 TREE-DELETE 使用 TRANSPLANT 从二叉搜索树 <em>T</em> 中删除结点 <em>z</em>。它对四种情形的处理如下。第 1～2 行处理结点 <em>z</em> 没有左子结点的情形（[图 12.4](clrs-12-3.md#b14)(a)），第 3～4 行处理 <em>z</em> 有左子结点但没有右子结点的情形（[图 12.4](clrs-12-3.md#b14)(b)）。第 5～12 行处理其余两种情形，此时 <em>z</em> 有两个子结点。第 5 行找到结点 <em>y</em>，即 <em>z</em> 的后继。由于 <em>z</em> 的右子树非空，它的后继必定是该子树中键最小的结点，因此要调用 TREE-MINIMUM(<em>z.right</em>)。如前所述，<em>y</em> 没有左子结点。过程需要将 <em>y</em> 从当前位置摘下，在树中用 <em>y</em> 替换 <em>z</em>。如果 <em>y</em> 是 <em>z</em> 的右子结点（[图 12.4](clrs-12-3.md#b14)(c)），那么第 10～12 行用 <em>y</em> 取代 <em>z</em>，成为其父结点的子结点，并将 <em>y</em> 的左子结点改为 <em>z</em> 的左子结点。结点 <em>y</em> 保留原来的右子结点（[图 12.4](clrs-12-3.md#b14)(c) 中的 <em>x</em>），因此无须改变 <em>y</em>.<em>right</em>。如果 <em>y</em> 并非 <em>z</em> 的右子结点（[图 12.4](clrs-12-3.md#b14)(d)），就需要移动两个结点。第 7～9 行用 <em>y</em> 的右子结点（[图 12.4](clrs-12-3.md#b14)(c) 中的 <em>x</em>）取代 <em>y</em>，成为其父结点的子结点，再让 <em>z</em> 的右子结点（图中的 <em>r</em>）改作 <em>y</em> 的右子结点。 最后，第 10～12 行用 <em>y</em> 取代 <em>z</em>，成为其父结点的子结点，并将 <em>y</em> 的左子结点改为 <em>z</em> 的左子结点。

<a id="b25"></a>

```
TREE-DELETE(T, z)
 1  if z.left == NIL
 2      TRANSPLANT(T, z, z.right)   // 用 z 的右孩子替换它
 3  elseif z.right == NIL
 4      TRANSPLANT(T, z, z.left)   // 用 z 的左孩子替换它
 5  else y = TREE-MINIMUM(z.right)   // y 是 z 的后继
 6      if y ≠ z.right   // y 在树中更靠下的位置吗？
 7          TRANSPLANT(T, y, y.right)   // 用 y 的右孩子替换它
 8          y.right = z.right   // 让 z 的右孩子成为
 9          y.right.p = y   // y 的右孩子
10      TRANSPLANT(T, z, y)   // 用 z 的后继 y 替换它
11      y.left = z.left   // 并将 z 的左孩子交给 y，
12      y.left.p = y   // 它原来没有左孩子
```

<a id="b26"></a>

除第 5 行对 TREE-MINIMUM 的调用外，TREE-DELETE 的每一行都只需常数时间，包括对 TRANSPLANT 的调用。因此，TREE-DELETE 在高度为 <em>h</em> 的树上的运行时间为 <em>O</em>(<em>h</em>)。

<a id="b27"></a>

综上所述，我们证明了以下定理。

<a id="b28"></a>

> 定理 12.3

<a id="b29"></a>

可以这样实现动态集合操作 INSERT 和 DELETE，使它们在高度为 <em>h</em> 的二叉搜索树上的运行时间均为 <em>O</em>(<em>h</em>)。▪

<a id="b30"></a>

### 练习

<a id="b31"></a>

<strong>12.3-1</strong> 给出过程 TREE-INSERT 的递归版本。

[答案](clrs-sup-3-s-12-3-1.md#b0) · [手册](clrs-sup-2-s-12-3-1.md#b0)

<a id="b32"></a>

<strong>12.3-2</strong> 假设通过向树中反复插入互不相同的值来构建一棵二叉搜索树。说明在树中查找某个值时检查的结点数，恰好比最初将该值插入树中时检查的结点数多 1。

[答案](clrs-sup-3-s-12-3-2.md#b0) · [手册](clrs-sup-2-s-12-3-2.md#b0)

<a id="b33"></a>

<strong>12.3-3</strong> 要对给定的 <em>n</em> 个数排序，可以先构建一棵包含这些数的二叉搜索树（反复调用 TREE-INSERT，逐个插入各数），再通过中序遍历这棵树来输出这些数。这个排序算法的最坏情况和最好情况运行时间各是多少？

[答案](clrs-sup-3-s-12-3-3.md#b0) · [手册](clrs-sup-2-s-12-3-3.md#b0)

<a id="b34"></a>

<strong>12.3-4</strong> 当 TREE-DELETE 调用 TRANSPLANT 时，在哪些情况下 TRANSPLANT 的参数 <em>v</em> 可以是 NIL？

<a id="b35"></a>

<strong>12.3-5</strong> 删除操作是否具有“交换性”？也就是说，从二叉搜索树中先删除 <em>x</em> 再删除 <em>y</em>，与先删除 <em>y</em> 再删除 <em>x</em>，得到的树是否相同？请说明理由或给出反例。

[答案](clrs-sup-3-s-12-3-5.md#b0) · [手册](clrs-sup-2-s-12-3-5.md#b0)

<a id="b36"></a>

<strong>12.3-6</strong> 假设每个结点 <em>x</em> 不再保存指向 <em>x</em> 的父结点的属性 <em>x</em>.<em>p</em>，改为保存指向 <em>x</em> 的后继的属性 <em>x</em>.<em>succ</em>。给出采用这种表示方式的二叉搜索树 <em>T</em> 上的 TREE-SEARCH、TREE-INSERT 和 TREE-DELETE 的伪代码。这些过程的运行时间应为 <em>O</em>(<em>h</em>)，其中 <em>h</em> 为树 <em>T</em> 的高度。可以假设二叉搜索树中的所有键互不相同。（提示：不妨实现一个返回结点的父结点的子程序。）

[答案](clrs-sup-3-s-12-3-6.md#b0) · [手册](clrs-sup-2-s-12-3-6.md#b0)

<a id="b37"></a>

<strong>12.3-7</strong> 当 TREE-DELETE 中的结点 <em>z</em> 有两个子结点时，可以选取它的前驱作为结点 <em>y</em>，而不用它的后继。若这样做，还需对 TREE-DELETE 做哪些修改？有人认为，采用前驱与后继机会均等的公平策略，实际测得的性能会更好。如何以最小的改动让 TREE-DELETE 实现这样的公平策略？
