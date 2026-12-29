# 思考题 16-2 解答

原版第 246–248 页 · [English](../en/clrs-sup-3-s-16-2.md) · [目录](../目录.md)

[原题](clrs-16-problems.md#b7)

<a id="b0"></a>

a. 要执行 `SEARCH` 操作，可以逐一查找各个已分别排好序的数组。由于每个数组都是有序的，用二分查找算法查找其中一个数组需要 O(lg m) 时间，其中 m 是该数组的大小。若查找不成功，所需时间为 Θ(lg m)。最坏情况下，可以假设所有数组 A<sub>0</sub>, A<sub>1</sub>, …, A<sub>k −1</sub> 都已满，k = ⌈lg(n + 1)⌉，且查找不成功。所需总时间为

<a id="b1"></a>

$$
\begin{aligned}T(n)&=\Theta(\lg 2^{k-1}+\lg 2^{k-2}+\cdots+\lg 2^1+\lg 2^0)\\ &=\Theta((k-1)+(k-2)+\cdots+1+0)\\ &=\Theta\left(\frac{k(k-1)}{2}\right)\\ &=\Theta\left(\frac{\lceil\lg(n+1)\rceil\,(\lceil\lg(n+1)\rceil-1)}{2}\right)\\ &=\Theta\left(\lg^2 n\right).\end{aligned}
$$

<a id="b2"></a>

因此，最坏情况运行时间为 Θ(lg<sup>2</sup> n)。

<a id="b3"></a>

b. 创建一个大小为 1 的新有序数组，只包含待插入的新元素。若数组 A<sub>0</sub>（大小为 1）为空，就用新有序数组替换 A<sub>0</sub>。否则，将这两个数组归并成一个大小为 2 的新有序数组。若 A<sub>1</sub> 为空，就用新数组替换 A<sub>1</sub>，否则照前面的方法归并两个数组，再继续处理。由于数组 A<sub>i</sub> 的大小为 2<sup>i</sup>，归并两个大小各为 2<sup>i</sup> 的数组会得到一个大小为 2<sup>i +1</sup> 的数组，恰好等于 A<sub>i +1</sub> 的大小。因此，这一方法得到的数组序列与原来具有相同的结构。

<a id="b4"></a>

下面分析最坏情况运行时间。假设归并排序将两个大小均为 m 的有序表合并所需的时间为 2m。如果数组 A<sub>0</sub>, A<sub>1</sub>, …, A<sub>k −2</sub> 全满，那么填满数组 A<sub>k −1</sub> 所需的运行时间为

<a id="b5"></a>

$$
\begin{aligned}T(n)&=2\left(2^0+2^1+\cdots+2^{k-2}\right)\\&=2(2^{k-1}-1)\\&=2^k-2\\&=\Theta(n).\end{aligned}
$$

<a id="b6"></a>

因此，向该数据结构中插入一个元素的最坏情况时间为 Θ(n)。

<a id="b7"></a>

现在分析摊还运行时间。采用聚合分析，从空数据结构开始，计算由 n 次插入组成的序列的总代价。令 r 为 n 的二进制表示 ⟨n<sub>k −1</sub>, n<sub>k −2</sub>, …, n<sub>0</sub>⟩ 中最右边的 0 的位置，因而对于 j = 0, 1, …, r − 1，有 n<sub>j</sub> = 1。在已经插入 n 个元素时，再插入一个元素的代价为

<a id="b8"></a>

$$
\sum^{r-1}_{j=0}2\cdot2^{j}=O(2^{r}).
$$

<a id="b9"></a>

此外，有一半的次数满足 r = 0，有四分之一的次数满足 r = 1，以此类推。对于 r 的每个值，至多有 ⌈n/2<sup>r</sup>⌉ 次相应的插入。因此，这 n 次操作的总代价不超过

<a id="b10"></a>

$$
O\left(\sum_{r=0}^{\lceil\lg(n+1)\rceil}\left(\left\lceil\frac{n}{2^r}\right\rceil\right)2^r\right)=O(n\lg n).
$$

<a id="b11"></a>

所以，每次 `INSERT` 操作的摊还代价为 O(lg n)。

<a id="b12"></a>

也可以用记账法分析运行时间。插入一个元素时可以收取 k 美元。其中 1 美元用于支付插入费用，另将 (k − 1) 美元存放在插入的元素上，用来支付它今后参与归并的费用。每次参与归并，它都移到下标更大的数组，即从 A<sub>i</sub> 移到 A<sub>i +1</sub>。它至多能向下标更大的数组移动 k − 1 次，因此存放在该元素上的 (k − 1) 美元足以支付它参与所有归并的费用。由于 k = Θ(lg n)，每次插入的摊还代价为 Θ(lg n)。

<a id="b13"></a>

c. 按如下方法实现 `DELETE`(x)。

<a id="b14"></a>

1\. 找出使含 2<sup>j</sup> 个元素的数组 A<sub>j</sub> 已满的最小下标 j。令 y 为 A<sub>j</sub> 的最后一个元素。

<a id="b15"></a>

2\. 设 x 位于数组 A<sub>i</sub> 中。必要时，使用查找过程确定它在哪个数组中。

<a id="b16"></a>

3\. 从 A<sub>i</sub> 中移除 x，将 y 放入 A<sub>i</sub>。然后将 y 移到 A<sub>i</sub> 中的正确位置。

<a id="b17"></a>

4\. 拆分 A<sub>j</sub>（现在还剩 2<sup>j</sup> − 1 个元素）。将第一个元素放入数组 A<sub>0</sub>，接下来的 2 个元素放入数组 A<sub>1</sub>，再接下来的 4 个元素放入数组 A<sub>2</sub>，以此类推。将数组 A<sub>j</sub> 标为空。这样创建的新数组已经排好序。

<a id="b18"></a>

`DELETE` 在最坏情况下的代价为 Θ(n)，发生在 i = k − 1 且 j = k − 2 时。具体来说，找出 A<sub>j</sub> 需要 Θ(lg n) 时间，找出 A<sub>i</sub> 需要 Θ(lg<sup>2</sup> n) 时间，将 y 放在数组 A<sub>i</sub> 中的正确位置需要 Θ(2<sup>i</sup>) = Θ(n) 时间，拆分数组 A<sub>j</sub> 需要 Θ(2<sup>j</sup>) = Θ(n) 时间。以下由 n 次操作组成的序列给出的摊还代价也同样高，其中 n/3 是 2 的幂。先执行 n/3 次 `INSERT` 操作，接着执行 n/3 对 `DELETE` 和 `INSERT` 操作。最初 n/3 次 `INSERT` 操作的代价为 O(n lg n)，得到一个填满的数组。随后每一对 `DELETE/INSERT` 操作中，`DELETE` 要用 Θ(n) 时间拆分这个已满的数组，`INSERT` 又要用 Θ(n) 时间将其重新合并。于是总代价为 Θ(n<sup>2</sup>)，平均每次操作为 Θ(n)。
