# Solution to Exercise 19.3-4

Source page 476 · [中文](../zh/clrs-sup-2-s-19-3-4.md) · [目录](../目录.md)

[Question](clrs-19-3.md#b25)

<a id="b0"></a>

Maintain a circular, singly linked list of the nodes of each set. To print, just follow the list until you get back to node x, printing each member of the list. The only other operations that change are `MAKE-SET`, which sets x.next = x, and `LINK`, which exchanges the pointers x.next and y.next.
