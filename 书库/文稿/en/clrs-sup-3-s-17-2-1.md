# Solution to Exercise 17.2-1

Source page 254 · [中文](../zh/clrs-sup-3-s-17-2-1.md) · [目录](../目录.md)

[Question](clrs-17-2.md#b21)

<a id="b0"></a>

Keep the nodes in a doubly linked list that is sorted by the keys, and maintain pointers to the nodes with the minmum and maximum values. Each of the queries `MINIMUM`, `MAXIMUM`, `SUCCESSOR`, and `PREDECESSOR` then takes O(1) time. Since rotations don’t affect the key values in nodes, no changes to rotation code need to occur. Therefore, the procedures `RB-INSERT-FIXUP` and `RB-DELETE-FIXUP` don’t need to change.

<a id="b1"></a>

Deleting a node from a doubly linked list takes O(1) time, so that when deleting a node from an order-statistic tree, it takes only O(1) time to update the linked list. When inserting, the new node z becomes the child of a leaf (a `non-NIL` leaf, that is) before `RB-INSERT-FIXUP` runs. If z is the left child of z.p, then z is the predecessor of z.p, and if z is the right child of z.p, then z is the successor of z.p. Either way, z can be inserted into the doubly linked list in O(1) time.
