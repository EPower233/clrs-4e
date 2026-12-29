# 练习 17.1-3 解答

原版第 250 页 · [English](../en/clrs-sup-3-s-17-1-3.md) · [目录](../目录.md)

[原题](clrs-17-1.md#b40)

<a id="b0"></a>

```
OS-SELECT(x, i)
  r = x.left.size + 1
  while i ≠ r
    if i < r
      x = x.left
    else x = x.right
      i = i − r
  return x
```
