# 练习 4.1-1 解答

原版第 80 页 · [English](../en/clrs-sup-2-s-4-1-1.md) · [目录](../目录.md)

[原题](clrs-4-1.md#b32)

<a id="b0"></a>

最简单的解法是给矩阵补零，使其维数达到下一个更大的 2 的幂。若补零后的矩阵为 n′ × n′，则有 n &lt; n′ &lt; 2n。对补零后的矩阵运行 `MATRIX-MULTIPLY-RECURSIVE`，然后只取结果左上角的 n×n 子矩阵。由于 n′ &lt; 2n，每个补零后的矩阵含有的元素少于 4n<sup>2</sup> 个，因此可在 Θ(n<sup>2</sup>) 时间内构造出来。又因为 n′ &lt; 2n，`MATRIX-MULTIPLY-RECURSIVE` 的运行时间至多增至原来的 8 倍，所以仍为 Θ(n<sup>3</sup>)。最后，提取左上角的 n × n 子矩阵需要 Θ(n<sup>2</sup>) 时间，故总运行时间为 Θ(n<sup>3</sup>)。
