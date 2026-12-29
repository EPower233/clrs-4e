# Solution to Exercise 14.1-5

Source page 348 · [中文](../zh/clrs-sup-2-s-14-1-5.md) · [目录](../目录.md)

[Question](clrs-14-1.md#b69)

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

`PRINT-CUT-ROD-SOLUTION` constructs the actual lengths where a cut should happen. Array entry s\[i\] contains the value j indicating that an optimal cut for a rod of length i is j inches. The next cut is given by s\[i − j\], and so on.
