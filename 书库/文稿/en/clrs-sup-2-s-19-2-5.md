# Solution to Exercise 19.2-5

Source page 474 · [中文](../zh/clrs-sup-2-s-19-2-5.md) · [目录](../目录.md)

[Question](clrs-19-2.md#b23)

<a id="b0"></a>

As the hint suggests, make the representative of each set be the tail of its linked list. Except for the tail element, each element’s representative pointer points to the tail. The tail’s representative pointer points to the head. An element is the tail if its next pointer is `NIL`. Now we can get to the tail in O(1) time: if x.next `== NIL`, then tail = x, else tail = x.rep. We can get to the head in O(1) time as well: if x.next `== NIL`, then head = x.rep, else head = x.rep.rep. The set object needs only to store a pointer to the tail, though a pointer to any list element would suffice.
