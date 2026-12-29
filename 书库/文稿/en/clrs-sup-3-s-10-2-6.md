# Solution to Exercise 10.2-6

Source pages 133–135 · [中文](../zh/clrs-sup-3-s-10-2-6.md) · [目录](../目录.md)

[Question](clrs-10-2.md#b36)

<a id="b0"></a>

We describe how to implement a doubly linked list with only one pointer. The list has the following attributes: <em>head</em>—a pointer to the first element, and <em>tail</em>—a pointer to the last element. (The <em>tail</em> attribute comes in handy when reversing the list.) Observe that since the first element does not have a previous element, its <em>np</em> attribute is a pointer to the second element, because XORing some pointer p with `NIL` yields back the value of p. Similarly, the <em>np</em> attribute of the last element is a pointer to the next-to-last element.

<a id="b1"></a>

The `SEARCH` operation involves scanning the list from beginning to end, until the desired key is found. In the worst case, this operation takes Θ(n) time. While scanning the list, the procedure keeps track of two pointers, <em>current</em>, a pointer to the current element, and <em>previous</em>, a pointer to the previous element. Accessing the next element is done by XORing the pointer to the previous element with the <em>np</em> attribute of the current element. The two pointers <em>current</em> and <em>previous</em> are then updated to point to the next element and the current element, respectively. If the search succeeds, the procedure returns both <em>current</em> and <em>previous</em> because in order to insert immediately after an element or to delete an element, we need both a pointer to the element and a pointer to either its predecessor or its successor. Since we typically need to search before inserting after an element or deleting an element, it makes sense for the search operation to return both pointers. Of course, if the desired key is not present, `NIL` is returned.

<a id="b2"></a>

In what follows, we denote the XOR operation with the operator ⊕.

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

Just as a regular doubly linked list has `LIST-PREPEND` and `LIST-INSERT` procedures, so does this type of list. Each takes O(1) time.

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

`LIST-INSERT` inserts element x after element y in the list. The procedure takes an extra parameter, <em>previous</em>, which is y’s predecessor in the list. This pointer would normally be returned by a call of `LIST-SEARCH`, above. The procedure also takes the list object L as a parameter, in case x becomes the new tail.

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

Like `LIST-INSERT`, the `LIST-DELETE` operation needs not only the element to delete, but also its predecessor and the list object L.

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

Reversing such a list is relatively simple, since the <em>np</em> attribute is symmetric with respect to the <em>prev</em> and <em>next</em> attributes. All that is needed is to switch the roles of the two external pointers, <em>head</em> and <em>tail</em>, which takes O(1) time.

<a id="b11"></a>

```
LIST-REVERSE(L)
  exchange L.head with L.tail
```
