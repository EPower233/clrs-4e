# Solution to Exercise 6.5-7

Source page 144 · [中文](../zh/clrs-sup-2-s-6-5-7.md) · [目录](../目录.md)

[Question](clrs-6-5.md#b29)

<a id="b0"></a>

<strong>Initialization:</strong> The subarray A\[1: A.heap-size\] satisfies the max-heap property at the time `MAX-HEAP-INCREASE-KEY` is called, so at that moment all three parts of the loop invariant hold. When A\[i\].key increases, that does not change the relationship between A\[`PARENT`(i)\].key and A\[`LEFT`(i)\].key or between A\[`PARENT`(i)\].key and A\[`RIGHT`(i)\].key, assuming that these nodes exist. Increasing A\[i\].key could cause A\[i\].key to become greater than A\[`PARENT`(i)\].key entering the first iteration of the loop.

<a id="b1"></a>

<strong>Maintenance:</strong> Entering a loop iteration, A\[`PARENT`(i)\].key ≥ A\[`LEFT`(i)\].key and A\[`PARENT`(i)\].key ≥ A\[`RIGHT`(i)\].key, if these nodes exist. The loop iteration swaps A\[i\].key and A\[`PARENT`(i)\].key, so that after the swap, A\[i\].key ≥ A\[`LEFT`(i)\].key and A\[i\].key ≥ A\[`LEFT`(i)\].key; thus, there is no violation of the max-heap property among node i and its children. Before the swap, the only possible violation of the max-heap property was between node i and its parent, so that A\[i\].key ≥ A\[`LEFT`(i)\].key and A\[i\].key ≥ A\[`LEFT`(i)\].key before the swap. After the swap, i’s key moves to its parent, so that A\[`PARENT`(i)\].key ≥ A\[`LEFT`(i)\].key and A\[`PARENT`(i)\].key ≥ A\[`RIGHT`(i)\].key after the swap. If there is a violation of the max-heap property after the swap, it is between `PARENT`(i) and `PARENT`(`PARENT`(i)). Setting i = `PARENT`(i) restores the loop invariant for the next iteration.

> 校注　此段分别讨论交换后、交换前的两处比较。两处都把 LEFT(i) 连写了两次，各自的第二个 LEFT(i) 应为 RIGHT(i)，以分别检查左右孩子。

<a id="b2"></a>

<strong>Termination:</strong> The loop terminates because either i &gt; 1, so that node i is the root and has no parent, or A\[`PARENT`(i)\].key ≥ A\[i\].key. If the second condition never occurs, the first one will because each iteration moves i one level closer to the root. Whether node i is the root or node i’s key is no larger than its parent’s key, there is no violation of the max-heap property between node i and its parent. By the loop invariant, that would have been the only possible vioation of the max-heap property, and so terminating the loop at that time results in no violations of the max-heap property anywhere in the heap.

> 校注　原页把到达根结点的条件写成了 i &gt; 1。堆的下标从 1 开始，i = 1 时才到达根结点。
