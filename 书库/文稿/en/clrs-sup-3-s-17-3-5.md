# Solution to Exercise 17.3-5

Source pages 258–259 · [中文](../zh/clrs-sup-3-s-17-3-5.md) · [目录](../目录.md)

[Question](clrs-17-3.md#b53)

<a id="b0"></a>

1\. Underlying data structure: A red-black tree in which the numbers in the set are stored simply as the keys of the nodes.

<a id="b1"></a>

`SEARCH` is then just the ordinary `TREE-SEARCH` for binary search trees, which runs in O(lg n) time on red-black trees.

<a id="b2"></a>

2\. Additional information: The red-black tree is augmented by the following attributes in each node x:

<a id="b3"></a>

- x.min-<em>gap</em> contains the minimum gap in the subtree rooted at x. It has the magnitude of the difference of the two closest numbers in the subtree rooted at x. If x is a leaf (its children are all T.nil), let x.min-<em>gap</em> = ∞.

<a id="b4"></a>

- x.min-<em>val</em> contains the minimum value (key) in the subtree rooted at x.

<a id="b5"></a>

- x.max-<em>val</em> contains the maximum value (key) in the subtree rooted at x.

<a id="b6"></a>

3\. Maintaining the information: The three attributes added to the tree can each be computed from information in the node and its children. Hence by [Theorem 17.1](clrs-17-2.md#b13), they can be maintained during insertion and deletion without affecting the O(lg n) running time:

<a id="b7"></a>

$$
\begin{aligned}x.\mathit{min\text{-}val}&=\begin{cases} x.\mathit{left}.\mathit{min\text{-}val}&\text{if there is a left subtree},\\ x.\mathit{key}&\text{otherwise}, \end{cases}\\[5pt] x.\mathit{max\text{-}val}&=\begin{cases} x.\mathit{right}.\mathit{max\text{-}val}&\text{if there is a right subtree},\\ x.\mathit{key}&\text{otherwise}, \end{cases}\\[5pt] x.\mathit{min\text{-}gap}&=\min\begin{cases} x.\mathit{left}.\mathit{min\text{-}gap}&(\infty\text{ if no left subtree}),\\ x.\mathit{right}.\mathit{min\text{-}gap}&(\infty\text{ if no right subtree}),\\ x.\mathit{key}-x.\mathit{left}.\mathit{max\text{-}val}&(\infty\text{ if no left subtree}),\\ x.\mathit{right}.\mathit{min\text{-}val}-x.\mathit{key}&(\infty\text{ if no right subtree}). \end{cases}\end{aligned}
$$

<a id="b8"></a>

In fact, the reason for defining the <em>min</em>-<em>val</em> and <em>max</em>-<em>val</em> attributes is to make it possible to compute <em>min</em>-<em>gap</em> from information at the node and its children.

<a id="b9"></a>

4\. New operation: `MIN-GAP` simply returns the <em>min</em>-<em>gap</em> stored at the tree root. Thus, its running time is O(1).

<a id="b10"></a>

Note that in addition (not asked for in the exercise), it is possible to find the two closest numbers in O(lg n) time. Starting from the root, look for where the minimum gap (the one stored at the root) came from. At each node x, simulate the computation of x.min-<em>gap</em> to figure out where x.min-<em>gap</em> came from. If it came from a subtree’s <em>min</em>-<em>gap</em> attribute, continue the search in that subtree. If it came from a computation with x’s key, then x and that other number are the closest numbers.
