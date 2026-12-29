# 10.2 链表

原版第 352–359 页 · [English](../en/clrs-10-2.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-10-3.md#b0) · [手册](clrs-sup-2-l-10-3.md#b0)

参校 · 中文第 3 版 · 10.2 链表 · 第 145 页

<a id="b0"></a>

链表是一种将对象按线性次序排列的数据结构。数组中的线性次序由数组下标决定，而链表中的次序由各对象中的指针决定。由于链表元素常常含有可供查找的键，链表有时也称为查找表。链表为动态集合提供了一种简单、灵活的表示方法，支持第 250 页列出的全部操作（尽管效率未必都高）。

<a id="b1"></a>

如[图 10.4](clrs-10-2.md#b2) 所示，双向链表 <em>L</em> 中的每个元素都是一个对象，具有一个 <em>key</em> 属性和两个指针属性 <em>next</em> 和 <em>prev</em>。对象中还可以包含其他附属数据。对于表中的元素 <em>x</em>，<em>x</em>.<em>next</em> 指向它在链表中的后继，<em>x</em>.<em>prev</em> 指向它的前驱。如果 <em>x</em>.<em>prev</em> = NIL，说明元素 <em>x</em> 没有前驱，因而是链表的第一个元素，称为表头。如果 <em>x</em>.<em>next</em> = NIL，说明元素 <em>x</em> 没有后继，因而是链表的最后一个元素，称为表尾。属性 <em>L</em>.<em>head</em> 指向链表的第一个元素。如果 <em>L</em>.<em>head</em> = NIL，则链表为空。

<a id="b2"></a>

![Figure 10.4 (a) A doubly linked list L representing the dynamic set {1, 4, 9, 16}. Each…](../../assets/credC1/fig-10-4.svg)

<a id="b3"></a>

[图 10.4](clrs-10-2.md#b2) (a) 表示动态集合 {1, 4, 9, 16} 的双向链表 <em>L</em>。表中的每个元素都是一个对象，其属性包括键以及分别指向后一个对象和前一个对象的指针（用箭头表示）。表尾的 <em>next</em> 属性和表头的 <em>prev</em> 属性均为 NIL，用斜线表示。属性 <em>L</em>.<em>head</em> 指向表头。(b) 在 <em>x</em>.<em>key</em> = 25 的情况下执行 LIST-PREPEND(<em>L</em>, <em>x</em>) 后，键为 25 的对象成为链表的新表头。这个新对象指向键为 9 的原表头。(c) 调用 LIST-INSERT(<em>x</em>, <em>y</em>) 的结果，其中 <em>x</em>.<em>key</em> = 36，<em>y</em> 指向键为 9 的对象。(d) 随后调用 LIST-DELETE(<em>L</em>, <em>x</em>) 的结果，其中 <em>x</em> 指向键为 4 的对象。

<a id="b4"></a>

链表有多种形式。它可以是单向的或双向的，可以是有序的或无序的，也可以是循环的或非循环的。在单向链表中，每个元素有 <em>next</em> 指针，但没有 <em>prev</em> 指针。在有序链表中，元素在链表中的线性次序与元素所存储的键的线性次序一致。此时，最小元素是表头，最大元素是表尾。在无序链表中，元素可以按任意次序出现。在循环链表中，表头的 <em>prev</em> 指针指向表尾，表尾的 <em>next</em> 指针指向表头。可以把循环链表看作由元素组成的一个环。本节余下部分假定所处理的链表都是无序双向链表。

<a id="b5"></a>

### 在链表中查找

<a id="b6"></a>

过程 LIST-SEARCH(<em>L</em>, <em>k</em>) 通过简单的线性查找，在链表 <em>L</em> 中找到第一个键为 <em>k</em> 的元素，并返回指向该元素的指针。如果链表中没有键为 <em>k</em> 的对象，过程就返回 NIL。对于[图 10.4](clrs-10-2.md#b2)(a) 中的链表，调用 LIST-SEARCH(<em>L</em>, 4) 返回指向第 3 个元素的指针，调用 LIST-SEARCH(<em>L</em>, 7) 返回 NIL。在含有 <em>n</em> 个对象的链表中查找，过程 LIST-SEARCH 在最坏情况下需要 Θ(<em>n</em>) 时间，因为它可能必须查遍整个链表。

<a id="b7"></a>

```
LIST-SEARCH(L, k)
1  x = L.head
2  while x ≠ NIL and x.key ≠ k
3      x = x.next
4  return x
```

<a id="b8"></a>

### 向链表插入元素

<a id="b9"></a>

给定一个已经设置好 <em>key</em> 属性的元素 <em>x</em>，过程 LIST-PREPEND 将 <em>x</em> 添加到链表最前端，如[图 10.4](clrs-10-2.md#b2)(b) 所示。（回忆一下，表示属性的记号可以连用，所以 <em>L</em>.<em>head</em>.<em>prev</em> 表示 <em>L</em>.<em>head</em> 所指对象的 <em>prev</em> 属性。）对于含有 <em>n</em> 个元素的链表，LIST-PREPEND 的运行时间为 <em>O</em>(1)。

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

可以在链表的任意位置插入元素。如[图 10.4](clrs-10-2.md#b2)(c) 所示，只要有一个指向表中对象的指针 <em>y</em>，过程 [LIST-INSERT](clrs-10-2.md#b12) 就能在 <em>O</em>(1) 时间内把新元素 <em>x</em> “接入”链表，紧跟在 <em>y</em> 之后。由于 LIST-INSERT 从不引用链表对象 <em>L</em>，因此无须将这个对象作为参数传入。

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

### 从链表删除元素

<a id="b14"></a>

过程 LIST-DELETE 从链表 <em>L</em> 中删除元素 <em>x</em>。必须向它提供一个指向 <em>x</em> 的指针，它随后通过更新指针把 <em>x</em> 从链表中“摘下”。要删除具有给定键的元素，应先调用 LIST-SEARCH 获取指向该元素的指针。[图 10.4](clrs-10-2.md#b2)(d) 展示了如何从链表中删除元素。LIST-DELETE 的运行时间为 <em>O</em>(1)，但要删除具有给定键的元素，就需要调用 LIST-SEARCH，这使最坏情况运行时间变为 Θ(<em>n</em>)。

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

在双向链表上进行插入和删除比在数组上更快。如果要在数组的最前面插入一个新元素，或删除数组的第一个元素，同时保持已有元素的相对次序，就需要将原有的各个元素移动一个位置。因此，在最坏情况下，在数组中插入和删除需要 Θ(<em>n</em>) 时间，而在双向链表中只需 <em>O</em>(1) 时间。（[练习 10.2-1](clrs-10-2.md#b31) 要求你证明，从单向链表中删除一个元素在最坏情况下需要 Θ(<em>n</em>) 时间。）不过，如果要找出线性次序中的第 <em>k</em> 个元素，那么在数组中无论 <em>k</em> 是多少，都只需 <em>O</em>(1) 时间，而在链表中则必须遍历 <em>k</em> 个元素，需要 Θ(<em>k</em>) 时间。

<a id="b17"></a>

### 哨兵

<a id="b18"></a>

如果忽略表头和表尾的边界条件，LIST-DELETE 的代码就会简单一些。

<a id="b19"></a>

![Figure 10.5 A circular, doubly linked list with a sentinel. The sentinel L.nil, in blue…](../../assets/credC1/fig-10-5.svg)

<a id="b20"></a>

<strong>[图 10.5](clrs-10-2.md#b19)</strong> 带哨兵的双向循环链表。蓝色的哨兵 <em>L</em>.nil 位于表头与表尾之间。由于链表的表头是 <em>L</em>.nil.<em>next</em>，因此不再需要属性 <em>L</em>.<em>head</em>。(a) 空表。(b) [图 10.4](clrs-10-2.md#b2)(a) 中的链表，表头的键为 9，表尾的键为 1。(c) 执行 LIST-INSERT′(<em>x</em>, <em>L</em>.nil) 后的链表，其中 <em>x</em>.<em>key</em> = 25。新对象成为表头。(d) 删除键为 1 的对象后的链表。新的表尾是键为 4 的对象。(e) 执行 LIST-INSERT′ (<em>x</em>, <em>y</em>) 后的链表，其中 <em>x</em>.<em>key</em> = 36，<em>y</em> 指向键为 9 的对象。

<a id="b21"></a>

```
LIST-DELETE′ (x)
1  x.prev.next = x.next
2  x.next.prev = x.prev
```

<a id="b22"></a>

哨兵是用来简化边界条件的虚拟对象。在链表 <em>L</em> 中，哨兵是一个代表 NIL 的对象 <em>L</em>.nil，它拥有表中其他对象所具有的全部属性。对 NIL 的引用都替换为对哨兵 <em>L</em>.nil 的引用。如[图 10.5](clrs-10-2.md#b19) 所示，这一改动把普通双向链表变成了带哨兵的双向循环链表，其中哨兵 <em>L</em>.nil 位于表头和表尾之间。属性 <em>L</em>.nil.<em>next</em> 指向表头，<em>L</em>.nil.<em>prev</em> 指向表尾。相应地，表尾的 <em>next</em> 属性和表头的 <em>prev</em> 属性都指向 <em>L</em>.nil。由于 <em>L</em>.nil.<em>next</em> 指向表头，因此可以完全去掉属性 <em>L</em>.<em>head</em>，把对它的引用替换为对 <em>L</em>.nil.<em>next</em> 的引用。[图 10.5](clrs-10-2.md#b19)(a) 表明，空表中只有哨兵，<em>L</em>.nil.<em>next</em> 和 <em>L</em>.nil.<em>prev</em> 都指向 <em>L</em>.nil。

<a id="b23"></a>

要从链表中删除一个元素，只需使用前面那个仅有两行的过程 LIST-DELETE′。正如 LIST-INSERT 从不引用链表对象 <em>L</em> 一样，LIST-DELETE′ 也从不引用它。除非要删除整个链表，否则绝不要删除哨兵 <em>L</em>.nil！

<a id="b24"></a>

过程 LIST-INSERT′ 将元素 <em>x</em> 插入链表中对象 <em>y</em> 的后面。无须为在表头插入元素另写一个过程。要在表头插入，只需令 <em>y</em> 为 <em>L</em>.nil。要在表尾插入，只需令 <em>y</em> 为 <em>L</em>.nil.<em>prev</em>。[图 10.5](clrs-10-2.md#b19) 展示了 LIST-INSERT′ 和 LIST-DELETE′ 对一个示例链表的作用。

<a id="b25"></a>

```
LIST-INSERT′ (x, y)
1  x.next = y.next
2  x.prev = y
3  y.next.prev = x
4  y.next = x
```

<a id="b26"></a>

查找带哨兵的双向循环链表与查找不带哨兵的双向循环链表，渐近运行时间相同，但使用哨兵有可能减小常数因子。LIST-SEARCH 第 2 行的测试要进行两次比较，先检查查找是否已经越过表尾，如果没有，再检查当前元素 <em>x</em> 是否含有所查找的键。假如已知该键一定在表中某处，就无须检查查找是否越过表尾，从而在 <strong>while</strong> 循环的每次迭代中省去一次比较。

<a id="b27"></a>

在开始查找前，可以把待查找的键放入哨兵。查找从链表 <em>L</em> 的表头 <em>L</em>.nil.<em>next</em> 开始，在表中某处找到该键就停止。现在可以保证一定能找到该键，要么在哨兵中找到，要么在到达哨兵之前找到。如果在到达哨兵之前就找到了该键，那么查找停止处的元素中确实有这个键。如果查遍了表中所有元素，只在哨兵中找到了该键，那么表中其实没有这个键，查找返回 NIL。过程 LIST-SEARCH′ 体现了这一思想。（如果要求哨兵的 <em>key</em> 属性必须为 NIL，可以考虑在第 5 行之前执行赋值 <em>L</em>.nil.<em>key</em> = NIL。）

<a id="b28"></a>

```
LIST-SEARCH′ (L, k)
1  L.nil.key = k   // 将键存入哨兵，保证链表中有这个键
2  x = L.nil.next   // 从链表的表头开始
3  while x.key ≠ k
4      x = x.next
5  if x == L.nil   // 在哨兵中找到了 k
6      return NIL   // k 实际上不在链表中
7  else return x   // 在元素 x 中找到了 k
```

<a id="b29"></a>

哨兵往往能简化代码，有时还能让代码的执行速度提高一个较小的常数倍，链表查找就是一例。不过，哨兵通常无法改善渐近运行时间。应当审慎使用哨兵。当小链表很多时，各个哨兵占用的额外存储空间加起来可能会浪费大量内存。在本书中，只有当哨兵能显著简化代码时，我们才使用它。

<a id="b30"></a>

### 练习

<a id="b31"></a>

<strong>10.2-1</strong> 解释为什么在单向链表上可以用 <em>O</em>(1) 时间实现动态集合操作 INSERT，而 DELETE 的最坏情况时间为 Θ(<em>n</em>)。

[答案](clrs-sup-3-s-10-2-1.md#b0) · [手册](clrs-sup-2-s-10-2-1.md#b0)

<a id="b32"></a>

<strong>10.2-2</strong> 用单向链表实现栈。PUSH 和 POP 操作仍应只需 <em>O</em>(1) 时间。需要给链表增加什么属性吗？

[答案](clrs-sup-3-s-10-2-2.md#b0) · [手册](clrs-sup-2-s-10-2-2.md#b0)

<a id="b33"></a>

<strong>10.2-3</strong> 用单向链表实现队列。ENQUEUE 和 DEQUEUE 操作仍应只需 <em>O</em>(1) 时间。需要给链表增加什么属性吗？

[答案](clrs-sup-3-s-10-2-3.md#b0) · [手册](clrs-sup-2-s-10-2-3.md#b0)

<a id="b34"></a>

<strong>10.2-4</strong> 动态集合操作 UNION 接受两个不相交的集合 <em>S</em><sub>1</sub> 和 <em>S</em><sub>2</sub> 作为输入，返回由 <em>S</em><sub>1</sub> 和 <em>S</em><sub>2</sub> 中全部元素组成的集合 <em>S</em> = <em>S</em><sub>1</sub> ⋃ <em>S</em><sub>2</sub>。这个操作通常会破坏原来的集合 <em>S</em><sub>1</sub> 和 <em>S</em><sub>2</sub>。说明如何使用适当的链表数据结构在 <em>O</em>(1) 时间内支持 UNION 操作。

[答案](clrs-sup-3-s-10-2-4.md#b0) · [手册](clrs-sup-2-s-10-2-4.md#b0)

<a id="b35"></a>

<strong>10.2-5</strong> 给出一个运行时间为 Θ(<em>n</em>) 的非递归过程，将含有 <em>n</em> 个元素的单向链表逆序。除了链表本身所需的存储空间外，该过程至多只能使用常量的存储空间。

[答案](clrs-sup-3-s-10-2-5.md#b0) · [手册](clrs-sup-2-s-10-2-5.md#b0)

<a id="b36"></a>

★ 10.2-6 说明如何实现双向链表，使每个元素只使用一个指针值 <em>x</em>.<em>np</em>，取代通常使用的两个指针值（<em>next</em> 和 <em>prev</em>）。假设所有指针值都可以解释为 <em>k</em> 位整数，并定义 <em>x</em>.<em>np</em> = <em>x</em>.<em>next</em> XOR <em>x</em>.<em>prev</em>，即 <em>x</em>.<em>next</em> 与 <em>x</em>.<em>prev</em> 的 <em>k</em> 位“异或”值。用 0 表示 NIL。务必说明访问表头需要哪些信息。说明如何在这种链表上实现 SEARCH、INSERT 和 DELETE 操作。还要说明如何在 <em>O</em>(1) 时间内将这种链表逆序。

[答案](clrs-sup-3-s-10-2-6.md#b0) · [手册](clrs-sup-2-s-10-2-6.md#b0)
