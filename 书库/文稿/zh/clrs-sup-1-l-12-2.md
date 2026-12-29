# 二叉搜索树

原版第 129–130 页 · [English](../en/clrs-sup-1-l-12-2.md) · [目录](../目录.md)

[教材](clrs-12-1.md#b0)

<a id="b0"></a>

二叉搜索树是表示动态集合的一种重要数据结构。

<a id="b1"></a>

- 许多动态集合操作都能在 O(h) 时间内完成，其中 h = 树的高度。

<a id="b2"></a>

- 与[第 10.3 节](clrs-10-3.md)一样，用链式数据结构表示二叉树，其中每个结点都是一个对象。

<a id="b3"></a>

- T.root 指向树 T 的根。

<a id="b4"></a>

- 每个结点包含以下属性。

<a id="b5"></a>

- key 为键（还可能有其他卫星数据）。

<a id="b6"></a>

- left 指向左孩子。

<a id="b7"></a>

- right 指向右孩子。

<a id="b8"></a>

- p 指向父结点。T.root.p = `NIL`。

<a id="b9"></a>

- 存储的键必须满足二叉搜索树性质。

<a id="b10"></a>

- 如果 y 位于 x 的左子树中，则 y.key ≤ x.key。

<a id="b11"></a>

- 如果 y 位于 x 的右子树中，则 y.key ≥ x.key。

<a id="b12"></a>

画一棵示例树。

<a id="b13"></a>

> \[按字母顺序比较。允许键重复。说明这棵树满足二叉搜索树性质。\]

<a id="b14"></a>

![Diagram from Binary search trees](../../assets/supfig/c037.svg)

<a id="b15"></a>

利用二叉搜索树性质，可以通过一种称为中序遍历的算法，递归地按顺序输出二叉搜索树中的键。各元素按单调递增的顺序输出。

<a id="b16"></a>

`INORDER-TREE-WALK` 的工作过程如下。

<a id="b17"></a>

- 检查并确保 x 不为 `NIL`。

<a id="b18"></a>

- 递归地输出 x 的左子树中各结点的键。

<a id="b19"></a>

- 输出 x 的键。

<a id="b20"></a>

- 递归地输出 x 的右子树中各结点的键。

<a id="b21"></a>

```
INORDER-TREE-WALK(x)
  if x ≠ NIL
    INORDER-TREE-WALK(x.left)
    print key[x]
    INORDER-TREE-WALK(x.right)
```

<a id="b22"></a>

#### 例

<a id="b23"></a>

对上面的示例树进行中序遍历，得到输出 B E E G J L。

<a id="b24"></a>

#### 正确性

<a id="b25"></a>

根据二叉搜索树性质，用归纳法即可直接得出。

<a id="b26"></a>

#### 时间

<a id="b27"></a>

直观地看，遍历一棵有 n 个结点的树需要 Θ(n) 时间，因为每个结点都恰好被访问并输出一次。\[书中有形式化证明。\]
