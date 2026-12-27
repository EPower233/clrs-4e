# Solution to Exercise 10.2-5

原版第 233 页 · [中文](../zh/clrs-sup-2-s-10-2-5.md) · [目录](../目录.md)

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
