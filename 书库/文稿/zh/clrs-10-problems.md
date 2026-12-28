# 思考题

原版第 363–367 页 · [English](../en/clrs-10-problems.md) · [目录](../目录.md)

<a id="b0"></a>

10-1 各种链表的比较

<a id="b1"></a>

对于下表中的 4 种链表，表中所列的各项动态集合操作的渐近最坏情况运行时间分别是多少？

<a id="b2"></a>

|   | 无序单链表 | 有序单链表 | 无序双向链表 | 有序双向链表 |
| --- | --- | --- | --- | --- |
| SEARCH |   |   |   |   |
| 插入 |   |   |   |   |
| 删除 |   |   |   |   |
| 后继 |   |   |   |   |
| 前驱 |   |   |   |   |
| MINIMUM |   |   |   |   |
| MAXIMUM |   |   |   |   |

<a id="b3"></a>

10-2 用链表实现可合并堆

<a id="b4"></a>

可合并堆支持下列操作：MAKE-HEAP（创建一个空的可合并堆）、INSERT、MINIMUM、EXTRACT-MIN 和 UNION。[<sup>1</sup>](clrs-10-notes.md#b3)说明在以下各种情况下如何用链表实现可合并堆。尽量提高每项操作的效率。根据操作所涉及的一个或多个动态集合的大小，分析每项操作的运行时间。

<a id="b5"></a>

a. 链表有序。

<a id="b6"></a>

b. 链表无序。

<a id="b7"></a>

c. 链表无序，且待合并的动态集合互不相交。

<a id="b8"></a>

10-3 查找有序紧凑链表

[答案](clrs-sup-3-s-10-3.md#b0) · [手册](clrs-sup-2-s-10-3.md#b0)

<a id="b9"></a>

可以用两个数组 <em>key</em> 和 <em>next</em> 表示一个单链表。给定某个元素的下标 <em>i</em>，其值存放在 <em>key</em>\[<em>i</em>\] 中，后继的下标由 <em>next</em>\[<em>i</em>\] 给出，对最后一个元素有 <em>next</em>\[<em>i</em>\] = NIL。此外还需要表中首个元素的下标 <em>head</em>。对于以这种方式存储的含 <em>n</em> 个元素的链表，若它只占用数组 <em>key</em> 和 <em>next</em> 中从 1 到 <em>n</em> 的位置，就称它为紧凑链表。

<a id="b10"></a>

假设所有键互异，并且紧凑链表已经排好序，即对所有满足 <em>next</em>\[<em>i</em>\] ≠ NIL 的 <em>i</em> = 1, 2，…，<em>n</em>，都有 <em>key</em>\[<em>i</em>\] &lt; <em>key</em>\[<em>next</em>\[<em>i</em>\]\]。在这些假设下，你将证明随机化算法 COMPACT-LIST-SEARCH 在链表中查找键 <em>k</em> 的期望时间为 O(√n)。

<a id="b11"></a>

```
COMPACT-LIST-SEARCH(key, next, head, n, k)
 1  i = head
 2  while i ≠ NIL and key[i] < k
 3      j = RANDOM(1, n)
 4      if key[i] < key[j] and key[j] ≤ k
 5          i = j
 6          if key[i] == k
 7              return i
 8      i = next[i]
 9  if i == NIL or key[i] > k
10      return NIL
11  else return i
```

<a id="b12"></a>

如果忽略该过程的第 3～7 行，就会看出这是一个普通的有序链表查找算法，其中下标 <em>i</em> 依次指向链表的各个位置。一旦下标 <em>i</em>“越过”表尾或满足 <em>key</em>\[<em>i</em>\] ≥ <em>k</em>，查找便终止。在后一种情况下，若 <em>key</em>\[<em>i</em>\] = <em>k</em>，过程就找到了值为 <em>k</em> 的键。若 <em>key</em>\[<em>i</em>\] &gt; <em>k</em>，则继续查找也绝不可能找到值为 <em>k</em> 的键，因而终止查找是正确的做法。

<a id="b13"></a>

第 3～7 行尝试向前跳到一个随机选取的位置 <em>j</em>。当 <em>key</em>\[<em>j</em>\] 大于 <em>key</em>\[<em>i</em>\] 且不大于 <em>k</em> 时，这样的跳跃就有帮助。在这种情况下，<em>j</em> 所标记的链表位置是普通链表查找过程中 <em>i</em> 会到达的位置。由于链表是紧凑的，可以断定在 1 到 <em>n</em> 之间任取一个 <em>j</em>，都能用它作为下标找到表中的某个元素。

<a id="b14"></a>

我们不直接分析 COMPACT-LIST-SEARCH 的性能，而请你分析一个相关的算法 COMPACT-LIST-SEARCH，它分别执行两个循环。这个算法多了一个参数 <em>t</em>，用于指定第一个循环的迭代次数上界。

<a id="b15"></a>

```
COMPACT-LIST-SEARCH′ (key, next, head, n, k, t)
 1  i = head
 2  for q = 1 to t
 3      j = RANDOM(1, n)
 4      if key[i] < key[j] and key[j] ≤ k
 5          i = j
 6          if key[i] == k
 7              return i
 8  while i ≠ NIL and key[i] < k
 9      i = next[i]
10  if i == NIL or key[i] > k
11      return NIL
12  else return i
```

<a id="b16"></a>

为了比较这两个算法的执行过程，假设两个算法依次调用 RANDOM(1, <em>n</em>) 时产生相同的整数序列。

<a id="b17"></a>

a. 论证无论 <em>t</em> 取何值，COMPACT-LIST-SEARCH(<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>) 和 COMPACT-LIST-SEARCH′ (<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>, <em>t</em>) 都会返回相同的结果，且 COMPACT-LIST-SEARCH 第 2～8 行的 <strong>while</strong> 循环的迭代次数至多为 COMPACT-LIST-SEARCH′ 中 <strong>for</strong> 循环和 <strong>while</strong> 循环的迭代次数之和。

<a id="b18"></a>

在调用 COMPACT-LIST-SEARCH′ (<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>, <em>t</em>) 时，设随机变量 <em>X</em><sub><em>t</em></sub> 表示第 2～7 行的 <strong>for</strong> 循环迭代 <em>t</em> 次后，从位置 <em>i</em> 到目标键 <em>k</em> 在链表上的距离（即沿 <em>next</em> 指针链计算的距离）。

<a id="b19"></a>

b. 论证 COMPACT-LIST-SEARCH′ (<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>, <em>t</em>) 的期望运行时间为 <em>O</em>(<em>t</em> + E\[<em>X</em><sub><em>t</em></sub>\])。

<a id="b20"></a>

c. 证明 E\[X<sub>t</sub>\] = ∑<sub>r=1</sub><sup>n</sup> (1−r/n)<sup>t</sup>。（提示：使用第 1193 页的式 (C.28)。）

<a id="b21"></a>

d. 证明 ∑<sub>r=0</sub><sup>n−1</sup> r<sup>t</sup> ≤ n<sup>t+1</sup>/(t + 1)。（提示：使用第 1150 页的不等式 (A.18)。）

<a id="b22"></a>

e. 证明 E\[<em>X</em><sub><em>t</em></sub>\] ≤ <em>n</em>/(<em>t</em> + 1)。

<a id="b23"></a>

f. 证明 COMPACT-LIST-SEARCH′ (<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>, <em>t</em>) 的期望运行时间为 <em>O</em>(<em>t</em> + <em>n</em>/<em>t</em>)。

<a id="b24"></a>

g. 由此得出结论，COMPACT-LIST-SEARCH 的期望运行时间为 O(√n)。

<a id="b25"></a>

h. 在 COMPACT-LIST-SEARCH 中，为什么要假设所有键都互不相同？论证当链表中有重复键值时，随机跳跃未必能改善渐近性能。
