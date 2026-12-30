# 练习 13.4-2 解答

原版第 170 页 · [English](../en/clrs-sup-3-s-13-4-2.md) · [目录](../目录.md)

[原题](clrs-13-4.md#b42)

<a id="b0"></a>

`RB-DELETE-FIXUP` 的 <strong>while</strong> 循环在两种情况下终止。若 x = T.root，则在过程的最后一行将根的颜色设为黑色。若 x.color = `RED`，则过程没有一直上行到根，因而根的颜色仍为黑色。
