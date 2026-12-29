# Solution to Exercise 14.4-3

Source page 355 · [中文](../zh/clrs-sup-2-s-14-4-3.md) · [目录](../目录.md)

[Question](clrs-14-4.md#b39)

<a id="b0"></a>

```
MEMOIZED-LCS-LENGTH(X, Y, m, n)
  let c[1 : m, 1 : n] be a new table
  for i = 0 to m
    for j = 0 to n
      c[i, j] = NIL
  return LOOKUP-LCS(c, m, n)
```

<a id="b1"></a>

```
LOOKUP-LCS(c, i, j)
  if c[i, j] ≠ NIL
    return c[i, j]
  if x_{i} == y_{j}
    c[i, j] = LOOKUP-LCS(i − 1, j − 1) + 1
  else c[i, j] = max {LOOKUP-LCS(i − 1, j), LOOKUP-LCS(i, j − 1)}
  return c[i, j]
```
