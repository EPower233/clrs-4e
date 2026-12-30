# 练习 14.1-5 解答

原版第 182 页 · [English](../en/clrs-sup-3-s-14-1-5.md) · [目录](../目录.md)

[原题](clrs-14-1.md#b69)

<a id="b0"></a>

```
MEMOIZED-CUT-ROD(p, n)
  let r[0 : n] and s[0 : n] be new arrays
  for i = 0 to n
    r[i] = −∞
  (val, s) = MEMOIZED-CUT-ROD-AUX(p, n, r, s)
  print “The optimal value is ” val “ and the cuts are at ”
  j = n
  while j > 0
    print s[j]
    j = j − s[j]
```

<a id="b1"></a>

```
MEMOIZED-CUT-ROD-AUX(p, n, r, s)
  if r[n] ≥ 0
    return r[n]
  if n == 0
    q = 0
  else q = −∞
    for i = 1 to n
      (val, s) = MEMOIZED-CUT-ROD-AUX(p, n − i, r, s)
      if q < p[i] + val
        q = p[i] + val
        s[n] = i
  r[n] = q
  return (q, s)
```

<a id="b2"></a>

`PRINT-CUT-ROD-SOLUTION` 给出实际应当切下的各段长度。数组项 s\[i\] 中的值 j 表示，对于长度为 i 的钢条，一种最优的切法是先切下 j 英寸。下一段切下的长度由 s\[i − j\] 给出，依此类推。
