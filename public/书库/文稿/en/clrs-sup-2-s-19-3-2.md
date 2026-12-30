# Solution to Exercise 19.3-2

Source page 475 · [中文](../zh/clrs-sup-2-s-19-3-2.md) · [目录](../目录.md)

[Question](clrs-19-3.md#b23)

<a id="b0"></a>

```
FIND-SET(x)
  y = x
  while y ≠ y.p
    y = y.p
  while x ≠ x.p
    z = x.p
    x.p = y  // y is the root
    x = z
  return y
```
