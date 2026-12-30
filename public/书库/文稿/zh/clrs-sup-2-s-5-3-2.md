# 练习 5.3-2 解答

原版第 118 页 · [English](../en/clrs-sup-2-s-5-3-2.md) · [目录](../目录.md)

[原题](clrs-5-3.md#b32)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

除恒等排列外，`PERMUTE-WITHOUT-IDENTITY` 还无法产生其他一些排列。例如，考虑 n = 3 时的执行情况，此时它应该能产生全部 n! − 1 = 5 种非恒等排列。<strong>for</strong> 循环分别在 i = 1 和 i = 2 时各迭代一次。当 i = 1 时，调用 `RANDOM` 可能返回两个值中的一个（2 或 3），而当 i = 2 时，调用 `RANDOM` 只能返回一个值（3）。因此，`PERMUTE-WITHOUT-IDENTITY` 只能产生 2 ⋅ 1 = 2 种可能的排列，达不到要求的 5 种。
