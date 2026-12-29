# 二叉搜索树的查询

原版第 131–133 页 · [English](../en/clrs-sup-1-l-12-3.md) · [目录](../目录.md)

[教材](clrs-12-2.md#b0)

<a id="b0"></a>

### 查找

<a id="b1"></a>

```
TREE-SEARCH(x, k)
  if x == NIL or k == key[x]
    return x
  if k < x.key
    return TREE-SEARCH(x.left, k)
  else return TREE-SEARCH(x.right, k)
```

<a id="b2"></a>

初始调用为 `TREE-SEARCH`(T.root, k)。

<a id="b3"></a>

#### 例

<a id="b4"></a>

在上面的示例树中查找值 E、L、F 和 H。

<a id="b5"></a>

#### 时间

<a id="b6"></a>

该算法递归地沿一条从根向下的路径访问结点。因此，运行时间为 O(h)，其中 h 为树的高度。

<a id="b7"></a>

#### 迭代版本

<a id="b8"></a>

迭代版本把递归展开为一个 <strong>while</strong> 循环。由于省去了递归调用的开销，它通常比递归版本更高效。

<a id="b9"></a>

```
ITERATIVE-TREE-SEARCH(x, k)
  while x ≠ NIL and k ≠ x.key
    if k < x.key
      x = x.left
    else x = x.right
  return x
```

<a id="b10"></a>

### 最小值与最大值

<a id="b11"></a>

二叉搜索树性质保证

<a id="b12"></a>

- 二叉搜索树中的最小键位于最左边的结点，而

<a id="b13"></a>

- 二叉搜索树中的最大键位于最右边的结点。

<a id="b14"></a>

沿相应的指针（left 或 right）遍历，直到遇到 `NIL`。以下过程中，参数 x 是一棵子树的根。首次调用时，x = T.root。

<a id="b15"></a>

```
TREE-MINIMUM(x)
  while x.left ≠ NIL
    x = x.left
  return x
```

<a id="b16"></a>

```
TREE-MAXIMUM(x)
  while x.right ≠ NIL
    x = x.right
  return x
```

<a id="b17"></a>

#### 时间

<a id="b18"></a>

两个过程所访问的结点都构成一条从根到叶结点的向下路径。两个过程的运行时间都是 O(h)，其中 h 为树高。

<a id="b19"></a>

### 后继与前驱

<a id="b20"></a>

假设所有键互不相同，结点 x 的后继就是这样的结点 y：y.key 是所有满足 &gt; x.key 的键中最小的一个。我们可以完全根据树的结构找到 x 的后继，无须比较键。如果 x 的键是二叉搜索树中最大的键，那么 x 的后继为 `NIL`。

<a id="b21"></a>

分为两种情况：

<a id="b22"></a>

1\. 如果结点 x 的右子树非空，则 x 的后继是 x 的右子树中键最小的结点。

<a id="b23"></a>

2\. 如果结点 x 的右子树为空，请注意：

<a id="b24"></a>

- 只要沿树向左上方移动（从右孩子移到父结点），访问到的键就会越来越小。

<a id="b25"></a>

- x 的后继 y 就是以 x 为前驱的结点（x 是 y 的左子树中键最大的结点）。

<a id="b26"></a>

```
TREE-SUCCESSOR(x)
  if x.right ≠ NIL
    return TREE-MINIMUM(x.right) // 右子树中最左边的结点
  else // 找出 x 的最低祖先，要求该祖先的左孩子也是 x 的祖先
    y = x.p
    while y ≠ NIL and x == y.right
      x = y
      y = y.p
    return y
```

<a id="b27"></a>

`TREE-PREDECESSOR` 与 `TREE-SUCCESSOR` 对称。

<a id="b28"></a>

#### 例

<a id="b29"></a>

![Diagram from Querying a binary search tree](../../assets/supfig/c038.svg)

<a id="b30"></a>

- 找出键值为 15 的结点的后继。（答案：键值为 17）

<a id="b31"></a>

- 找出键值为 6 的结点的后继。（答案：键值为 7）

<a id="b32"></a>

- 找出键值为 4 的结点的后继。（答案：键值为 6）

<a id="b33"></a>

- 找出键值为 6 的结点的前驱。（答案：键值为 4）

<a id="b34"></a>

#### 时间

<a id="b35"></a>

`TREE-SUCCESSOR` 和 `TREE-PREDECESSOR` 两个过程都只访问树中一条向下或向上的路径上的结点。因此，运行时间为 O(h)，其中 h 为树高。
