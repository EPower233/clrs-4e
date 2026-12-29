# Solution to Exercise 30.3-4

Source page 693 · [中文](../zh/clrs-sup-2-s-30-3-4.md) · [目录](../目录.md)

[Question](clrs-30-3.md#b29)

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

The test for j &lt; r ensures that we don’t exchange a<sub>j</sub> with a<sub>r</sub> and then later exchange them again, which would nullify the original exchange.
