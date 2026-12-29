# Solution to Exercise 10.2-1

Source pages 231–232 · [中文](../zh/clrs-sup-2-s-10-2-1.md) · [目录](../目录.md)

[Question](clrs-10-2.md#b31)

<a id="b0"></a>

`LIST-PREPEND` and `LIST-INSERT` for a singly linked list are easily done in O(1) time:

<a id="b1"></a>

```
LIST-PREPEND(L, x)
  x.next = L.head
  L.head = x
```

<a id="b2"></a>

```
LIST-INSERT(x, y)
  x.next = y.next
  y.next = x
```

<a id="b3"></a>

`DELETE`, however, takes Θ(n) time in the worst case because without the <em>prev</em> pointers, you first need to search through the list to find the predecessor of the element being deleted so that you can update its <em>next</em> value. The procedure would look like this:

<a id="b4"></a>

```
LIST-DELETE(L, x)
  if L.head == x
    L.head = x.next
  else predecessor = L.head
    while predecessor.next ≠ x
      predecessor = predecessor.next
    predecessor.next = x.next
```
