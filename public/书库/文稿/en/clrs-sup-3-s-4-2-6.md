# Solution to Exercise 4.2-6

Source page 37 · [中文](../zh/clrs-sup-3-s-4-2-6.md) · [目录](../目录.md)

[Question](clrs-4-2.md#b44)

<a id="b0"></a>

Create the 2n × 2n matrix $M=\begin{bmatrix}0&A\\B&0\end{bmatrix}$, so that $M^2=\begin{bmatrix}AB&0\\0&BA\end{bmatrix}$. It takes Θ(n<sup>2</sup>) time to create M and extract the product AB from M. The time to square M is Θ((2n)<sup>α</sup>), which is Θ(n<sup>α</sup>) since 2<sup>α</sup> is a constant.
