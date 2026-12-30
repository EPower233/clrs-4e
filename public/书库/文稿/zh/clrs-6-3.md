# 6.3 建堆

原版第 236–240 页 · [English](../en/clrs-6-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-6-4.md#b0) · [手册](clrs-sup-2-l-6-4.md#b0)

参校 · 中文第 3 版 · 6.3 建堆 · 第 101 页

<a id="b0"></a>

过程 BUILD-MAX-HEAP 自底向上调用 MAX-HEAPIFY，将数组 <em>A</em>\[1 : <em>n</em>\] 转换成最大堆。由[练习 6.1-8](clrs-6-1.md#b26) 可知，子数组 <em>A</em>\[⌊<em>n</em>/2⌋ + 1 : <em>n</em>\] 中的元素都是树的叶结点，因此每个元素一开始就是一个只含 1 个元素的堆。BUILD-MAX-HEAP 遍历树中其余的结点，对每个结点执行 MAX-HEAPIFY。[图 6.3](clrs-6-3.md#b7) 给出了 BUILD-MAX-HEAP 的一个执行示例。

<a id="b1"></a>

```
BUILD-MAX-HEAP(A, n)
1  A.heap-size = n
2  for i = ⌊n/2⌋ downto 1
3      MAX-HEAPIFY(A, i)
```

<a id="b2"></a>

为了说明 BUILD-MAX-HEAP 为什么能正确执行，我们使用如下循环不变式。

<a id="b3"></a>

> 在第 2～3 行的 <strong>for</strong> 循环每次迭代开始时，结点 <em>i</em> + 1, <em>i</em> + 2，…，<em>n</em> 都是最大堆的根。

<a id="b4"></a>

我们需要证明，这个不变式在循环第一次迭代之前成立，循环的每次迭代都保持这个不变式，循环一定会终止，并且在循环终止时，这个不变式能提供一个有助于证明正确性的性质。

<a id="b5"></a>

<strong>初始化：</strong> 在循环第一次迭代之前，<em>i</em> = ⌊<em>n</em>/2⌋。结点 ⌊<em>n</em>/2⌋ + 1, ⌊<em>n</em>/2⌋ + 2，…，<em>n</em> 都是叶结点，因此每个结点都是仅含自身的最大堆的根。

<a id="b6"></a>

<strong>保持：</strong> 要看出每次迭代都能保持循环不变式，只需注意结点 <em>i</em> 的子结点的编号都大于 <em>i</em>。因此，根据循环不变式，它们都是最大堆的根。这正是调用 MAX-HEAPIFY(<em>A</em>, <em>i</em>) 使结点 <em>i</em> 成为最大堆的根所需的条件。此外，调用 MAX-HEAPIFY 后，结点 <em>i</em> + 1, <em>i</em> + 2，…，<em>n</em> 仍都是最大堆的根。在 <strong>for</strong> 循环的更新步骤中将 <em>i</em> 减 1，就为下一次迭代重新建立了循环不变式。

<a id="b7"></a>

![Figure 6.3 The operation of BUILD-MAX-HEAP, showing the data structure before the call …](../../assets/credA/i4115.svg)

<a id="b8"></a>

<strong>[图 6.3](clrs-6-3.md#b7)</strong> BUILD-MAX-HEAP 的执行过程。图中展示了 BUILD-MAX-HEAP 第 3 行调用 MAX-HEAPIFY 之前的数据结构。每次迭代中下标为 <em>i</em> 的结点用蓝色表示。(a) 含 10 个元素的输入数组 <em>A</em> 及其表示的二叉树。调用 MAX-HEAPIFY(<em>A</em>, <em>i</em>) 之前，循环下标 <em>i</em> 指向结点 5。(b) 调用后得到的数据结构。下一次迭代的循环下标 <em>i</em> 指向结点 4。(c)～(e) BUILD-MAX-HEAP 中 <strong>for</strong> 循环的后续迭代。注意，每当对一个结点调用 MAX-HEAPIFY 时，该结点的两棵子树都是最大堆。(f) BUILD-MAX-HEAP 执行完毕后得到的最大堆。

<a id="b9"></a>

<strong>终止：</strong> 循环恰好迭代 ⌊<em>n</em>/2⌋ 次，因此必定终止。终止时，<em>i</em> = 0。由循环不变式可知，结点 1，2，…，<em>n</em> 都是最大堆的根。特别地，结点 1 也是最大堆的根。

<a id="b10"></a>

我们可以如下求出 BUILD-MAX-HEAP 运行时间的一个简单上界。每次调用 MAX-HEAPIFY 需要 <em>O</em>(lg <em>n</em>) 时间，BUILD-MAX-HEAP 共进行 <em>O</em>(<em>n</em>) 次这样的调用。因此，运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>)。这个上界虽然正确，却还可以更紧。

<a id="b11"></a>

注意到 MAX-HEAPIFY 在一个结点上的运行时间随该结点在树中的高度而变化，且大多数结点的高度都很小，我们就能推导出更紧的渐近界。更精细的分析依赖于以下性质。含 <em>n</em> 个元素的堆的高度为 ⌊lg <em>n</em>⌋（见[练习 6.1-2](clrs-6-1.md#b20)），且对于任意高度 <em>h</em>，具有该高度的结点至多有 ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ 个（见[练习 6.3-4](clrs-6-3.md#b20)）。

<a id="b12"></a>

在高度为 <em>h</em> 的结点上调用 MAX-HEAPIFY 所需的时间为 <em>O</em>(<em>h</em>)。设 <em>c</em> 是渐近记号中隐含的常数，则 BUILD-MAX-HEAP 的总代价可以用 ∑<sub>h=0</sub><sup>⌊lg n⌋</sup> ⌈n/2<sup>h+1</sup>⌉ 作为上界。由[练习 6.3-2](clrs-6-3.md#b18) 可知，当 0 ≤ <em>h</em> ≤ ⌊lg <em>n</em>⌋ 时有 ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ ≥ 1/2。由于对任意 <em>x</em> ≥ 1/2 都有 ⌈<em>x</em>⌉ ≤ 2<em>x</em>，因此 ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ ≤ <em>n</em>/2<sup><em>h</em></sup>。于是得到

<a id="b13"></a>

$$
\begin{aligned}&\sum_{h=0}^{\lfloor\lg n\rfloor}\left\lceil\frac n{2^{h+1}}\right\rceil ch\\&\qquad\le\sum_{h=0}^{\lfloor\lg n\rfloor}\frac n{2^h}ch\\&\qquad=cn\sum_{h=0}^{\lfloor\lg n\rfloor}\frac h{2^h}\\&\qquad\le cn\sum_{h=0}^\infty\frac h{2^h}\\&\qquad\le cn\cdot\frac{\frac{1}{2}}{\left(1-\frac{1}{2}\right)^2}&&\text{(由第 1142 页的式（A.11），取 }x=\frac{1}{2})\\&\qquad=O(n)\,.\end{aligned}
$$

<a id="b14"></a>

因此，我们可以在线性时间内将无序数组建成最大堆。

<a id="b15"></a>

要构建最小堆，可使用过程 BUILD-MIN-HEAP。它与 BUILD-MAX-HEAP 的唯一区别在于，第 3 行对 MAX-HEAPIFY 的调用改为对 MIN-HEAPIFY 的调用（见[练习 6.2-3](clrs-6-2.md#b11)）。BUILD-MIN-HEAP 在线性时间内将无序线性数组建成最小堆。

<a id="b16"></a>

### 练习

<a id="b17"></a>

<strong>6.3-1</strong> 仿照[图 6.3](clrs-6-3.md#b7)，画图说明 BUILD-MAX-HEAP 在数组 <em>A</em> = 〈5, 3, 17, 10, 84, 19, 6, 22, 9〉 上的执行过程。

<a id="b18"></a>

<strong>6.3-2</strong> 证明当 0 ≤ <em>h</em> ≤ ⌊lg <em>n</em>⌋ 时，有 ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ ≥ 1/2。

[答案](clrs-sup-3-s-6-3-2.md#b0) · [手册](clrs-sup-2-s-6-3-2.md#b0)

<a id="b19"></a>

<strong>6.3-3</strong> 为什么 BUILD-MAX-HEAP 第 2 行的循环下标 <em>i</em> 要从 ⌊<em>n</em>/2⌋ 递减到 1，而不从 1 递增到 ⌊<em>n</em>/2⌋？

[答案](clrs-sup-3-s-6-3-3.md#b0) · [手册](clrs-sup-2-s-6-3-3.md#b0)

<a id="b20"></a>

<strong>6.3-4</strong> 证明在任意含 <em>n</em> 个元素的堆中，高度为 <em>h</em> 的结点至多有 ⌈<em>n</em>/2<sup><em>h</em> + 1</sup>⌉ 个。

[答案](clrs-sup-3-s-6-3-4.md#b0) · [手册](clrs-sup-2-s-6-3-4.md#b0)
