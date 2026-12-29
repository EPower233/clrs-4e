# 练习 10.2-3 解答

原版第 132 页 · [English](../en/clrs-sup-3-s-10-2-3.md) · [目录](../目录.md)

[原题](clrs-10-2.md#b33)

<a id="b0"></a>

要用单链表实现队列，需要给链表增加一个属性 tail，指向链表的最后一个元素。用 `PREPEND` 实现 `ENQUEUE`，用 `LIST-DELETE`(L, L.tail) 实现 `DEQUEUE`。每当尾元素改变时，过程 `LIST-PREPEND`、`LIST-INSERT` 和 `LIST-DELETE` 都必须相应地更新 L.tail。
