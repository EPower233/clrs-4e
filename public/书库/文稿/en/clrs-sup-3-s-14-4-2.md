# Solution to Exercise 14.4-2

Source pages 188–189 · [中文](../zh/clrs-sup-3-s-14-4-2.md) · [目录](../目录.md)

[Question](clrs-14-4.md#b38)

<a id="b0"></a>

```
RECONSTRUCT-LCS(c, X, Y, i, j)
  if i == 0 or j == 0
    return
  if x_{i} == y_{j}
    RECONSTRUCT-LCS(c, X, Y, i − 1, j − 1)
    print x_{i}
  elseif c[i, j] == c[i − 1, j]
    RECONSTRUCT-LCS(c, X, Y, i − 1, j)
  else RECONSTRUCT-LCS(c, X, Y, i, j − 1)
```

<a id="b1"></a>

This procedure emulates the `PRINT-LCS` procedure. When x<sub>i</sub> and y<sub>i</sub> are the same, then the LCS must have been extended to add this symbol, so that the procedure prints the LCS of X<sub>i −1</sub> and Y<sub>j −1</sub> and then prints x<sub>i</sub>. Otherwise, c\[i, j\] must equal either c\[i − 1, j\] or c\[i, j − 1\] (or both). If c\[i, j\] equals c\[i − 1, j\], then the `LCS-LENGTH` procedure would have put “↑” into b\[i, j\], and so `RECONSTRUCT-`LCS recurses with i − 1 and j. Otherwise, `LCS-LENGTH` would have put “←” into b\[i, j\], and so `RECONSTRUCT-LCS` recurses with i and j − 1.
