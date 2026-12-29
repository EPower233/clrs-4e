# 练习 6.5-7 解答

原版第 144 页 · [English](../en/clrs-sup-2-s-6-5-7.md) · [目录](../目录.md)

[原题](clrs-6-5.md#b29)

<a id="b0"></a>

<strong>初始化：</strong> 调用 `MAX-HEAP-INCREASE-KEY` 时，子数组 A\[1: A.heap-size\] 满足最大堆性质，因此此时循环不变式的三个部分都成立。假设相应结点存在，增大 A\[i\].key 不会改变 A\[`PARENT`(i)\].key 与 A\[`LEFT`(i)\].key 之间的关系，也不会改变 A\[`PARENT`(i)\].key 与 A\[`RIGHT`(i)\].key 之间的关系。增大 A\[i\].key 可能导致进入循环第一次迭代时，A\[i\].key 大于 A\[`PARENT`(i)\].key。

<a id="b1"></a>

<strong>保持：</strong> 进入一次循环迭代时，若相应结点存在，则 A\[`PARENT`(i)\].key ≥ A\[`LEFT`(i)\].key 且 A\[`PARENT`(i)\].key ≥ A\[`RIGHT`(i)\].key。这次迭代交换 A\[i\].key 和 A\[`PARENT`(i)\].key，因此交换后 A\[i\].key ≥ A\[`LEFT`(i)\].key 且 A\[i\].key ≥ A\[`LEFT`(i)\].key。这样，结点 i 和它的孩子之间就没有违反最大堆性质的情形。交换前，只有结点 i 与其父结点之间可能违反最大堆性质，因此交换前有 A\[i\].key ≥ A\[`LEFT`(i)\].key 且 A\[i\].key ≥ A\[`LEFT`(i)\].key。交换后，i 的键移到了其父结点上，所以交换后有 A\[`PARENT`(i)\].key ≥ A\[`LEFT`(i)\].key 且 A\[`PARENT`(i)\].key ≥ A\[`RIGHT`(i)\].key。若交换后仍有违反最大堆性质的情形，则只可能出现在 `PARENT`(i) 和 `PARENT`(`PARENT`(i)) 之间。置 i = `PARENT`(i)，就为下一次迭代恢复了循环不变式。

> 校注　此段分别讨论交换后、交换前的两处比较。两处都把 LEFT(i) 连写了两次，各自的第二个 LEFT(i) 应为 RIGHT(i)，以分别检查左右孩子。

<a id="b2"></a>

<strong>终止：</strong> 循环终止的原因有两种。要么 i &gt; 1，此时结点 i 是根，没有父结点，要么 A\[`PARENT`(i)\].key ≥ A\[i\].key。若第二个条件始终不成立，第一个条件也终将成立，因为每次迭代都使 i 向根靠近一层。无论是结点 i 已经是根，还是结点 i 的键不大于其父结点的键，结点 i 与其父结点之间都没有违反最大堆性质的情形。根据循环不变式，只有这里可能违反最大堆性质，因此在此时终止循环，堆中就没有任何地方违反最大堆性质。

> 校注　原页把到达根结点的条件写成了 i &gt; 1。堆的下标从 1 开始，i = 1 时才到达根结点。
