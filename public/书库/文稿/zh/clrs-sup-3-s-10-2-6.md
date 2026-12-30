# 练习 10.2-6 解答

原版第 133–135 页 · [English](../en/clrs-sup-3-s-10-2-6.md) · [目录](../目录.md)

[原题](clrs-10-2.md#b36)

<a id="b0"></a>

下面介绍如何只用一个指针实现双向链表。链表有两个属性，head 指向第一个元素，tail 指向最后一个元素。（反转链表时，tail 属性很有用。）注意，第一个元素没有前驱，所以它的 np 属性就是指向第二个元素的指针，因为将某个指针 p 与 `NIL` 做异或运算，结果就是 p 的原值。同样，最后一个元素的 np 属性是指向倒数第二个元素的指针。

<a id="b1"></a>

`SEARCH` 操作从头向后扫描链表，直到找到所需的键或到达表尾。最坏情况下，这一操作需要 Θ(n) 时间。扫描链表时，过程维护两个指针，current 指向当前元素，previous 指向前一个元素。将指向前一个元素的指针与当前元素的 np 属性做异或运算，即可访问下一个元素。然后更新 current 和 previous，使它们分别指向下一个元素和当前元素。若查找成功，过程同时返回 current 和 previous，因为要紧接在某个元素之后插入新元素，或删除某个元素，既需要指向该元素的指针，也需要指向其前驱或后继的指针。通常，在某个元素后插入新元素或删除某个元素之前，都需要先进行查找，因此让查找操作同时返回这两个指针是合理的。当然，如果所需的键不存在，就返回 `NIL`。

<a id="b2"></a>

下文用运算符 ⊕ 表示异或运算。

<a id="b3"></a>

```
LIST-SEARCH(L, k)
  current = L.head
  previous = NIL
  while current ≠ NIL
    if current.key == k
      return (current, previous)
    else successor = current.np ⊕ previous
      previous = current
      current = successor
  return NIL
```

<a id="b4"></a>

和普通双向链表一样，这类链表也有 `LIST-PREPEND` 和 `LIST-INSERT` 两个过程。每个过程都需要 O(1) 时间。

<a id="b5"></a>

```
LIST-PREPEND(L, x)
  x.np = L.head
  if L.head ≠ NIL
    L.head.np = L.head.np ⊕ x
  else L.tail = x
  L.head = x
```

<a id="b6"></a>

`LIST-INSERT` 将元素 x 插入链表中元素 y 的后面。这个过程多接受一个参数 previous，即 y 在链表中的前驱。该指针通常由上面的 `LIST-SEARCH` 调用返回。该过程还以链表对象 L 为参数，以便在 x 成为新的尾元素时进行处理。

<a id="b7"></a>

```
LIST-INSERT(L, x, y, previous)
  successor = y.np ⊕ previous
  x.np = y ⊕ successor
  y.np = y.np ⊕ successor ⊕ x
  successor.np = successor.np ⊕ y ⊕ x
  if y == L.tail
    L.tail = x
```

<a id="b8"></a>

与 `LIST-INSERT` 类似，`LIST-DELETE` 操作既需要待删除的元素，也需要它的前驱和链表对象 L。

<a id="b9"></a>

```
LIST-DELETE(L, x, previous)
  if previous == NIL
    L.head = x.np
    if L.head == NIL
      L.tail = NIL
    else L.head.np = L.head.np ⊕ x
  else successor = x.np ⊕ previous
    previous.np = previous.np ⊕ x ⊕ successor
    if successor == NIL
      L.tail = previous
    else successor.np = successor.np ⊕ x ⊕ previous
```

<a id="b10"></a>

反转这样的链表比较简单，因为 np 属性对 prev 和 next 两个属性是对称的。只需交换两个外部指针 head 和 tail 的角色，花费 O(1) 时间即可。

<a id="b11"></a>

```
LIST-REVERSE(L)
  exchange L.head with L.tail
```
