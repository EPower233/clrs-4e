# 链表

原版第 103–107 页 · [English](../en/clrs-sup-1-l-10-3.md) · [目录](../目录.md)

[教材](clrs-10-2.md#b0)

<a id="b0"></a>

链表具有以下特点：

<a id="b1"></a>

- 对象按线性顺序排列。

<a id="b2"></a>

- 排列顺序由各对象中的指针决定。

<a id="b3"></a>

在双向链表中，每个元素 x 都有以下属性：

<a id="b4"></a>

- x.key

<a id="b5"></a>

- x.next：指向 x 的后继。若 x 没有后继，即为表尾，则该属性为 `NIL`。

<a id="b6"></a>

- x.prev：指向 x 的前驱。若 x 没有前驱，即为表头，则该属性为 `NIL`。

<a id="b7"></a>

L.head 指向链表的第一个元素。若链表为空，则其值为 `NIL`。

<a id="b8"></a>

链表有以下几种类型：

<a id="b9"></a>

- 单向链表：每个元素有 next 属性，没有 prev 属性。

<a id="b10"></a>

- 已排序链表：链表的线性顺序与链表元素所存键的线性顺序一致。

<a id="b11"></a>

- 未排序链表：元素可以按任意顺序出现。

<a id="b12"></a>

- 循环链表：表头的 prev 指针指向表尾，表尾的 next 指针指向表头。

<a id="b13"></a>

> ［先只看下图最上面的链表。］这是一个双向链表，各元素的键依次为 9、16、4、1。斜线表示 `NIL`。

<a id="b14"></a>

![Diagram from Linked lists](../../assets/supfig/c028.svg)

<a id="b15"></a>

### 在链表中查找

<a id="b16"></a>

`LIST-SEARCH` 通过线性查找，在链表 L 中找出第一个键为 k 的元素。它返回指向该元素的指针 x，若没有键为 k 的元素，则返回 `NIL`。对于含 n 个元素的链表，最坏情况运行时间为 Θ(n)。

<a id="b17"></a>

```
LIST-SEARCH(L, k)
  x = L.head
  while x ≠ NIL and x.key ≠ k
    x = x.next
  return x
```

<a id="b18"></a>

在上面第一幅图中，查找键 16 会返回指向链表 L 中第二个元素的指针。查找键 49 则返回 `NIL`。

<a id="b19"></a>

### 向链表插入元素

<a id="b20"></a>

在双向链表中插入元素有两种情况：将新元素插到表头，或者插入其他位置。给定已设好键的元素 x，过程 `LIST-PREPEND` 在 O(1) 时间内将 x 添加到链表 L 的最前端。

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

上面第二幅图展示了在表头插入 25 后的结果。

<a id="b23"></a>

要在其他位置插入，`LIST-INSERT` 会把新元素 x“接入”链表中紧随 y 之后的位置。由于过程不引用链表对象 L，因此无须将其作为参数传入。与 `LIST-PREPEND` 一样，这个过程也只需 O(1) 时间。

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

上面第三幅图展示了在 9 之后插入 36 的结果。

<a id="b26"></a>

### 从链表删除元素

<a id="b27"></a>

给定指向 x 的指针，`LIST-DELETE` 可以在 O(1) 时间内将 x 从 L 中删除。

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

上面第四幅图展示了删除 4 的结果。

<a id="b30"></a>

如果只给定键，要删除对应元素，就得先调用 `LIST-SEARCH`，再调用 `LIST-DELETE`。这样，最坏情况运行时间为 Θ(n)。

<a id="b31"></a>

### 链表与数组的性能

<a id="b32"></a>

在双向链表中插入和删除元素比在数组中更快。在数组中，这两种操作在最坏情况下需要移动所有元素，耗时 Θ(n)。在双向链表中，这两种操作只需 O(1) 时间。

<a id="b33"></a>

不过，按下标访问元素在数组中更快。按线性顺序访问第 k 个元素，在链表中需 Θ(k) 时间，而在数组中只需 O(1) 时间。

<a id="b34"></a>

### 哨兵

<a id="b35"></a>

哨兵是用于简化边界条件的虚拟对象。在带哨兵的循环双向链表中，将 `NIL` 替换为对哨兵 L.nil 的引用。L.nil.next 指向表头，L.nil.prev 指向表尾。表头的 prev 属性和表尾的 next 属性都指向 L.nil。无须再设 L.head 属性。

<a id="b36"></a>

![Diagram from Linked lists](../../assets/supfig/c029.svg)

<a id="b37"></a>

上面第一幅图展示了一个空链表：L.nil.next = L.nil.prev = L.nil。第二幅图中，链表各元素的键依次为 9, 16, 4, 1。

<a id="b38"></a>

删除元素 x 的方法不再取决于 x 在链表中的位置。无须将 L 作为参数传入。除非要删除整个链表，否则绝不能删除哨兵 L.nil。

<a id="b39"></a>

```
LIST-DELETE′(x)
  x.prev.next = x.next
  x.next.prev = x.prev
```

<a id="b40"></a>

现在，一个插入过程就能处理所有情况。要在表头插入 x，将 y 设为 L.nil。要在表尾插入 x，将 y 设为 L.nil.prev。

<a id="b41"></a>

```
LIST-INSERT′(x, y)
  x.next = y.next
  x.prev = y
  y.next.prev = x
  y.next = x
```

<a id="b42"></a>

上面第三幅图在 L.nil 之后插入了键为 25 的元素。第四幅图调用 `LIST-DELETE` ′(L.nil.prev) 删除了键为 1 的元素。第五幅图在键为 9 的元素之后插入了键为 36 的元素。

<a id="b43"></a>

查找的渐近运行时间与无哨兵时相同，但每次循环迭代可以少做一次判断，从而减小常数因子。原来要先检查是否已到表尾之后，若尚未到达，再检查当前元素是否含有所查的键。现在可以省去前一项检查。诀窍是把要查找的键放入哨兵，保证一定能找到这个键。从表头开始查找。如果链表中确实有这个键，就会在回到哨兵之前找到它。如果链表中没有这个键，就只会在哨兵中找到它。

<a id="b44"></a>

```
LIST-SEARCH′(L, k)
  L.nil.key = k  // 将键存入哨兵，保证链表中有这个键
  x = L.nil.next  // 从链表的表头开始
  while x.key ≠ k
    x = x.next
  if x == L.nil  // 在哨兵中找到了 k
    return NIL  // 链表中实际并没有 k
  else return x  // 在元素 x 中找到了 k
```
