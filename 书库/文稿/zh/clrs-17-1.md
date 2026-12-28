# 17.1 动态顺序统计量

原版第 633–640 页 · [English](../en/clrs-17-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 14.1 动态顺序统计 · 第 207 页

<a id="b0"></a>

[第 9 章](clrs-9.md)介绍了顺序统计量的概念。具体来说，对于含有 <em>n</em> 个元素的集合，其第 <em>i</em> 个顺序统计量（其中 <em>i</em> ∈ {1, 2, … , <em>n</em>}）就是集合中键为第 <em>i</em> 小的元素。在[第 9 章](clrs-9.md)中，你已经看到如何在 <em>O</em>(<em>n</em>) 时间内从无序集合中确定任意顺序统计量。本节将说明如何修改红黑树，使你能够在 <em>O</em>(lg <em>n</em>) 时间内确定动态集合的任意顺序统计量，还能在 <em>O</em>(lg <em>n</em>) 时间内计算元素的秩，即它在集合的线性次序中的位置。

<a id="b1"></a>

![Figure 17.1 An order-statistic tree, which is an augmented red-black tree. In addition …](../../assets/credC1/fig-17-1.svg)

<a id="b2"></a>

<strong>[图 17.1](clrs-17-1.md#b1)</strong> 一棵顺序统计树，它是一棵扩充的红黑树。除了通常的属性外，每个结点 <em>x</em> 还具有属性 <em>x</em>.<em>size</em>，表示以 <em>x</em> 为根的子树中除哨兵以外的结点数。

<a id="b3"></a>

[图 17.1](clrs-17-1.md#b1) 展示了一种支持快速顺序统计量操作的数据结构。顺序统计树 <em>T</em> 就是在每个结点中存储了附加信息的红黑树。每个结点 <em>x</em> 除了具有红黑树常用的属性 <em>x</em>.<em>key</em>, <em>x</em>.<em>color</em>, <em>x</em>.<em>p</em>, <em>x</em>.<em>left</em> 和 <em>x</em>.<em>right</em> 外，还有一个新属性 <em>x</em>.<em>size</em>。这个属性存储以 <em>x</em> 为根的子树中的内部结点数（包括 <em>x</em> 自身，但不包括任何哨兵），也就是该子树的大小。如果把哨兵的大小定义为 0，即将 <em>T</em>.<em>nil</em>.<em>size</em> 设为 0，就有以下恒等式

<a id="b4"></a>

<em>x</em>.<em>size</em> = <em>x</em>.<em>left</em>.<em>size</em> + <em>x</em>.<em>right</em>.<em>size</em> + 1.

<a id="b5"></a>

顺序统计树中的键不必互不相同。例如，[图 17.1](clrs-17-1.md#b1) 中的树有两个值为 14 的键和两个值为 21 的键。

<a id="b6"></a>

存在相等的键时，上述秩的概念就没有明确定义。对于顺序统计树，我们把元素的秩定义为中序遍历这棵树时该元素的输出位置，从而消除这种歧义。例如，在[图 17.1](clrs-17-1.md#b1) 中，存储在黑色结点中的键 14 的秩为 5，存储在红色结点中的键 14 的秩为 6。

<a id="b7"></a>

### 查找给定秩的元素

<a id="b8"></a>

在介绍如何在插入和删除过程中维护子树大小信息之前，先来看看如何利用这些附加信息实现两种顺序统计量查询。先介绍查找具有给定秩的元素的操作。过程 [OS-SELECT](clrs-17-1.md#b10)(<em>x</em>, <em>i</em>) 返回一个指针，指向以 <em>x</em> 为根的子树中含有第 <em>i</em> 小的键的结点。要在顺序统计树 <em>T</em> 中找出含有第 <em>i</em> 小的键的结点，就调用 OS-SELECT(<em>T</em>.<em>root</em>, <em>i</em>)。

<a id="b9"></a>

OS-SELECT 的工作原理如下。第 1 行计算 <em>r</em>，即结点 <em>x</em> 在以 <em>x</em> 为根的子树中的秩。<em>x</em>.<em>left</em>.<em>size</em> 的值等于中序遍历以 <em>x</em> 为根的子树时排在 <em>x</em> 之前的结点数。因此，<em>x</em>.<em>left</em>.<em>size</em> + 1 就是 <em>x</em> 在以 <em>x</em> 为根的子树中的秩。若 <em>i</em> = <em>r</em>，则结点 <em>x</em> 就是第 <em>i</em> 小的元素，所以第 3 行返回 <em>x</em>。若 <em>i &lt; r</em>，则第 <em>i</em> 小的元素位于 <em>x</em> 的左子树中，因此第 5 行对 <em>x</em>.<em>left</em> 进行递归调用。若 <em>i &gt; r</em>，则第 <em>i</em> 小的元素位于 <em>x</em> 的右子树中。在以 <em>x</em> 为根的子树中，中序遍历时有 <em>r</em> 个元素排在 <em>x</em> 的右子树之前，因此以 <em>x</em> 为根的子树中第 <em>i</em> 小的元素，就是以 <em>x</em>.<em>right</em> 为根的子树中第 (<em>i</em> − <em>r</em>) 小的元素。第 6 行递归地确定这个元素。

<a id="b10"></a>

```
OS-SELECT(x, i)
1  r = x.left.size + 1   // x 在以 x 为根的子树中的秩
2  if i == r
3      return x
4  elseif i < r
5      return OS-SELECT(x.left, i)
6  else return OS-SELECT(x.right, i − r)
```

<a id="b11"></a>

为说明 OS-SELECT 的执行过程，考虑在[图 17.1](clrs-17-1.md#b1) 的顺序统计树中查找第 17 小的元素。查找从根结点开始，此时 <em>x</em> 指向键为 26 的根结点，且 <em>i</em> = 17。由于结点 26 的左子树大小为 12，它的秩就是 13。因此，秩为 17 的结点是结点 26 的右子树中第 17 − 13 = 4 小的元素。在递归调用中，<em>x</em> 指向键为 41 的结点，且 <em>i</em> = 4。由于结点 41 的左子树大小为 5，它在自身子树中的秩为 6。因此，秩为 4 的结点是结点 41 的左子树中第 4 小的元素。在递归调用中，<em>x</em> 指向键为 30 的结点，它在自身子树中的秩为 2。过程再次递归调用，在以键为 38 的结点为根的子树中查找第 4 − 2 = 2 小的元素。该结点的左子树大小为 1，说明它就是第 2 小的元素。因此，过程返回指向键为 38 的结点的指针。

<a id="b12"></a>

由于每次递归调用都沿顺序统计树下降一层，因此 OS-SELECT 所需的总时间在最坏情况下与树高成正比。由于这棵树是红黑树，其高度为 <em>O</em>(lg <em>n</em>)，其中 <em>n</em> 是结点数。因此，对于含有 <em>n</em> 个元素的动态集合，OS-SELECT 的运行时间为 <em>O</em>(lg <em>n</em>)。

<a id="b13"></a>

### 确定元素的秩

<a id="b14"></a>

给定一个指向顺序统计树 <em>T</em> 中结点 <em>x</em> 的指针，过程 [OS-RANK](clrs-17-1.md#b15) 返回 <em>x</em> 在中序遍历 <em>T</em> 所确定的线性次序中的位置。

<a id="b15"></a>

```
OS-RANK(T, x)
1  r = x.left.size + 1   // x 在以 x 为根的子树中的秩
2  y = x   // 正在考察的子树的根
3  while y ≠ T.root
4      if y == y.p.right   // 若为右子树的根……
5          r = r + y.p.left.size + 1   // ……则计入双亲及其左子树
6      y = y.p   // 将 y 向根移动
7  return r
```

<a id="b16"></a>

过程 OS-RANK 的工作原理如下。可以把结点 <em>x</em> 的秩看作中序遍历时排在 <em>x</em> 之前的结点数再加上代表 <em>x</em> 自身的 1。OS-RANK 保持以下循环不变式。

<a id="b17"></a>

> 考虑 <strong>while</strong> 循环所在的代码行 3–6, <em>r</em> 在每次迭代开始时都表示 <em>x</em>.<em>key</em> 在以结点 <em>y</em> 为根的子树中的秩。

<a id="b18"></a>

下面利用这个循环不变式证明 OS-RANK 的正确性。

<a id="b19"></a>

<strong>初始化：</strong> 第一次迭代之前，第 1 行将 <em>r</em> 设为 <em>x</em>.<em>key</em> 在以 <em>x</em> 为根的子树中的秩。第 2 行令 <em>y</em> = <em>x</em>，使得第一次执行第 3 行的测试时不变式成立。

<a id="b20"></a>

<strong>保持：</strong> 在 <strong>while</strong> 循环的每次迭代结束时，第 6 行令 <em>y</em> = <em>y</em>.<em>p</em>。因此，必须证明，如果在循环体开始时 <em>r</em> 是 <em>x</em>.<em>key</em> 在以 <em>y</em> 为根的子树中的秩，那么在循环体结束时，<em>r</em> 就是 <em>x</em>.<em>key</em> 在以原来的 <em>y</em>.<em>p</em> 为根的子树中的秩。在 <strong>while</strong> 循环的每次迭代中，考虑以 <em>y</em>.<em>p</em> 为根的子树。<em>r</em> 的值已经计入了以结点 <em>y</em> 为根的子树中所有在中序遍历时排在 <em>x</em> 之前的结点，因此过程还需要加上以 <em>y</em> 的兄弟结点为根的子树中所有在中序遍历时排在 <em>x</em> 之前的结点数，如果 <em>y</em>.<em>p</em> 也排在 <em>x</em> 之前，还要再加 1。如果 <em>y</em> 是左孩子，那么 <em>y</em>.<em>p</em> 和 <em>y</em>.<em>p</em> 的右子树中的任何结点都不会排在 <em>x</em> 之前，因此 OS-RANK 保持 <em>r</em> 不变。否则，<em>y</em> 是右孩子，<em>y</em>.<em>p</em> 的左子树中的所有结点都排在 <em>x</em> 之前，<em>y</em>.<em>p</em> 自身也是如此。这时，第 5 行将 <em>y</em>.<em>p</em>.<em>left</em>.<em>size</em> + 1 加到 <em>r</em> 的当前值上。

<a id="b21"></a>

<strong>终止：</strong> 由于每次迭代都使 <em>y</em> 向根移动，且当 <em>y</em> = <em>T</em>.<em>root</em> 时循环终止，因此循环最终一定会终止。此外，此时以 <em>y</em> 为根的子树就是整棵树。因此，<em>r</em> 的值就是 <em>x</em>.<em>key</em> 在整棵树中的秩。

<a id="b22"></a>

例如，在[图 17.1](clrs-17-1.md#b1) 的顺序统计树上运行 OS-RANK 来查找键为 38 的结点的秩时，每次到达 <strong>while</strong> 循环开头时，<em>y</em>.<em>key</em> 和 <em>r</em> 的值依次如下

<a id="b23"></a>

| 迭代 | <em>y</em>.<em>key</em> | <em>r</em> |
| --- | --- | --- |
| 1 | 38 | 2 |
| 2 | 30 | 4 |
| 3 | 41 | 4 |
| 4 | 26 | 17 |

<a id="b24"></a>

过程返回的秩为 17。

<a id="b25"></a>

由于 <strong>while</strong> 循环每次迭代需要 <em>O</em>(1) 时间，且每次迭代都使 <em>y</em> 在树中上升一层，因此 OS-RANK 的运行时间在最坏情况下与树高成正比，在一棵含有 <em>n</em> 个结点的顺序统计树上为 <em>O</em>(lg <em>n</em>)。

<a id="b26"></a>

### 维护子树大小

<a id="b27"></a>

有了每个结点中的 <em>size</em> 属性，OS-SELECT 和 OS-RANK 就能迅速算出有关顺序统计量的信息。但是，如果红黑树的基本修改操作不能高效地维护 <em>size</em> 属性，我们的工作就白费了。下面看看如何在插入和删除时维护子树的大小，同时保持这两种操作的渐近运行时间不变。

<a id="b28"></a>

回顾[第 13.3 节](clrs-13-3.md)，向红黑树中插入结点分为两个阶段。第一阶段从根沿树向下，将新结点作为某个已有结点的孩子插入树中。第二阶段沿树向上，通过改变颜色和执行旋转来维持红黑性质。

<a id="b29"></a>

要在第一阶段维护子树大小，只需对从根向叶结点方向遍历的简单路径上的每个结点 <em>x</em>，将其 <em>x</em>.<em>size</em> 加 1。新加入结点的 <em>size</em> 设为 1。由于遍历的路径上有 <em>O</em>(lg <em>n</em>) 个结点，维护 <em>size</em> 属性的额外代价为 <em>O</em>(lg <em>n</em>)。

<a id="b30"></a>

在第二阶段，底层红黑树的结构变化只由旋转引起，而旋转至多发生两次。此外，旋转是局部操作，只有两个结点的 <em>size</em> 属性会失效。这两个结点正是旋转所围绕的那条边的两个端点。参照 [LEFT-ROTATE](clrs-13-2.md#b5)(<em>T</em>, <em>x</em>) 的代码，添加以下几行：

<a id="b31"></a>

```
13  y.size = x.size
14  x.size = x.left.size + x.right.size + 1
```

<a id="b32"></a>

[图 17.2](clrs-17-1.md#b34) 展示了属性的更新方式。对 RIGHT-ROTATE 的修改与此对称。

<a id="b33"></a>

由于向红黑树中插入结点至多需要两次旋转，第二阶段更新 <em>size</em> 属性只需额外花费 <em>O</em>(1) 时间。因此，向含 <em>n</em> 个结点的顺序统计树中插入结点的总时间为 <em>O</em>(lg <em>n</em>)，在渐近意义下与普通红黑树相同。

<a id="b34"></a>

![Figure 17.2 Updating subtree sizes during rotations. The updates are local, requiring o…](../../assets/clrs/i9905.jpg)

<a id="b35"></a>

<strong>[图 17.2](clrs-17-1.md#b34)</strong> 在旋转过程中更新子树大小。更新是局部的，只需要用到存储在 <em>x</em>, <em>y</em> 以及图中用三角形表示的各棵子树的根中的 <em>size</em> 信息。

<a id="b36"></a>

从红黑树中删除结点也分为两个阶段。第一阶段在底层搜索树上操作，第二阶段至多执行三次旋转，除此以外不再改变树的结构。（见[第 13.4 节](clrs-13-4.md)。）第一阶段从树中移除一个结点 <em>z</em>，还可能在树中移动至多两个其他结点（第 323 页[图 12.4](clrs-12-3.md#b14) 中的结点 <em>y</em> 和 <em>x</em>）。要更新子树大小，只需从位置最低的被移动结点出发（以它在树中的原位置为起点），沿着简单路径向上遍历直到根，将路径上每个结点的 <em>size</em> 属性减 1。由于在含 <em>n</em> 个结点的红黑树中这条路径的长度为 <em>O</em>(lg <em>n</em>)，故第一阶段维护 <em>size</em> 属性所需的额外时间为 <em>O</em>(lg <em>n</em>)。删除的第二阶段中执行的 <em>O</em>(1) 次旋转，处理方法与插入时相同。因此，对于含 <em>n</em> 个结点的顺序统计树，即使计入维护 <em>size</em> 属性的时间，插入和删除也都只需 <em>O</em>(lg <em>n</em>) 时间。

<a id="b37"></a>

### 练习

<a id="b38"></a>

<strong>17.1-1</strong> 演示在[图 17.1](clrs-17-1.md#b1) 所示的红黑树 <em>T</em> 上执行 OS-SELECT (<em>T</em>.<em>root</em>, 10) 的过程。

[答案](clrs-sup-3-s-17-1-1.md#b0) · [手册](clrs-sup-2-s-17-1-1.md#b0)

<a id="b39"></a>

<strong>17.1-2</strong> 给定[图 17.1](clrs-17-1.md#b1) 所示的红黑树 <em>T</em> 和满足 <em>x</em>.<em>key</em> = 35 的结点 <em>x</em>，演示 OS-RANK (<em>T</em>, <em>x</em>) 的执行过程。

[答案](clrs-sup-3-s-17-1-2.md#b0) · [手册](clrs-sup-2-s-17-1-2.md#b0)

<a id="b40"></a>

<strong>17.1-3</strong> 编写 OS-SELECT 的非递归版本。

[答案](clrs-sup-3-s-17-1-3.md#b0) · [手册](clrs-sup-2-s-17-1-3.md#b0)

<a id="b41"></a>

<strong>17.1-4</strong> 编写一个过程 OS-KEY-RANK (<em>T</em>, <em>k</em>)，以顺序统计树 <em>T</em> 和键 <em>k</em> 为输入，返回 <em>k</em> 在 <em>T</em> 所表示的动态集合中的秩。假设 <em>T</em> 中的键互不相同。

[答案](clrs-sup-3-s-17-1-4.md#b0) · [手册](clrs-sup-2-s-17-1-4.md#b0)

<a id="b42"></a>

<strong>17.1-5</strong> 给定含 <em>n</em> 个结点的顺序统计树中的一个元素 <em>x</em> 和一个自然数 <em>i</em>，说明如何在 <em>O</em>(lg <em>n</em>) 时间内确定按树的线性次序排列时 <em>x</em> 的第 <em>i</em> 个后继。

[答案](clrs-sup-3-s-17-1-5.md#b0) · [手册](clrs-sup-2-s-17-1-5.md#b0)

<a id="b43"></a>

<strong>17.1-6</strong> 过程 OS-SELECT 和 OS-RANK 使用结点的 <em>size</em> 属性只是为了计算秩。假设不存储 <em>size</em> 属性，改为在每个结点中存储该结点在以它为根的子树中的秩。说明如何在插入和删除过程中维护这一信息。（别忘了这两种操作都可能引起旋转。）

[答案](clrs-sup-3-s-17-1-6.md#b0) · [手册](clrs-sup-2-s-17-1-6.md#b0)

<a id="b44"></a>

<strong>17.1-7</strong> 说明如何利用顺序统计树，在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内统计一个含 <em>n</em> 个互异元素的数组中的逆序对个数（见第 47 页的[思考题 2-4](clrs-2-problems.md#b28)）。

[答案](clrs-sup-3-s-17-1-7.md#b0) · [手册](clrs-sup-2-s-17-1-7.md#b0)

<a id="b45"></a>

★ 17.1-8 考虑圆上的 <em>n</em> 条弦，每条弦都由其两个端点给出。描述一个运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>) 的算法，确定有多少对弦在圆的内部相交。（例如，若这 <em>n</em> 条弦都是交于圆心的直径，则答案为 $\binom n2$。）假设任意两条弦都没有公共端点。

[答案](clrs-sup-3-s-17-1-8.md#b0) · [手册](clrs-sup-2-s-17-1-8.md#b0)
