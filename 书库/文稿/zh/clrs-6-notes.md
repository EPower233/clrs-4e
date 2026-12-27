# 本章注记

原版第 253–254 页 · [English](../en/clrs-6-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Williams [\[456\]](clrs-bibliography-451.md#b5) 发明了堆排序算法，还描述了如何用堆实现优先队列。BUILD-MAX-HEAP 过程由 Floyd [\[145\]](clrs-bibliography-101.md#b44) 提出。Schaffer 和 Sedgewick [\[395\]](clrs-bibliography-351.md#b44) 证明，在堆排序过程中，堆中元素的移动次数在最好情况下约为 (<em>n</em>/2) lg <em>n</em>，平均约为 <em>n</em> lg <em>n</em>。

<a id="b1"></a>

第 15、21 和 22 章中，我们用最小堆实现最小优先队列。对于最小优先队列的某些操作，另一些更复杂的数据结构能给出更好的时间界。Fredman 和 Tarjan [\[156\]](clrs-bibliography-151.md#b5) 提出了斐波那契堆，它支持以 <em>O</em>(1) 的摊还时间执行 INSERT 和 DECREASE-KEY（见[第 16 章](clrs-16.md)）。也就是说，这些操作在最坏情况下的平均运行时间为 <em>O</em>(1)。后来，Brodal、Lagogiannis 和 Tarjan [\[73\]](clrs-bibliography-51.md#b22) 设计了严格斐波那契堆，使每次操作的实际运行时间都能达到上述时间界。如果各键互不相同，且取自非负整数集合 {0, 1, … , <em>n</em> – 1}，那么 van Emde Boas 树 \[440, 441\] 能在 <em>O</em>(lg lg <em>n</em>) 时间内支持 INSERT、DELETE、SEARCH、MINIMUM、MAXIMUM、PREDECESSOR 和 SUCCESSOR 操作。

<a id="b2"></a>

当数据为 <em>b</em> 位整数，且计算机内存由可寻址的 <em>b</em> 位字组成时，Fredman 和 Willard [\[157\]](clrs-bibliography-151.md#b6) 给出了在 <em>O</em>(1) 时间内实现 MINIMUM、在 O(√(lg n)) 时间内实现 INSERT 和 EXTRACT-MIN 的方法。Thorup [\[436\]](clrs-bibliography-401.md#b35) 利用随机化散列将 O(√(lg n)) 的时间界改进到 <em>O</em>(lg lg <em>n</em>)，并且只需线性空间。

<a id="b3"></a>

优先队列的一个重要特例是 EXTRACT-MIN 操作序列具有单调性，即连续执行 EXTRACT-MIN 操作所返回的值随时间单调递增。若干重要应用都会出现这种情况，例如[第 22 章](clrs-22.md)讨论的 Dijkstra 单源最短路径算法，以及离散事件模拟。对于 Dijkstra 算法，高效地实现 DECREASE-KEY 操作尤其重要。在单调的情形下，若数据为范围 1，2，…，<em>C</em> 内的整数，Ahuja、Mehlhorn、Orlin 和 Tarjan [\[8\]](clrs-bibliography.md#b7) 介绍了如何利用一种称为基数堆的数据结构，在 <em>O</em>(lg <em>C</em>) 摊还时间内实现 EXTRACT-MIN 和 INSERT（[第 16 章](clrs-16.md)介绍摊还分析），并在 <em>O</em>(1) 时间内实现 DECREASE-KEY。将斐波那契堆与基数堆结合起来，可以把 <em>O</em>(lg <em>C</em>) 的界改进到 O(√(lg C))。Cherkassky、Goldberg 和 Silverstein [\[90\]](clrs-bibliography-51.md#b39) 将 Denardo 和 Fox [\[112\]](clrs-bibliography-101.md#b11) 的多级分桶结构与前面提到的 Thorup 的堆结合起来，进一步将这个界改进到 <em>O</em>(lg<sup>1/3+<em>ϵ</em></sup> <em>C</em>) 的期望时间。Raman [\[375\]](clrs-bibliography-351.md#b24) 又改进了这些结果，对任意固定的 <em>ϵ</em> &gt; 0，得到了 <em>O</em>(min {lg<sup>1/4+<em>ϵ</em></sup> <em>C</em>, lg<sup>1/3+<em>ϵ</em></sup> <em>n</em>}) 的界。

<a id="b4"></a>

人们还提出了堆的许多其他变体。Brodal [\[72\]](clrs-bibliography-51.md#b21) 综述了其中一些进展。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=245) 在 Python 中，字典用散列表实现。
