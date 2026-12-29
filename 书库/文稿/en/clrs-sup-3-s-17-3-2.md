# Solution to Exercise 17.3-2

Source pages 257–258 · [中文](../zh/clrs-sup-3-s-17-3-2.md) · [目录](../目录.md)

[Question](clrs-17-3.md#b50)

<a id="b0"></a>

As it travels down the tree, `INTERVAL-SEARCH` first checks whether current node x overlaps the query interval i and, if it does not, goes down to either the left or right child. If node x overlaps i, and some node in the right subtree overlaps i, but no node in the left subtree overlaps i, then because the keys are low endpoints, this order of checking (first x, then one child) will return the overlapping interval with the minimum low endpoint. On the other hand, if there is an interval that overlaps i in the left subtree of x, then checking x before the left subtree might cause the procedure to return an interval whose low endpoint is not the minimum of those that overlap i. Therefore, if there is a possibility that the left subtree might contain an interval that overlaps i, the left subtree needs to be checked as well. If there is no overlap in the left subtree but node x overlaps i, then return x. Check the right subtree under the same conditions as in `INTERVAL-SEARCH`: the left subtree cannot contain an interval that overlaps i, and node x does not overlap i, either.

<a id="b1"></a>

Because the left subtree might be checked, it is easier to write the pseudocode to use a recursive procedure `MIN-INTERVAL-SEARCH-FROM`(T, x, i), which returns the node overlapping i with the minimum low endpoint in the subtree rooted at x, or T.nil if there is no such node.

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

The call `MIN-INTERVAL-SEARCH`(T, i) takes O(lg n) time, since each recursive call of `MIN-INTERVAL-SEARCH-FROM` goes one node lower in the tree, and the height of the tree is O(lg n).
