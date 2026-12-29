# 旋转

原版第 295–297 页 · [English](../en/clrs-sup-2-l-13-3.md) · [目录](../目录.md)

[教材](clrs-13-2.md#b0)

<a id="b0"></a>

- 这是调整树结构的基本操作。

<a id="b1"></a>

- 要使红黑树保持为平衡的二叉搜索树，就需要这种操作。

<a id="b2"></a>

- 改变局部的指针结构。（只改变指针。）

<a id="b3"></a>

- 不会破坏二叉搜索树性质。

<a id="b4"></a>

- 旋转分为左旋和右旋，两者互为逆操作。

<a id="b5"></a>

- 旋转操作的输入是一棵红黑树和树中的一个结点。

<a id="b6"></a>

![Diagram from Rotations](../../assets/supfig/c046.svg)

<a id="b7"></a>

```
LEFT-ROTATE(T, x)
  y = x.right
  x.right = y.left  // 将 y 的左子树变为 x 的右子树
  if y.left ≠ T.nil  // 如果 y 的左子树非空……
    y.left.p = x  // ……则 x 成为这棵子树的根的父结点
  y.p = x.p  // x 的父结点成为 y 的父结点
  if x.p == T.nil  // 如果 x 原来是根……
    T.root = y  // ……则 y 成为根
  elseif x == x.p.left  // 否则，如果 x 原来是左孩子……
    x.p.left = y  // ……则 y 成为左孩子
  else x.p.right = y  // 否则，x 原来是右孩子，现在由 y 充当右孩子
  y.left = x  // 让 x 成为 y 的左孩子
  x.p = y
```

<a id="b8"></a>

`LEFT-ROTATE` 的伪代码作了以下假设。

<a id="b9"></a>

- x.right ≠ T.nil，并且

<a id="b10"></a>

- 根的父结点为 T.nil。

<a id="b11"></a>

`RIGHT-ROTATE` 的伪代码与之对称，只要把所有的左、右互换即可。

<a id="b12"></a>

#### 例

<a id="b13"></a>

> \[用此例说明旋转保持键的中序次序。图中略去结点的颜色。\]

<a id="b14"></a>

![Diagram from Rotations](../../assets/supfig/c047.svg)

<a id="b15"></a>

- 旋转前，x 的左子树中的键 ≤ 11 ≤ y 的左子树中的键 ≤ 18 ≤ y 的右子树中的键。

<a id="b16"></a>

- 旋转将 y 的左子树变成 x 的右子树。

<a id="b17"></a>

- 旋转后，x 的左子树中的键 ≤ 11 ≤ x 的右子树中的键 ≤ 18 ≤ y 的右子树中的键。

<a id="b18"></a>

#### 时间

<a id="b19"></a>

`LEFT-ROTATE` 和 `RIGHT-ROTATE` 都只修改常数个指针，所以所需时间均为 O(1)。

<a id="b20"></a>

> \[旋转是基本操作，AVL 树和伸展树也会用到。有些书把旋转说成绕一条边进行，而这里说的是绕一个结点进行。\]
