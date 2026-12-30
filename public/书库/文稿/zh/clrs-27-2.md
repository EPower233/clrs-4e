# 27.2 维护查找表

原版第 1031–1038 页 · [English](../en/clrs-27-2.md) · [目录](../目录.md)

<a id="b0"></a>

下一个在线算法的例子涉及维护链表中元素的次序，链表见[第 10.2 节](clrs-10-2.md)。在实践中，用链接法解决冲突的散列表（见[第 11.2 节](clrs-11-2.md)）经常会遇到这个问题，因为每个槽中都存放着一个链表。重新排列散列表每个槽内链表中的元素，可以显著提高查找性能。

<a id="b1"></a>

表维护问题可以描述如下。给定一个含 <em>n</em> 个元素 {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>} 的表 <em>L</em>。我们假设它是双向链表，不过算法和分析同样适用于单向链表。用 <em>r</em><sub><em>L</em></sub>(<em>x</em><sub><em>i</em></sub>) 表示元素 <em>x</em><sub><em>i</em></sub> 在表 <em>L</em> 中的位置，其中 1 ≤ <em>r</em><sub><em>L</em></sub>(<em>x</em><sub><em>i</em></sub>) ≤ <em>n</em>。因此，调用 [LIST-SEARCH](clrs-10-2.md#b7)(<em>L</em>, <em>x</em><sub><em>i</em></sub>) 需要 Θ(<em>r</em><sub><em>L</em></sub>(<em>x</em><sub><em>i</em></sub>)) 时间。

<a id="b2"></a>

如果事先对查找请求的分布有所了解，那么预先安排好表中元素的次序，将查找频率较高的元素放在更靠近表头的位置是合理的，这样可以使总代价最小（见[练习 27.2-1](clrs-27-2.md#b46)）。如果对查找序列一无所知，那么无论怎样排列表中元素，每次查找的都有可能恰好是位于表尾的元素。这时，总查找时间为 Θ(<em>nm</em>)，其中 <em>m</em> 为查找次数。

<a id="b3"></a>

如果你注意到访问序列中有某些规律，或者观察到各元素被访问的频率有所不同，可能就会想在查找的过程中重新排列链表。例如，如果发现每次查找的都是某个特定元素，就可以把该元素移到链表的最前面。一般来说，每次调用 LIST-SEARCH 后都可以重新排列链表。可是，在不知道未来会发生什么的情况下，该怎样排列呢？毕竟，无论怎样移动元素，每次要找的都可能是最后一个元素。

<a id="b4"></a>

不过，事实表明，有些查找序列比另一些更“容易”处理。我们不妨在评价最坏情况序列上的性能之外，把一种重排方案与事先知道整个查找序列的最优离线算法的做法进行比较。这样，如果序列本身很难处理，最优离线算法也会觉得棘手；如果序列容易处理，我们就有望取得相当不错的效果。

<a id="b5"></a>

为了便于分析，我们暂时不用渐近记号，直接规定查找链表中第 <em>i</em> 个元素的代价为 <em>i</em>。再假设重排链表中元素的唯一方法是交换两个相邻元素。由于采用双向链表，每次交换的代价为 1。例如，查找第六个元素后再将它向前移动两个位置（需要交换两次），总代价就是 8。目标是使调用 LIST-SEARCH 的总代价与执行的交换总次数之和最小。

<a id="b6"></a>

我们将研究的在线算法是 MOVE-TO-FRONT (<em>L</em>, <em>x</em>)。这个过程先在双向链表 <em>L</em> 中查找 <em>x</em>，然后把 <em>x</em> 移到链表最前面。[<sup>1</sup>](clrs-27-notes.md#b5) 若调用之前 <em>x</em> 位于位置 <em>r</em> = <em>r</em><sub><em>L</em></sub>(<em>x</em>)，则 MOVE-TO-FRONT 先将 <em>x</em> 与位置 <em>r</em> − 1 的元素交换，再与位置 <em>r</em> − 2 的元素交换，依此类推，直至最后将 <em>x</em> 与位置 1 的元素交换。因此，若对链表 <em>L</em> = 〈5, 3, 12, 4, 8, 9, 22〉 执行调用 MOVE-TO-FRONT (<em>L</em>, 8)，链表就变为 〈8, 5, 3, 12, 4, 9, 22〉。调用 MOVE-TO-FRONT (<em>L</em>, <em>k</em>) 的代价为 2<em>r</em><sub><em>L</em></sub>(<em>k</em>) − 1，其中查找 <em>k</em> 的代价为 <em>r</em><sub><em>L</em></sub>(<em>k</em>)，将 <em>k</em> 移到链表最前面需要 <em>r</em><sub><em>L</em></sub>(<em>k</em>) − 1 次交换，每次交换的代价为 1。

<a id="b7"></a>

FORESEE

| 查找的元素 | L | 查找代价 | 交换代价 | 查找与交换的总代价 | 累计代价 |
| --- | --- | --- | --- | --- | --- |
| 5 | 〈1, 2, 3, 4, 5〉 | 5 | 0 | 5 | 5 |
| 3 | 〈1, 2, 3, 4, 5〉 | 3 | 3 | 6 | 11 |
| 4 | 〈4, 1, 2, 3, 5〉 | 1 | 0 | 1 | 12 |
| 4 | 〈4, 1, 2, 3, 5〉 | 1 | 0 | 1 | 13 |



MOVE-TO-FRONT

| 查找的元素 | L | 查找代价 | 交换代价 | 查找与交换的总代价 | 累计代价 |
| --- | --- | --- | --- | --- | --- |
| 5 | 〈1, 2, 3, 4, 5〉 | 5 | 4 | 9 | 9 |
| 3 | 〈5, 1, 2, 3, 4〉 | 4 | 3 | 7 | 16 |
| 4 | 〈3, 5, 1, 2, 4〉 | 5 | 4 | 9 | 25 |
| 4 | 〈4, 3, 5, 1, 2〉 | 1 | 0 | 1 | 26 |

<a id="b8"></a>

<strong>[图 27.1](clrs-27-2.md#b7)</strong> 从链表 <em>L</em> = 〈1, 2, 3, 4, 5〉 开始，过程 FORESEE 和 MOVE-TO-FRONT 依次查找元素 5、3、4 和 4 所付出的代价。如果 FORESEE 改在查找 5 之后把 3 移到最前面，累积代价不会改变；如果在查找 5 之后把 4 移到第二个位置，累积代价也不会改变。

<a id="b9"></a>

我们将看到，MOVE-TO-FRONT 的竞争比为 4。来想一想这意味着什么。MOVE-TO-FRONT 在双向链表上执行一系列操作，代价随之累积。为了比较，假设有一个预知未来的算法 FORESEE。它与 MOVE-TO-FRONT 一样，也在链表中查找和移动元素，不过每次调用后都会根据未来的情况以最优方式重排链表。（最优次序可能不止一种。）因此，FORESEE 和 MOVE-TO-FRONT 维护着由相同元素组成的不同链表。

<a id="b10"></a>

考虑[图 27.1](clrs-27-2.md#b7) 所示的例子。从链表 〈1, 2, 3, 4, 5〉 开始，依次执行四次查找，目标元素分别是 5、3、4 和 4。假想的过程 FORESEE 知道马上就要查找 4，因此查找 3 之后就把 4 移到了链表最前面。这样，第二次调用时它付出的交换代价为 3，此后便不再产生交换代价。MOVE-TO-FRONT 每一步都将找到的元素移到最前面，因而每一步都会产生交换代价。在这个例子中，MOVE-TO-FRONT 在每一步付出的代价都较高，但情况未必总是如此。

<a id="b11"></a>

证明竞争比上界的关键在于说明，在任意时刻，MOVE-TO-FRONT 的总代价都不会比 FORESEE 的总代价高太多。令人惊讶的是，尽管 MOVE-TO-FRONT 无法预知未来，我们仍能确定 MOVE-TO-FRONT 相对于 FORESEE 所付代价的一个上界。

<a id="b12"></a>

如果只比较某个特定步骤，MOVE-TO-FRONT 与 FORESEE 操作的链表可能很不相同，所做的事也可能大相径庭。以上面查找 4 的操作为例，可以看到，FORESEE 实际上提前把 4 移到了链表最前面，在访问该元素之前就已为前移它付出了代价。为了刻画这一现象，我们采用逆序对的概念。设有一对元素 <em>a</em> 和 <em>b</em>，若在一条链表中 <em>a</em> 排在 <em>b</em> 之前，而在另一条链表中 <em>b</em> 排在 <em>a</em> 之前，则这两个元素构成一个逆序对。对于两条链表 <em>L</em> 和 <em>L</em>′，用 <em>I</em>(<em>L</em>, <em>L</em>′) 表示它们之间的逆序对个数，即在两条链表中次序不同的元素对的数目。例如，对于链表 <em>L</em> = 〈5,3,1,4,2〉 和 <em>L</em>′ = 〈3,1,2,4,5〉，在 $\binom52=10$ 个元素对中恰有五个逆序对，即 (1, 5), (2, 4), (2, 5), (3, 5), (4, 5)，因为有且仅有这几对元素在两条链表中的次序不同。因此，逆序对个数为 <em>I</em>(<em>L</em>, <em>L</em>′) = 5。

<a id="b13"></a>

为了分析算法，引入以下记号。用 L<sub>i</sub><sup>M</sup> 表示第 <em>i</em> 次查找刚结束时 MOVE-TO-FRONT 维护的表，类似地，用 L<sub>i</sub><sup>F</sup> 表示第 <em>i</em> 次查找刚结束时 FORESEE 维护的表。用 c<sub>i</sub><sup>M</sup> 和 c<sub>i</sub><sup>F</sup> 分别表示 MOVE-TO-FRONT 和 FORESEE 第 <em>i</em> 次调用的代价。我们不知道 FORESEE 在第 <em>i</em> 次调用中会交换多少次，暂把这个次数记为 <em>t</em><sub><em>i</em></sub>。因此，若第 <em>i</em> 次操作是查找元素 <em>x</em>，则

<a id="b14"></a>

$$
\begin{aligned}c_i^M&=2r_{L_{i-1}^M}(x)-1,&&\qquad(27.3)\\c_i^F&=r_{L_{i-1}^F}(x)+t_i.&&\qquad(27.4)\end{aligned}
$$

<a id="b15"></a>

为了更仔细地比较这些代价，我们根据第 <em>i</em> 次查找前各元素在两条链表中的位置，具体说是它们相对于第 <em>i</em> 次查找的目标元素 <em>x</em> 的位置，将元素划分为若干子集。定义以下三个集合：

<a id="b16"></a>

<em>BB</em> = {在 L<sub>i−1</sub><sup>M</sup> 和 L<sub>i−1</sub><sup>F</sup> 中都排在 <em>x</em> 前面的元素}，

<a id="b17"></a>

<em>BA</em> = {在 L<sub>i−1</sub><sup>M</sup> 中排在 <em>x</em> 前面、在 L<sub>i−1</sub><sup>F</sup> 中却排在 <em>x</em> 后面的元素}，

<a id="b18"></a>

<em>AB</em> = {在 L<sub>i−1</sub><sup>M</sup> 中排在 <em>x</em> 后面、在 L<sub>i−1</sub><sup>F</sup> 中却排在 <em>x</em> 前面的元素}。

<a id="b19"></a>

现在可以把元素 <em>x</em> 在 L<sub>i−1</sub><sup>F</sup> 和 L<sub>i−1</sub><sup>M</sup> 中的位置与这些集合的大小联系起来

<a id="b20"></a>

$$
\begin{aligned}r_{L_{i-1}^M}(x)&=|BB|+|BA|+1,&&\qquad(27.5)\\r_{L_{i-1}^F}(x)&=|BB|+|AB|+1.&&\qquad(27.6)\end{aligned}
$$

<a id="b21"></a>

在一条链表中交换两个元素，会改变二者的相对位置，进而改变逆序对个数。假设在某条链表中交换元素 <em>x</em> 和 <em>y</em>。那么，这条链表与其他任意链表之间的逆序对个数可能发生的变化，只取决于 (<em>x</em>, <em>y</em>) 是否为逆序对。事实上，相对于其他任意链表，(<em>x</em>, <em>y</em>) 对逆序对计数的贡献必然改变。若 (<em>x</em>, <em>y</em>) 在交换前是逆序对，交换后就不再是逆序对，反之亦然。因此，若链表 <em>L</em> 中两个相邻元素 <em>x</em> 和 <em>y</em> 互换位置，则对其他任意链表 <em>L</em>′，逆序对个数 <em>I</em>(<em>L</em>, <em>L</em>′) 要么增加 1，要么减少 1。

<a id="b22"></a>

比较 MOVE-TO-FRONT 与 FORESEE 进行查找和修改各自的表的过程时，我们设想先让 MOVE-TO-FRONT 在自己的表上执行第 <em>i</em> 次操作，然后让 FORESEE 在自己的表上执行第 <em>i</em> 次操作。在 MOVE-TO-FRONT 执行完第 <em>i</em> 次操作、FORESEE 尚未执行第 <em>i</em> 次操作时，比较 I(L<sub>i−1</sub><sup>M</sup>, L<sub>i−1</sub><sup>F</sup>)（第 <em>i</em> 次调用 MOVE-TO-FRONT 前一刻的逆序对个数）与 I(L<sub>i</sub><sup>M</sup>, L<sub>i−1</sub><sup>F</sup>)（第 <em>i</em> 次调用 MOVE-TO-FRONT 之后、第 <em>i</em> 次调用 FORESEE 之前的逆序对个数）。稍后再考虑 FORESEE 会做什么。

<a id="b23"></a>

假设第 <em>i</em> 次调用 MOVE-TO-FRONT 查找的是元素 <em>x</em>。下面分析这次调用后逆序对个数的变化。更准确地说，我们将计算逆序对个数的变化量 I(L<sub>i</sub><sup>M</sup>, L<sub>i−1</sub><sup>F</sup>) − I(L<sub>i−1</sub><sup>M</sup>, L<sub>i−1</sub><sup>F</sup>)，它能粗略反映 MOVE-TO-FRONT 的表与 FORESEE 的表的相似程度增加或减少了多少。查找结束后，MOVE-TO-FRONT 将所查找的元素依次与表 L<sub>i−1</sub><sup>M</sup> 中排在 <em>x</em> 前面的每个元素交换。用上面的记号表示，这样的交换次数为 |<em>BB</em>| + |<em>BA</em>|。记住，FORESEE 的第 <em>i</em> 次调用还没有改变表 L<sub>i−1</sub><sup>F</sup>。现在来看看逆序对个数如何变化。

<a id="b24"></a>

考虑与元素 <em>y</em> ∈ <em>BB</em> 的一次交换。交换前，<em>y</em> 在 L<sub>i−1</sub><sup>M</sup> 和 L<sub>i−1</sub><sup>F</sup> 中都排在 <em>x</em> 前面。交换后，<em>x</em> 在 L<sub>i</sub><sup>M</sup> 中排在 <em>y</em> 前面，而 L<sub>i−1</sub><sup>F</sup> 不变。因此，<em>BB</em> 中的每个元素都会使逆序对个数增加 1。再考虑与元素 <em>z</em> ∈ <em>BA</em> 的一次交换。交换前，在 L<sub>i−1</sub><sup>M</sup> 中 <em>z</em> 排在 <em>x</em> 前面，但在 L<sub>i−1</sub><sup>F</sup> 中 <em>x</em> 排在 <em>z</em> 前面。交换后，<em>x</em> 在两个表中都排在 <em>z</em> 前面。因此，<em>BA</em> 中的每个元素都会使逆序对个数减少 1。总的来说，逆序对个数的增量为

<a id="b25"></a>

<math displaystyle="true"><mi>I</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>L</mi><mi>i</mi><mi>M</mi></msubsup><mo>,</mo><msubsup><mi>L</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow><mi>F</mi></msubsup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><mi>I</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>L</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow><mi>M</mi></msubsup><mo>,</mo><msubsup><mi>L</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow><mi>F</mi></msubsup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mo stretchy="false" lspace="0" rspace="0">|</mo><mi>B</mi><mi>B</mi><mo stretchy="false" lspace="0" rspace="0">|</mo><mo>−</mo><mo stretchy="false" lspace="0" rspace="0">|</mo><mi>B</mi><mi>A</mi><mo stretchy="false" lspace="0" rspace="0">|</mo><mo lspace="0" rspace="0">.</mo></math>(27.7)

<a id="b26"></a>

至此，分析 MOVE-TO-FRONT 所需的准备工作已经完成。

<a id="b27"></a>

> 定理 27.1

<a id="b28"></a>

算法 MOVE-TO-FRONT 的竞争比为 4。

<a id="b29"></a>

证明　证明中将使用[第 16 章](clrs-16.md)介绍摊还分析时所述的势函数。在 MOVE-TO-FRONT 和 FORESEE 各自的第 <em>i</em> 次调用结束后，势函数的值 Φ<sub><em>i</em></sub> 取决于逆序对个数：

<a id="b30"></a>

$$
\Phi_i=2I(L_i^M,L_i^F).
$$

<a id="b31"></a>

（直观地说，因子 2 体现了这样一个想法：相对于 FORESEE，每个逆序对代表 MOVE-TO-FRONT 要付出的 2 个单位的代价，其中 1 个单位用于查找，1 个单位用于交换。）由式 (27.7)，在第 <em>i</em> 次调用 MOVE-TO-FRONT 之后、第 <em>i</em> 次调用 FORESEE 之前，势能增加了 2(|<em>BB</em>| − |<em>BA</em>|)。由于两条链表之间的逆序对个数非负，对所有 <em>i</em> ≥ 0 都有 Φ<sub><em>i</em></sub> ≥ 0。假设 MOVE-TO-FRONT 和 FORESEE 从相同的链表开始，则初始势能 Φ<sub>0</sub> 为 0，因此对所有 <em>i</em> 都有 Φ<sub><em>i</em></sub> ≥ Φ<sub>0</sub>。

<a id="b32"></a>

根据第 456 页的式 (16.2)，第 <em>i</em> 次 MOVE-TO-FRONT 操作的摊还代价 ĉ<sub>i</sub><sup>M</sup> 为

<a id="b33"></a>

$$
\hat c_i^M=c_i^M+\Phi_i-\Phi_{i-1},
$$

<a id="b34"></a>

其中 c<sub>i</sub><sup>M</sup> 为第 <em>i</em> 次 MOVE-TO-FRONT 操作的实际代价，由式 (27.3) 给出，即

<a id="b35"></a>

$$
c_i^M=2r_{L_{i-1}^M}(x)-1.
$$

<a id="b36"></a>

现在考虑势能的变化量 Φ<sub><em>i</em></sub> − Φ<sub><em>i</em>−1</sub>。由于 <em>L</em><sup><em>M</em></sup> 和 <em>L</em><sup><em>F</em></sup> 都发生变化，我们一次只考虑一条链表的变化。回顾一下，当 MOVE-TO-FRONT 将元素 <em>x</em> 移到最前面时，势能恰好增加 2(|<em>BB</em>| − |<em>BA</em>|)。现在来看最优算法 FORESEE 如何改变它的链表 <em>L</em><sup><em>F</em></sup>。它执行 <em>t</em><sub><em>i</em></sub> 次交换。FORESEE 每次交换都使势能增加或减少 2，因此，第 <em>i</em> 次调用 FORESEE 所导致的势能增量至多为 2<em>t</em><sub><em>i</em></sub>。于是有

<a id="b37"></a>

$$
\begin{aligned}\hat c_i^M&=c_i^M+\Phi_i-\Phi_{i-1}\\&\le2r_{L_{i-1}^M}(x)-1+2(|BB|-|BA|+t_i)\\&=2r_{L_{i-1}^M}(x)-1+2(|BB|-(r_{L_{i-1}^M}(x)-1-|BB|)+t_i)\\&\hspace{12em}\text{(由式 (27.5))}\\&=4|BB|+1+2t_i\\&\le4|BB|+4|AB|+4+4t_i\qquad\text{(增大某些项)}\\&=4(|BB|+|AB|+1+t_i)\\&=4(r_{L_{i-1}^F}(x)+t_i)\qquad\text{(由式 (27.6))}\\&=4c_i^F\qquad\text{(由式 (27.4))}.\end{aligned}\tag{27.8}
$$

<a id="b38"></a>

现在仿照[第 16 章](clrs-16.md)的方法完成证明。由于势函数的初值为 0 且始终非负，我们可以证明总摊还代价是总实际代价的一个上界。根据第 456 页的式 (16.3)，对于任意一个由 <em>m</em> 次 MOVE-TO-FRONT 操作组成的序列，都有

<a id="b39"></a>

$$
\begin{aligned}\sum_{i=1}^m\hat c_i^M&=\sum_{i=1}^m c_i^M+\Phi_m-\Phi_0\\&\ge\sum_{i=1}^m c_i^M\qquad\text{(因为 }\Phi_m\ge\Phi_0).\end{aligned}\tag{27.9}
$$

<a id="b40"></a>

因此，有

<a id="b41"></a>

$$
\begin{aligned}\sum_{i=1}^m c_i^M&\le\sum_{i=1}^m\hat c_i^M&&\text{(由式 (27.9))}\\&\le\sum_{i=1}^m4c_i^F&&\text{(由式 (27.8))}\\&=4\sum_{i=1}^m c_i^F.\end{aligned}
$$

<a id="b42"></a>

于是，<em>m</em> 次 MOVE-TO-FRONT 操作的总代价至多为 <em>m</em> 次 FORESEE 操作总代价的 4 倍，所以 MOVE-TO-FRONT 是 4-竞争的。▪

<a id="b43"></a>

完全不知道 FORESEE 做了哪些交换，我们居然也能拿 MOVE-TO-FRONT 与最优算法 FORESEE 相比较，难道不令人惊奇吗？我们找出了某些特定性质（本例中涉及交换）相对于最优算法必然如何变化，从而在并不了解最优算法的情况下，将 MOVE-TO-FRONT 的性能与最优算法的性能联系起来。

<a id="b44"></a>

在线算法 MOVE-TO-FRONT 的竞争比为 4，即对任意输入序列，它付出的代价至多是其他任一算法的 4 倍。对于某个特定的输入序列，它的代价可能远低于最优算法代价的 4 倍，甚至可能与最优算法的代价相同。

<a id="b45"></a>

### 练习

<a id="b46"></a>

<strong>27.2-1</strong> 给定一个含 <em>n</em> 个元素的集合 <em>S</em> = {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>}，你希望用 <em>S</em> 中的元素建立一个便于查找的静态表 <em>L</em>（建成后不再重新排列）。假设已知一个概率分布，其中 <em>p</em>(<em>x</em><sub><em>i</em></sub>) 为任一次查找所查元素是 <em>x</em><sub><em>i</em></sub> 的概率。说明 <em>m</em> 次查找的期望代价为

<a id="b47"></a>

$$
m\sum_{i=1}^n p(x_i)\cdot r_L(x_i).
$$

<a id="b48"></a>

证明当 <em>L</em> 中的元素按 <em>p</em>(<em>x</em><sub><em>i</em></sub>) 递减的顺序排列时，这个和式取最小值。

<a id="b49"></a>

<strong>27.2-2</strong> Carnac 教授声称，既然 FORESEE 是能预知未来的最优算法，那么它在每一步付出的代价都必定不超过 MOVE-TO-FRONT 在该步的代价。请证明 Carnac 教授是正确的，或给出一个反例。

<a id="b50"></a>

<strong>27.2-3</strong> 维护链表以便高效查找的另一种方法是为每个元素维护一个频次计数，即该元素被查找的次数。其思想是在查找之后重新排列表中的元素，使链表始终按频次从大到小排列。证明这个算法是 <em>O</em>(1) 竞争的，或证明它不具有这一性质。

<a id="b51"></a>

<strong>27.2-4</strong> 本节的模型对每次交换收取 1 个单位的费用。考虑另一种代价模型，在访问 <em>x</em> 后，可以把 <em>x</em> 免费移到表中更靠前的任意位置，仅对实际的访问收费。假设请求数足够大，证明在这一代价模型中 MOVE-TO-FRONT 是 2 竞争的。（提示　使用势函数 Φ<sub>i</sub> = I(L<sub>i</sub><sup>M</sup>, L<sub>i</sub><sup>F</sup>)。）
