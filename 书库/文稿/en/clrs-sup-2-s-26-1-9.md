# Solution to Exercise 26.1-9

Source page 666 · [中文](../zh/clrs-sup-2-s-26-1-9.md) · [目录](../目录.md)

[Question](clrs-26-1.md#b136)

<a id="b0"></a>

If we were to replace the inner <strong>parallel for</strong> loop of `P-TRANSPOSE` with an ordinary <strong>for</strong> loop, the work would still remain Θ(n<sup>2</sup>). The span, however, would increase to Θ(n) because the last iteration of the <strong>parallel for</strong> loop, which dominates the span of the computation, would lead to (n − 1) iterations of the inner, serial <strong>for</strong> loop. The parallelism, therefore, would reduce to Θ(n<sup>2</sup>)/Θ(n) = Θ(n).
