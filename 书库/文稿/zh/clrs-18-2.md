# 18.2 B 树的基本操作

原版第 664–675 页 · [English](../en/clrs-18-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 18.2 B树上的基本操作 · 第 295 页

<a id="b0"></a>

本节详细介绍 B-TREE-SEARCH、B-TREE-CREATE 和 B-TREE-INSERT 操作。这些过程遵循两条约定。

<a id="b1"></a>

- B 树的根结点始终位于主存中，因此任何过程都无须对根结点执行 DISK-READ。但只要根结点发生了任何变化，就必须对它调用 DISK-WRITE。

<a id="b2"></a>

- 作为参数传入的任何结点都必须已经执行过 DISK-READ 操作。

<a id="b3"></a>

这些过程都是“单趟”算法，从树根开始向下进行，无须回退。

<a id="b4"></a>

### 查找 B 树

<a id="b5"></a>

在 B 树中查找与在二叉搜索树中查找非常相似，区别在于，查找时在每个结点上都要根据子结点数做多路分支选择，而非二路分支选择。更确切地说，在每个内部结点 <em>x</em> 上，查找都要做一次 (<em>x</em>.<em>n</em> + 1) 路分支选择。

<a id="b6"></a>

过程 B-TREE-SEARCH 是为二叉搜索树定义的过程 [TREE-SEARCH](clrs-12-2.md#b3) 的推广。它的输入是一个指向某棵子树的根结点 <em>x</em> 的指针，以及要在这棵子树中查找的键 <em>k</em>。因此，顶层调用的形式是 B-TREE-SEARCH(<em>T</em>.<em>root</em>, <em>k</em>)。如果 <em>k</em> 在 B 树中，B-TREE-SEARCH 就返回由结点 <em>y</em> 和下标 <em>i</em> 组成的有序对 (<em>y</em>, <em>i</em>)，使得 <em>y</em>.<em>key</em><sub><em>i</em></sub> = <em>k</em>。否则，该过程返回 NIL。

<a id="b7"></a>

```
B-TREE-SEARCH(x, k)
1  i = 1
2  while i ≤ x.n and k > x.key_{i}
3      i = i + 1
4  if i ≤ x.n and k == x.key_{i}
5      return (x, i)
6  elseif x.leaf
7      return NIL
8  else DISK-READ(x.c_{i})
9      return B-TREE-SEARCH(x.c_{i}, k)
```

<a id="b8"></a>

B-TREE-SEARCH 的第 1～3 行用线性查找过程找到满足 <em>k</em> ≤ <em>x</em>.<em>key</em><sub><em>i</em></sub> 的最小下标 <em>i</em>，若找不到，就将 <em>i</em> 设为 <em>x</em>.<em>n</em> + 1。第 4～5 行检查是否已经找到所查的键，若已找到就返回。否则，如果 <em>x</em> 是叶结点，第 7 行就终止查找，表示查找失败。如果 <em>x</em> 是内部结点，第 8～9 行先对相应的子结点执行必要的 DISK-READ 操作，再递归地查找 <em>x</em> 的相应子树。[图 18.1](clrs-18.md#b4) 展示了 B-TREE-SEARCH 的执行过程。蓝色结点是查找键 <em>R</em> 时检查的结点。

<a id="b9"></a>

与二叉搜索树的 TREE-SEARCH 过程一样，递归过程中遇到的结点构成一条从树根向下的简单路径。因此，过程 B-TREE-SEARCH 访问 <em>O</em>(<em>h</em>) = <em>O</em>(log<sub><em>t</em></sub> <em>n</em>) 个磁盘块，其中 <em>h</em> 是 B 树的高度，<em>n</em> 是 B 树中的键数。由于 <em>x</em>.<em>n</em> &lt; 2<em>t</em>，第 2～3 行的 <strong>while</strong> 循环在每个结点内需要 <em>O</em>(<em>t</em>) 时间，总 CPU 时间为 <em>O</em>(<em>th</em>) = <em>O</em>(<em>t</em> log<sub><em>t</em></sub><em>n</em>)。

<a id="b10"></a>

### 创建空 B 树

<a id="b11"></a>

要构建一棵 B 树 <em>T</em>，先用过程 [B-TREE-CREATE](clrs-18-2.md#b12) 创建一个空的根结点，再调用过程 [B-TREE-INSERT](clrs-18-2.md#b26) 添加新键。这两个过程都用到辅助过程 ALLOCATE-NODE，它在 <em>O</em>(1) 时间内分配一个磁盘块用作新结点，这里省略其伪代码。由 ALLOCATE-NODE 创建的结点无须执行 DISK-READ，因为磁盘上还没有存储该结点的任何有用信息。B-TREE-CREATE 需要 <em>O</em>(1) 次磁盘操作和 <em>O</em>(1) 的 CPU 时间。

<a id="b12"></a>

```
B-TREE-CREATE(T)
1  x = ALLOCATE-NODE()
2  x.leaf = TRUE
3  x.n = 0
4  DISK-WRITE(x)
5  T.root = x
```

<a id="b13"></a>

### 向 B 树插入键

<a id="b14"></a>

将一个键插入 B 树远比将一个键插入二叉搜索树复杂。与二叉搜索树一样，首先要查找新键应插入的叶结点位置。但在 B 树中，不能简单地创建并插入一个新的叶结点，因为这样得到的树将不再是合法的 B 树。新键必须插入已有的叶结点。由于无法向已满的叶结点中插入键，需要一种操作，以满结点 <em>y</em>（含 2<em>t</em> − 1 个键）的中位键 <em>y</em>.<em>key</em><sub><em>t</em></sub> 为界，将其分裂成两个各含 <em>t</em> − 1 个键的结点。中位键上移到 <em>y</em> 的父结点中，标明两棵新树的分界点。但若 <em>y</em> 的父结点也已满，就必须先将它分裂，才能插入新键。因此，最终可能需要沿树一路向上分裂满结点。

<a id="b15"></a>

为了避免沿树向上回退，只需在沿树向下走的过程中，遇到满结点就立即分裂它。这样，每当需要分裂一个满结点时，就能保证它的父结点未满。于是，向 B 树中插入一个键只需从根结点向下走到叶结点一趟。

<a id="b16"></a>

### 分裂 B 树中的结点

<a id="b17"></a>

过程 [B-TREE-SPLIT-CHILD](clrs-18-2.md#b18) 接受两个输入，一个是未满的内部结点 <em>x</em>（假定已驻留在主存中），另一个是下标 <em>i</em>，满足 <em>x</em>.<em>c</em><sub><em>i</em></sub>（也假定已驻留在主存中）是 <em>x</em> 的一个已满的孩子。该过程把这个孩子分裂成两个，并相应地调整 <em>x</em>，使它多一个孩子。要分裂一个已满的根，首先要让根成为一个新的空根结点的孩子，这样就可以使用 B-TREE-SPLIT-CHILD。树高由此增加 1，分裂是使树增高的唯一途径。

<a id="b18"></a>

```
B-TREE-SPLIT-CHILD(x, i)
 1  y = x.c_{i}   // 待分裂的满结点
 2  z = ALLOCATE-NODE()   // z 将接收 y 的一半
 3  z.leaf = y.leaf
 4  z.n = t − 1
 5  for j = 1 to t − 1   // z 得到 y 中最大的那些键……
 6      z.key_{j} = y.key_{j+t}
 7  if not y.leaf
 8      for j = 1 to t   // ……及其相应的孩子
 9          z.c_{j} = y.c_{j+t}
10  y.n = t − 1   // y 保留 t − 1 个键
11  for j = x.n + 1 downto i + 1   // 将 x 的各个孩子向右移……
12      x.c_{j+1} = x.c_{j}
13  x.c_{i+1} = z   // ……以腾出位置给新孩子 z
14  for j = x.ndownto i   // 移动 x 中相应的键
15      x.key_{j+1} = x.key_{j}
16  x.key_{i} = y.key_{t}   // 插入 y 的中位键
17  x.n = x.n + 1   // x 多了一个孩子
18  DISK-WRITE(y)
19  DISK-WRITE(z)
20  DISK-WRITE(x)
```

<a id="b19"></a>

[图 18.5](clrs-18-2.md#b22) 展示了结点如何分裂。B-TREE-SPLIT-CHILD 围绕中位键（图中的 <em>S</em>）将已满的结点 <em>y</em> = <em>x</em>.<em>c</em><sub><em>i</em></sub> 分裂，中位键上移到 <em>y</em> 的父结点 <em>x</em> 中。<em>y</em> 中所有大于中位键的键移入一个新结点 <em>z</em>，这个结点成为 <em>x</em> 的一个新孩子。

<a id="b20"></a>

B-TREE-SPLIT-CHILD 只需进行简单的剪切和粘贴。结点 <em>x</em> 是待分裂结点 <em>y</em> 的父结点，后者是 <em>x</em> 的第 <em>i</em> 个孩子（由第 1 行设定）。结点 <em>y</em> 原有 2<em>t</em> 个孩子和 2<em>t</em> − 1 个键，分裂后 <em>y</em> 只剩 <em>t</em> 个孩子和 <em>t</em> − 1 个键。结点 <em>y</em> 中最大的 <em>t</em> 个孩子和最大的 <em>t</em> − 1 个键移到结点 <em>z</em> 中，后者成为 <em>x</em> 的一个新孩子，在 <em>x</em> 的孩子表中紧跟在 <em>y</em> 之后。<em>y</em> 的中位键向上移入结点 <em>x</em>，成为分隔指向结点 <em>y</em> 和 <em>z</em> 的两个指针的键。

<a id="b21"></a>

第 2–9 行创建结点 <em>z</em>，把最大的 <em>t</em> − 1 个键交给它，如果 <em>y</em> 和 <em>z</em> 是内部结点，还要把 <em>y</em> 中相应的 <em>t</em> 个孩子交给它。第 10 行调整 <em>y</em> 的键数。接着，第 11–17 行把 <em>x</em> 中的键和孩子指针向右移动，为 <em>x</em> 的新孩子腾出位置，将 <em>z</em> 作为 <em>x</em> 的新孩子插入，把中位键从 <em>y</em> 向上移入 <em>x</em> 以分隔 <em>y</em> 和 <em>z</em>，并调整 <em>x</em> 的键数。第 18–20 行将所有修改过的磁盘块写回磁盘。由于第 5–6 行和第 8–9 行的 <strong>for</strong> 循环，B-TREE-SPLIT-CHILD 使用的 CPU 时间为 Θ(<em>t</em>)。（第 11–12 行和第 14–15 行的 <strong>for</strong> 循环也要迭代 <em>O</em>(<em>t</em>) 次。）该过程执行 <em>O</em>(1) 次磁盘操作。

<a id="b22"></a>

![Figure 18.5 Splitting a node with t = 4. Node y = x.ci splits into two nodes, y and z, …](../../assets/credC2/fig-18-5.svg)

<a id="b23"></a>

<strong>[图 18.5](clrs-18-2.md#b22)</strong> <em>t</em> = 4 时结点的分裂。结点 <em>y</em> = <em>x</em>.<em>c</em><sub><em>i</em></sub> 分裂成 <em>y</em> 和 <em>z</em> 两个结点，<em>y</em> 的中位键 <em>S</em> 向上移入 <em>y</em> 的父结点。

<a id="b24"></a>

### 自顶向下遍历一次，将键插入 B 树

<a id="b25"></a>

将键 <em>k</em> 插入高度为 <em>h</em> 的 B 树 <em>T</em>，只需沿树向下走一趟，访问磁盘 <em>O</em>(<em>h</em>) 次。所需的 CPU 时间为 <em>O</em>(<em>th</em>) = <em>O</em>(<em>t</em> log<sub><em>t</em></sub> <em>n</em>)。过程 B-TREE-INSERT 使用 B-TREE-SPLIT-CHILD 保证递归下降时绝不会进入已满的结点。如果根已满，B-TREE-INSERT 就调用过程 [B-TREE-SPLIT-ROOT](clrs-18-2.md#b30) 将其分裂。

<a id="b26"></a>

```
B-TREE-INSERT(T, k)
1  r = T.root
2  if r.n == 2t − 1
3      s = B-TREE-SPLIT-ROOT(T)
4      B-TREE-INSERT-NONFULL(s, k)
5  else B-TREE-INSERT-NONFULL(r, k)
```

<a id="b27"></a>

B-TREE-INSERT 的工作原理如下。如果根已满，第 3 行就调用 B-TREE-SPLIT-ROOT 将根分裂。一个新结点 <em>s</em>（有两个孩子）成为根，B-TREE-SPLIT-ROOT 将它返回。如[图 18.6](clrs-18-2.md#b28) 所示，分裂根是增加 B 树高度的唯一途径。与二叉搜索树不同，B 树是通过在顶部增加一层来增高的。无论根是否分裂，B-TREE-INSERT 最后都调用 B-TREE-INSERT-NONFULL，将键 <em>k</em> 插入以未满根结点为根的树中。这个根结点可能是新根（第 4 行的调用），也可能是原来的根（第 5 行的调用）。

<a id="b28"></a>

![Figure 18.6 Splitting the root with t = 4. Root node r splits in two, and a new root no…](../../assets/clrs/i10305.jpg)

<a id="b29"></a>

<strong>[图 18.6](clrs-18-2.md#b28)</strong> <em>t</em> = 4 时根的分裂。根结点 <em>r</em> 一分为二，同时创建一个新的根结点 <em>s</em>。新根含有 <em>r</em> 的中位键，并以 <em>r</em> 分裂出的两个结点为孩子。根分裂时，B 树的高度增加 1。只有根分裂时，B 树的高度才会增加。

<a id="b30"></a>

```
B-TREE-SPLIT-ROOT(T)
1  s = ALLOCATE-NODE()
2  s.leaf = FALSE
3  s.n = 0
4  s.c₁ = T.root
5  T.root = s
6  B-TREE-SPLIT-CHILD(s, 1)
7  return s
```

<a id="b31"></a>

辅助过程 [B-TREE-INSERT-NONFULL](clrs-18-2.md#b35) 将键 <em>k</em> 插入结点 <em>x</em>，假定调用该过程时这个结点未满。B-TREEINSERT-NONFULL 根据需要沿树向下递归，并在必要时调用 B-TREE-SPLIT-CHILD，始终保证递归调用所针对的结点未满。B-TREE-INSERT 的执行以及 B-TREE-INSERT-NONFULL 的递归执行保证了这一假设成立。

<a id="b32"></a>

[图 18.7](clrs-18-2.md#b33) 展示了 B-TREE-INSERT-NONFULL 向 B 树中插入键的各种情形。第 3–8 行处理 <em>x</em> 为叶结点的情形，将 <em>x</em> 中所有大于 <em>k</em> 的键向右移动，从而将键 <em>k</em> 插入 <em>x</em>。如果 <em>x</em> 不是叶结点，那么 <em>k</em> 就应插入以内部结点 <em>x</em> 为根的子树中适当的叶结点。第 9–11 行确定递归应进入的孩子 <em>x</em>.<em>c</em><sub><em>i</em></sub>。第 13 行检查递归是否即将进入一个已满的孩子。如果是，第 14 行就调用 B-TREE-SPLIT-CHILD，将这个孩子分裂成两个未满的孩子，第 15–16 行再确定应进入这两个孩子中的哪一个。（注意，第 16 行将 <em>i</em> 加 1 后无须执行 DISK-READ(<em>x</em>.<em>c</em><sub><em>i</em></sub>)，因为在这种情况下，递归进入的孩子是 B-TREE-SPLIT-CHILD 刚刚创建的。）因此，第 13–16 行的总体效果是保证过程绝不会递归进入一个已满的结点。接着，第 17 行递归地把 <em>k</em> 插入适当的子树。

<a id="b33"></a>

![Figure 18.7 Inserting keys into a B-tree. The minimum degree t for this B-tree is 3, so…](../../assets/credC2/fig-18-7-zh.svg)

<a id="b34"></a>

<strong>[图 18.7](clrs-18-2.md#b33)</strong> 向 B 树中插入键。这棵 B 树的最小度数 <em>t</em> 为 3，因此一个结点至多能容纳 5 个键。蓝色表示插入过程中修改过的结点。(a) 本例中的初始树。(b) 在初始树中插入 <em>B</em> 的结果。这种情形只需简单地把键插入叶结点。(c) 在上一棵树中插入 <em>Q</em> 的结果。结点 RST U V 分裂成分别含有 <em>RS</em> 和 <em>U V</em> 的两个结点，键 <em>T</em> 上移到根，<em>Q</em> 插入分裂后左边的结点（即 <em>RS</em> 结点）。(d) 在上一棵树中插入 <em>L</em> 的结果。由于根已满，它立即分裂，B 树的高度增加 1。随后将 <em>L</em> 插入含有 <em>JK</em> 的叶结点。(e) 在上一棵树中插入 <em>F</em> 的结果。结点 ABCDE 先分裂，再将 <em>F</em> 插入分裂后右边的结点（即 <em>DE</em> 结点）。

<a id="b35"></a>

```
B-TREE-INSERT-NONFULL(x, k)
 1  i = x.n
 2  if x.leaf   // 要插入叶结点吗？
 3      while i ≥ 1 and k < x.key_{i}   // 移动 x 中的键，为 k 腾出位置
 4          x.key_{i+1} = x.key_{i}
 5          i = i − 1
 6      x.key_{i+1} = k   // 将键 k 插入 x
 7      x.n = x.n + 1   // 现在 x 多了 1 个键
 8      DISK-WRITE(x)
 9  else while i ≥ 1 and k < x.key_{i}   // 找出 k 所属的孩子
10          i = i − 1
11      i = i + 1
12      DISK-READ(x.c_{i})
13      if x.c_{i}.n == 2t − 1   // 如果该孩子已满，就将其分裂
14          B-TREE-SPLIT-CHILD(x, i)
15          if k > x.key_{i}   // k 应放入 x.c_{i} 还是 x.c_{i+1}？
16              i = i + 1
17      B-TREE-INSERT-NONFULL(x.c_{i}, k)
```

<a id="b36"></a>

对于高度为 <em>h</em> 的 B 树，B-TREE-INSERT 访问磁盘 <em>O</em>(<em>h</em>) 次，因为在树的每一层上只执行 <em>O</em>(1) 次 DISK-READ 和 DISK-WRITE 操作。树的每一层总共使用 <em>O</em>(<em>t</em>) 的 CPU 时间，整棵树共使用 <em>O</em>(<em>th</em>) = <em>O</em>(<em>t</em> log<sub><em>t</em></sub> <em>n</em>) 的 CPU 时间。由于 B-TREE-INSERT-NONFULL 是尾递归的，可以改用 <strong>while</strong> 循环来实现它，由此可见，任意时刻需要驻留在主存中的块数为 <em>O</em>(1)。

<a id="b37"></a>

### 练习

<a id="b38"></a>

<strong>18.2-1</strong> 将下列各键

<a id="b39"></a>

<em>F</em>, <em>S</em>, <em>Q</em>, <em>K</em>, <em>C</em>, <em>L</em>, <em>H</em>, <em>T</em>, <em>V</em>, <em>W</em>, <em>M</em>, <em>R</em>, <em>N</em>, <em>P</em>, <em>A</em>, <em>B</em>, <em>X</em>, <em>Y</em>, <em>D</em>, <em>Z</em>, <em>E</em> 依次插入一棵最小度数为 2 的空 B 树，展示插入的结果。只需画出每次有结点必须分裂之前的树形以及最终的树形。

<a id="b40"></a>

<strong>18.2-2</strong> 在调用 B-TREE-INSERT 的过程中，是否会出现冗余的 DISK-READ 或 DISK-WRITE 操作？如果会，请解释在什么情况下会出现。（冗余的 DISK-READ 是指对已在内存中的块执行 DISK-READ。冗余的 DISK-WRITE 是指写入磁盘的块与该处原来存储的块的信息完全相同。）

<a id="b41"></a>

<strong>18.2-3</strong> 班扬教授断言，过程 B-TREE-INSERT 得到的 B 树总是具有可能的最小高度。请证明，当 <em>t</em> = 2 且键集合为 {1, 2, … , 15} 时，不存在任何插入序列能得到高度最小的 B 树，从而说明教授的断言是错误的。

<a id="b42"></a>

★ 18.2-4 如果将键 {1, 2, … , <em>n</em>} 插入一棵最小度数为 2 的空 B 树，最终的 B 树有多少个结点？

<a id="b43"></a>

<strong>18.2-5</strong> 由于叶结点无须存储指向孩子的指针，因此在磁盘块大小相同的情况下，叶结点可以采用不同于内部结点的、更大的 <em>t</em> 值。说明如何修改创建 B 树和向 B 树中插入键的过程，以适应这一变体。

<a id="b44"></a>

<strong>18.2-6</strong> 假设在实现 B-TREE-SEARCH 时，在每个结点内部使用二分查找代替线性查找。证明经过这一改动，无论将 <em>t</em> 选为 <em>n</em> 的什么函数，所需的 CPU 时间都为 <em>O</em>(lg <em>n</em>)。

<a id="b45"></a>

<strong>18.2-7</strong> 假设磁盘硬件允许任意选择磁盘块的大小，但读取一个磁盘块所需的时间为 <em>a</em>+<em>bt</em>，其中 <em>a</em> 和 <em>b</em> 是给定的常数，<em>t</em> 是使用所选大小的磁盘块的 B 树的最小度数。说明如何选择 <em>t</em>，使 B 树的查找时间（近似）最短。对于 <em>a</em> = 5 毫秒且 <em>b</em> = 10 微秒的情形，给出一个建议的 <em>t</em> 最优值。
