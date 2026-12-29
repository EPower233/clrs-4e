# Solution to Exercise 17.1-3

Source page 452 · [中文](../zh/clrs-sup-2-s-17-1-3.md) · [目录](../目录.md)

[Question](clrs-17-1.md#b40)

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
