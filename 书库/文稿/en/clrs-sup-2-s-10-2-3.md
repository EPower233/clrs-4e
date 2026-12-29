# Solution to Exercise 10.2-3

Source page 232 · [中文](../zh/clrs-sup-2-s-10-2-3.md) · [目录](../目录.md)

[Question](clrs-10-2.md#b33)

<a id="b0"></a>

To implement a queue by a singly linked list, you need to add another attribute, <em>tail</em>, to the list, pointing to the last element in the list. `ENQUEUE` is `PREPEND` and `DEQUEUE` is `LIST-DELETE`(L, L.tail). The procedures `LIST-PREPEND`, `LIST-INSERT`, and `LIST-DELETE` would all have to update L.tail when the tail element changes.
