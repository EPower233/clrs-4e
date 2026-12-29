# 练习 30.3-4 解答

原版第 693 页 · [English](../en/clrs-sup-2-s-30-3-4.md) · [目录](../目录.md)

[原题](clrs-30-3.md#b29)

<a id="b0"></a>

```
BIT-REVERSE-PERMUTATION(a, n)
  b = lg n
  for j = 0 to n − 1
    r = BIT-REVERSE-OF(j, b)
    if j < r
      exchange a_{j} with a_{r}
```

<a id="b1"></a>

检验 j &lt; r 可以避免在交换 a<sub>j</sub> 和 a<sub>r</sub> 后又将二者交换回来，使原先的交换失效。
