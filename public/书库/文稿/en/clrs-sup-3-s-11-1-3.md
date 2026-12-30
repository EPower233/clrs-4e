# Solution to Exercise 11.1-3

Source page 140 · [中文](../zh/clrs-sup-3-s-11-1-3.md) · [目录](../目录.md)

[Question](clrs-11-1.md#b12)

<a id="b0"></a>

Store elements with the same key k in a doubly linked list pointed to by T\[k\]. To insert an element with key k, insert at the head of the list that T\[k\] points to. To search for an element with key k, just return the the head of the list that T\[k\] points to (since any element with key k suffices). To delete, just delete the element from its list. Because each list is doubly linked, all three operations take O(1) time.
