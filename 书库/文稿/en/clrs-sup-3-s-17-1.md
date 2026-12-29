# Solution to Problem 17-1

Source pages 260–261 · [中文](../zh/clrs-sup-3-s-17-1.md) · [目录](../目录.md)

[Question](clrs-17-problems.md#b0)

<a id="b0"></a>

<strong><em>a.</em></strong> Assume for the purpose of contradiction that there is no point of maximum overlap in an endpoint of a segment. The maximum overlap point p is in the interior of m segments. Actually, p is in the interior of the intersection of those m segments. Now look at one of the endpoints p′ of the intersection of the m segments. Point p′ has the same overlap as p because it is in the same intersection of m segments, and so p′ is also a point of maximum overlap. Moreover, p′ is in the endpoint of a segment (otherwise the intersection would not end there), which contradicts our assumption that there is no point of maximum overlap in an endpoint of a segment. Thus, there is always a point of maximum overlap which is an endpoint of one of the segments.

<a id="b1"></a>

<strong><em>b.</em></strong> Keep a balanced binary search tree of the endpoints. That is, to insert an interval, insert its endpoints separately. With each left endpoint e, associate a value p(e) = +1 (increasing the overlap by 1). With each right endpoint e associate a value p(e) = −1 (decreasing the overlap by 1). When multiple endpoints have the same value, insert all the left endpoints with that value before inserting any of the right endpoints with that value.

<a id="b2"></a>

Here’s some intuition. Let e<sub>1</sub>, e<sub>2</sub>, ..., e<sub>n</sub> be the sorted sequence of endpoints corresponding to the intervals (n/2 intervals, since each interval has two endpoints). Let s(i, j) denote the sum p(e<sub>i</sub>) + p(e<sub>i +1</sub>) + ⋯ + p(e<sub>j</sub>) for 1 ≤ i ≤ j ≤ n. We wish to find an i maximizing s(1, i).

<a id="b3"></a>

For each node x in the tree, let l(x) and r(x) be the indices in the sorted order of the leftmost and rightmost endpoints, respectively, in the subtree rooted at x. Then the subtree rooted at x contains the endpoints e<sub>l(x)</sub>, e<sub>l(x)+1</sub>, …, e<sub>r(x)</sub>.

<a id="b4"></a>

Each node x stores three new attributes. Store x.v = s(l(x), r(x)), the sum of the values of all nodes in the subtree rooted at x. Also store x.m, the maximum value obtained by the expression s(l(x), i) for any i in {l(x), l(x) + 1, …, r(x)}. Finally, store x.o as the value of i for which x.m achieves its maximum. For the sentinel, define T.nil.v = T.nil.m = 0.

<a id="b5"></a>

We can compute these attributes in a bottom-up fashion to satisfy the requirements of [Theorem 17.1](clrs-17-2.md#b13):

<a id="b6"></a>

$$
x.v = x.\mathrm{left}.v + p(x) + x.\mathrm{right}.v,\allowbreak
$$

<a id="b7"></a>

$$
x.m=\max\begin{cases} x.\mathit{left}.m&\text{(max is in }x\text{’s left subtree)},\\ x.\mathit{left}.v+p(x)&\text{(max is at }x\text{)},\\ x.\mathit{left}.v+p(x)+x.\mathit{right}.m&\text{(max is in }x\text{’s right subtree)}. \end{cases}
$$

<a id="b8"></a>

Computing x.v is straightforward. Computing x.m bears further explanation. Recall that it is the maximum value of the sum of the p values for the nodes in the subtree rooted at x, starting at the node for e<sub>l(x)</sub>, which is the leftmost endpoint in x’s subtree, and ending at any node for e<sub>i</sub> in x’s subtree. The endpoint e<sub>i</sub> that maximizes this sum—let’s call it $e_{i^{\ast}}$—corresponds to either a node in x’s left subtree, x itself, or a node in x’s right subtree. If $e_{i^{\ast}}$ corresponds to a node in x’s left subtree, then x.left.m represents a sum starting at the node for e<sub>l(x)</sub> and ending at a node in x’s left subtree, and hence x.m = x.left.m. If $e_{i^{\ast}}$ corresponds to x itself, then x.m represents the sum of all p values in x’s left subtree, plus p(x), so that x.m = x.left.v + p(x). Finally, if $e_{i^{\ast}}$ corresponds to a node in x’s right subtree, then x.m represents the sum of all p values in x’s left subtree, plus p(x), plus the sum of some subset of p values in x’s right subtree. Moreover, the values taken from x’s right subtree must start from the leftmost endpoint stored in the right subtree. To maximize this sum, we need to maximize the sum from the right subtree, and that value is precisely x.right.m. Hence, in this case, x.m = x.left.v + p(x) + x.right.m.

<a id="b9"></a>

Once we understand how to compute x.m, it is straightforward to compute x.o from the information in x and its two children. Thus, we can implement the operations as follows:

<a id="b10"></a>

- `INTERVAL-INSERT`: insert two nodes, one for each endpoint of the interval.

<a id="b11"></a>

- `INTERVAL-DELETE`: delete the two nodes representing the interval endpoints.

<a id="b12"></a>

- `FIND-POM`: return the interval whose endpoint is represented by T.root.o.

<a id="b13"></a>

Because of how we have defined the new attributes, [Theorem 17.1](clrs-17-2.md#b13) says that each operation runs in O(lg n) time. In fact, `FIND-POM` takes only O(1) time.
