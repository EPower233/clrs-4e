# Problems

Source page 653 · [中文](../zh/clrs-17-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>17-1 Point of maximum overlap</em></strong>

[Solution](clrs-sup-3-s-17-1.md#b0) · [Manual](clrs-sup-2-s-17-1.md#b0)

<a id="b1"></a>

You wish to keep track of a <strong><em>point of maximum overlap</em></strong> in a set of intervals—a point with the largest number of intervals in the set that overlap it.

<a id="b2"></a>

<strong><em>a.</em></strong> Show that there is always a point of maximum overlap that is an endpoint of one of the intervals.

<a id="b3"></a>

<strong><em>b.</em></strong> Design a data structure that efficiently supports the operations INTERVAL-INSERT, INTERVAL-DELETE, and FIND-POM, which returns a point of maximum overlap. (<em>Hint</em>: Keep a red-black tree of all the endpoints. Associate a value of +1 with each left endpoint, and associate a value of −1 with each right endpoint. Augment each node of the tree with some extra information to maintain the point of maximum overlap.)

<a id="b4"></a>

<strong><em>17-2 Josephus permutation</em></strong>

[Solution](clrs-sup-3-s-17-2.md#b0) · [Manual](clrs-sup-2-s-17-2.md#b0)

<a id="b5"></a>

We define the <strong><em>Josephus problem</em></strong> as follows. A group of <em>n</em> people form a circle, and we are given a positive integer <em>m</em> ≤ <em>n</em>. Beginning with a designated first person, proceed around the circle, removing every <em>m</em>th person. After each person is removed, counting continues around the circle that remains. This process continues until nobody remains in the circle. The order in which the people are removed from the circle defines the <strong>(<em>n</em>, <em>m</em>)-<em>Josephus permutation</em></strong> of the integers 1, 2, … , <em>n</em>. For example, the (7, 3)-Josephus permutation is 〈3, 6, 2, 7, 5, 1, 4〉.

<a id="b6"></a>

<strong><em>a.</em></strong> Suppose that <em>m</em> is a constant. Describe an <em>O</em>(<em>n</em>)-time algorithm that, given an integer <em>n</em>, outputs the (<em>n</em>, <em>m</em>)-Josephus permutation.

<a id="b7"></a>

<strong><em>b.</em></strong> Suppose that <em>m</em> is not necessarily a constant. Describe an <em>O</em>(<em>n</em> lg <em>n</em>)-time algorithm that, given integers <em>n</em> and <em>m</em>, outputs the (<em>n</em>, <em>m</em>)-Josephus permutation.
