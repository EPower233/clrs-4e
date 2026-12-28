# 13.3 插入

原版第 451–461 页 · [English](../en/clrs-13-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 13.3 插入 · 第 192 页

<a id="b0"></a>

为了在 <em>O</em>(lg <em>n</em>) 时间内向含有 <em>n</em> 个内部结点的红黑树插入一个结点并保持红黑性质，需要对过程 [TREE-INSERT](clrs-12-3.md#b3) 稍作修改。过程 RB-INSERT 首先把树 <em>T</em> 当作普通二叉搜索树，将结点 <em>z</em> 插入其中，然后将 <em>z</em> 着为红色。（[练习 13.3-1](clrs-13-3.md#b49) 要求你解释为什么要将结点 <em>z</em> 着为红色而非黑色。）为了保证红黑性质得以保持，辅助过程 [RB-INSERT-FIXUP](clrs-13-3.md#b3) 会对结点重新着色并执行旋转。调用 RB-INSERT(<em>T</em>, <em>z</em>) 将结点 <em>z</em> 插入红黑树 <em>T</em>，假设该结点的 <em>key</em> 已经填好。

<a id="b1"></a>

```
RB-INSERT(T, z)
 1  x = T.root   // 正在与 z 比较的结点
 2  y = T.nil   // y 将成为 z 的父结点
 3  while x ≠ T.nil   // 沿树向下走，直到遇到哨兵
 4      y = x
 5      if z.key < x.key
 6          x = x.left
 7      else x = x.right
 8  z.p = y   // 找到位置，将 z 插入，父结点为 y
 9  if y == T.nil
10      T.root = z   // 树 T 原来为空
11  elseif z.key < y.key
12      y.left = z
13  else y.right = z
14  z.left = T.nil   // z 的两个孩子都是哨兵
15  z.right = T.nil
16  z.color = RED   // 新结点起初为红色
17  RB-INSERT-FIXUP(T, z)   // 修复所有违反红黑性质的地方
```

<a id="b2"></a>

过程 TREE-INSERT 和 RB-INSERT 有四处不同。第一，TREE-INSERT 中出现的所有 NIL 都换成了 <em>T</em>.nil。第二，为了保持正确的树结构，RB-INSERT 的第 14–15 行将 <em>z</em>.<em>left</em> 和 <em>z</em>.<em>right</em> 设为 <em>T</em>.nil。（TREE-INSERT 假设 <em>z</em> 的孩子已经是 NIL。）第三，第 16 行将 <em>z</em> 着为红色。第四，由于将 <em>z</em> 着为红色可能导致违反某条红黑性质，RB-INSERT 的第 17 行调用 RB-INSERT-FIXUP(<em>T</em>, <em>z</em>) 来恢复红黑性质。

<a id="b3"></a>

```
RB-INSERT-FIXUP(T, z)
 1  while z.p.color == RED
 2      if z.p == z.p.p.left   // z 的双亲是左孩子吗？
 3          y = z.p.p.right   // y 是 z 的叔结点
 4          if y.color == RED   // z 的双亲和叔结点都为红色吗？
 5              z.p.color = BLACK    // case 1 (5–8)
 6              y.color = BLACK
 7              z.p.p.color = RED
 8              z = z.p.p
 9          else
10              if z == z.p.right
11                  z = z.p    // case 2 (11–12)
12                  LEFT-ROTATE(T, z)
13              z.p.color = BLACK    // case 3 (13–15)
14              z.p.p.color = RED
15              RIGHT-ROTATE(T, z.p.p)
16      else   // 与第 3～15 行相同，但将“右”和“左”互换
17          y = z.p.p.left
18          if y.color == RED
19              z.p.color = BLACK
20              y.color = BLACK
21              z.p.p.color = RED
22              z = z.p.p
23          else
24              if z == z.p.left
25                  z = z.p
26                  RIGHT-ROTATE(T, z)
27              z.p.color = BLACK
28              z.p.p.color = RED
29              LEFT-ROTATE(T, z.p.p)
30  T.root.color = BLACK
```

<a id="b4"></a>

为了理解 RB-INSERT-FIXUP 的工作原理，我们分三大步来考察代码。首先，确定在 RB-INSERT 中插入结点 <em>z</em> 并将其着为红色时，可能违反哪些红黑性质。其次，考察第 1–29 行 <strong>while</strong> 循环的总体目标。最后，逐一探讨 <strong>while</strong> 循环体内的三种情形，看看它们如何实现这一目标（情形 2 执行完后会接着执行情形 3，所以这两种情形并不互斥）。

<a id="b5"></a>

在描述红黑树的结构时，我们常常需要提到某个结点的父结点的兄弟结点。我们将这样的结点称为叔结点。[<sup>1</sup>](clrs-13-notes.md#b6) [图 13.4](clrs-13-3.md#b13) 展示了 RB-INSERT-FIXUP 在一棵示例红黑树上的执行过程，其中各种情形部分取决于某个结点、其父结点和其叔结点的颜色。

<a id="b6"></a>

调用 RB-INSERT-FIXUP 时，可能违反哪些红黑性质？性质 1（每个结点或为红色或为黑色）当然仍然成立，性质 3（每个叶结点都是黑色）也仍然成立，因为新插入的红色结点的两个孩子都是哨兵 <em>T</em>.nil。性质 5 要求从给定结点出发到各后代叶结点的每条简单路径上黑色结点数都相同，这一性质也得到满足，因为结点 <em>z</em> 取代了（黑色的）哨兵，而结点 <em>z</em> 是红色的，且两个孩子都是哨兵。因此，可能违反的只有要求根为黑色的性质 2，以及规定红色结点不能有红色孩子的性质 4。这两种可能的违反都源于将 <em>z</em> 着为红色。如果 <em>z</em> 是根，就违反性质 2。如果 <em>z</em> 的父结点是红色的，就违反性质 4。[图 13.4](clrs-13-3.md#b13)(a) 展示了插入结点 <em>z</em> 后违反性质 4 的情形。

<a id="b7"></a>

第 1–29 行的 <strong>while</strong> 循环有两种对称的情况。第 3–15 行处理结点 <em>z</em> 的父结点 <em>z</em>.<em>p</em> 是 <em>z</em> 的祖父结点 <em>z</em>.<em>p</em>.<em>p</em> 的左孩子的情况，而第 17–29 行适用于 <em>z</em> 的父结点是右孩子的情况。由于第 17–29 行与第 3–15 行对称，证明时我们只关注第 3–15 行。

<a id="b8"></a>

我们将证明，在每次迭代开始时，<strong>while</strong> 循环都保持以下由三部分组成的不变式。

<a id="b9"></a>

a. 结点 <em>z</em> 是红色的。

<a id="b10"></a>

b. 如果 <em>z</em>.<em>p</em> 是根，那么 <em>z</em>.<em>p</em> 是黑色的。

<a id="b11"></a>

c. 如果树违反了红黑性质，那么它至多违反其中一条，且违反的是性质 2 或性质 4，不会同时违反两者。如果树违反性质 2，那是因为 <em>z</em> 是根且为红色。如果树违反性质 4，那是因为 <em>z</em> 和 <em>z</em>.<em>p</em> 都是红色的。

<a id="b12"></a>

对于证明 RB-INSERT-FIXUP 能恢复红黑性质，涉及违反红黑性质的部分 (c) 比部分 (a) 和 (b) 更为关键。后两部分将帮助我们理解代码中的各种情况。由于我们将重点考察结点 <em>z</em> 及其在树中附近的结点，因而从部分 (a) 得知 <em>z</em> 是红色的会很有帮助。部分 (b) 将帮助我们证明，当第 2、3、7、8、14 和 15 行引用 <em>z</em> 的祖父结点 <em>z</em>.<em>p</em>.<em>p</em> 时，该结点确实存在（请记住，我们只重点考察第 3–15 行）。

<a id="b13"></a>

![Figure 13.4 The operation of RB-INSERT-FIXUP. (a) A node z after insertion. Because bot…](../../assets/credC1/fig-13-4-zh.svg)

<a id="b14"></a>

<strong>[图 13.4](clrs-13-3.md#b13)</strong> RB-INSERT-FIXUP 的执行过程。(a) 刚插入结点 <em>z</em> 后的情形。由于 <em>z</em> 和它的父结点 <em>z</em>.<em>p</em> 都是红色的，因而违反性质 4。由于 <em>z</em> 的叔结点 <em>y</em> 是红色的，适用代码中的情形 1。结点 <em>z</em> 的祖父结点 <em>z</em>.<em>p</em>.<em>p</em> 必为黑色，它的黑色向下传递一层，传给 <em>z</em> 的父结点和叔结点。将指针 <em>z</em> 沿树向上移动两层后，得到 (b) 中的树。此时 <em>z</em> 和它的父结点又都是红色的，但这一次 <em>z</em> 的叔结点 <em>y</em> 是黑色的。由于 <em>z</em> 是 <em>z</em>.<em>p</em> 的右孩子，适用情形 2。执行一次左旋，得到 (c) 中的树。现在 <em>z</em> 是其父结点的左孩子，适用情形 3。重新着色并执行右旋后，得到 (d) 中的树，这是一棵合法的红黑树。

<a id="b15"></a>

回顾一下，使用循环不变式时，需要证明首次进入循环迭代时不变式成立，每次迭代都保持该不变式，循环会终止，并且循环终止时能从循环不变式得出有用的性质。我们将看到，循环的每次迭代有两种可能的结果：要么指针 <em>z</em> 沿树向上移动，要么执行若干次旋转后循环终止。

<a id="b16"></a>

<strong>初始化：</strong> 调用 RB-INSERT 前，红黑树没有违反任何性质。RB-INSERT 添加一个红结点 <em>z</em>，然后调用 RB-INSERT-FIXUP。下面证明，调用 RB-INSERT-FIXUP 时，循环不变式的各部分都成立。

<a id="b17"></a>

a. 调用 RB-INSERT-FIXUP 时，<em>z</em> 就是刚添加的红结点。

<a id="b18"></a>

b. 若 <em>z</em>.<em>p</em> 是根，则 <em>z</em>.<em>p</em> 最初为黑色，且在调用 RB-INSERT-FIXUP 之前其颜色未变。

<a id="b19"></a>

c. 我们已经看到，调用 RB-INSERTFIXUP 时，性质 1、3 和 5 均成立。

<a id="b20"></a>

若树违反性质 2（根必须是黑色的），则红色的根一定是新添加的结点 <em>z</em>，它是树中唯一的内部结点。因为 <em>z</em> 的双亲和两个孩子都是黑色的哨兵，故树不会同时违反性质 4（红结点的两个孩子都是黑色的）。因此，整棵树中违反红黑性质的地方只有这一处，即违反了性质 2。

<a id="b21"></a>

若树违反性质 4，则由于结点 <em>z</em> 的孩子都是黑色的哨兵，且在添加 <em>z</em> 之前树未违反任何性质，因此违反性质 4 一定是因为 <em>z</em> 和 <em>z</em>.<em>p</em> 都为红色。此外，树不违反其他任何红黑性质。

<a id="b22"></a>

<strong>保持：</strong> <strong>while</strong> 循环中有 6 种情况，但我们只考察第 3～15 行处理的 3 种情况，此时结点 <em>z</em> 的双亲 <em>z</em>.<em>p</em> 是 <em>z</em> 的祖父结点 <em>z</em>.<em>p</em>.<em>p</em> 的左孩子。对第 17～29 行的证明是对称的。结点 <em>z</em>.<em>p</em>.<em>p</em> 必然存在，原因如下。由循环不变式的 (b) 部分可知，若 <em>z</em>.<em>p</em> 是根，则 <em>z</em>.<em>p</em> 为黑色。由于 RB-INSERT-FIXUP 仅在 <em>z</em>.<em>p</em> 为红色时才进入一次循环迭代，因此 <em>z</em>.<em>p</em> 不可能是根。故 <em>z</em>.<em>p</em>.<em>p</em> 必然存在。

<a id="b23"></a>

情况 1 与情况 2 和 3 的区别在于 <em>z</em> 的叔结点 <em>y</em> 的颜色。第 3 行使 <em>y</em> 指向 <em>z</em> 的叔结点 <em>z</em>.<em>p</em>.<em>p</em>.<em>right</em>，第 4 行测试 <em>y</em> 的颜色。若 <em>y</em> 为红色，则执行情况 1 的代码。否则，转入情况 2 和 3 的处理。在全部 3 种情况下，<em>z</em> 的祖父结点 <em>z</em>.<em>p</em>.<em>p</em> 都是黑色的，因为其双亲 <em>z</em>.<em>p</em> 为红色，而只有 <em>z</em> 与 <em>z</em>.<em>p</em> 之间违反了性质 4。

<a id="b24"></a>

![Figure 13.5 Case 1 of the procedure RB-INSERT-FIXUP. Both z and its parent z.p are red,](../../assets/clrs/i7439.jpg)

<a id="b25"></a>

<strong>[图 13.5](clrs-13-3.md#b24)</strong> 过程 RB-INSERT-FIXUP 的情况 1。<em>z</em> 和它的双亲 <em>z</em>.<em>p</em> 都为红色，违反了性质 4。在情况 1, <em>z</em> 的叔结点 <em>y</em> 为红色。无论（a）<em>z</em> 是右孩子还是（b）<em>z</em> 是左孩子，采取的操作都相同。子树 <em>α</em>, <em>β</em>, <em>γ</em>, <em>δ</em> 和 <em>ϵ</em> 的根都是黑色的（可能是哨兵），且各子树的黑高相同。情况 1 的代码将 <em>z</em> 的祖父结点的黑色下移到 <em>z</em> 的双亲和叔结点，从而保持性质 5，即从一个结点向下到达叶结点的所有简单路径上，黑结点的个数都相同。<strong>while</strong> 循环以结点 <em>z</em> 的祖父结点 <em>z</em>.<em>p</em>.<em>p</em> 为新的 <em>z</em> 继续执行。若情况 1 的操作造成了新的违反性质 4 的情形，则只能发生在新的红结点 <em>z</em> 和它的双亲之间，且此时双亲也必为红色。

<a id="b26"></a>

![Figure 13.6 Cases 2 and 3 of the procedure RB-INSERT-FIXUP. As in case 1, property 4 is](../../assets/clrs/i7443.jpg)

<a id="b27"></a>

<strong>[图 13.6](clrs-13-3.md#b26)</strong> 过程 RB-INSERT-FIXUP 的情况 2 和 3。与情况 1 一样，情况 2 和 3 中都是因为 <em>z</em> 和它的双亲 <em>z</em>.<em>p</em> 同为红色而违反性质 4。子树 <em>α</em>, <em>β</em>, <em>γ</em> 和 <em>δ</em> 的根都是黑色的（对 <em>α</em>, <em>β</em> 和 <em>γ</em>，这由性质 4 得出；对 <em>δ</em>，这是因为否则就应按情况 1 处理），且各子树的黑高相同。情况 2 通过一次左旋转化为情况 3，这次旋转保持了性质 5，即从一个结点向下到达叶结点的所有简单路径上，黑结点的个数都相同。情况 3 执行若干次变色和一次右旋，也保持了性质 5。随后 <strong>while</strong> 循环终止，因为此时性质 4 已满足，即不再有两个连续的红结点。

<a id="b28"></a>

> 情况 1　z 的叔结点 y 为红色　[图 13.5](clrs-13-3.md#b24) 展示了情况 1（第 5～8 行），此时 <em>z</em>.<em>p</em> 和 <em>y</em> 都为红色。由于 <em>z</em> 的祖父结点 <em>z</em>.<em>p</em>.<em>p</em> 是黑色的，可以将它的黑色向下转移一层，同时转移给 <em>z</em>.<em>p</em> 和 <em>y</em>，从而解决 <em>z</em> 和 <em>z</em>.<em>p</em> 同为红色的问题。黑色向下转移一层后，<em>z</em> 的祖父结点变为红色，从而保持了性质 5。<strong>while</strong> 循环以 <em>z</em>.<em>p</em>.<em>p</em> 为新的结点 <em>z</em> 继续执行，这样指针 <em>z</em> 就沿树向上移动了两层。现在证明，情况 1 使循环不变式在下一次迭代开始时仍然成立。我们用 <em>z</em> 表示本次迭代中的结点 <em>z</em>，用 <em>z</em>′ = <em>z</em>.<em>p</em>.<em>p</em> 表示下一次迭代在第 1 行进行测试时称作 <em>z</em> 的结点。a. 由于本次迭代将 <em>z</em>.<em>p</em>.<em>p</em> 染成红色，结点 <em>z</em>′ 在

<a id="b29"></a>

下一次迭代开始时仍为红色。

<a id="b30"></a>

> b. 结点 <em>z</em>′.<em>p</em> 就是本次迭代中的 <em>z</em>.<em>p</em>.<em>p</em>.<em>p</em>，而这个

<a id="b31"></a>

结点的颜色没有改变。如果该结点是根，那么它在本次迭代前是黑色的，在下一次迭代开始时仍为黑色。

<a id="b32"></a>

> c. 我们已经论证了情况 1 保持性质 5，而且

<a id="b33"></a>

它不会导致违反性质 1 或 3。

<a id="b34"></a>

如果下一次迭代开始时结点 <em>z</em>′ 是根，那么情况 1 已在本次迭代中修复了唯一一处违反性质 4 的问题。由于 <em>z</em>′ 为红色且是根，性质 2 就成了唯一被违反的性质，而这正是由 <em>z</em>′ 引起的。

<a id="b35"></a>

如果下一次迭代开始时结点 <em>z</em>′ 不是根，那么情况 1 没有导致违反性质 2。情况 1 修复了本次迭代开始时唯一一处违反性质 4 的问题，接着把 <em>z</em>′ 染成红色，而让 <em>z</em>′.<em>p</em> 保持不变。如果 <em>z</em>′.<em>p</em> 原来是黑色的，就没有违反性质 4 的地方。如果 <em>z</em>′.<em>p</em> 原来是红色的，那么把 <em>z</em>′ 染成红色就会造成一处违反性质 4 的问题，发生在 <em>z</em>′ 和 <em>z</em>′.<em>p</em> 之间。

<a id="b36"></a>

> 情况 2　z 的叔结点 y 为黑色，且 z 是右孩子　情况 3　z 的叔结点 y 为黑色，且 z 是左孩子　在情况 2 和 3 中，<em>z</em> 的叔结点 <em>y</em> 均为黑色。这两种情况都假设 <em>z</em> 的双亲 <em>z</em>.<em>p</em> 为红色且是左孩子，区别在于 <em>z</em> 是 <em>z</em>.<em>p</em> 的右孩子还是左孩子。第 11～12 行处理情况 2，[图 13.6](clrs-13-3.md#b26) 将它和情况 3 一并画出。在情况 2 中，结点 <em>z</em> 是其双亲的右孩子。一次左旋立即将其转化为情况 3（第 13～15 行），此时结点 <em>z</em> 是左孩子。由于 <em>z</em> 和 <em>z</em>.<em>p</em> 都是红色的，这次旋转既不影响各结点的黑高，也不影响性质 5。无论直接进入情况 3 还是先经过情况 2, <em>z</em> 的叔结点 <em>y</em> 都是黑色的，否则之前就会执行情况 1 的代码。此外，结点 <em>z</em>.<em>p</em>.<em>p</em> 必然存在，因为前面已经论证，执行第 2 和第 3 行时该结点存在，而第 11 行将 <em>z</em> 上移一层、第 12 行又将其下移一层之后，<em>z</em>.<em>p</em>.<em>p</em> 仍是原来那个结点。情况 3 执行若干次变色和一次右旋，这些操作保持了性质 5。至此，不再有两个连续的红结点。由于 <em>z</em>.<em>p</em> 现为黑色，<strong>while</strong> 循环将在下次执行第 1 行的测试时终止。 现在证明情况 2 和 3 保持循环不变式。（如上所述，下次执行第 1 行的测试时，<em>z</em>.<em>p</em> 将为黑色，循环体不会再次执行。）a. 情况 2 使 <em>z</em> 指向红色的 <em>z</em>.<em>p</em>。

<a id="b37"></a>

在情况 2 和 3 中，此后既不会再改变 <em>z</em>，也不会再改变它的颜色。

<a id="b38"></a>

> b. 情况 3 把 <em>z</em>.<em>p</em> 染成黑色，因此 <em>z</em>.<em>p</em> 的颜色符合对根结点的要求。

<a id="b39"></a>

也就是说，若该结点在下一次迭代开始时是根，那么根就是黑色的。

<a id="b40"></a>

> c. 与情况 1 一样，性质 1、3 和 5 在情况 2

<a id="b41"></a>

和 3 中也都得以保持。

<a id="b42"></a>

由于在情况 2 和 3 中结点 <em>z</em> 不是根，因此没有违反性质 2 的问题。情况 2 和 3 也不会导致违反性质 2，因为唯一被染成红色的结点通过情况 3 的旋转成了某个黑结点的孩子。

<a id="b43"></a>

情况 2 和 3 修复了唯一一处违反性质 4 的问题，也没有引入新的问题。

<a id="b44"></a>

<strong>终止：</strong> 要说明循环必然终止，注意到若只出现情况 1，结点指针 <em>z</em> 在每次迭代中都会向根移动，因此最终 <em>z</em>.<em>p</em> 会是黑色的。（若 <em>z</em> 是根，则 <em>z</em>.<em>p</em> 为黑色哨兵 <em>T</em>.nil。）若出现情况 2 或 3，前面已说明循环会终止。由于循环因 <em>z</em>.<em>p</em> 为黑色而终止，因此循环终止时树不违反性质 4。由循环不变式可知，唯一可能不成立的是性质 2。第 30 行将根染成黑色，恢复这一性质，从而在 RB-INSERT-FIXUP 终止时，所有红黑性质都成立。

<a id="b45"></a>

由此，我们证明了 RB-INSERT-FIXUP 能正确恢复红黑性质。

<a id="b46"></a>

### 分析

<a id="b47"></a>

RB-INSERT 的运行时间是多少？由于含 <em>n</em> 个结点的红黑树的高度为 <em>O</em>(lg <em>n</em>)，RB-INSERT 的第 1～16 行耗时 <em>O</em>(lg <em>n</em>)。在 RB-INSERTFIXUP 中，只有出现情况 1，<strong>while</strong> 循环才会重复执行，而此时指针 <em>z</em> 沿树向上移动两层。因此，<strong>while</strong> 循环总共至多执行 <em>O</em>(lg <em>n</em>) 次。故 RB-INSERT 总共需要 <em>O</em>(lg <em>n</em>) 时间。此外，它执行的旋转绝不会超过两次，因为一旦执行了情况 2 或 3 的代码，<strong>while</strong> 循环就会终止。

<a id="b48"></a>

### 练习

<a id="b49"></a>

<strong>13.3-1</strong> RB-INSERT 的第 16 行将新插入结点 <em>z</em> 的颜色设为红色。若改将 <em>z</em> 设为黑色，就不会违反红黑树的性质 4。为什么不把 <em>z</em> 设为黑色呢？

[答案](clrs-sup-3-s-13-3-1.md#b0) · [手册](clrs-sup-2-s-13-3-1.md#b0)

<a id="b50"></a>

<strong>13.3-2</strong> 向一棵初始为空的红黑树依次插入键 41、38、31、12、19、8，画出每次插入后得到的红黑树。

<a id="b51"></a>

<strong>13.3-3</strong> 假设[图 13.5](clrs-13-3.md#b24) 和[图 13.6](clrs-13-3.md#b26) 中各子树 <em>α</em>, <em>β</em>, <em>γ</em>, <em>δ</em>, <em>ϵ</em> 的黑高都是 <em>k</em>。在每幅图中给每个结点标上黑高，以验证图示的变换保持了性质 5。

[答案](clrs-sup-3-s-13-3-3.md#b0) · [手册](clrs-sup-2-s-13-3-3.md#b0)

<a id="b52"></a>

<strong>13.3-4</strong> Teach 教授担心 RB-INSERT-FIXUP 可能将 <em>T</em>.nil.<em>color</em> 设为 RED，这样一来，当 <em>z</em> 为根时，第 1 行的测试就不会使循环终止。论证 RB-INSERT-FIXUP 绝不会将 <em>T</em>.nil.<em>color</em> 设为 RED，从而说明教授的担心是多余的。

[答案](clrs-sup-3-s-13-3-4.md#b0) · [手册](clrs-sup-2-s-13-3-4.md#b0)

<a id="b53"></a>

<strong>13.3-5</strong> 考虑用 RB-INSERT 插入 <em>n</em> 个结点所构成的红黑树。论证若 <em>n</em> &gt; 1，则树中至少有一个红结点。

[答案](clrs-sup-3-s-13-3-5.md#b0) · [手册](clrs-sup-2-s-13-3-5.md#b0)

<a id="b54"></a>

<strong>13.3-6</strong> 若红黑树的表示中没有为双亲指针分配存储空间，试提出一种高效实现 RB-INSERT 的方法。
