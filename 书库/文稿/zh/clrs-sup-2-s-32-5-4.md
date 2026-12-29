# 练习 32.5-4 解答

原版第 714 页 · [English](../en/clrs-sup-2-s-32-5-4.md) · [目录](../目录.md)

[原题](clrs-32-5.md#b54)

<a id="b0"></a>

`addcbdd` 会使这种方法失效。T′ 中有四个后缀以最长回文串 `dd` 开头。它们在后缀数组中的顺序为 `dd@ddbcdda`、`dda`、`ddbcdda`、`ddcbdd@ddbcdda`。问题在于，其中第一个和第三个后缀 `dd@ddbcdda` 和 `ddbcdda` 相互匹配，第二个和第四个后缀 `dda` 和 `ddcbdd@ddbcdda` 也相互匹配。相互匹配的后缀在后缀数组中的位置并不相邻，因此 Markram 教授的方法会漏掉它们。
