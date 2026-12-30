# Solution to Exercise 7.2-5

Source page 162 · [中文](../zh/clrs-sup-2-s-7-2-5.md) · [目录](../目录.md)

[Question](clrs-7-2.md#b30)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

The minimum depth follows a path that always takes the smaller part of the partition—i.e., that multiplies the number of elements by α. One level of recursion reduces the number of elements from n to αn, and i levels of recursion reduce the number of elements to α<sup>i</sup>n. At a leaf, there is just one remaining element, and so at a minimum-depth leaf of depth m, we have α<sup>m</sup>n = 1. Thus, α<sup>m</sup> = 1/n. Taking logarithms, we get m lg α = − lg n, or m = − lg n/ lg α. (This quantity is positive because 0 &lt; α &lt; 1 implies that lg α &lt; 0.)

<a id="b2"></a>

Similarly, the maximum-depth path corresponds to always taking the larger part of the partition, i.e., keeping a fraction β of the elements each time. The maximum depth M is reached when there is one element left, that is, when β<sup>M</sup>n = 1. Thus, M = − lg n/ lg β. (Again, this quantity is positive because 0 &lt; β &lt; 1 implies that lg β &lt; 0.)

<a id="b3"></a>

All these equations are approximate because we are ignoring floors and ceilings.
