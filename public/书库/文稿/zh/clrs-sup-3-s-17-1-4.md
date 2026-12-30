# 练习 17.1-4 解答

原版第 251 页 · [English](../en/clrs-sup-3-s-17-1-4.md) · [目录](../目录.md)

[原题](clrs-17-1.md#b41)

<a id="b0"></a>

本解答假设已修改[第 12.2 节](clrs-12-2.md)的 `TREE-SEARCH` 过程，使其使用红黑树中的哨兵 T.nil。

<a id="b1"></a>

```
OS-KEY-RANK(T, k)
  x = TREE-SEARCH(T.root, k)
  if x == T.nil
    error “key not found”
  else return OS-RANK(T, x)
```
