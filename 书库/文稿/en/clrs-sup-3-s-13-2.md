# Solution to Problem 13-2

Source pages 175–176 · [中文](../zh/clrs-sup-3-s-13-2.md) · [目录](../目录.md)

[Question](clrs-13-problems.md#b11)

<a id="b0"></a>

<strong><em>a.</em></strong> An empty red-black tree has T.bh = 0. A red-black tree’s black-height increases only upon an `RB-INSERT` operation that has to recolor a red root to black, in which case T.bh increases by 1. A red-black tree’s black-height decreases only upon an `RB-DELETE` operation in which the node x with the extra black goes all the way up to the root, when T.bh decreases by 1. In these cases, the additional running time is just a constant.

<a id="b1"></a>

In order to determine the black-height of each node visited while descending through a red-black tree, maintain a running black-height, say b, initialized to T.bh + 1 before visiting the root. Upon visiting a black node, immediately decrement b; the black-height of the black node is then b. Upon visiting a red node, leave b alone, and the black-height of the red node is b. We have to initialize b to T.bh + 1 instead of T.bh so that the root has the correct black-height. The additional time required is just a constant per node.

<a id="b2"></a>

<strong><em>b.</em></strong> Starting at T<sub>1</sub>.root, descend through T<sub>1</sub>, going right at each node that has a right child, and otherwise going left. Use the method from the solution to part (a) to determine the black-height of each node. Upon encountering a black node in T<sub>1</sub> whose black-height is T<sub>2</sub>.bh, stop: that is the node y being searched for. Because the search starts at T<sub>1</sub>.root and descends down, it takes O(lg n) time.

<a id="b3"></a>

<strong><em>c.</em></strong> Start by creating a new tree T′ with root x, x.left = y, and x.right = T<sub>2</sub>.root. Since x<sub>1</sub>.key ≤ x.key ≤ x<sub>2</sub>.key for all nodes x<sub>1</sub> in T<sub>1</sub> and x<sub>2</sub> in T<sub>2</sub>, tree T′ is a binary search tree. Replace node y within T<sub>1</sub> by node x. This operation just changes pointers in x, y, y.left, y.right, and T<sub>2</sub>.root, taking O(1) time.

<a id="b4"></a>

<strong><em>d.</em></strong> To ensure that properties 1, 3, and 5 hold, color x red. Since T<sub>2</sub>.root has the same black-height as y, and they are both children of x, coloring x red keeps every node as either red or black (property 1) and it keeps the black-heights consistent throughout the tree (property 5). No leaves change, so that property 3 is maintained as well.

<a id="b5"></a>

If x happens to be the root of the new tree, recoloring it as black restores property 2. If x.p happens to be red, then calling `RB-INSERT-FIXUP`(T<sub>1</sub>, x) restores all the red-black properties in O(lg n) time.

<a id="b6"></a>

<strong><em>e.</em></strong> If T<sub>1</sub>.bh ≤ T<sub>2</sub>.bh, then find a black node in T<sub>2</sub> with the largest key from among those nodes in T<sub>2</sub> whose black-height is T<sub>1</sub>.bh. Do so by descending from T<sub>2</sub>.root, going left at each node that has a left child, and otherwise going right, until finding a black node whose black-height is T<sub>1</sub>.bh. Call that node y. Then create a new tree T′ with root x, x.left = T<sub>1</sub>.root, and x.right = y. Replace node y within T<sub>2</sub> by node x.

> 校注　本问与 (b) 问左右对称，须在 T₂ 中黑高符合要求的黑结点中选键最小的一个。原页把“最小”印成了“最大”，后文沿左侧下降的描述与选最小键一致。

<a id="b7"></a>

<strong><em>f.</em></strong> There is no additional asymptotic cost to maintaining the bh attribute for a red-black tree. Finding the node y takes O(lg n) time, replacing node y takes O(1) time, and restoring the red-black properties takes O(lg n) time. Thus, `RB-JOIN` takes O(lg n) time.
