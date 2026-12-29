# Linked lists

Source pages 103–107 · [中文](../zh/clrs-sup-1-l-10-3.md) · [目录](../目录.md)

[Textbook](clrs-10-2.md#b0)

<a id="b0"></a>

A <strong><em>linked list</em></strong> has

<a id="b1"></a>

- Objects arranged in a linear order.

<a id="b2"></a>

- Order is determined by a pointer in each object.

<a id="b3"></a>

In a <strong><em>doubly linked list</em></strong>, each element x has the following attributes:

<a id="b4"></a>

- x.key

<a id="b5"></a>

- x.next: the successor of x, `NIL` if x has no successor so that it’s the <strong><em>tail</em></strong>

<a id="b6"></a>

- x.prev: the predecessor of x, `NIL` if x has no predecessor so that it’s the <strong><em>head</em></strong>

<a id="b7"></a>

L.head points to the first element of the list, `NIL` if the list is empty.

<a id="b8"></a>

Linked lists come in several types:

<a id="b9"></a>

- <strong><em>Singly linked</em></strong>: each element has a <em>next</em> attribute but not a <em>prev</em> attribute.

<a id="b10"></a>

- <strong><em>Sorted</em></strong>: the linear order of the list follows the linear order of keys stored in elements of the list.

<a id="b11"></a>

- <strong><em>Unsorted</em></strong>: the elements can appear in any order.

<a id="b12"></a>

- <strong><em>Circular</em></strong>: the <em>prev</em> pointer of the head of the list points to the tail, and the <em>next</em> pointer of the tail of the list points to the head.

<a id="b13"></a>

> \[Start with just the topmost list in the following figure.\] Here is a doubly linked list whose elements have keys 9, 16, 4, 1. Slashes indicate `NIL`.

<a id="b14"></a>

![Diagram from Linked lists](../../assets/supfig/c028.svg)

<a id="b15"></a>

### Searching a linked list

<a id="b16"></a>

`LIST-SEARCH` finds the first element with key k in list L by a linear search. It returns either a pointer x to the element, or `NIL` if no element has key k. The worst-case time on a list with n elements is Θ(n).

<a id="b17"></a>

```
LIST-SEARCH(L, k)
  x = L.head
  while x ≠ NIL and x.key ≠ k
    x = x.next
  return x
```

<a id="b18"></a>

In the first figure above, searching for key 16 returns a pointer to the second element in list L. Searching for key 49 returns `NIL`.

<a id="b19"></a>

### Inserting into a linked list

<a id="b20"></a>

There are two scenarios for inserting into a doubly linked list: inserting a new first element and inserting anywhere else. Given an element x with the <em>key</em> element set, the procedure `LIST-PREPEND` adds x to the front of the list L in O(1) time.

<a id="b21"></a>

```
LIST-PREPEND(L, x)
  x.next = L.head
  x.prev = NIL
  if L.head ≠ NIL
    L.head.prev = x
  L.head = x
```

<a id="b22"></a>

The second figure above shows the result of prepending 25.

<a id="b23"></a>

To insert elsewhere, `LIST-INSERT` “splices” a new element x into the list, immediately following y. Since the list object L is not referenced, it’s not supplied as a parameter. Like `LIST-PREPEND`, this procedure takes O(1) time.

<a id="b24"></a>

```
LIST-INSERT(x, y)
  x.next = y.next
  x.prev = y
  if y.next ≠ NIL
    y.next.prev = x
  y.next = x
```

<a id="b25"></a>

The third figure above shows the result of inserting 36 after 9.

<a id="b26"></a>

### Deleting from a linked list

<a id="b27"></a>

Given a pointer to x, `LIST-DELETE` removes x from L in O(1) time.

<a id="b28"></a>

```
LIST-DELETE(L, x)
  if x.prev ≠ NIL
    x.prev.next = x.next
  else L.head = x.next
  if x.next ≠ NIL
    x.next.prev = x.prev
```

<a id="b29"></a>

The fourth figure above shows the result of deleting 4.

<a id="b30"></a>

To delete an element just given a key, first call `LIST-SEARCH`, then call `LIST-DELETE`. This makes the worst-case running time Θ(n).

<a id="b31"></a>

### Linked list and array performance

<a id="b32"></a>

Insertion and deletion are faster on doubly linked lists than on arrays. In an array, insertion and deletion take Θ(n) time in the worst case, where all elements need to be shifted. In a doubly linked list, they take O(1) time.

<a id="b33"></a>

Access by index, however, is faster in an array. Accessing the kth element in the linear order would take Θ(k) time in a linked list, but only O(1) time in an array.

<a id="b34"></a>

### Sentinels

<a id="b35"></a>

A <strong><em>sentinel</em></strong> is a dummy object that allows us to simplify boundary conditions. In a <strong><em>circular doubly linked list with a sentinel</em></strong>, replace `NIL` with a reference to the sentinel L.nil. L.nil.next points to the head of the list, and L.nil.prev points to the tail. <em>prev</em> attribute of the head and <em>next</em> attribute of the tail both point to L.nil. No attribute L.head needed.

<a id="b36"></a>

![Diagram from Linked lists](../../assets/supfig/c029.svg)

<a id="b37"></a>

The first figure above shows an empty list: L.nil.next = L.nil.prev = L.nil. The second figure shows a list whose elements have keys 9, 16, 4, 1.

<a id="b38"></a>

How to delete an element x no longer depends on where in the list x is located. No need to supply L as a parameter. Never delete the sentinel L.nil unless you want to delete the entire list.

<a id="b39"></a>

```
LIST-DELETE′(x)
  x.prev.next = x.next
  x.next.prev = x.prev
```

<a id="b40"></a>

Now one procedure to insert fits all situations. To insert x at the head of the list, set y to L.nil. To insert x at the tail, set y to L.nil.prev.

<a id="b41"></a>

```
LIST-INSERT′(x, y)
  x.next = y.next
  x.prev = y
  y.next.prev = x
  y.next = x
```

<a id="b42"></a>

The third figure above inserts an element with key 25 after L.nil. The fourth figure deletes the element with key 1 by calling `LIST-DELETE`′(L.nil.prev). The fifth figure inserts an element with key 36 after the element with key 9.

<a id="b43"></a>

Searching has the same asymptotic running time as without a sentinel, but the constant factor can be better by removing one test per loop iteration. Instead of checking first whether the search has hit the end of the list and then, if it hasn’t, whether the key is in the current element, eliminate the check for hitting the end of the list. The trick is to guarantee that the key will be found, by putting it in the sentinel. Start at the head. If the key is really in the list, it will be found before getting back to the sentinel. If the key is not really in the list, it is found only in the sentinel.

<a id="b44"></a>

```
LIST-SEARCH′(L, k)
  L.nil.key = k  // store the key in the sentinel to guarantee it is in list
  x = L.nil.next  // start at the head of the list
  while x.key ≠ k
    x = x.next
  if x == L.nil  // found k in the sentinel
    return NIL  // k was not really in the list
  else return x  // found k in element x
```
