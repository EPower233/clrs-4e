# Solution to Exercise 14.1-3

Source page 347 · [中文](../zh/clrs-sup-2-s-14-1-3.md) · [目录](../目录.md)

[Question](clrs-14-1.md#b67)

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

The major modification required is in the body of the inner <strong>for</strong> loop, which now reads q = max(q, p\[i\] + r\[j − i\] − c). This change reflects the fixed cost of making the cut, which is deducted from the revenue. We also have to handle the case in which we make no cuts (when i equals j); the total revenue in this case is simply p\[j\]. Thus, we modify the inner <strong>for</strong> loop to run from i to j − 1 instead of to j. The assignment q = p\[j\] takes care of the case of no cuts. If we did not make these modifications, then even in the case of no cuts, we would be deducting c from the total revenue.
