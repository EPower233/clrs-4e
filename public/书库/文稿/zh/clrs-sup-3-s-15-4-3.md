# 练习 15.4-3 解答

原版第 230 页 · [English](../en/clrs-sup-3-s-15-4-3.md) · [目录](../目录.md)

[原题](clrs-15-4.md#b47)

<a id="b0"></a>

当 |D<sub>j</sub>| = k − 1、b<sub>j</sub> ∉ D<sub>j</sub>、解 S 驱逐了一个不同于块 z 的块 w ∈ D<sub>j</sub> 且 b<sub>j</sub> = x 时，就会出现问题。解 S′ 的缓存命中，因此 C<sub>S</sub>′<sub>, j +1</sub> = D<sub>j</sub> ∪ {b<sub>j</sub>} 且 w ∈ C<sub>S</sub>′<sub>, j +1</sub>。正如证明中指出的，D<sub>j +1</sub> = (D<sub>j</sub> − {w}) ∪ {b<sub>j</sub>}、C<sub>S, j +1</sub> = D<sub>j +1</sub> ∪ {z} 且 C<sub>S</sub>′<sub>, j +1</sub> = D<sub>j +1</sub> ∪ {w}。由于 x ∉ D<sub>j</sub>，块 w 不可能是块 x，因此 C<sub>S</sub>′<sub>, j +1</sub> ≠ D<sub>j +1</sub> ∪ {x}。
