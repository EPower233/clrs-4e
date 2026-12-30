# 练习 19.4-4 解答

原版第 478 页 · [English](../en/clrs-sup-2-s-19-4-4.md) · [目录](../目录.md)

[原题](clrs-19-4.md#b122)

<a id="b0"></a>

显然，每次 `MAKE-SET` 和 `LINK` 操作各需 O(1) 时间。由于结点的秩是其高度的上界，每条查找路径的长度均为 O(lg n)，这又意味着每次 `FIND-SET` 都需要 O(lg n) 时间。因此，在 n 个元素上执行由 m 次 `MAKE-SET`、`LINK` 和 `FIND-SET` 操作组成的任意序列，均需 O(m lg n) 时间。不难证明一个与[引理 19.7](clrs-19-4.md#b39) 类似的结论：如果将由 m′ 次 `MAKE-SET`、`UNION` 和 `FIND-SET` 操作组成的序列转换为由 m 次 `MAKE-SET`、`LINK` 和 `FIND-SET` 操作组成的序列，且后者耗时 O(m lg n)，那么由 m′ 次 `MAKE-SET`、`UNION` 和 `FIND-SET` 操作组成的序列就耗时 O(m′ lg n)。
