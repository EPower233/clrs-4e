# 练习 32.5-2 解答

原版第 713 页 · [English](../en/clrs-sup-2-s-32-5-2.md) · [目录](../目录.md)

[原题](clrs-32-5.md#b52)

<a id="b0"></a>

一旦所有左秩值互不相同，排序结果就不会再变。让 `MAKE-RANKS` 返回它所赋的最大秩值。如果 `MAKE-RANKS` 返回 n，`COMPUTE-SUFFIX-ARRAY` 就可以跳出 <strong>while</strong> 循环。使 `COMPUTE-SUFFIX-ARRAY` 只需调用一次 `MAKE-RANKS` 的输入可由 n 个互不相同的字符组成。使 `COMPUTE-SUFFIX-ARRAY` 必须执行最多次迭代的输入则是同一个字符重复 n 次。
