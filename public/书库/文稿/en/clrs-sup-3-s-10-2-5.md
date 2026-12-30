# Solution to Exercise 10.2-5

Source page 133 · [中文](../zh/clrs-sup-3-s-10-2-5.md) · [目录](../目录.md)

[Question](clrs-10-2.md#b35)

<a id="b0"></a>

```
LIST-REVERSE(L)
  previous = NIL
  current = L.head
  while current ≠ NIL
    successor = current.next
    current.next = previous
    previous = current
    current = successor
  L.head = previous
```
