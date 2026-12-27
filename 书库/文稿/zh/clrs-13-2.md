# 13.2 旋转

原版第 447–451 页 · [English](../en/clrs-13-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 13.2 旋转](../../references/clrs.pdf#page=190)

<a id="b0"></a>

在含有 <em>n</em> 个键的红黑树上执行搜索树操作 TREE-INSERT 和 TREE-DELETE 需要 <em>O</em>(lg <em>n</em>) 时间。由于这些操作会修改树，所得结果可能违反[第 13.1 节](clrs-13-1.md)列举的红黑性质。为了恢复这些性质，需要改变结点的颜色和指针。

<a id="b1"></a>

指针结构通过旋转来改变。旋转是搜索树上的一种局部操作，它能保持二叉搜索树性质。[图 13.2](clrs-13-2.md#b3) 展示了左旋和右旋这两种旋转。先来看对结点 <em>x</em> 进行的左旋，它将图中右侧的结构变为左侧的结构。结点 <em>x</em> 有一个右孩子 <em>y</em>，这个右孩子不能是 <em>T</em>.nil。左旋通过将 <em>x</em> 与 <em>y</em> 之间的链接向左“扭转”，改变原先以 <em>x</em> 为根的子树。结点 <em>y</em> 成为子树的新根，<em>x</em> 成为 <em>y</em> 的左孩子，<em>y</em> 原来的左孩子（图中用 <em>β</em> 表示的子树）则成为 <em>x</em> 的右孩子。

<a id="b2"></a>

下一页给出的 LEFT-ROTATE 伪代码假设 <em>x</em>.<em>right</em> ≠ <em>T</em>.nil，且根的父结点为 <em>T</em>.nil。[图 13.3](clrs-13-2.md#b8) 给出了一个例子，说明 LEFT-ROTATE 如何修改一棵二叉搜索树。RIGHT-ROTATE 的代码与之对称。LEFT-ROTATE 和 RIGHT-ROTATE 的运行时间都为 <em>O</em>(1)。旋转只改变指针，结点中的所有其他属性均保持不变。

<a id="b3"></a>

![Figure 13.2 The rotation operations on a binary search tree. The operation LEFT-ROTATE(…](../../assets/credA/i7407.svg)

<a id="b4"></a>

<strong>[图 13.2](clrs-13-2.md#b3)</strong> 二叉搜索树上的旋转操作。操作 LEFT-ROTATE(<em>T</em>, <em>x</em>) 通过修改常数个指针，将右侧两个结点的结构变为左侧的结构。逆操作 RIGHT-ROTATE(<em>T</em>, <em>y</em>) 将左侧的结构变为右侧的结构。字母 <em>α</em>, <em>β</em> 和 <em>γ</em> 表示任意子树。旋转操作保持二叉搜索树性质，按顺序依次是 <em>α</em> 中的键、<em>x</em>.<em>key</em>、<em>β</em> 中的键、<em>y</em>.<em>key</em> 和 <em>γ</em> 中的键。

<a id="b5"></a>

```
LEFT-ROTATE(T, x)
 1  y = x.right
 2  x.right = y.left   // 将 y 的左子树变为 x 的右子树
 3  if y.left ≠ T.nil   // 若 y 的左子树非空……
 4      y.left.p = x   // ……则 x 成为该子树的根的双亲
 5  y.p = x.p   // x 的双亲成为 y 的双亲
 6  if x.p == T.nil   // 若 x 原为根……
 7      T.root = y   // ……则 y 成为根
 8  elseif x == x.p.left   // 否则，若 x 原为左孩子……
 9      x.p.left = y   // ……则 y 成为左孩子
10  else x.p.right = y   // 否则，x 原为右孩子，现在 y 成为右孩子
11  y.left = x   // 使 x 成为 y 的左孩子
12  x.p = y
```

<a id="b6"></a>

### 练习

<a id="b7"></a>

<strong>13.2-1</strong> 写出 RIGHT-ROTATE 的伪代码。

[答案](clrs-sup-3-s-13-2-1.md#b0) · [手册](clrs-sup-2-s-13-2-1.md#b0)

<a id="b8"></a>

![Figure 13.3 An example of how the procedure LEFT-ROTATE(T, x) modifies a binary search](../../assets/clrs/i7415.jpg)

<a id="b9"></a>

<strong>[图 13.3](clrs-13-2.md#b8)</strong> 过程 LEFT-ROTATE(<em>T</em>, <em>x</em>) 修改二叉搜索树的例子。对输入的树和修改后的树分别进行中序遍历，得到的键值序列相同。

<a id="b10"></a>

<strong>13.2-2</strong> 论证每一棵有 <em>n</em> 个结点的二叉搜索树都恰好有 <em>n</em> − 1 种可能的旋转。

[答案](clrs-sup-3-s-13-2-2.md#b0) · [手册](clrs-sup-2-s-13-2-2.md#b0)

<a id="b11"></a>

<strong>13.2-3</strong> 在[图 13.2](clrs-13-2.md#b3) 右侧的树中，设 <em>a</em>, <em>b</em> 和 <em>c</em> 分别是子树 <em>α</em>, <em>β</em> 和 <em>γ</em> 中的任意结点。对图中的结点 <em>x</em> 进行左旋时，<em>a</em>, <em>b</em> 和 <em>c</em> 的深度如何变化？

[答案](clrs-sup-3-s-13-2-3.md#b0) · [手册](clrs-sup-2-s-13-2-3.md#b0)

<a id="b12"></a>

<strong>13.2-4</strong> 证明任意一棵有 <em>n</em> 个结点的二叉搜索树都可以通过 <em>O</em>(<em>n</em>) 次旋转变换为任意另一棵有 <em>n</em> 个结点的二叉搜索树。（提示　先证明至多进行 <em>n</em> − 1 次右旋就足以将树变换为一条向右延伸的链。）

[答案](clrs-sup-3-s-13-2-4.md#b0) · [手册](clrs-sup-2-s-13-2-4.md#b0)

<a id="b13"></a>

★ 13.2-5 如果通过一连串对 RIGHT-ROTATE 的调用可以从二叉搜索树 <em>T</em><sub>1</sub> 得到二叉搜索树 <em>T</em><sub>2</sub>，就称 <em>T</em><sub>1</sub> 可右旋变换为 <em>T</em><sub>2</sub>。举出两棵树 <em>T</em><sub>1</sub> 和 <em>T</em><sub>2</sub>，使得 <em>T</em><sub>1</sub> 不可右旋变换为 <em>T</em><sub>2</sub>。然后证明，如果树 <em>T</em><sub>1</sub> 可右旋变换为 <em>T</em><sub>2</sub>，那么调用 RIGHT-ROTATE 共 <em>O</em>(<em>n</em><sup>2</sup>) 次即可完成这种变换。

[答案](clrs-sup-3-s-13-2-5.md#b0) · [手册](clrs-sup-2-s-13-2-5.md#b0)
