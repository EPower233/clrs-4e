# Solution to Exercise 17.1-4

Source page 453 · [中文](../zh/clrs-sup-2-s-17-1-4.md) · [目录](../目录.md)

[Question](clrs-17-1.md#b41)

<a id="b0"></a>

This solution assumes that the `TREE-SEARCH` procedure from [Section 12.2](clrs-12-2.md) has been modified to use the sentinel T.nil in a red-black tree.

<a id="b1"></a>

```
OS-KEY-RANK(T, k)
  x = TREE-SEARCH(T.root, k)
  if x == T.nil
    error “key not found”
  else return OS-RANK(T, x)
```
