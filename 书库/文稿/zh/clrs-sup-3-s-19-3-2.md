# 练习 19.3-2 解答

原版第 267 页 · [English](../en/clrs-sup-3-s-19-3-2.md) · [目录](../目录.md)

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
