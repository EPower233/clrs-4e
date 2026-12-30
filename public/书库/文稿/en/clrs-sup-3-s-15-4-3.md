# Solution to Exercise 15.4-3

Source page 230 · [中文](../zh/clrs-sup-3-s-15-4-3.md) · [目录](../目录.md)

[Question](clrs-15-4.md#b47)

<a id="b0"></a>

The problem arises when |D<sub>j</sub>| = k − 1, b<sub>j</sub> ∉ D<sub>j</sub>, solution S evicts a block w ∈ D<sub>j</sub> that is not block z, and b<sub>j</sub> = x. Solution S′ has a cache hit, so that C<sub>S</sub>′<sub>, j +1</sub> = D<sub>j</sub> ∪ {b<sub>j</sub>} and w ∈ C<sub>S</sub>′<sub>, j +1</sub>. As the proof points out, D<sub>j +1</sub> = (D<sub>j</sub> − {w}) ∪ {b<sub>j</sub>}, C<sub>S, j +1</sub> = D<sub>j +1</sub> ∪ {z}, and C<sub>S</sub>′<sub>, j +1</sub> = D<sub>j +1</sub> ∪ {w}. Since x ∉ D<sub>j</sub>, block w cannot be block x, and so C<sub>S</sub>′<sub>, j +1</sub> ≠ D<sub>j +1</sub> ∪ {x}.
