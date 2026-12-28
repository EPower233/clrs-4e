# Solution to Exercise 4.2-6

Source page 83 · [中文](../zh/clrs-sup-2-s-4-2-6.md) · [目录](../目录.md)

<a id="b0"></a>

Create the 2n × 2n matrix $M=\begin{pmatrix}0&A\\B&0\end{pmatrix}$, so that $M^2=\begin{pmatrix}AB&0\\0&BA\end{pmatrix}$. It takes Θ(n<sup>2</sup>) time to create M and extract the product AB from M. The time to square M is Θ((2n)<sup>α</sup>), which is Θ(n<sup>α</sup>) since 2<sup>α</sup> is a constant.
