# 动态顺序统计量

原版第 202–206 页 · [English](../en/clrs-sup-1-l-17-2.md) · [目录](../目录.md)

[教材](clrs-17-1.md#b0)

<a id="b0"></a>

除红黑树通常支持的动态集合操作外，我们还希望支持以下操作。

<a id="b1"></a>

- `OS-SELECT`(x, i) 返回一个指针，指向以 x 为根的子树中包含第 i 小的键的结点。

<a id="b2"></a>

- `OS-RANK`(T, x) 返回 x 在中序遍历 T 所确定的线性次序中的秩。

<a id="b3"></a>

通过在每个结点 x 中存储下列信息来扩张红黑树。

<a id="b4"></a>

x.size = 以下列结点为根的子树中的结点数，根为 x.

<a id="b5"></a>

- 包括 x 本身。

<a id="b6"></a>

- 不包括叶结点（哨兵）。

<a id="b7"></a>

对哨兵定义 T.nil.size = 0。

<a id="b8"></a>

于是 x.size = x.left.size + x.right.size + 1。

<a id="b9"></a>

![Diagram from Dynamic order statistics](../../assets/supfig/c076.svg)

<a id="b10"></a>

> \[上例中可忽略颜色，不过图中仍用“R”和“B”标出了一种合法的着色。i 和 r 的值供下例使用。\]

<a id="b11"></a>

注意，键可以重复。秩根据中序遍历中的位置来定义。因此，如果把 D 改成 C，那么原来的 C 的秩是 2，由 D 改成的 C 的秩是 3。

<a id="b12"></a>

### 查找给定秩的元素

<a id="b13"></a>

```
OS-SELECT(x, i)
  r = x.left.size + 1  // x 在以 x 为根的子树中的秩
  if i == r
    return x
  elseif i < r
    return OS-SELECT(x.left, i)
  else return OS-SELECT(x.right, i − r)
```

<a id="b14"></a>

初始调用为 `OS-SELECT`(T.root, i)

<a id="b15"></a>

试执行 `OS-SELECT`(T.root, 5)。

<a id="b16"></a>

> \[各个值见上图。该调用返回键为 H 的结点。`OS-SELECT`(T.root, 3) 返回键为 D 的结点。`OS-SELECT`(T.root, 7) 返回键为 P 的结点。\]

<a id="b17"></a>

#### 正确性

<a id="b18"></a>

r = x 在以 x 为根的子树中的秩。

<a id="b19"></a>

- 如果 i = r，那么要找的就是 x。

<a id="b20"></a>

- 如果 i &lt; r，那么第 i 小的元素在 x 的左子树中，要找的是这棵左子树中第 i 小的元素。

<a id="b21"></a>

- 如果 i &gt; r，那么第 i 小的元素在 x 的右子树中，但需要减去 x 的子树中排在 x 的右子树所有元素之前的那 r 个元素。

<a id="b22"></a>

- 与随机化的 `SELECT` 算法类似。

<a id="b23"></a>

#### 分析

<a id="b24"></a>

每次递归调用都下降一层。红黑树有 O(lg n) 层，所以共调用 O(lg n) 次 ⇒ O(lg n) 时间。

<a id="b25"></a>

### 确定一个元素的秩

<a id="b26"></a>

```
OS-RANK(T, x)
  r = x.left.size + 1  // x 在以 x 为根的子树中的秩
  y = x  // 正在考察的子树的根
  while y ≠ T.root
    if y == y.p.right  // 如果是右子树的根……
      r = r + y.p.left.size + 1 // ……则加上父结点及其左子树中的结点数
    y = y.p  // 让 y 朝根结点移动
  return r
```

<a id="b27"></a>

以结点 D 为例演示。

<a id="b28"></a>

为什么这样做是正确的？

<a id="b29"></a>

> <strong>循环不变式：</strong> 在 <strong>while</strong> 循环每次迭代开始时，r = x.key 在以 y 为根的子树中的秩。

<a id="b30"></a>

<strong>初始化：</strong> 初始时，r = x.key 在以 x 为根的子树中的秩，且 y = x。

<a id="b31"></a>

<strong>终止：</strong> 每次迭代都使 y 向根移动，循环的终止条件是 y = T.root ⇒ 循环终止时，以 y 为根的子树就是整棵树。因此，r = x.key 在整棵树中的秩。

<a id="b32"></a>

<strong>保持：</strong> 每次迭代结束时，令 y = y.p。因此要证明，若在循环体开始时，r = x.key 在以 y 为根的子树中的秩，那么在循环体结束时，r = x.key 在以 y.p 为根的子树中的秩。

<a id="b33"></a>

![Diagram from Dynamic order statistics](../../assets/supfig/c077.svg)

<a id="b34"></a>

> \[r = 在以 y 为根的子树中，中序遍历时排在 x 之前的结点数\]

<a id="b35"></a>

需要把以 y 的兄弟结点为根的子树中的结点计入。

<a id="b36"></a>

- 如果 y 是左孩子，那么以其兄弟结点为根的子树排在 y 的子树中所有结点之后 ⇒ 无须改变 r。

<a id="b37"></a>

- 如果 y 是右孩子，那么以 y 的兄弟结点为根的子树中的所有结点，都排在 y 的子树中所有结点之前 ⇒ 将以 y 的兄弟结点为根的子树的规模加到 r 上，再为 y.p 加 1。

<a id="b38"></a>

![Diagram from Dynamic order statistics](../../assets/supfig/c078.svg)

<a id="b39"></a>

#### 分析

<a id="b40"></a>

每次迭代 y 上移一层 ⇒ O(lg n) 时间。

<a id="b41"></a>

### 维护子树大小

<a id="b42"></a>

- 在插入和删除操作期间需要维护 size 属性。

<a id="b43"></a>

- 必须高效地维护这些属性。否则，可能不得不全部重新计算，代价为 Ω(n)。

<a id="b44"></a>

下面说明如何维护这些属性，同时保持插入和删除的时间为 O(lg n)。

<a id="b45"></a>

#### 插入

<a id="b46"></a>

- 沿树向下查找时，我们知道新结点将成为沿途访问的每个结点的后代，也只会成为这些结点的后代。因此，将访问到的每个结点的 size 属性加 1。

<a id="b47"></a>

- 然后进入修复阶段。

<a id="b48"></a>

- 沿树向上移动。

<a id="b49"></a>

- 改变颜色 O(lg n) 次。

<a id="b50"></a>

- 旋转次数 ≤ 2。

<a id="b51"></a>

- 改变颜色不影响子树的规模。

<a id="b52"></a>

- 旋转却会影响！

<a id="b53"></a>

- 但根据原来的子树规模和孩子的子树规模，就能确定新的子树规模。

<a id="b54"></a>

![Diagram from Dynamic order statistics](../../assets/supfig/c079.svg)

<a id="b55"></a>

$$
y.\mathrm{size} = x.\mathrm{size}
$$

<a id="b56"></a>

$$
x.\mathrm{size} = x.\mathrm{left}.\mathrm{size} + x.\mathrm{right}.\mathrm{size} + 1
$$

<a id="b57"></a>

- 右旋的情况类似。

<a id="b58"></a>

- 因此，每次旋转只需 O(1) 时间就能完成更新 ⇒ O(1) 是修复阶段更新 size 属性所花的总时间。

<a id="b59"></a>

- 因此，插入需要 O(lg n) 时间。

<a id="b60"></a>

#### 删除

<a id="b61"></a>

同样分为 2 个阶段。

<a id="b62"></a>

1\. 共有 4 种情况，如[图 12.4](clrs-12-3.md#b14) 所示。（被删除的结点是 z。结点 y 是 z 的后继，结点 x 是 y 的右孩子。）

<a id="b63"></a>

- 在情况 (a) 和 (b) 中，需要将 q 和 q 的每个祖先的 size 属性减 1，一直到根为止。

<a id="b64"></a>

- 在情况 (c) 中，需要先重新计算 y.size，再将 q 和 q 的每个祖先的 size 属性减 1，一直到根为止。

<a id="b65"></a>

- 在情况 (d) 中，先将 r.size 减 1，再重新计算 y.size，最后将 q 和 q 的每个祖先的 size 属性减 1，一直到根为止。

<a id="b66"></a>

沿路径走到根并修改 size 属性需要 O(lg n) 时间。

<a id="b67"></a>

2\. 修复。

<a id="b68"></a>

- 与插入时一样，修复阶段只有变色和旋转两种操作。

<a id="b69"></a>

- 旋转次数 ≤ 3 ⇒ O(1) 是修复阶段更新 size 属性所花的总时间。

<a id="b70"></a>

因此，删除需要 O(lg n) 时间。

<a id="b71"></a>

完成！
