# 思考题 17-2 解答

原版第 261–262 页 · [English](../en/clrs-sup-3-s-17-2.md) · [目录](../目录.md)

[原题](clrs-17-problems.md#b4)

<a id="b0"></a>

a. 使用循环链表，每个元素都有 key 和 next 两个属性。初始时，令链表依次包含键 1, 2, …, n。初始化需要 O(n) 时间，因为每个元素只需做常数的工作（即设置其 key 和 next 属性）。让最后一个元素的 next 属性指向第一个元素，就使链表成为循环链表。

<a id="b1"></a>

然后从表头开始扫描链表，每数到第 m 个元素就将它输出并删除，直到链表为空。（扫描时需要跟踪当前元素及其前驱，以便更新前驱的 next 属性，跳过已删除的元素。也可以使用循环双向链表。）输出序列就是 (n, m) 约瑟夫排列。这个过程处理每个元素需要 O(m) 时间，总共需要 O(mn) 时间。由于 m 是常数，得到所要求的 O(mn) = O(n) 时间。

<a id="b2"></a>

b. 可以直接使用[第 17.1 节](clrs-17-1.md)的顺序统计树。为什么？假设当前来到排列中的某个位置，对应剩余人员中编号第 j 大的人。设还剩 k ≤ n 人。移除第 j 个人后，将 k 减 1 以反映人数的减少，再转到剩余人员中编号第 (j + m − 1) 大的人（减去 1 是因为刚刚移除了编号第 j 大的人）。不过这里假设了 j + m ≤ k。若该条件不成立，就用下面所示的简单模运算处理。

<a id="b3"></a>

具体来说，使用一棵顺序统计树 T，并调用过程 OS-`INSERT`、`OS-DELETE`、`OS-RANK` 和 `OS-SELECT`。

<a id="b4"></a>

```
JOSEPHUS(n, m)
  initialize T to be empty
  for j = 1 to n
    create a node x with x.key = j
    OS-INSERT(T, x)
  k = n
  j = m
  while k > 2
    x = OS-SELECT(T.root, j)
    print x.key
    OS-DELETE(T, x)
    k = k − 1
    j = ((j + m − 2) mod k) + 1
  print OS-SELECT(T.root, 1).key
```

<a id="b5"></a>

上面的过程比较容易理解。下面给出一个精简版本。

<a id="b6"></a>

```
JOSEPHUS(n, m)
  initialize T to be empty
  for j = 1 to n
    create a node x with x.key = j
    OS-INSERT(T, x)
  j = 1
  for k = n downto 1
    j = ((j + m − 2) mod k) + 1
    x = OS-SELECT(T.root, j)
    print x.key
    OS-DELETE(T, x)
```

<a id="b7"></a>

无论采用哪种写法，构造顺序统计树 T 都需要 O(n lg n) 时间，接着调用 O(n) 次顺序统计树的过程，每次调用需要 O(lg n) 时间。因此，总时间为 O(n lg n)。
