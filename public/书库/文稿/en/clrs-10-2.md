# 10.2 Linked lists

Source pages 352–359 · [中文](../zh/clrs-10-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-10-3.md#b0) · [Manual](clrs-sup-2-l-10-3.md#b0)

参校 · 中文第 3 版 · 10.2 链表 · 第 145 页

<a id="b0"></a>

A <strong><em>linked list</em></strong> is a data structure in which the objects are arranged in a linear order. Unlike an array, however, in which the linear order is determined by the array indices, the order in a linked list is determined by a pointer in each object. Since the elements of linked lists often contain keys that can be searched for, linked lists are sometimes called <strong><em>search lists</em></strong>. Linked lists provide a simple, flexible representation for dynamic sets, supporting (though not necessarily efficiently) all the operations listed on page 250.

<a id="b1"></a>

As shown in [Figure 10.4](clrs-10-2.md#b2), each element of a <strong><em>doubly linked list</em></strong> <em>L</em> is an object with an attribute <em>key</em> and two pointer attributes: <em>next</em> and <em>prev</em>. The object may also contain other satellite data. Given an element <em>x</em> in the list, <em>x</em><em>.</em><em>next</em> points to its successor in the linked list, and <em>x</em><em>.</em><em>prev</em> points to its predecessor. If <em>x</em><em>.</em><em>prev</em> = NIL, the element <em>x</em> has no predecessor and is therefore the first element, or <strong><em>head</em></strong>, of the list. If <em>x</em><em>.</em><em>next</em> = NIL, the element <em>x</em> has no successor and is therefore the last element, or <strong><em>tail</em></strong>, of the list. An attribute <em>L</em><em>.</em><em>head</em> points to the first element of the list. If <em>L</em><em>.</em><em>head</em> = NIL, the list is empty.

<a id="b2"></a>

![Figure 10.4 (a) A doubly linked list L representing the dynamic set {1, 4, 9, 16}. Each…](../../assets/credC1/fig-10-4.svg)

<a id="b3"></a>

<strong>[Figure 10.4](clrs-10-2.md#b2) (a)</strong> A doubly linked list <em>L</em> representing the dynamic set {1, 4, 9, 16}. Each element in the list is an object with attributes for the key and pointers (shown by arrows) to the next and previous objects. The <em>next</em> attribute of the tail and the <em>prev</em> attribute of the head are NIL, indicated by a diagonal slash. The attribute <em>L</em><em>.</em><em>head</em> points to the head. <strong>(b)</strong> Following the execution of LIST-PREPEND(<em>L</em>, <em>x</em>), where <em>x</em><em>.</em><em>key</em> = 25, the linked list has an object with key 25 as the new head. This new object points to the old head with key 9. <strong>(c)</strong> The result of calling LIST-INSERT(<em>x</em>, <em>y</em>), where <em>x</em><em>.</em><em>key</em> = 36 and <em>y</em> points to the object with key 9. <strong>(d)</strong> The result of the subsequent call LIST-DELETE(<em>L</em>, <em>x</em>), where <em>x</em> points to the object with key 4.

<a id="b4"></a>

A list may have one of several forms. It may be either singly linked or doubly linked, it may be sorted or not, and it may be circular or not. If a list is <strong><em>singly linked</em></strong>, each element has a <em>next</em> pointer but not a <em>prev</em> pointer. If a list is <strong><em>sorted</em></strong>, the linear order of the list corresponds to the linear order of keys stored in elements of the list. The minimum element is then the head of the list, and the maximum element is the tail. If the list is <strong><em>unsorted</em></strong>, the elements can appear in any order. In a <strong><em>circular list</em></strong>, the <em>prev</em> pointer of the head of the list points to the tail, and the <em>next</em> pointer of the tail of the list points to the head. You can think of a circular list as a ring of elements. In the remainder of this section, we assume that the lists we are working with are unsorted and doubly linked.

<a id="b5"></a>

### Searching a linked list

<a id="b6"></a>

The procedure LIST-SEARCH(<em>L</em>, <em>k</em>) finds the first element with key <em>k</em> in list <em>L</em> by a simple linear search, returning a pointer to this element. If no object with key <em>k</em> appears in the list, then the procedure returns NIL. For the linked list in [Figure 10.4](clrs-10-2.md#b2)(a), the call LIST-SEARCH(<em>L</em>, 4) returns a pointer to the third element, and the call LIST-SEARCH(<em>L</em>, 7) returns NIL. To search a list of <em>n</em> objects, the LIST-SEARCH procedure takes Θ(<em>n</em>) time in the worst case, since it may have to search the entire list.

<a id="b7"></a>

```
LIST-SEARCH(L, k)
1  x = L.head
2  while x ≠ NIL and x.key ≠ k
3      x = x.next
4  return x
```

<a id="b8"></a>

### Inserting into a linked list

<a id="b9"></a>

Given an element <em>x</em> whose <em>key</em> attribute has already been set, the LIST-PREPEND procedure adds <em>x</em> to the front of the linked list, as shown in [Figure 10.4](clrs-10-2.md#b2)(b). (Recall that our attribute notation can cascade, so that <em>L</em><em>.</em><em>head</em><em>.</em><em>prev</em> denotes the <em>prev</em> attribute of the object that <em>L</em><em>.</em><em>head</em> points to.) The running time for LIST-PREPEND on a list of <em>n</em> elements is <em>O</em>(1).

<a id="b10"></a>

```
LIST-PREPEND(L, x)
1  x.next = L.head
2  x.prev = NIL
3  if L.head ≠ NIL
4      L.head.prev = x
5  L.head = x
```

<a id="b11"></a>

You can insert anywhere within a linked list. As [Figure 10.4](clrs-10-2.md#b2)(c) shows, if you have a pointer <em>y</em> to an object in the list, the [LIST-INSERT](clrs-10-2.md#b12) procedure “splices” a new element <em>x</em> into the list, immediately following <em>y</em>, in <em>O</em>(1) time. Since LIST-INSERT never references the list object <em>L</em>, it is not supplied as a parameter.

<a id="b12"></a>

```
LIST-INSERT(x, y)
1  x.next = y.next
2  x.prev = y
3  if y.next ≠ NIL
4      y.next.prev = x
5  y.next = x
```

<a id="b13"></a>

### Deleting from a linked list

<a id="b14"></a>

The procedure LIST-DELETE removes an element <em>x</em> from a linked list <em>L</em>. It must be given a pointer to <em>x</em>, and it then “‘splices” <em>x</em> out of the list by updating pointers. To delete an element with a given key, first call LIST-SEARCH to retrieve a pointer to the element. [Figure 10.4](clrs-10-2.md#b2)(d) shows how an element is deleted from a linked list. LIST-DELETE runs in <em>O</em>(1) time, but to delete an element with a given key, the call to LIST-SEARCH makes the worst-case running time be Θ(<em>n</em>).

<a id="b15"></a>

```
LIST-DELETE(L, x)
1  if x.prev ≠ NIL
2      x.prev.next = x.next
3  else L.head = x.next
4  if x.next ≠ NIL
5      x.next.prev = x.prev
```

<a id="b16"></a>

Insertion and deletion are faster operations on doubly linked lists than on arrays. If you want to insert a new first element into an array or delete the first element in an array, maintaining the relative order of all the existing elements, then each of the existing elements needs to be moved by one position. In the worst case, therefore, insertion and deletion take Θ(<em>n</em>) time in an array, compared with <em>O</em>(1) time for a doubly linked list. ([Exercise 10.2-1](clrs-10-2.md#b31) asks you to show that deleting an element from a singly linked list takes Θ(<em>n</em>) time in the worst case.) If, however, you want to find the <em>k</em>th element in the linear order, it takes just <em>O</em>(1) time in an array regardless of <em>k</em>, but in a linked list, you’d have to traverse <em>k</em> elements, taking Θ(<em>k</em>) time.

<a id="b17"></a>

### Sentinels

<a id="b18"></a>

The code for LIST-DELETE is simpler if you ignore the boundary conditions at the head and tail of the list:

<a id="b19"></a>

![Figure 10.5 A circular, doubly linked list with a sentinel. The sentinel L.nil, in blue…](../../assets/credC1/fig-10-5.svg)

<a id="b20"></a>

<strong>[Figure 10.5](clrs-10-2.md#b19)</strong> A circular, doubly linked list with a sentinel. The sentinel <em>L</em><em>.nil</em>, in blue, appears between the head and tail. The attribute <em>L</em><em>.</em><em>head</em> is no longer needed, since the head of the list is <em>L</em><em>.nil.</em><em>next</em>. <strong>(a)</strong> An empty list. <strong>(b)</strong> The linked list from [Figure 10.4](clrs-10-2.md#b2)(a), with key 9 at the head and key 1 at the tail. <strong>(c)</strong> The list after executing LIST-INSERT′ (<em>x</em>, <em>L</em><em>.nil</em>), where <em>x</em><em>.</em><em>key</em> = 25. The new object becomes the head of the list. <strong>(d)</strong> The list after deleting the object with key 1. The new tail is the object with key 4. <strong>(e)</strong> The list after executing LIST-INSERT′ (<em>x</em>, <em>y</em>), where <em>x</em><em>.</em><em>key</em> = 36 and <em>y</em> points to the object with key 9.

<a id="b21"></a>

```
LIST-DELETE′ (x)
1  x.prev.next = x.next
2  x.next.prev = x.prev
```

<a id="b22"></a>

A <strong><em>sentinel</em></strong> is a dummy object that allows us to simplify boundary conditions. In a linked list <em>L</em>, the sentinel is an object <em>L</em><em>.nil</em> that represents NIL but has all the attributes of the other objects in the list. References to NIL are replaced by references to the sentinel <em>L</em><em>.nil</em>. As shown in [Figure 10.5](clrs-10-2.md#b19), this change turns a regular doubly linked list into a <strong><em>circular, doubly linked list with a sentinel</em></strong>, in which the sentinel <em>L</em><em>.nil</em> lies between the head and tail. The attribute <em>L</em><em>.nil.</em><em>next</em> points to the head of the list, and <em>L</em><em>.nil.</em><em>prev</em> points to the tail. Similarly, both the <em>next</em> attribute of the tail and the <em>prev</em> attribute of the head point to <em>L</em><em>.nil</em>. Since <em>L</em><em>.nil.</em><em>next</em> points to the head, the attribute <em>L</em><em>.</em><em>head</em> is eliminated altogether, with references to it replaced by references to <em>L</em><em>.nil.</em><em>next</em>. [Figure 10.5](clrs-10-2.md#b19)(a) shows that an empty list consists of just the sentinel, and both <em>L</em><em>.nil.</em><em>next</em> and <em>L</em><em>.nil.</em><em>prev</em> point to <em>L</em><em>.nil</em>.

<a id="b23"></a>

To delete an element from the list, just use the two-line procedure LIST-DELETE′ from before. Just as LIST-INSERT never references the list object <em>L</em>, neither does LIST-DELETE′. You should never delete the sentinel <em>L</em><em>.nil</em> unless you are deleting the entire list!

<a id="b24"></a>

The LIST-INSERT′ procedure inserts an element <em>x</em> into the list following object <em>y</em>. No separate procedure for prepending is necessary: to insert at the head of the list, let <em>y</em> be <em>L</em><em>.nil</em>; and to insert at the tail, let <em>y</em> be <em>L</em><em>.nil.</em><em>prev</em>. [Figure 10.5](clrs-10-2.md#b19) shows the effects of LIST-INSERT′ and LIST-DELETE′ on a sample list.

<a id="b25"></a>

```
LIST-INSERT′ (x, y)
1  x.next = y.next
2  x.prev = y
3  y.next.prev = x
4  y.next = x
```

<a id="b26"></a>

Searching a circular, doubly linked list with a sentinel has the same asymptotic running time as without a sentinel, but it is possible to decrease the constant factor. The test in line 2 of LIST-SEARCH makes two comparisons: one to check whether the search has run off the end of the list and, if not, one to check whether the key resides in the current element <em>x</em>. Suppose that you <em>know</em> that the key is somewhere in the list. Then you do not need to check whether the search runs off the end of the list, thereby eliminating one comparison in each iteration of the <strong>while</strong> loop.

<a id="b27"></a>

The sentinel provides a place to put the key before starting the search. The search starts at the head <em>L</em><em>.nil.</em><em>next</em> of list <em>L</em>, and it stops if it finds the key somewhere in the list. Now the search is guaranteed to find the key, either in the sentinel or before reaching the sentinel. If the key is found before reaching the sentinel, then it really is in the element where the search stops. If, however, the search goes through all the elements in the list and finds the key only in the sentinel, then the key is not really in the list, and the search returns NIL. The procedure LIST-SEARCH′ embodies this idea. (If your sentinel requires its <em>key</em> attribute to be NIL, then you might want to assign <em>L</em><em>.nil.</em><em>key</em> = NIL before line 5.)

<a id="b28"></a>

```
LIST-SEARCH′ (L, k)
1  L.nil.key = k   // store the key in the sentinel to guarantee it is in list
2  x = L.nil.next   // start at the head of the list
3  while x.key ≠ k
4      x = x.next
5  if x == L.nil   // found k in the sentinel
6      return NIL   // k was not really in the list
7  else return x   // found k in element x
```

<a id="b29"></a>

Sentinels often simplify code and, as in searching a linked list, they might speed up code by a small constant factor, but they don’t typically improve the asymptotic running time. Use them judiciously. When there are many small lists, the extra storage used by their sentinels can represent significant wasted memory. In this book, we use sentinels only when they significantly simplify the code.

<a id="b30"></a>

### Exercises

<a id="b31"></a>

<strong>10.2-1</strong> Explain why the dynamic-set operation INSERT on a singly linked list can be implemented in <em>O</em>(1) time, but the worst-case time for DELETE is Θ(<em>n</em>).

[Solution](clrs-sup-3-s-10-2-1.md#b0) · [Manual](clrs-sup-2-s-10-2-1.md#b0)

<a id="b32"></a>

<strong>10.2-2</strong> Implement a stack using a singly linked list. The operations PUSH and POP should still take <em>O</em>(1) time. Do you need to add any attributes to the list?

[Solution](clrs-sup-3-s-10-2-2.md#b0) · [Manual](clrs-sup-2-s-10-2-2.md#b0)

<a id="b33"></a>

<strong>10.2-3</strong> Implement a queue using a singly linked list. The operations ENQUEUE and DEQUEUE should still take <em>O</em>(1) time. Do you need to add any attributes to the list?

[Solution](clrs-sup-3-s-10-2-3.md#b0) · [Manual](clrs-sup-2-s-10-2-3.md#b0)

<a id="b34"></a>

<strong>10.2-4</strong> The dynamic-set operation UNION takes two disjoint sets <em>S</em><sub>1</sub> and <em>S</em><sub>2</sub> as input, and it returns a set <em>S</em> = <em>S</em><sub>1</sub> ⋃ <em>S</em><sub>2</sub> consisting of all the elements of <em>S</em><sub>1</sub> and <em>S</em><sub>2</sub>. The sets <em>S</em><sub>1</sub> and <em>S</em><sub>2</sub> are usually destroyed by the operation. Show how to support UNION in <em>O</em>(1) time using a suitable list data structure.

[Solution](clrs-sup-3-s-10-2-4.md#b0) · [Manual](clrs-sup-2-s-10-2-4.md#b0)

<a id="b35"></a>

<strong>10.2-5</strong> Give a Θ(<em>n</em>)-time nonrecursive procedure that reverses a singly linked list of <em>n</em> elements. The procedure should use no more than constant storage beyond that needed for the list itself.

[Solution](clrs-sup-3-s-10-2-5.md#b0) · [Manual](clrs-sup-2-s-10-2-5.md#b0)

<a id="b36"></a>

<strong>★ 10.2-6</strong> Explain how to implement doubly linked lists using only one pointer value <em>x</em><em>.</em><em>np</em> per item instead of the usual two (<em>next</em> and <em>prev</em>). Assume that all pointer values can be interpreted as <em>k</em>-bit integers, and define <em>x</em><em>.</em><em>np</em> = <em>x</em><em>.</em><em>next</em> XOR <em>x</em><em>.</em><em>prev</em>, the <em>k</em>-bit “exclusive-or” of <em>x</em><em>.</em><em>next</em> and <em>x</em><em>.</em><em>prev</em>. The value NIL is represented by 0. Be sure to describe what information you need to access the head of the list. Show how to implement the SEARCH, INSERT, and DELETE operations on such a list. Also show how to reverse such a list in <em>O</em>(1) time.

[Solution](clrs-sup-3-s-10-2-6.md#b0) · [Manual](clrs-sup-2-s-10-2-6.md#b0)
