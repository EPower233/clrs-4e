# 练习 17.2-2 解答

原版第 456–459 页 · [English](../en/clrs-sup-2-s-17-2-2.md) · [目录](../目录.md)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

可以。将黑高作为红黑树结点的属性来维护，不会影响红黑树各项操作的渐近性能。这里可以应用[定理 17.1](clrs-17-2.md#b13)，因为一个结点的黑高可以根据它自身及其两个孩子的信息算出。实际上，只需一个孩子的信息就能算出黑高：结点的黑高等于其红色孩子的黑高，或其黑色孩子的黑高加 1。由红黑树的性质 5，无须检查另一个孩子。

<a id="b2"></a>

`RB-INSERT-FIXUP` 和 `RB-DELETE-FIXUP` 过程都会改变结点颜色，每次改变颜色都可能引起 O(lg n) 次黑高变化。我们将证明，修复过程中的颜色改变只会引起局部的黑高变化，因此这样的操作只需常数时间。假设每个结点 x 的黑高保存在属性 x.bh 中。

<a id="b3"></a>

> ［在下列各图中，普通轮廓线表示红结点，黑色粗轮廓线表示黑结点，灰色粗轮廓线表示颜色未定的结点。］

<a id="b4"></a>

对于 `RB-INSERT-FIXUP`，需要考察三种情况。

<a id="b5"></a>

<strong>情形 1：</strong> z 的叔结点是红色的。

<a id="b6"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c166.svg)

<a id="b7"></a>

- 假设在改变颜色之前，所有子树 α, β, γ, δ, ϵ 的黑高均为 k，且根均为黑色，因此结点 A、B、C 和 D 的黑高均为 k + 1。

<a id="b8"></a>

- 改变颜色后，只有结点 C 的黑高发生了变化。为此，在 `RB-INSERT-FIXUP` 的第 7 行和第 21 行之后各加上 z.p.p.bh = z.p.p.bh + 1。

<a id="b9"></a>

- 由于 z.p.p 与 z 之间的黑结点数不变，z.p.p 上方的结点不受这次颜色改变的影响。

<a id="b10"></a>

<strong>情形 2：</strong> z 的叔结点 y 是黑色的，且 z 是右孩子。

<a id="b11"></a>

<strong>情形 3：</strong> z′ 的叔结点 y 是黑色的，且 z 是左孩子。

<a id="b12"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c167.svg)

<a id="b13"></a>

- 若各子树 α, β, γ, δ, ϵ 的黑高为 k，则即使改变颜色并执行旋转，结点 A、B 和 C 的黑高仍保持不变（均为 k + 1）。

<a id="b14"></a>

因此，`RB-INSERT-FIXUP` 仍保持原来的 O(lg n) 运行时间。

<a id="b15"></a>

对于 `RB-DELETE-FIXUP`，需要考察四种情况。

<a id="b16"></a>

<strong>情形 1：</strong> x 的兄弟结点 w 是红色的。

<a id="b17"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c050.svg)

<a id="b18"></a>

- 虽然情况 1 改变了结点的颜色并执行了一次旋转，但黑高没有改变。

<a id="b19"></a>

- 情况 1 改变了树的结构，但留待情况 2、3 和 4 处理 x 上的“额外一重黑色”。

<a id="b20"></a>

<strong>情形 2：</strong> x 的兄弟结点 w 是黑色的，且 w 的两个孩子都是黑色的。

<a id="b21"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c168.svg)

<a id="b22"></a>

- 将 w 染成红色，并将 x 的“额外”一重黑色上移到 x.p。

<a id="b23"></a>

- 在 `RB-DELETE-FIXUP` 的第 10 行和第 31 行之后各加上 x.p.bh = x.bh。

<a id="b24"></a>

- 这次更新只需常数时间。然后继续循环，处理 x.p 上额外的一重黑色。

<a id="b25"></a>

<strong>情形 3：</strong> x 的兄弟结点 w 是黑色的，w 的左孩子是红色的，w 的右孩子是黑色的。

<a id="b26"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c169.svg)

<a id="b27"></a>

- 尽管这种情况涉及改变颜色和旋转，黑高仍然不变。

<a id="b28"></a>

- 情况 3 只是调整树的结构，使其能顺利转入情况 4。

<a id="b29"></a>

<strong>情形 4：</strong> x 的兄弟结点 w 是黑色的，且 w 的右孩子是红色的。

<a id="b30"></a>

![Diagram from Solution to Exercise 17.2-2](../../assets/supfig/c170.svg)

<a id="b31"></a>

- 结点 A、C 和 E 的子树保持不变，因此它们的黑高也不变。

<a id="b32"></a>

- 在 `RB-DELETE-FIXUP` 的第 21 行和第 42 行之后分别加上以下两条只需常数时间的赋值语句：

<a id="b33"></a>

$$
x.p.bh = x.bh + 1 x.p.p.bh = x.p.bh + 1
$$

<a id="b34"></a>

- 额外的一重黑色已处理完毕，循环终止。

<a id="b35"></a>

因此，`RB-DELETE-FIXUP` 仍保持原来的 O(lg n) 运行时间。

<a id="b36"></a>

由此可知，在红黑树中把结点的黑高作为属性来维护不会影响红黑树各项操作的渐近性能。

<a id="b37"></a>

对于问题的第二部分，答案是否定的。维护结点深度会影响红黑树操作的渐近性能。结点的深度取决于其父结点的深度。当某个结点的深度改变时，必须更新树中该结点下方所有结点的深度。更新根结点会导致另外 n − 1 个结点也要更新，这意味着会改变结点深度的树操作可能无法在 O(n lg n) 时间内完成。
