# 练习 17.3-5 解答

原版第 258–259 页 · [English](../en/clrs-sup-3-s-17-3-5.md) · [目录](../目录.md)

[原题](clrs-17-3.md#b53)

<a id="b0"></a>

1\. 基础数据结构采用一棵红黑树，把集合中的数直接存放为结点的键。

<a id="b1"></a>

这样，`SEARCH` 就是二叉搜索树的普通 `TREE-SEARCH` 过程，在红黑树上的运行时间为 O(lg n)。

<a id="b2"></a>

2\. 为扩充红黑树，在每个结点 x 中增加以下属性。

<a id="b3"></a>

- x.min-gap 存放以 x 为根的子树中的最小间距，即以 x 为根的子树中最接近的两个数之差的绝对值。如果 x 是叶结点（其孩子均为 T.nil），令 x.min-gap = ∞。

<a id="b4"></a>

- x.min-val 存放以 x 为根的子树中的最小值（键）。

<a id="b5"></a>

- x.max-val 存放以 x 为根的子树中的最大值（键）。

<a id="b6"></a>

3\. 信息的维护。树中新增的三个属性都可以根据结点及其孩子中的信息计算出来。因此，根据[定理 17.1](clrs-17-2.md#b13)，在插入和删除期间维护这些属性不会影响 O(lg n) 的运行时间。

<a id="b7"></a>

$$
\begin{aligned}x.\mathit{min\text{-}val}&=\begin{cases} x.\mathit{left}.\mathit{min\text{-}val}&\text{若有左子树},\\ x.\mathit{key}&\text{其他情况}, \end{cases}\\[5pt] x.\mathit{max\text{-}val}&=\begin{cases} x.\mathit{right}.\mathit{max\text{-}val}&\text{若有右子树},\\ x.\mathit{key}&\text{其他情况}, \end{cases}\\[5pt] x.\mathit{min\text{-}gap}&=\min\begin{cases} x.\mathit{left}.\mathit{min\text{-}gap}&\text{（无左子树时取 }\infty\text{）},\\ x.\mathit{right}.\mathit{min\text{-}gap}&\text{（无右子树时取 }\infty\text{）},\\ x.\mathit{key}-x.\mathit{left}.\mathit{max\text{-}val}&\text{（无左子树时取 }\infty\text{）},\\ x.\mathit{right}.\mathit{min\text{-}val}-x.\mathit{key}&\text{（无右子树时取 }\infty\text{）}. \end{cases}\end{aligned}
$$

<a id="b8"></a>

实际上，定义 min-val 和 max-val 属性，正是为了能够根据结点及其孩子中的信息计算 min-gap。

<a id="b9"></a>

4\. 新操作 `MIN-GAP` 只需返回树根中存储的 min-gap。因此，它的运行时间为 O(1)。

<a id="b10"></a>

另外还可以在 O(lg n) 时间内找出最接近的两个数（练习没有要求这一点）。从根开始，追踪最小间距（即根中存放的值）的来源。在每个结点 x 处，模拟 x.min-gap 的计算过程，确定 x.min-gap 来自何处。若来自某棵子树的 min-gap 属性，就在该子树中继续查找。若由 x 的键与另一个数计算得到，那么 x 的键和那个数就是最接近的两个数。
