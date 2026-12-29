# 练习 14.1-3 解答

原版第 181 页 · [English](../en/clrs-sup-3-s-14-1-3.md) · [目录](../目录.md)

[原题](clrs-14-1.md#b67)

<a id="b0"></a>

```
MODIFIED-CUT-ROD(p, n, c)
  let r[0 : n] be a new array
  r[0] = 0
  for j = 1 to n
    q = p[j]
    for i = 1 to j − 1
      q = max(q, p[i] + r[j − i] − c)
    r[j] = q
  return r[n]
```

<a id="b1"></a>

主要需要修改的是内层 <strong>for</strong> 循环的循环体，现在应写成 q = max(q, p\[i\] + r\[j − i\] − c)。这项改动体现了每次切割的固定成本，需要从收益中扣除这笔成本。还要处理完全不切割的情况（即 i 等于 j 时），此时总收益就是 p\[j\]。因此，修改内层 <strong>for</strong> 循环，使其从 i 运行到 j − 1，不再运行到 j。赋值语句 q = p\[j\] 处理不切割的情况。若不做这些修改，即使没有切割，也会从总收益中扣除 c。
