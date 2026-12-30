# 练习 10.2-1 解答

原版第 131–132 页 · [English](../en/clrs-sup-3-s-10-2-1.md) · [目录](../目录.md)

[原题](clrs-10-2.md#b31)

<a id="b0"></a>

对于单链表，`LIST-PREPEND` 和 `LIST-INSERT` 都很容易在 O(1) 时间内完成。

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

然而，`DELETE` 在最坏情况下需要 Θ(n) 时间，因为没有 prev 指针，必须先搜索链表，找到待删除元素的前驱，才能更新该前驱的 next 值。过程如下。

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
