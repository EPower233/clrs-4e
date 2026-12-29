# 练习 14.5-1 解答

原版第 356 页 · [English](../en/clrs-sup-2-s-14-5-1.md) · [目录](../目录.md)

[原题](clrs-14-5.md#b43)

<a id="b0"></a>

```
CONSTRUCT-OPTIMAL-BST(root, n)
  r = root[1, n]
  print “k”_{r} “ is the root”
  CONSTRUCT-OPTIMAL-SUBTREE(root, 1, r − 1, r, “left”)
  CONSTRUCT-OPTIMAL-SUBTREE(root, r + 1, n, r, “right”)
```

<a id="b1"></a>

```
CONSTRUCT-OPTIMAL-SUBTREE(root, i, j, r, dir)
  if j < i
    print “d”_{j} “ is the ” dir “ child of k”_{r}
  else t = root[i, j]
    print “k”_{t} “ is the ” dir “ child of k”_{r}
    CONSTRUCT-OPTIMAL-SUBTREE(root, i, t − 1, t, “left”)
    CONSTRUCT-OPTIMAL-SUBTREE(root, t + 1, j, t, “right”)
```
