# 13.4 删除

原版第 462–472 页 · [English](../en/clrs-13-4.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-13-5.md#b0) · [手册](clrs-sup-2-l-13-5.md#b0)

参校 · 中文第 3 版 · 13.4 删除 · 第 197 页

<a id="b0"></a>

与含 <em>n</em> 个结点的红黑树上的其他基本操作一样，删除一个结点需要 <em>O</em>(lg <em>n</em>) 时间。从红黑树中删除结点比插入结点更复杂。

<a id="b1"></a>

从红黑树中删除结点的过程以 [TREE-DELETE](clrs-12-3.md#b25) 过程为基础。首先，需要修改 TREE-DELETE 调用的 [TRANSPLANT](clrs-12-3.md#b22) 子程序，使其适用于红黑树。与 TRANSPLANT 一样，新过程 RB-TRANSPLANT 用以结点 <em>v</em> 为根的子树替换以结点 <em>u</em> 为根的子树。过程 RB-TRANSPLANT 与 TRANSPLANT 有两处区别。第一，第 1 行引用哨兵 <em>T</em>.nil，而非 NIL。第二，第 6 行对 <em>v</em>.<em>p</em> 的赋值无条件执行，即使 <em>v</em> 指向哨兵，过程也能给 <em>v</em>.<em>p</em> 赋值。我们将利用在 <em>v</em> = <em>T</em>.nil 时也能给 <em>v</em>.<em>p</em> 赋值这一点。

<a id="b2"></a>

```
RB-TRANSPLANT(T, u, v)
1  if u.p == T.nil
2      T.root = v
3  elseif u == u.p.left
4      u.p.left = v
5  else u.p.right = v
6  v.p = u.p
```

<a id="b3"></a>

[RB-DELETE](clrs-13-4.md#b8) 过程与 TREE-DELETE 过程相似，只是多了几行伪代码。这几行处理的是可能涉及红黑性质遭到破坏的结点 <em>x</em> 和 <em>y</em>。若待删除的结点 <em>z</em> 至多有一个孩子，则 <em>y</em> 就是 <em>z</em>。若 <em>z</em> 有两个孩子，则与 TREE-DELETE 中一样，<em>y</em> 是 <em>z</em> 的后继，它没有左孩子，并将移到树中 <em>z</em> 所在的位置。此外，<em>y</em> 还将取 <em>z</em> 的颜色。无论哪种情况，结点 <em>y</em> 都至多有一个孩子，即结点 <em>x</em>，它将接替 <em>y</em> 在树中的位置。（若 <em>y</em> 没有孩子，则结点 <em>x</em> 就是哨兵 <em>T</em>.nil。）由于结点 <em>y</em> 或者将从树中移除，或者将在树中移动，因此该过程需要记录 <em>y</em> 原来的颜色。若删除结点 <em>z</em> 后红黑性质可能遭到破坏，RB-DELETE 就调用辅助过程 RB-DELETE-FIXUP，通过改变颜色和执行旋转来恢复红黑性质。

<a id="b4"></a>

虽然 RB-DELETE 的伪代码行数几乎是 TREE-DELETE 的两倍，但二者的基本结构相同。在 RB-DELETE 中都能找到与 TREE-DELETE 每一行对应的代码（只需将 NIL 替换为 <em>T</em>.nil，并将对 TRANSPLANT 的调用替换为对 RB-TRANSPLANT 的调用），且执行条件相同。

<a id="b5"></a>

下面具体说明两个过程的其他区别。

<a id="b6"></a>

- 第 1 行和第 9 行按上述方式设置结点 <em>y</em>。结点 <em>z</em> 至多有一个孩子时，采用第 1 行设置的值；<em>z</em> 有两个孩子时，采用第 9 行设置的值。

<a id="b7"></a>

- 由于结点 <em>y</em> 的颜色可能发生变化，变量 <em>y</em>-original-<em>color</em> 用来保存 <em>y</em> 在任何变化发生之前的颜色。第 2 行和第 10 行在给 <em>y</em> 赋值后立即设置这个变量。若结点 <em>z</em> 有两个孩子，则结点 <em>y</em> 和 <em>z</em> 是两个不同的结点。这时，第 17 行将 <em>y</em> 移到 <em>z</em> 在树中的原始位置（即调用 RB-DELETE 时 <em>z</em> 在树中的位置），第 20 行将 <em>y</em> 的颜色设为与 <em>z</em> 相同。若结点 <em>y</em> 原来为黑色，则移除或移动它都可能破坏红黑性质。第 22 行调用 RB-DELETE-FIXUP 来修复这些破坏。

<a id="b8"></a>

```
RB-DELETE(T, z)
 1  y = z
 2  y-original-color = y.color
 3  if z.left == T.nil
 4      x = z.right
 5      RB-TRANSPLANT(T, z, z.right)   // 用 z 的右孩子替换它
 6  elseif z.right == T.nil
 7      x = z.left
 8      RB-TRANSPLANT(T, z, z.left)   // 用 z 的左孩子替换它
 9  else y = TREE-MINIMUM(z.right)   // y 是 z 的后继
10      y-original-color = y.color
11      x = y.right
12      if y ≠ z.right   // y 在树中更靠下的位置吗？
13          RB-TRANSPLANT(T,   y, y.right)   // 用 y 的右孩子替换它
14          y.right = z.right   // 让 z 的右孩子成为
15          y.right.p = y   // y 的右孩子
16      else x.p = y   // 以防 x 为 T.nil
17      RB-TRANSPLANT(T, z, y)   // 用 z 的后继 y 替换它
18      y.left = z.left   // 并将 z 的左孩子交给 y，
19      y.left.p = y   // 它原来没有左孩子
20      y.color = z.color
21  if y-original-color == BLACK   // 若有违反红黑性质的地方，
22      RB-DELETE-FIXUP(T, x)   // 则予以修复
```

<a id="b9"></a>

- 如前所述，该过程记录结点 <em>x</em>，它将移到调用时结点 <em>y</em> 所在的位置。第 4、7 和 11 行的赋值语句将 <em>x</em> 设为指向 <em>y</em> 唯一的孩子，若 <em>y</em> 没有孩子，则指向哨兵 <em>T</em>.nil。

<a id="b10"></a>

- 由于结点 <em>x</em> 移到结点 <em>y</em> 原来的位置，必须正确设置属性 <em>x</em>.<em>p</em>。如果结点 <em>z</em> 有两个孩子，且 <em>y</em> 是 <em>z</em> 的右孩子，那么 <em>y</em> 只需移到 <em>z</em> 的位置，<em>x</em> 仍是 <em>y</em> 的孩子。第 12 行检查是否属于这一情况。你也许认为，既然 <em>x</em> 是 <em>y</em> 的孩子，第 16 行就没有必要将 <em>x</em>.<em>p</em> 设为 <em>y</em>。然而，调用 RB-DELETE-FIXUP 时，即使 <em>x</em> 是 <em>T</em>.nil，也要求 <em>x</em>.<em>p</em> 为 <em>y</em>。因此，当 <em>z</em> 有两个孩子且 <em>y</em> 是 <em>z</em> 的右孩子时，若 <em>y</em> 的右孩子是 <em>T</em>.nil，就必须执行第 16 行，否则执行这一行不会改变任何值。

<a id="b11"></a>

否则，结点 <em>z</em> 要么就是结点 <em>y</em>，要么是 <em>y</em> 原来的父结点的真祖先。在这几种情况下，第 5、8 和 13 行对 RB-TRANSPLANT 的调用会在 RB-TRANSPLANT 的第 6 行正确设置 <em>x</em>.<em>p</em>。（在这几处对 RB-TRANSPLANT 的调用中，传入的第三个参数都与 <em>x</em> 相同。）

<a id="b12"></a>

- 最后，如果结点 <em>y</em> 原来是黑色的，就可能有一条或多条红黑性质遭到破坏。第 22 行调用 RB-DELETE-FIXUP 来恢复红黑性质。若 <em>y</em> 原来是红色的，则移除或移动 <em>y</em> 后红黑性质仍然成立，原因如下。

<a id="b13"></a>

1\. 树中各结点的黑高都没有改变。（见[练习 13.4-1](clrs-13-4.md#b41)。）

<a id="b14"></a>

2\. 不会使任何两个红色结点相邻。若 <em>z</em> 至多有一个孩子，则 <em>y</em> 和 <em>z</em> 是同一个结点。移除该结点后，由它的一个孩子接替它的位置。若被移除的结点是红色的，则它的父结点和孩子都不可能是红色的，所以将孩子移到它的位置不会使两个红色结点相邻。另一方面，若 <em>z</em> 有两个孩子，则 <em>y</em> 在树中接替 <em>z</em> 的位置，并取得 <em>z</em> 的颜色，所以树中 <em>y</em> 的新位置处不可能出现两个相邻的红色结点。此外，若 <em>y</em> 原来不是 <em>z</em> 的右孩子，则 <em>y</em> 原来的右孩子 <em>x</em> 会在树中接替 <em>y</em>。由于 <em>y</em> 是红色的，<em>x</em> 必为黑色，因而用 <em>x</em> 替换 <em>y</em> 不会使两个红色结点相邻。

<a id="b15"></a>

3\. 若 <em>y</em> 原来是红色的，它就不可能是根，因此根仍为黑色。

<a id="b16"></a>

如果结点 <em>y</em> 原来是黑色的，就可能出现三个问题，调用 RB-DELETE-FIXUP 可以解决这些问题。第一，若 <em>y</em> 原来是根，且 <em>y</em> 的一个红色孩子成了新根，就违反了性质 2。第二，如果 <em>x</em> 及其新的父结点都是红色的，就违反了性质 4。第三，在树中移动 <em>y</em> 会使原先包含 <em>y</em> 的每一条简单路径都少一个黑色结点。于是，树中 <em>y</em> 的每个祖先现在都违反了性质 5。为了恢复性质 5，可以这样理解：移除或移动黑色结点 <em>y</em> 时，它的黑色转移给了移到 <em>y</em> 原位置的结点 <em>x</em>，从而使 <em>x</em> 多了一重“额外的”黑色。也就是说，对于包含 <em>x</em> 的任一简单路径，如果把路径上的黑色结点数加 1，那么按这种解释，性质 5 就成立了。可是现在又出现了另一个问题，结点 <em>x</em> 既非红色也非黑色，因而违反了性质 1。此时结点 <em>x</em> 或为“双重黑色”，或为“红黑色”，在统计包含 <em>x</em> 的简单路径上的黑色结点数时，前者计为 2，后者计为 1。<em>x</em> 的 <em>color</em> 属性仍为 RED（若 <em>x</em> 为红黑色）或 BLACK（若 <em>x</em> 为双重黑色）。换言之，结点上额外的一重黑色由指向该结点的指针 <em>x</em> 体现，不记录在 <em>color</em> 属性中。

<a id="b17"></a>

过程 [RB-DELETE-FIXUP](clrs-13-4.md#b25) 用来恢复性质 1、2 和 4。[练习 13.4-2](clrs-13-4.md#b42) 和 13.4-3 要求你证明该过程能恢复性质 2 和 4，因此本节余下的内容将集中讨论性质 1。第 1～43 行的 <strong>while</strong> 循环旨在使额外的一重黑色沿树向上移动，直到出现以下情况之一。

<a id="b18"></a>

1\. <em>x</em> 指向一个红黑色结点，此时第 44 行将 <em>x</em> 染成（单重）黑色；

<a id="b19"></a>

2\. <em>x</em> 指向根，此时额外的一重黑色直接消失；或者

<a id="b20"></a>

3\. 执行适当的旋转和重新着色后，退出循环。

<a id="b21"></a>

与 RB-INSERT-FIXUP 一样，RB-DELETE-FIXUP 过程处理两种对称的情形。第 3～22 行处理结点 <em>x</em> 是左孩子的情形，第 24～43 行处理 <em>x</em> 是右孩子的情形。我们的证明集中讨论第 3～22 行中的四种情况。

<a id="b22"></a>

在 <strong>while</strong> 循环体内，<em>x</em> 始终指向一个非根的双重黑色结点。第 2 行判断 <em>x</em> 是其父结点 <em>x</em>.<em>p</em> 的左孩子还是右孩子，从而决定本次迭代执行第 3～22 行还是第 24～43 行。<em>x</em> 的兄弟结点始终用指针 <em>w</em> 表示。由于结点 <em>x</em> 是双重黑色的，结点 <em>w</em> 不可能是 <em>T</em>.nil，否则，从 <em>x</em>.<em>p</em> 到（单重黑色的）叶结点 <em>w</em> 的简单路径上的黑色结点数就会少于从 <em>x</em>.<em>p</em> 到 <em>x</em> 的简单路径上的黑色结点数。

<a id="b23"></a>

回顾一下，RB-DELETE 过程在调用 RB-DELETE-FIXUP 之前总会给 <em>x</em>.<em>p</em> 赋值（在第 13 行调用 RB-TRANSPLANT 的过程中，或通过第 16 行的赋值语句），即使结点 <em>x</em> 是哨兵 <em>T</em>.nil 也不例外。原因在于 RB-DELETE-FIXUP 有多处要引用 <em>x</em> 的父结点 <em>x</em>.<em>p</em>，这一属性必须指向在 RB-DELETE 中成为 <em>x</em> 的父结点的那个结点，即便 <em>x</em> 是 <em>T</em>.nil 也必须如此。

<a id="b24"></a>

[图 13.7](clrs-13-4.md#b26) 展示了结点 <em>x</em> 是左孩子时，代码中处理的四种情况。（与 RB-INSERT-FIXUP 一样，RB-DELETE-FIXUP 中的各个情况并不互斥。）在逐一详细考察这些情况之前，我们先从总体上看看如何验证每种情况下的变换都保持性质 5。关键在于，对于每种情况，变换都保持从图示子树的根（包括根本身）到各棵子树 <em>α</em>, <em>β</em>，…，<em>ζ</em> 的根的路径上的黑色结点数不变（包括 <em>x</em> 额外的一重黑色）。于是，如果性质 5 在变换前成立，那么在变换后也仍然成立。例如，在展示情况 1 的[图 13.7](clrs-13-4.md#b26)(a) 中，从根到子树 <em>α</em> 或 <em>β</em> 的根，无论变换前后，黑色结点数都是 3。（别忘了结点 <em>x</em> 还多算一重黑色。）同样，从根到子树 <em>γ</em>, <em>δ</em>, <em>ϵ</em> 和 <em>ζ</em> 中任一棵的根，无论变换前后，黑色结点数都是 2。[<sup>2</sup>](clrs-13-notes.md#b7) 在[图 13.7](clrs-13-4.md#b26)(b) 中，计数时必须考虑图示子树的根的 <em>color</em> 属性值 <em>c</em>，其取值可以是 RED 或 BLACK。

<a id="b25"></a>

```
RB-DELETE-FIXUP(T, x)
 1  while x ≠ T.root and x.color == BLACK
 2      if x == x.p.left   // x 是左孩子吗？
 3          w = x.p.right   // w 是 x 的兄弟结点
 4          if w.color == RED
 5              w.color = BLACK    // 情形 1（第 5–7 行）
 6              x.p.color = RED
 7              LEFT-ROTATE(T, x.p)
 8              w = x.p.right
 9          if w.left.color == BLACK and w.right.color == BLACK
10              w.color = RED    // 情形 2（第 10–11 行）
11              x = x.p
12          else
13              if w.right.color == BLACK
14                  w.left.color = BLACK    // 情形 3（第 14–16 行）
15                  w.color = RED
16                  RIGHT-ROTATE(T, w)
17                  w = x.p.right
18              w.color = x.p.color    // 情形 4（第 18–21 行）
19              x.p.color = BLACK
20              w.right.color = BLACK
21              LEFT-ROTATE(T, x.p)
22              x = T.root
23      else   // 与第 3～22 行相同，但将“右”和“左”互换
24          w = x.p.left
25          if w.color == RED
26              w.color = BLACK
27              x.p.color = RED
28              RIGHT-ROTATE(T, x.p)
29              w = x.p.left
30          if w.right.color == BLACK and w.left.color == BLACK
31              w.color = RED
32              x = x.p
33          else
34              if w.left.color == BLACK
35                  w.right.color = BLACK
36                  w.color = RED
37                  LEFT-ROTATE(T, w)
38                  w = x.p.left
39              w.color = x.p.color
40              x.p.color = BLACK
41              w.left.color = BLACK
42              RIGHT-ROTATE(T, x.p)
43              x = T.root
44  x.color = BLACK
```

<a id="b26"></a>

![Figure 13.7 The cases in lines 3–22 of the procedure RB-DELETE-FIXUP. Brown nodes have](../../assets/credC1/fig-13-7-zh.svg)

<a id="b27"></a>

<strong>[图 13.7](clrs-13-4.md#b26)</strong> RB-DELETE-FIXUP 过程第 3～22 行中的各种情况。棕色结点的 <em>color</em> 属性用 <em>c</em> 和 <em>c</em>′ 表示，其取值可以是 RED 或 BLACK。字母 <em>α</em>, <em>β</em>，…，<em>ζ</em> 表示任意子树。每种情况都通过改变某些结点的颜色、执行一次旋转或二者兼用，将左边的形态变换为右边的形态。凡是 <em>x</em> 指向的结点都额外带有一重黑色，因而为双重黑色或红黑色。只有情况 2 可能使循环继续迭代。(a) 在情况 1 中，交换结点 <em>B</em> 和 <em>D</em> 的颜色，再执行一次左旋，即可转化为情况 2、3 或 4。(b) 在情况 2 中，把结点 <em>D</em> 染成红色，并让 <em>x</em> 指向结点 <em>B</em>，就使指针 <em>x</em> 所表示的额外一重黑色沿树上移。若从情况 1 进入情况 2，则 <strong>while</strong> 循环终止，因为新的结点 <em>x</em> 为红黑色，因而它的 <em>color</em> 属性值 <em>c</em> 为 RED。(c) 在情况 3 中，交换结点 <em>C</em> 和 <em>D</em> 的颜色，再执行一次右旋，即可转化为情况 4。(d) 在情况 4 中，通过改变某些结点的颜色并执行一次左旋，在不破坏红黑性质的前提下消去 <em>x</em> 所表示的额外一重黑色，随后循环终止。

<a id="b28"></a>

如果定义 count(RED) = 0 和 count(BLACK) = 1，则从根到 <em>α</em> 的黑色结点数在变换前后均为 2 + count(<em>c</em>)。在这种情况下，变换后新的结点 <em>x</em> 的 <em>color</em> 属性为 <em>c</em>，但该结点实际上是红黑色（若 <em>c</em> = RED）或双重黑色（若 <em>c</em> = BLACK）。其余情况可以用类似的方法验证（见[练习 13.4-6](clrs-13-4.md#b46)）。

<a id="b29"></a>

### 情形 1 x 的兄弟结点 w 为红色

<a id="b30"></a>

若结点 <em>x</em> 的兄弟结点 <em>w</em> 为红色，就属于情况 1（第 5～8 行和[图 13.7](clrs-13-4.md#b26)(a)）。由于 <em>w</em> 是红色的，它的两个孩子必为黑色。这种情况下，先交换 <em>w</em> 与 <em>x</em>.<em>p</em> 的颜色，再对 <em>x</em>.<em>p</em> 做一次左旋，不会破坏任何红黑性质。<em>x</em> 的新兄弟是旋转前 <em>w</em> 的孩子之一，因而为黑色，于是情况 1 就转化为情况 2、3 或 4 之一。

<a id="b31"></a>

当结点 <em>w</em> 为黑色时，就属于情况 2、3 或 4 中的一种，具体由 <em>w</em> 的两个孩子的颜色来区分。

<a id="b32"></a>

### 情形 2 x 的兄弟结点 w 为黑色，且 w 的两个孩子均为黑色

<a id="b33"></a>

在情形 2（第 10～11 行和[图 13.7](clrs-13-4.md#b26)(b)）中，<em>w</em> 的两个子结点都是黑色的。由于 <em>w</em> 也是黑色的，在这种情形下，从 <em>x</em> 和 <em>w</em> 上各去掉一重黑色，使 <em>x</em> 只剩一重黑色，<em>w</em> 变成红色。为了补偿 <em>x</em> 和 <em>w</em> 各失去的一重黑色，可以让 <em>x</em> 的父结点 <em>x</em>.<em>p</em> 多承担一重黑色。第 11 行将 <em>x</em> 上移一层来实现这一点，使 <strong>while</strong> 循环以 <em>x</em>.<em>p</em> 为新的结点 <em>x</em> 继续执行。如果是从情形 1 进入情形 2 的，由于原来的 <em>x</em>.<em>p</em> 为红色，新结点 <em>x</em> 就是红黑色的。因此，新结点 <em>x</em> 的 <em>color</em> 属性的值 <em>c</em> 为 RED，循环在检查循环条件时终止。随后，第 44 行将新结点 <em>x</em> 着为（单重）黑色。

<a id="b34"></a>

### 情形 3 x 的兄弟结点 w 为黑色，w 的左孩子为红色，右孩子为黑色

<a id="b35"></a>

当 <em>w</em> 为黑色、其左子结点为红色而右子结点为黑色时，就出现了情形 3（第 14～17 行和[图 13.7](clrs-13-4.md#b26)(c)）。这种情形先交换 <em>w</em> 与其左子结点 <em>w</em>.<em>left</em> 的颜色，再对 <em>w</em> 做一次右旋，不会破坏任何红黑性质。此时，<em>x</em> 的新兄弟结点 <em>w</em> 为黑色，其右子结点为红色，因此情形 3 接着就转入情形 4。

<a id="b36"></a>

### 情形 4 x 的兄弟结点 w 为黑色，且 w 的右孩子为红色

<a id="b37"></a>

当结点 <em>x</em> 的兄弟结点 <em>w</em> 为黑色且 <em>w</em> 的右子结点为红色时，就出现了情形 4（第 18～22 行和[图 13.7](clrs-13-4.md#b26)(d)）。改变一些结点的颜色并对 <em>x</em>.<em>p</em> 做一次左旋，就可以消去 <em>x</em> 上额外的一重黑色，使它成为单重黑色，同时不破坏任何红黑性质。第 22 行将 <em>x</em> 设为根结点，<strong>while</strong> 循环在下一次检查循环条件时终止。

<a id="b38"></a>

### 分析

<a id="b39"></a>

RB-DELETE 的运行时间是多少？由于含 <em>n</em> 个结点的红黑树的高度为 <em>O</em>(lg <em>n</em>)，除去调用 RB-DELETE-FIXUP 的时间，该过程共需 <em>O</em>(lg <em>n</em>) 时间。在 RB-DELETE-FIXUP 中，情形 1、3 和 4 都会在改变常数次颜色和至多执行三次旋转后终止。只有情形 2 可能使 <strong>while</strong> 循环重复执行，这时指针 <em>x</em> 沿树向上移动至多 <em>O</em>(lg <em>n</em>) 次，且不执行旋转。因此，过程 RB-DELETE-FIXUP 需要 <em>O</em>(lg <em>n</em>) 时间，至多执行三次旋转，从而 RB-DELETE 的总运行时间也是 <em>O</em>(lg <em>n</em>)。

<a id="b40"></a>

### 练习

<a id="b41"></a>

<strong>13.4-1</strong> 证明如果 RB-DELETE 中的结点 <em>y</em> 是红色的，则所有结点的黑高都不变。

[答案](clrs-sup-3-s-13-4-1.md#b0) · [手册](clrs-sup-2-s-13-4-1.md#b0)

<a id="b42"></a>

<strong>13.4-2</strong> 说明 RB-DELETE-FIXUP 执行完毕后，树的根结点一定是黑色的。

[答案](clrs-sup-3-s-13-4-2.md#b0) · [手册](clrs-sup-2-s-13-4-2.md#b0)

<a id="b43"></a>

<strong>13.4-3</strong> 说明如果在 RB-DELETE 中，<em>x</em> 和 <em>x</em>.<em>p</em> 都是红色的，则调用 RB-DELETE-FIXUP(<em>T</em>, <em>x</em>) 就能恢复性质 4。

[答案](clrs-sup-3-s-13-4-3.md#b0) · [手册](clrs-sup-2-s-13-4-3.md#b0)

<a id="b44"></a>

<strong>13.4-4</strong> 在第 346 页的[练习 13.3-2](clrs-13-3.md#b50) 中，你已经求出了向一棵初始为空的树中依次插入键 41、38、31、12、19、8 后得到的红黑树。现在，请画出按 8、12、19、31、38、41 的顺序逐个删除这些键后分别得到的红黑树。

<a id="b45"></a>

<strong>13.4-5</strong> RB-DELETE-FIXUP 的代码中哪些行可能检查或修改哨兵 <em>T</em>.nil？

[答案](clrs-sup-3-s-13-4-5.md#b0) · [手册](clrs-sup-2-s-13-4-5.md#b0)

<a id="b46"></a>

<strong>13.4-6</strong> 对于[图 13.7](clrs-13-4.md#b26) 中的每种情形，分别给出从图示子树的根到各棵子树 <em>α</em>, <em>β</em>，…，<em>ζ</em> 的根的路径上的黑色结点数，并验证变换后各路径上的黑色结点数都保持不变。当某个结点的 <em>color</em> 属性为 <em>c</em> 或 <em>c</em>′ 时，计数时用符号 count(<em>c</em>) 或 count(<em>c</em>′) 表示该结点贡献的黑色结点数。

<a id="b47"></a>

<strong>13.4-7</strong> Skelton 和 Baron 两位教授担心，在 RB-DELETE-FIXUP 的情形 1 开始时，结点 <em>x</em>.<em>p</em> 可能并非黑色。如果 <em>x</em>.<em>p</em> 不是黑色的，那么第 5～6 行就是错的。证明在情形 1 开始时 <em>x</em>.<em>p</em> 必定是黑色的，两位教授大可不必担心。

[答案](clrs-sup-3-s-13-4-7.md#b0) · [手册](clrs-sup-2-s-13-4-7.md#b0)

<a id="b48"></a>

<strong>13.4-8</strong> 用 RB-INSERT 将结点 <em>x</em> 插入一棵红黑树，随即用 RB-DELETE 将它删除。得到的红黑树总是与初始红黑树相同吗？请说明理由。

[答案](clrs-sup-3-s-13-4-8.md#b0) · [手册](clrs-sup-2-s-13-4-8.md#b0)

<a id="b49"></a>

★ 13.4-9 考虑操作 RB-ENUMERATE(<em>T</em>, <em>r</em>, <em>a</em>, <em>b</em>)。在含 <em>n</em> 个结点的红黑树 <em>T</em> 中，该操作输出以结点 <em>r</em> 为根的子树中满足 <em>a</em> ≤ <em>k</em> ≤ <em>b</em> 的所有键 <em>k</em>。说明如何在 Θ(<em>m</em> + lg <em>n</em>) 时间内实现 RB-ENUMERATE，其中 <em>m</em> 是输出的键数。假设 <em>T</em> 中的键互不相同，且值 <em>a</em> 和 <em>b</em> 都作为键出现在 <em>T</em> 中。如果 <em>a</em> 和 <em>b</em> 可能不在 <em>T</em> 中，你的解法要做哪些修改？

[答案](clrs-sup-3-s-13-4-9.md#b0) · [手册](clrs-sup-2-s-13-4-9.md#b0)
