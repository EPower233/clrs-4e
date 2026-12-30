# 练习 17.3-2 解答

原版第 257–258 页 · [English](../en/clrs-sup-3-s-17-3-2.md) · [目录](../目录.md)

[原题](clrs-17-3.md#b50)

<a id="b0"></a>

沿树向下查找时，`INTERVAL-SEARCH` 首先检查当前结点 x 的区间是否与查询区间 i 重叠。若不重叠，就向下走到左孩子或右孩子。若结点 x 的区间与 i 重叠，右子树中也有某个结点的区间与 i 重叠，但左子树中没有结点的区间与 i 重叠，则由于键是左端点，按这一顺序检查（先检查 x，再检查一个孩子）将返回左端点最小的重叠区间。另一方面，若 x 的左子树中有一个与 i 重叠的区间，那么先检查 x 再检查左子树，可能导致过程返回的区间的左端点并非所有与 i 重叠的区间中最小的。因此，若左子树中可能包含与 i 重叠的区间，就还需要检查左子树。若左子树中没有重叠区间，但结点 x 的区间与 i 重叠，就返回 x。检查右子树的条件与 `INTERVAL-SEARCH` 中相同，即左子树中不可能包含与 i 重叠的区间，且结点 x 的区间也不与 i 重叠。

<a id="b1"></a>

由于可能需要检查左子树，使用递归过程 `MIN-INTERVAL-SEARCH-FROM`(T, x, i) 更容易编写伪代码。该过程在以 x 为根的子树中，返回区间与 i 重叠且左端点最小的结点。若不存在这样的结点，就返回 T.nil。

<a id="b2"></a>

```
MIN-INTERVAL-SEARCH(T, i)
  return MIN-INTERVAL-SEARCH-FROM(T, T.root, i)
```

<a id="b3"></a>

```
MIN-INTERVAL-SEARCH-FROM(T, x, i)
  if x.left ≠ T.nil and x.left.max ≥ i.low
    y = MIN-INTERVAL-SEARCH-FROM(T, x.left, i)
    if y ≠ T.nil
      return y
    elseif i overlaps x.int
      return x
    else return T.nil
  elseif i overlaps x.int
    return x
  else return MIN-INTERVAL-SEARCH-FROM(T, x.right, i)
```

<a id="b4"></a>

调用 `MIN-INTERVAL-SEARCH`(T, i) 需要 O(lg n) 时间，因为每次递归调用 `MIN-INTERVAL-SEARCH-FROM` 都沿树下降一层，而树高为 O(lg n)。
