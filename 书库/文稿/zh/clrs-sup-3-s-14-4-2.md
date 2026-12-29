# 练习 14.4-2 解答

原版第 188–189 页 · [English](../en/clrs-sup-3-s-14-4-2.md) · [目录](../目录.md)

[原题](clrs-14-4.md#b38)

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

该过程模拟 `PRINT-LCS` 过程。当 x<sub>i</sub> 和 y<sub>i</sub> 相同时，LCS 一定是通过追加这个符号扩展而来的，因此该过程先输出 X<sub>i −1</sub> 和 Y<sub>j −1</sub> 的 LCS，再输出 x<sub>i</sub>。否则，c\[i, j\] 必定等于 c\[i − 1, j\] 或 c\[i, j − 1\]（或与二者都相等）。若 c\[i, j\] 等于 c\[i − 1, j\]，则 `LCS-LENGTH` 过程原本会将“↑”填入 b\[i, j\]，因此 `RECONSTRUCT-`LCS 以 i − 1 和 j 为参数递归调用自身。否则，`LCS-LENGTH` 原本会将“←”填入 b\[i, j\]，因此 `RECONSTRUCT-LCS` 以 i 和 j − 1 为参数递归调用自身。
