# Solution to Exercise 6.1-3

Source page 137 · [中文](../zh/clrs-sup-2-s-6-1-3.md) · [目录](../目录.md)

[Question](clrs-6-1.md#b21)

<a id="b0"></a>

Assume that the claim is false—i.e., that there is a subtree whose root is not the largest element in the subtree. Then the maximum element is somewhere else in the subtree, possibly even at more than one location. Let m be the index at which the maximum appears (the lowest such index if the maximum appears more than once). Since the maximum is not at the root of the subtree, node m has a parent. Since the parent of a node has a lower index than the node, and m was chosen to be the smallest index of the maximum value, A\[`PARENT`(m)\] &lt; A\[m\]. But by the max-heap property, we must have A\[`PARENT`(m)\] ≥ A\[m\]. So our assumption is false, and the claim is true.
