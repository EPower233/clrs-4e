# 6.5 优先队列

原版第 243–251 页 · [English](../en/clrs-6-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 6.5 优先队列 · 第 104 页

<a id="b0"></a>

[第 8 章](clrs-8.md)将说明，任何基于比较的排序算法都需要进行 Ω(<em>n</em> lg <em>n</em>) 次比较，因而需要 Ω(<em>n</em> lg <em>n</em>) 时间。因此，在基于比较的排序算法中，堆排序是渐近最优的。不过，在实际应用中，[第 7 章](clrs-7.md)将介绍的快速排序如果实现得好，通常比堆排序更快。尽管如此，堆这种数据结构本身仍有许多用途。本节介绍堆最常见的用途之一，即实现高效的优先队列。与堆一样，优先队列也有两种形式，即最大优先队列和最小优先队列。这里我们重点介绍如何基于最大堆实现最大优先队列。[练习 6.5-3](clrs-6-5.md#b23) 要求你写出最小优先队列的各个过程。

<a id="b1"></a>

优先队列是用来维护元素集合 <em>S</em> 的一种数据结构，每个元素都有一个与之关联的值，称为键。最大优先队列支持以下操作。

<a id="b2"></a>

INSERT(<em>S</em>, <em>x</em>, <em>k</em>) 将键为 <em>k</em> 的元素 <em>x</em> 插入集合 <em>S</em>，等价于执行操作 <em>S</em> = <em>S</em> ⋃ {<em>x</em>}。

<a id="b3"></a>

MAXIMUM(<em>S</em>) 返回 <em>S</em> 中键最大的元素。

<a id="b4"></a>

EXTRACT-MAX(<em>S</em>) 删除并返回 <em>S</em> 中键最大的元素。

<a id="b5"></a>

INCREASE-KEY(<em>S</em>, <em>x</em>, <em>k</em>) 将元素 <em>x</em> 的键增大到新值 <em>k</em>，假定这个新值不小于 <em>x</em> 当前的键值。

<a id="b6"></a>

最大优先队列的一个用途是在多用户共享的计算机上调度作业。最大优先队列记录待执行的作业及其相对优先级。当一个作业完成或被中断时，调度程序调用 EXTRACT-MAX，从等待执行的作业中选出优先级最高的作业。调度程序可以随时调用 INSERT，将新作业加入队列。

<a id="b7"></a>

另一种优先队列是最小优先队列，它支持 INSERT、MINIMUM、EXTRACT-MIN 和 DECREASE-KEY 操作。最小优先队列可用于事件驱动的模拟器。队列中的各项都是待模拟的事件，每个事件以其发生时间为键。由于模拟一个事件可能会引发其他需要在将来模拟的事件，因此必须按事件发生的先后顺序进行模拟。模拟程序在每一步都调用 EXTRACT-MIN，选出下一个要模拟的事件。每当产生新事件时，模拟器就调用 INSERT 将其插入最小优先队列。[第 21 章](clrs-21.md)和[第 22 章](clrs-22.md)将介绍最小优先队列的其他用途，重点讲解 DECREASE-KEY 操作。

<a id="b8"></a>

在某个应用程序中用堆实现优先队列时，优先队列的元素与应用程序中的对象一一对应。每个对象都含有一个键。用堆实现优先队列，就需要能根据给定的堆元素确定对应的应用程序对象，反过来也一样。由于堆元素存储在数组中，因此需要一种在应用程序对象和数组下标之间进行双向映射的方法。

<a id="b9"></a>

在应用程序对象和堆元素之间建立映射的一种方法是使用句柄。句柄是存储在对象和堆元素中的附加信息，足以用来完成映射。通常会将句柄实现为对外围代码不透明的形式，从而在应用程序与优先队列之间维持一道抽象屏障。例如，应用程序对象中的句柄可以包含该对象在堆数组中的对应下标。但由于只有优先队列的代码访问这个下标，因此应用程序代码完全看不到它。堆操作会改变堆元素在数组中的位置，所以在实际实现优先队列时，每当移动一个堆元素，还必须更新相应句柄中的数组下标。反过来，堆中的每个元素可以包含一个指向相应应用程序对象的指针，但堆元素只把这个指针当作一个不透明的句柄，由应用程序将句柄映射到应用程序对象。通常，维护句柄所需的开销在最坏情况下为每次访问 <em>O</em>(1)。

<a id="b10"></a>

除了在应用程序对象中加入句柄，还可以在优先队列内部存储从应用程序对象到堆中数组下标的映射。这样做的优点是映射完全封装在优先队列内部，应用程序对象无需添加任何信息。缺点是建立和维护映射需要额外的开销。实现这种映射的一种选择是散列表（见[第 11 章](clrs-11.md)）。[<sup>1</sup>](clrs-6-notes.md#b5) 用散列表将对象映射到数组下标，额外所需的期望时间仅为 <em>O</em>(1)，但最坏情况时间可达 Θ(<em>n</em>)。

<a id="b11"></a>

下面来看如何用最大堆实现最大优先队列的各种操作。在前几节中，我们把数组元素视为待排序的键，隐含地假定所有附属数据都随相应的键一起移动。用堆实现优先队列时，我们把每个数组元素视为一个指向优先队列中某个对象的指针，这样，对象就相当于排序时的附属数据。我们还假定每个这样的对象都有一个 <em>key</em> 属性，决定该对象在堆中应处的位置。对于用数组 <em>A</em> 实现的堆，我们用 <em>A</em>\[<em>i</em>\].<em>key</em> 表示这一属性。

<a id="b12"></a>

过程 [MAX-HEAP-MAXIMUM](clrs-6-5.md#b14) 在 Θ(1) 时间内实现 MAXIMUM 操作，MAX-HEAP-EXTRACT-MAX 则实现 EXTRACT-MAX 操作。MAX-HEAP-EXTRACT-MAX 与 HEAPSORT 过程的 <strong>for</strong> 循环体（第 3–5 行）相似。我们隐含地假定 MAX-HEAPIFY 根据优先队列对象的 <em>key</em> 属性来比较这些对象。还假定 MAX-HEAPIFY 交换数组中的元素时，交换的是指针，同时也会更新对象和数组下标之间的映射。MAX-HEAP-EXTRACT-MAX 的运行时间为 <em>O</em>(lg <em>n</em>)，因为除了 MAX-HEAPIFY 所需的 <em>O</em>(lg <em>n</em>) 时间以及 MAX-HEAPIFY 内部将优先队列对象映射到数组下标所产生的开销外，它只需完成常量的工作。

<a id="b13"></a>

过程 [MAX-HEAP-INCREASE-KEY](clrs-6-5.md#b18) 实现了 INCREASE-KEY 操作。它首先确认新键 <em>k</em> 不会使对象 <em>x</em> 的键变小，如果没有问题，就把新键值赋给 <em>x</em>。接着，该过程找到对象 <em>x</em> 在数组中对应的下标 <em>i</em>，使得 <em>A</em>\[<em>i</em>\] 就是 <em>x</em>。由于增大 <em>A</em>\[<em>i</em>\] 的键可能违反最大堆性质，该过程随后沿着一条从这个结点通向根的简单路径向上查找，为增大后的键找到合适的位置。这种做法与 [INSERTION-SORT](clrs-2-1.md#b9) 的插入循环（第 5–7 行）类似。MAX-HEAP-INCREASE-KEY 沿着这条路径不断地将元素的键与其父结点的键进行比较。如果元素的键较大，就交换指针并继续向上查找。如果元素的键较小，就结束查找，因为此时最大堆性质已经成立。（精确的循环不变式见[练习 6.5-7](clrs-6-5.md#b29)。）与优先队列中的 MAX-HEAPIFY 一样，MAX-HEAP-INCREASE-KEY 在交换数组元素时也会更新从对象到数组下标的映射信息。[图 6.5](clrs-6-5.md#b25) 展示了一个 MAX-HEAP-INCREASE-KEY 操作的例子。在含有 <em>n</em> 个元素的堆上，除去将优先队列对象映射到数组下标的开销，MAX-HEAP-INCREASE-KEY 的运行时间为 <em>O</em>(lg <em>n</em>)，因为从第 3 行中更新的结点到根的路径长度为 <em>O</em>(lg <em>n</em>)。

<a id="b14"></a>

```
MAX-HEAP-MAXIMUM(A)
1  if A.heap-size < 1
2      error “heap underflow”
3  return A[1]
```

<a id="b15"></a>

```
MAX-HEAP-EXTRACT-MAX(A)
1  max = MAX-HEAP-MAXIMUM(A)
2  A[1] = A[A.heap-size]
3  A.heap-size = A.heap-size – 1
4  MAX-HEAPIFY(A, 1)
5  return max
```

<a id="b16"></a>

过程 [MAX-HEAP-INSERT](clrs-6-5.md#b19) 实现了 INSERT 操作。它的输入是实现最大堆的数组 <em>A</em>、要插入最大堆的新对象 <em>x</em> 和数组 <em>A</em> 的大小 <em>n</em>。该过程首先确认数组有空间容纳新元素，接着给树添加一个键为 –∞ 的新叶结点，从而扩大最大堆。然后，它调用 MAX-HEAP-INCREASE-KEY，将这个新元素的键设为正确的值，并维持最大堆性质。在含有 <em>n</em> 个元素的堆上，MAX-HEAP-INSERT 的运行时间为 <em>O</em>(lg <em>n</em>)，另加将优先队列对象映射到下标的开销。

<a id="b17"></a>

总之，在大小为 <em>n</em> 的集合上，用堆实现任意一种优先队列操作所需的时间均为 <em>O</em>(lg <em>n</em>)，另加将优先队列对象映射到数组下标的开销。

<a id="b18"></a>

```
MAX-HEAP-INCREASE-KEY(A, x, k)
1  if k < x.key
2      error “new key is smaller than current key”
3  x.key = k
4  find the index i in array A where object x occurs
5  while i > 1 and A[PARENT(i)].key < A[i].key
6      exchange A[i] with A[PARENT(i)], updating the information that maps priority queue objects to array indices
7      i = PARENT(i)
```

<a id="b19"></a>

```
MAX-HEAP-INSERT(A, x, n)
1  if A.heap-size == n
2      error “heap overflow”
3  A.heap-size = A.heap-size + 1
4  k = x.key
5  x.key = –∞
6  A[A.heap-size] = x
7  map x to index heap-size in the array
8  MAX-HEAP-INCREASE-KEY(A, x, k)
```

<a id="b20"></a>

### 练习

<a id="b21"></a>

<strong>6.5-1</strong> 假设最大优先队列中的对象仅为键。图示 MAX-HEAP-EXTRACT-MAX 在堆 <em>A</em> = 〈15, 13, 9, 5, 12, 8, 7, 4, 0, 6, 2, 1〉 上的执行过程。

<a id="b22"></a>

<strong>6.5-2</strong> 假设最大优先队列中的对象仅为键。图示 MAX-HEAP-INSERT(<em>A</em>, 10) 在堆 <em>A</em> = 〈15, 13, 9, 5, 12, 8, 7, 4, 0, 6, 2, 1〉 上的执行过程。

[答案](clrs-sup-3-s-6-5-2.md#b0) · [手册](clrs-sup-2-s-6-5-2.md#b0)

<a id="b23"></a>

<strong>6.5-3</strong> 用伪代码写出过程 MIN-HEAP-MINIMUM、MIN-HEAP-EXTRACT-MIN、MIN-HEAP-DECREASE-KEY 和 MIN-HEAP-INSERT，从而用最小堆实现最小优先队列。

<a id="b24"></a>

<strong>6.5-4</strong> 为最大堆中的过程 MAX-HEAP-DECREASE-KEY(<em>A</em>, <em>x</em>, <em>k</em>) 编写伪代码。你的过程的运行时间是多少？

[答案](clrs-sup-3-s-6-5-4.md#b0) · [手册](clrs-sup-2-s-6-5-4.md#b0)

<a id="b25"></a>

![Figure 6.5 The operation of MAX-HEAP-INCREASE-KEY. Only the key of each element in](../../assets/clrs/i4155.jpg)

<a id="b26"></a>

<strong>[图 6.5](clrs-6-5.md#b25)</strong> MAX-HEAP-INCREASE-KEY 的执行过程。图中只显示优先队列中各元素的键。每次迭代中，下标为 <em>i</em> 的结点用蓝色表示。(a) [图 6.4](clrs-6-4.md#b3)(a) 中的最大堆，<em>i</em> 指向键即将增大的结点。(b) 这个结点的键已增大到 15。(c) 第 5–7 行的 <strong>while</strong> 循环迭代一次后，这个结点与其父结点交换了键，下标 <em>i</em> 上移至父结点。(d) <strong>while</strong> 循环再迭代一次后的最大堆。此时，<em>A</em>\[PARENT(<em>i</em>)\] ≥ <em>A</em>\[<em>i</em>\]。最大堆性质现已成立，过程终止。

<a id="b27"></a>

<strong>6.5-5</strong> 既然第 8 行会把对象的键设为所需的值，MAX-HEAP-INSERT 为什么还要在第 5 行把插入对象的键设为 –∞？

[答案](clrs-sup-3-s-6-5-5.md#b0) · [手册](clrs-sup-2-s-6-5-5.md#b0)

<a id="b28"></a>

<strong>6.5-6</strong> Uriah 教授建议将 MAX-HEAP-INCREASE-KEY 第 5～7 行的 <strong>while</strong> 循环改为一次对 MAX-HEAPIFY 的调用。解释教授的想法有什么缺陷。

<a id="b29"></a>

<strong>6.5-7</strong> 利用下列循环不变式论证 MAX-HEAP-INCREASE-KEY 的正确性。

[答案](clrs-sup-3-s-6-5-7.md#b0) · [手册](clrs-sup-2-s-6-5-7.md#b0)

<a id="b30"></a>

在第 5～7 行 <strong>while</strong> 循环的每次迭代开始时，以下条件成立。

<a id="b31"></a>

a. 如果结点 PARENT(<em>i</em>) 和 LEFT(<em>i</em>) 都存在，则 <em>A</em>\[PARENT(<em>i</em>)\].<em>key</em> ≥ <em>A</em>\[LEFT(<em>i</em>)\].<em>key</em>。

<a id="b32"></a>

b. 如果结点 PARENT(<em>i</em>) 和 RIGHT(<em>i</em>) 都存在，则 <em>A</em>\[PARENT(<em>i</em>)\].<em>key</em> ≥ <em>A</em>\[RIGHT(<em>i</em>)\].<em>key</em>。

<a id="b33"></a>

c. 子数组 <em>A</em>\[1 : <em>A</em>.heap-<em>size</em>\] 满足最大堆性质，唯一可能违反该性质的情形是 <em>A</em>\[<em>i</em>\].<em>key</em> 可能大于 <em>A</em>\[PARENT(<em>i</em>)\].<em>key</em>。

<a id="b34"></a>

可以假设在调用 MAX-HEAP-INCREASE-KEY 时，子数组 <em>A</em>\[1 : <em>A</em>.heap-<em>size</em>\] 满足最大堆性质。

<a id="b35"></a>

<strong>6.5-8</strong> 即使不计更新对象到数组下标的映射所需的操作，MAX-HEAP-INCREASE-KEY 第 6 行的每次交换通常也需要 3 次赋值。说明如何借用 INSERTION-SORT 内层循环的思想，将这 3 次赋值减少到 1 次。

[答案](clrs-sup-3-s-6-5-8.md#b0) · [手册](clrs-sup-2-s-6-5-8.md#b0)

<a id="b36"></a>

<strong>6.5-9</strong> 说明如何用优先队列实现先进先出队列，再说明如何用优先队列实现栈。（队列和栈的定义见[第 10.1.3 节](clrs-10-1.md#b16)。）

[答案](clrs-sup-3-s-6-5-9.md#b0) · [手册](clrs-sup-2-s-6-5-9.md#b0)

<a id="b37"></a>

<strong>6.5-10</strong> 操作 MAX-HEAP-DELETE(<em>A</em>, <em>x</em>) 从最大堆 <em>A</em> 中删除对象 <em>x</em>。给出 MAX-HEAP-DELETE 在含 <em>n</em> 个元素的最大堆上的一种实现，使其运行时间为 <em>O</em>(lg <em>n</em>) 加上将优先队列中的对象映射到数组下标的开销。

[答案](clrs-sup-3-s-6-5-10.md#b0) · [手册](clrs-sup-2-s-6-5-10.md#b0)

<a id="b38"></a>

<strong>6.5-11</strong> 给出一个时间复杂度为 <em>O</em>(<em>n</em> lg <em>k</em>) 的算法，将 <em>k</em> 个已排序的表归并为一个有序表，其中 <em>n</em> 是所有输入表中的元素总数。（提示：用最小堆进行 <em>k</em> 路归并。）

[答案](clrs-sup-3-s-6-5-11.md#b0) · [手册](clrs-sup-2-s-6-5-11.md#b0)
