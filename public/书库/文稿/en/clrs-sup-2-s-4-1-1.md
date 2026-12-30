# Solution to Exercise 4.1-1

Source page 80 · [中文](../zh/clrs-sup-2-s-4-1-1.md) · [目录](../目录.md)

[Question](clrs-4-1.md#b32)

<a id="b0"></a>

The easiest solution is to pad out the matrices with zeros so that their dimensions are the next higher power of 2. If the matrices are padded out to be n′ × n′, we have n &lt; n′ &lt; 2n. Run `MATRIX-MULTIPLY-RECURSIVE` on the padded matrices and then take just the leading n×n submatrix of the result. Because n′ &lt; 2n, the padded matrices have less than 4n<sup>2</sup> entries, and so we can create them in Θ(n<sup>2</sup>) time. And because n′ &lt; 2n, the running time for `MATRIX-MULTIPLY-RECURSIVE` increases by at most a factor of 8, so that it still runs in Θ(n<sup>3</sup>) time. Finally, extracting the leading n × n submatrix takes Θ(n<sup>2</sup>) time, for a total running time of Θ(n<sup>3</sup>).
