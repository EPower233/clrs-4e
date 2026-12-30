# 练习 10.2-5 解答

原版第 133 页 · [English](../en/clrs-sup-3-s-10-2-5.md) · [目录](../目录.md)

[原题](clrs-10-2.md#b35)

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
