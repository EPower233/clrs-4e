# 练习 26.1-9 解答

原版第 666 页 · [English](../en/clrs-sup-2-s-26-1-9.md) · [目录](../目录.md)

[原题](clrs-26-1.md#b136)

<a id="b0"></a>

若将 `P-TRANSPOSE` 的内层并行 for 循环替换为普通的 <strong>for</strong> 循环，工作量仍为 Θ(n<sup>2</sup>)。不过，跨度会增至 Θ(n)，因为并行 for 循环的最后一次迭代决定了整个计算的跨度，而这次迭代会让内层串行 <strong>for</strong> 循环执行 (n − 1) 次迭代。并行度因此降至 Θ(n<sup>2</sup>)/Θ(n) = Θ(n)。
