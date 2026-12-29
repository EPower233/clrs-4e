# 区间树

原版第 448–451 页 · [English](../en/clrs-sup-2-l-17-4.md) · [目录](../目录.md)

[教材](clrs-17-3.md#b0)

<a id="b0"></a>

维护一个由区间组成的集合。例如，时间区间的集合。

<a id="b1"></a>

用一个具有 i.low 和 i.high 属性的对象表示区间 i。

<a id="b2"></a>

![Diagram from Interval trees](../../assets/supfig/c080.svg)

<a id="b3"></a>

> ［保留在黑板上］

<a id="b4"></a>

区间树中的每个结点 x 都有属性 x.int，从而可以访问属性 x.int.low 和 x.int.high。

<a id="b5"></a>

### 操作

<a id="b6"></a>

- `INTERVAL-INSERT` (T, x)：x.int 已经填好。

<a id="b7"></a>

- `INTERVAL-DELETE`(T, x)

<a id="b8"></a>

- `INTERVAL-SEARCH` (T, i)：返回指向 T 中某个结点 x 的指针，使得 x.int 与区间 i 重叠。T 中任一满足重叠条件的结点均可。若 T 中没有这样的结点，则返回指向哨兵 T.nil 的指针。

<a id="b9"></a>

i 与 j 重叠，当且仅当 i.low ≤ j.high 且 j.low ≤ i.high。

<a id="b10"></a>

区间三分律：对于区间 i 和 i′，下列三种情况恰有一种成立：

<a id="b11"></a>

a. i 与 i′ 重叠。

<a id="b12"></a>

b. i 位于 i′ 左侧（i.high &lt; i′.low）。

<a id="b13"></a>

c. i 位于 i′ 右侧（i′.high &lt; i.low）。

<a id="b14"></a>

![Diagram from Interval trees](../../assets/supfig/c081.svg)

<a id="b15"></a>

> ［依次举例说明真包含、重叠但不是真包含、互不重叠这几种情况。］

<a id="b16"></a>

换个说法，i 与 j 不重叠，当且仅当 i.low &gt; j.high 或 j.low &gt; i.high。

<a id="b17"></a>

> ［将这一条保留在黑板上］

<a id="b18"></a>

回顾包含 4 个步骤的扩张方法。

<a id="b19"></a>

### 对于区间树

<a id="b20"></a>

基础数据结构：使用红黑树。

<a id="b21"></a>

- 每个结点 x 存有区间 x.int。

<a id="b22"></a>

- 以左端点（x.int.low）为键。

<a id="b23"></a>

- 中序遍历将按左端点的顺序列出各个区间。

<a id="b24"></a>

附加信息：每个结点 x 还存有

<a id="b25"></a>

x.max = max 端点值，取遍以如下结点为根的子树中的所有区间：x.

<a id="b26"></a>

![Diagram from Interval trees](../../assets/supfig/c082.svg)

<a id="b27"></a>

> ［图中未标明结点颜色，因为理解区间树的工作原理无须知道颜色。将图保留在黑板上。］

<a id="b28"></a>

$$
x.\mathit{max}=\mathit{max}\left\{\begin{array}{l}x.\mathit{int}.\mathit{high},\\x.\mathit{left}.\mathit{max},\\x.\mathit{right}.\mathit{max}\end{array}\right.
$$

<a id="b29"></a>

可能有 x.left.max &gt; x.right.max 吗？当然。区间在树中的位置仅由左端点决定，与右端点无关。

<a id="b30"></a>

#### 维护信息：

<a id="b31"></a>

- 这很容易，因为 x.max 只取决于：

<a id="b32"></a>

- x 中的信息：x.int.high

<a id="b33"></a>

- x.left 中的信息：x.left.max

<a id="b34"></a>

- x.right 中的信息：x.right.max

<a id="b35"></a>

- 应用上述定理。

<a id="b36"></a>

- 实际上，插入时可以在向下遍历的途中更新 max，而每次旋转时只需 O(1) 时间就能更新它。

<a id="b37"></a>

#### 设计新操作：

<a id="b38"></a>

```
INTERVAL-SEARCH(T, i)
  x = T.root
  while x ≠ T.nil and i does not overlap x.int
    if x.left ≠ T.nil and x.left.max ≥ i.low
      x = x.left  // 左子树中有重叠区间，或右子树中没有重叠区间
    else x = x.right // 左子树中没有重叠区间
  return x
```

<a id="b39"></a>

#### 示例

<a id="b40"></a>

查找与 \[14, 16\] 和 \[12, 14\] 重叠的区间。

<a id="b41"></a>

#### 时间

<a id="b42"></a>

$$
O(\lg  n) .
$$

<a id="b43"></a>

#### 正确性

<a id="b44"></a>

关键思想：每个结点的 2 个孩子中，只需检查 1 个。

<a id="b45"></a>

#### 定理

<a id="b46"></a>

> ［此处表述与教材不同。］

<a id="b47"></a>

如果查找向右走，则有两种可能：

<a id="b48"></a>

- 右子树中存在重叠区间，或者

<a id="b49"></a>

- 两棵子树中都不存在重叠区间。

<a id="b50"></a>

如果查找向左走，则有两种可能：

<a id="b51"></a>

- 左子树中存在重叠区间，或者

<a id="b52"></a>

- 两棵子树中都不存在重叠区间。

<a id="b53"></a>

证明　若查找向右走：

<a id="b54"></a>

- 如果右子树中存在重叠区间，证明就完成了。

<a id="b55"></a>

- 如果右子树中没有重叠区间，则要证明左子树中也没有重叠区间。向右走的原因是

<a id="b56"></a>

- x.left = T.nil ⇒ 左子树中没有重叠区间。

<a id="b57"></a>

或者

<a id="b58"></a>

- x.left.max &lt; i.low ⇒ 左子树中没有重叠区间。

<a id="b59"></a>

![区间树向右查找的条件](../../assets/supfig/c083-zh.svg)

<a id="b60"></a>

若查找向左走：

<a id="b61"></a>

- 如果左子树中存在重叠区间，证明就完成了。

<a id="b62"></a>

- 如果左子树中没有重叠区间，则要证明右子树中也没有重叠区间。

<a id="b63"></a>

- 向左走的原因是：

<a id="b64"></a>

$$
i.\mathrm{low} \le  x.\mathrm{left}.\max
$$

<a id="b65"></a>

= j.high，其中 j 是左子树中的某个区间.

<a id="b66"></a>

- 由于左子树中没有重叠区间，i 和 j 不重叠。

<a id="b67"></a>

- 回顾一下，两个区间不重叠的条件是

<a id="b68"></a>

i.low &gt; j.high 或 j.low &gt; i.high.

<a id="b69"></a>

- 由于 i.low ≤ j.high，必有 j.low &gt; i.high。

<a id="b70"></a>

- 现在考虑右子树中的任意区间 k。

<a id="b71"></a>

- 由于键是左端点，

<a id="b72"></a>

$$
\underbrace{j.\mathit{low}}_{\text{在左侧}}\le\underbrace{k.\mathit{low}}_{\text{在右侧}}.
$$

<a id="b73"></a>

- 因此，i.high &lt; j.low ≤ k.low。

<a id="b74"></a>

- 因此，i.high &lt; k.low。

<a id="b75"></a>

- 所以，i 与 k 不重叠。（定理）∎
