# 练习 13.4-5 解答

原版第 170 页 · [English](../en/clrs-sup-3-s-13-4-5.md) · [目录](../目录.md)

[原题](clrs-13-4.md#b45)

<a id="b0"></a>

正如教材中指出的，传给 `RB-DELETE-FIXUP` 的结点 x 可能是哨兵 T.nil。这就是为什么尽管 x 是 y 的右孩子，`RB-DELETE` 第 16 行仍要置 x.p = y。因此，`RB-DELETE-FIXUP` 中访问 x 或 x.p 的每一行都可能访问 T.nil。`RB-DELETE-FIXUP` 中没有任何一行修改 x 的属性，因此 `RB-DELETE-FIXUP` 中也没有任何一行修改 T.nil。
