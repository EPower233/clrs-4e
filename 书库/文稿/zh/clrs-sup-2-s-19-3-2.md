# 练习 19.3-2 解答

原版第 475 页 · [English](../en/clrs-sup-2-s-19-3-2.md) · [目录](../目录.md)

[原题](clrs-19-3.md#b23)

<a id="b0"></a>

```
FIND-SET(x)
  y = x
  while y ≠ y.p
    y = y.p
  while x ≠ x.p
    z = x.p
    x.p = y  // y 是根
    x = z
  return y
```
