# Solution to Exercise 14.1-4

Source page 181 · [中文](../zh/clrs-sup-3-s-14-1-4.md) · [目录](../目录.md)

[Question](clrs-14-1.md#b68)

<a id="b0"></a>

```
CUT-ROD(p, n)
  if n == 0
    return 0
  q = p[n]
  for i = 1 to ⌊n/2⌋
    q = max {q, p[i] + CUT-ROD(p, n − i)}
  return q
```

<a id="b1"></a>

```
MEMOIZED-CUT-ROD-AUX(p, n, r)
  if r[n] ≥ 0
    return r[n]
  q = p[n]
  for i = 1 to ⌊n/2⌋
    q = max {q, p[i] + MEMOIZED-CUT-ROD-AUX(p, n − i, r)}
  r[n] = q
  return q
```

<a id="b2"></a>

Note that in addition to changing the loop bounds, for both procedures, instead of initializing q = −∞, initialize q = p\[n\]. In `MEMOIZED-CUT-ROD-AUX`, we can also remove the case for n `==` 0.

<a id="b3"></a>

The memoized code still takes Θ(n<sup>2</sup>) time. The running time for the recursive `CUT-ROD` procedure reduces to Θ(2<sup>n/2</sup>).
