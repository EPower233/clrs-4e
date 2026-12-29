# Naive string-matching algorithm

Source page 307 · [中文](../zh/clrs-sup-1-l-32-2.md) · [目录](../目录.md)

[Textbook](clrs-32-1.md#b0)

<a id="b0"></a>

Just try each shift.

<a id="b1"></a>

```
NAIVE-STRING-MATCHER(T, P, n, m)
  for s = 0 to n − m
    if P[1 : m] == T[s + 1 : s + m]
      print “Pattern occurs with shift” s
```

<a id="b2"></a>

<strong><em>Time:</em></strong> Tries n − m + 1 shift amounts, each taking O(m) time, so O((n − m + 1)m). This bound is tight in the worst case, such as when the text is n `A`s and the pattern is m `A`s. No preprocessing needed.

<a id="b3"></a>

This algorithm is not efficient. It throws away valuable information. Example: For T and P above, when we look at shift amount s = 2, we see all the characters in T\[3: 5\] = `AAC`. But at the next shift, for s = 3, we look at T\[4\] and T\[5\] again. Since we’ve already seen these characters, we’d like to avoid having to look at them again.
