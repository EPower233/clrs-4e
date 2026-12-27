# 删除

原版第 145–150 页 · [English](../en/clrs-sup-1-l-13-5.md) · [目录](../目录.md)

<a id="b0"></a>

> \[第 3 版修改了二叉搜索树的删除操作，因此红黑树的删除操作也随之改变。与二叉搜索树的删除操作一样，从红黑树中删除的结点 z 始终是传给删除过程的那个结点 z。\]

<a id="b1"></a>

该算法以二叉搜索树的 `TREE-DELETE` 过程为基础。

<a id="b2"></a>

```
RB-DELETE(T, z)
  y = z
  y-original-color = y.color
  if z.left == T.nil
    x = z.right
    RB-TRANSPLANT(T, z, z.right)  // 用 z 的右孩子替换 z
  elseif z.right == T.nil
    x = z.left
    RB-TRANSPLANT(T, z, z.left)  // 用 z 的左孩子替换 z
  else y = TREE-MINIMUM(z.right)  // y 是 z 的后继
    y-original-color = y.color
    x = y.right
    if y ≠ z.right  // y 在树中的位置是否更靠下？
      RB-TRANSPLANT(T, y, y.right)  // 用 y 的右孩子替换 y
      y.right = z.right  // z 的右孩子成为
      y.right.p = y  //  y 的右孩子
    else x.p = y  // 以防 x 是 T.nil
    RB-TRANSPLANT(T, z, y)  // 用 z 的后继 y 替换 z
    y.left = z.left  // 并将 z 的左孩子交给 y，
    y.left.p = y  //  它原来没有左孩子
    y.color = z.color
  if y-original-color == BLACK  // 若有违反红黑性质的地方，
    RB-DELETE-FIXUP(T, x)  //  则予以修复
```

<a id="b3"></a>

`RB-DELETE` 调用 `TRANSPLANT` 的一个专用版本。原过程用于二叉搜索树的删除操作，这个版本则专为红黑树定制。

<a id="b4"></a>

```
RB-TRANSPLANT(T, u, v)
  if u.p == T.nil
    T.root = v
  elseif u == u.p.left
    u.p.left = v
  else u.p.right = v
  v.p = u.p
```

<a id="b5"></a>

`RB-TRANSPLANT` 与 `TRANSPLANT` 有以下差别。

<a id="b6"></a>

- `RB-TRANSPLANT` 引用的是哨兵 T.nil，代替了 `NIL`。

<a id="b7"></a>

- 即使 v 指向哨兵，也要给 v.p 赋值。事实上，我们正是利用了在 v 指向哨兵时仍能给 v.p 赋值这一点。

<a id="b8"></a>

`RB-DELETE` 的行数几乎是 `TREE-DELETE` 的两倍，但在 `RB-DELETE` 中可以找到 `TREE-DELETE` 的每一行（其中 `NIL` 替换为 T.nil，对 `TRANSPLANT` 的调用替换为对 `RB-TRANSPLANT` 的调用）。

<a id="b9"></a>

`RB-DELETE` 与 `TREE-DELETE` 有以下差别。

<a id="b10"></a>

- y 可能是从树中移除的结点 z（当 z 的孩子少于 2 个时），也可能是要在树内移动的 z 的后继（当 z 有 2 个孩子时）。

<a id="b11"></a>

- 需要把 y 原来的颜色保存在 <em>y</em>-original-color 中，留到最后检查。因为如果原来是黑色的，移除或移动 y 就可能违反红黑性质。

<a id="b12"></a>

- x 是移到 y 原来位置上的结点。它是 y 唯一的孩子，如果 y 没有孩子，它就是 T.nil。

<a id="b13"></a>

- 把 x.p 设为指向 y 原来所在位置的父结点，即使 x = T.nil 也如此。x.p 的设置方式有以下几种。

<a id="b14"></a>

- 如果 z 只有右孩子，那么 x 就是这个右孩子。第一次调用 RB-`TRANSPLANT` 时，把 x.p 设为 z 的父结点。

<a id="b15"></a>

- 如果 z 只有左孩子，那么 x 就是这个左孩子。第二次调用 `RB-TRANSPLANT` 时，把 x.p 设为 z 的父结点。

<a id="b16"></a>

- 如果 z 有 2 个孩子，且 y 是 z 的右孩子，那么 y 上移到 z 的位置，而 x 仍是 y 的孩子。“<strong>else</strong> x.p = y”这一行看似多余，因为 x 已经是 y 的孩子。但当 x 是 T.nil 时，这一行必不可少。

<a id="b17"></a>

- 最后，如果 z 有 2 个孩子，且 y 不是 z 的右孩子，那么 y 将移到树中 z 的位置，x 将移到 y 的位置。第三次调用 `RB-TRANSPLANT` 时，把 x.p 设为 y 原来的父结点。

<a id="b18"></a>

- 如果 y 原来是红色的，就不会违反任何红黑性质，理由如下。

<a id="b19"></a>

- 所有结点的黑高都不变。

<a id="b20"></a>

- 不会使两个红结点相邻，理由如下。

<a id="b21"></a>

- 如果 z 至多有一个孩子，那么 y 和 z 是同一结点，移除的就是这个结点。它的孩子会取代它。由于该结点为红色，它的父结点和孩子都不可能是红色的，因此把孩子移到 z 的位置不会导致两个红结点相邻。

<a id="b22"></a>

- 如果 z 有 2 个孩子，那么 y 取代树中 z 的位置，且 y 也取了 z 的颜色。因此，这个改动不会导致两个红结点相邻。如果 y 不是 z 的右孩子，则 y 原来的孩子 x 取代树中 y 的位置。由于 y 为红色，x 必为黑色，所以这个改动也不会导致两个红结点相邻。

<a id="b23"></a>

- 根为黑色，所以 y 不可能是根。根仍为黑色。

<a id="b24"></a>

- 如果 y 原来是黑色的，树结构的改变就可能违反红黑性质。最后调用 `RB-DELETE-FIXUP` 可以修复这些问题。

<a id="b25"></a>

如果 y 原来是黑色的，可能违反哪些红黑性质？

<a id="b26"></a>

1\. 未违反该性质。

<a id="b27"></a>

2\. 如果 y 是根结点且 x 为红色，那么根结点就变成了红色。

<a id="b28"></a>

3\. 未违反该性质。

<a id="b29"></a>

4\. 如果 x.p 和 x 都是红色，就违反了该性质。

<a id="b30"></a>

5\. 现在，经过 y 的每条简单路径上都少了 1 个黑色结点。

<a id="b31"></a>

- 给 x 附加一重“额外的黑色”来修正。

<a id="b32"></a>

- 在经过 x 的路径上，将黑色结点的计数加 1。

<a id="b33"></a>

- 现在性质 5 得到满足，但性质 1 被违反了。

<a id="b34"></a>

- x 要么是双重黑色的（若 x.color = `BLACK`），要么是红黑色的（若 x.color = `RED`）。

<a id="b35"></a>

- 属性 x.color 的值仍然是 `RED` 或 `BLACK`。没有给 color 属性添加新的取值。

<a id="b36"></a>

- 换句话说，一个结点之所以带有额外的黑色，是因为 x 指向该结点。

<a id="b37"></a>

调用 `RB-DELETE-FIXUP` 消除这些违反红黑性质的情况：

<a id="b38"></a>

```
RB-DELETE-FIXUP(T, x)
  while x ≠ T.root and x.color == BLACK
    if x == x.p.left  // x 是左孩子吗？
      w = x.p.right  // w 是 x 的兄弟结点
      if w.color == RED
        w.color = BLACK  // 情形一
        x.p.color = RED
        LEFT-ROTATE(T, x.p)
        w = x.p.right
      if w.left.color == BLACK and w.right.color == BLACK
        w.color = RED  // 情形二
        x = x.p
      else
        if w.right.color == BLACK
          w.left.color = BLACK  // 情形三
          w.color = RED
          RIGHT-ROTATE(T, w)
          w = x.p.right
        w.color = x.p.color  // 情形 4
        x.p.color = BLACK
        w.right.color = BLACK
        LEFT-ROTATE(T, x.p)
        x = T.root
    else (same as then part, but with “right” and “left” exchanged)
  x.color = BLACK
```

<a id="b39"></a>

#### 思路

<a id="b40"></a>

将额外的黑色沿树向上移动，直到

<a id="b41"></a>

- x 指向一个红黑色结点 ⇒ 将该结点变为黑色，

<a id="b42"></a>

- x 指向根结点 ⇒ 直接去掉额外的黑色，或者

<a id="b43"></a>

- 可以通过若干特定的旋转和重新着色完成修复。

<a id="b44"></a>

在 <strong>while</strong> 循环内：

<a id="b45"></a>

- x 始终指向一个双重黑色的非根结点。

<a id="b46"></a>

- w 是 x 的兄弟结点。

<a id="b47"></a>

- w 不可能为 T.nil，否则就会在 x.p 处违反性质 5。

<a id="b48"></a>

共有 8 种情形，其中 4 种与另外 4 种对称。与插入时一样，各种情形并不互斥。我们只考察 x 为左孩子的情形。

<a id="b49"></a>

<strong>情形 1：</strong> w 为红色

<a id="b50"></a>

![Diagram from Deletion](../../assets/supfig/c050.svg)

<a id="b51"></a>

- w 的两个孩子必定都是黑色的。

<a id="b52"></a>

- 将 w 变为黑色，将 x.p 变为红色。

<a id="b53"></a>

- 然后对 x.p 做左旋。

<a id="b54"></a>

- x 的新兄弟在旋转前是 w 的孩子 ⇒ 它必定是黑色的。

<a id="b55"></a>

- 立即转入情形 2、3 或 4。

<a id="b56"></a>

<strong>情形 2：</strong> w 为黑色，且 w 的两个孩子也都是黑色

<a id="b57"></a>

![Diagram from Deletion](../../assets/supfig/c051.svg)

<a id="b58"></a>

> ［灰色轮廓的结点颜色未知，用 c 表示。］

<a id="b59"></a>

- 从 x 上去掉 1 重黑色（⇒ 变为单重黑色），也从 w 上去掉 1 重黑色（⇒ 变为红色）。

<a id="b60"></a>

- 将这一重黑色移到 x.p 上。

<a id="b61"></a>

- 用 x.p 作为新的 x，进行下一次迭代。

<a id="b62"></a>

- 若从情形 1 转入本情形，则 x.p 原为红色 ⇒ 新的 x 为红黑色 ⇒ 新的 x 的 color 属性为 `RED` ⇒ 循环终止。随后，最后一行将新的 x 变为黑色。

<a id="b63"></a>

<strong>情形 3：</strong> w 为黑色，w 的左孩子为红色，w 的右孩子为黑色

<a id="b64"></a>

![Diagram from Deletion](../../assets/supfig/c052.svg)

<a id="b65"></a>

- 将 w 变为红色，将 w 的左孩子变为黑色。

<a id="b66"></a>

- 然后对 w 做右旋。

<a id="b67"></a>

- x 的新兄弟 w 为黑色，且其右孩子为红色 ⇒ 转入情形 4。

<a id="b68"></a>

<strong>情形 4：</strong> w 为黑色，且 w 的右孩子为红色

<a id="b69"></a>

![Diagram from Deletion](../../assets/supfig/c053.svg)

<a id="b70"></a>

> ［现在有两个结点的颜色未知，分别用 c 和 c′ 表示。］

<a id="b71"></a>

- 将 w 的颜色改为 x.p 的颜色（c）。

<a id="b72"></a>

- 将 x.p 和 w 的右孩子都变为黑色。

<a id="b73"></a>

- 然后对 x.p 做左旋。

<a id="b74"></a>

- 去掉 x 上额外的黑色（⇒ x 现在为单重黑色），且不会违反任何红黑性质。

<a id="b75"></a>

- 修复完成。将 x 设为根结点，使循环终止。

<a id="b76"></a>

### 分析

<a id="b77"></a>

从 `RB-DELETE` 开始执行到调用 `RB-DELETE-FIXUP` 之前，需要 O(lg n) 时间。

<a id="b78"></a>

在 `RB-DELETE-FIXUP` 内部：

<a id="b79"></a>

- 只有情形 2 可能引发后续迭代。

<a id="b80"></a>

- x 向上移动 1 层。

<a id="b81"></a>

- 因此，共迭代 O(lg n) 次。

<a id="b82"></a>

- 情形 1、3、4 各做 1 次旋转 ⇒ ≤ 3 次旋转（总计）。

<a id="b83"></a>

- 因此，耗时 O(lg n)。

<a id="b84"></a>

> ［[第 17 章](clrs-17.md)将介绍一个定理，它依赖于红黑树操作至多引发常数次旋转这一事实。这正是红黑树优于 AVL 树的地方：在最坏情况下，对含 n 个结点的 AVL 树做一次操作会引发 Ω(lg n) 次旋转。Sedgewick 和 Wayne 的书（教材参考文献 \[402\]）提到了“左倾红黑二叉搜索树”。它的代码比这里给出的代码更简洁，但无法将每次操作的旋转次数限制在常数以内。］
