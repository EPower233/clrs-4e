# Solution to Problem 17-2

Source pages 463–464 · [中文](../zh/clrs-sup-2-s-17-2.md) · [目录](../目录.md)

[Question](clrs-17-problems.md#b4)

<a id="b0"></a>

<strong><em>a.</em></strong> Use a circular linked list in which each element has two attributes, <em>key</em> and <em>next</em>. At the beginning, initialize the list to contain the keys 1, 2, …, n in that order. This initialization takes O(n) time, since there is only a constant amount of work per element (i.e., setting its <em>key</em> and its <em>next</em> attributes). Make the list circular by letting the <em>next</em> attribute of the last element point to the first element.

<a id="b1"></a>

Then, start scanning the list from the beginning. Output and then delete every mth element, until the list becomes empty. (The scan needs to keep track of the current element and its predecessor so that the <em>next</em> attribute of the predecessor can be updated to skip over the deleted element. Alternatively, the circular linked list could be doubly linked.) The output sequence is the (n, m)-Josephus permutation. This process takes O(m) time per element, for a total time of O(mn). Since m is a constant, we get O(mn) = O(n) time, as required.

<a id="b2"></a>

<strong><em>b.</em></strong> We can use an order-statistic tree, straight out of [Section 17.1](clrs-17-1.md). Why? Suppose that we are at a particular spot in the permutation, and let’s say that it’s the j th largest remaining person. Suppose that there are k ≤ n people remaining. Then we remove person j, decrement k to reflect having removed this person, and then go on to the (j + m − 1)th largest remaining person (subtract 1 because we have just removed the j th largest). But that assumes that j + m ≤ k. If not, then we use a little modular arithmetic, as shown below.

<a id="b3"></a>

In detail, we use an order-statistic tree T, and we call the procedures OS-`INSERT`, `OS-DELETE`, `OS-RANK`, and `OS-SELECT`:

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

The above procedure is easier to understand. Here’s a streamlined version:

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

Either way, it takes O(n lg n) time to build up the order-statistic tree T, followed by O(n) calls to the order-statistic-tree procedures, each of which takes O(lg n) time. Thus, the total time is O(n lg n).
