# Solution to Exercise 26.1-2

Source page 381 · [中文](../zh/clrs-sup-3-s-26-1-2.md) · [目录](../目录.md)

[Question](clrs-26-1.md#b127)

<a id="b0"></a>

There will be no change in the asymptotic work, span, or parallelism of `P-FIB` even if we were to spawn the recursive call to `P-FIB`(n − 2). The serialization of `P-FIB` under consideration would yield the same recurrence as that for `FIB`; we can, therefore, calculate the work as T<sub>1</sub>(n) = Θ(φ<sup>n</sup>). Similarly, because the spawned calls to `P-FIB`(n − 1) and `P-FIB`(n − 2) can run in parallel, we can calculate the span in exactly the same way as in the text, T<sub>∞</sub>(n) = Θ(n), resulting in Θ(φ<sup>n</sup>/n) parallelism.
