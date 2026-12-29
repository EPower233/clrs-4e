# 插入

原版第 297–300 页 · [English](../en/clrs-sup-2-l-13-4.md) · [目录](../目录.md)

[教材](clrs-13-3.md#b0)

<a id="b0"></a>

先执行普通的二叉搜索树插入操作。

<a id="b1"></a>

```
RB-INSERT(T, z)
  x = T.root  // 正在与 z 比较的结点
  y = T.nil  // y 将成为 z 的父结点
  while x ≠ T.nil  // 沿树向下走，直到遇到哨兵
    y = x
    if z.key < x.key
      x = x.left
    else x = x.right
  z.p = y  // 已找到位置，插入 z，令其父结点为 y
  if y == T.nil
    T.root = z  // 树 T 原先为空
  elseif z.key < y.key
    y.left = z
  else y.right = z
  z.left = T.nil  // z 的两个孩子都是哨兵
  z.right = T.nil
  z.color = RED  // 新结点起初为红色
  RB-INSERT-FIXUP(T, z) // 修复所有违反红黑性质的地方
```

<a id="b2"></a>

- `RB-INSERT` 最后把新结点 z 染成红色。

<a id="b3"></a>

- 然后调用 `RB-INSERT-FIXUP`，因为插入可能违反了某条红黑性质。

<a id="b4"></a>

可能违反哪条性质？

<a id="b5"></a>

1\. 满足。（每个结点仍然非红即黑。）

<a id="b6"></a>

2\. 如果 z 是根，就违反了这条性质。（根必须是黑色的。）否则满足。

<a id="b7"></a>

3\. 满足。（所有叶结点仍然是黑色的。）

<a id="b8"></a>

4\. 如果 z.p 是红色的，就违反了这条性质，因为 z 和 z.p 都是红色的。（不允许两个红结点相邻。）

<a id="b9"></a>

5\. 满足。（增加一个红结点不会改变任何结点的黑高。）

<a id="b10"></a>

调用 `RB-INSERT-FIXUP` 来修复违反性质的情形。

<a id="b11"></a>

```
RB-INSERT-FIXUP(T, z)
  while z.p.color == RED
    if z.p == z.p.p.left  // z 的父结点是左孩子吗？
      y = z.p.p.right  // y 是 z 的叔结点
      if y.color == RED  // z 的父结点和叔结点都是红色的吗？
        z.p.color = BLACK  // 情形一
        y.color = BLACK
        z.p.p.color = RED
        z = z.p.p
      else
        if z == z.p.right
          z = z.p  // 情形二
          LEFT-ROTATE(T, z)
        z.p.color = BLACK  // 情形三
        z.p.p.color = RED
        RIGHT-ROTATE(T, z.p.p)
    else (same as then part, but with “right” and “left” exchanged)
  T.root.color = BLACK
```

<a id="b12"></a>

> \[书中的伪代码逐行列出了 <strong>else</strong> 部分。课堂上这样讲有些过于繁琐。\]

<a id="b13"></a>

### 循环不变式

<a id="b14"></a>

在 <strong>while</strong> 循环每次迭代开始时，

<a id="b15"></a>

a. z 是红色的。

<a id="b16"></a>

b. 至多有一处违反红黑性质的情形。

<a id="b17"></a>

- 违反性质 2，即 z 是红色的根，或者

<a id="b18"></a>

- 违反性质 4，即 z 和 z.p 都是红色的。

<a id="b19"></a>

> \[书中的循环不变式还有第三部分，课堂上略去。\]

<a id="b20"></a>

<strong>初始化：</strong> 我们已经说明了为什么循环不变式在初始时成立。

<a id="b21"></a>

<strong>终止：</strong> 循环一定会终止。如果只出现情况 1，那么每次迭代都使 z 向根移动。如果出现情况 2，就会接着进入情况 3。后面会看到，在情况 3 中，z.p 会变成黑色，循环因而终止。

<a id="b22"></a>

既然已经证明循环会终止，那么它终止的原因就是 z.p 为黑色。因此性质 4 成立。只有性质 2 仍可能被违反，最后一行会修复这个问题。

<a id="b23"></a>

<strong>保持：</strong> 当 z 为根时，循环终止（因为此时 z.p 是黑色的哨兵 T.nil）。刚开始第一次执行循环体时，只有性质 4 可能被违反。

<a id="b24"></a>

共有六种情况，其中三种与另外三种分别对称。这些情况并不互斥。我们考察 z.p 为左孩子的情形。

<a id="b25"></a>

令 y 为 z 的叔结点（即 z.p 的兄弟结点）。

<a id="b26"></a>

<strong>情形 1：</strong> y 为红色

<a id="b27"></a>

![红黑树插入修复中结点的两种位置](../../assets/supfig/c048-zh.svg)

<a id="b28"></a>

- z.p.p（z 的祖父结点）必为黑色，因为 z 和 z.p 都是红色的，而且没有其他违反性质 4 的地方。

<a id="b29"></a>

- 把 z.p 和 y 染成黑色 ⇒ 此时 z 和 z.p 不再同为红色。不过，现在可能违反了性质 5。

<a id="b30"></a>

- 把 z.p.p 染成红色 ⇒ 恢复性质 5。

<a id="b31"></a>

- 下一次迭代以 z.p.p 作为新的 z（即 z 上移 2 层）。

<a id="b32"></a>

<strong>情形 2：</strong> y 为黑色，z 是右孩子

<a id="b33"></a>

![红黑树修复的情形转换](../../assets/supfig/c049-zh.svg)

<a id="b34"></a>

- 将 z 上移一层（以 z.p 作为新的 z），再进行左旋，旋转支点为新的 z ⇒ 此时 z 是左孩子，且 z 和 z.p 都是红色的。

<a id="b35"></a>

- 接着进入情况 3。

<a id="b36"></a>

<strong>情形 3：</strong> y 为黑色，z 是左孩子

<a id="b37"></a>

- 把 z.p 染成黑色，把 z.p.p 染成红色。

<a id="b38"></a>

- 然后绕 z.p.p 右旋。

<a id="b39"></a>

- 不再有两个相邻的红结点。

<a id="b40"></a>

- 现在 z.p 为黑色 ⇒ 无须再迭代。

<a id="b41"></a>

### 分析

<a id="b42"></a>

从开始执行 `RB-INSERT` 到调用 `RB-INSERT-FIXUP` 之前需要 O(lg n) 时间。

<a id="b43"></a>

在 `RB-INSERT-FIXUP` 中，

<a id="b44"></a>

- 每次迭代需要 O(1) 时间。

<a id="b45"></a>

- 每次迭代要么是最后一次迭代，要么使 z 上移 2 层。

<a id="b46"></a>

- 共 O(lg n) 层 ⇒ O(lg n) 时间。

<a id="b47"></a>

- 还要注意，整个过程至多旋转两次。\[在[第 17 章](clrs-17.md)讨论数据结构的扩张时，旋转次数为常数这一点十分重要。\]

<a id="b48"></a>

因此，向红黑树中插入一个结点需要 O(lg n) 时间。
