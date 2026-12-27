# Chapter notes

原版第 1096–1097 页 · [中文](../zh/clrs-28-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Many excellent texts describe numerical and scientific computation in much greater detail than we have room for here. The following are especially readable: George and Liu [\[180\]](clrs-bibliography-151.md#b29), Golub and Van Loan [\[192\]](clrs-bibliography-151.md#b41), Press, Teukolsky, Vetterling, and Flannery \[365, 366\], and Strang \[422, 423\].

<a id="b1"></a>

Golub and Van Loan [\[192\]](clrs-bibliography-151.md#b41) discuss numerical stability. They show why det(<em>A</em>) is not necessarily a good indicator of the stability of a matrix <em>A</em>, proposing instead to use ∥<em>A</em>∥<sub>∞</sub> ∥<em>A</em><sup>−1</sup>∥<sub>∞</sub>, where ‖A‖<sub>∞</sub> = max {∑<sub>j=1</sub><sup>n</sup> |a<sub>ij</sub>| : 1 ≤ i ≤ n}. They also address the question of how to compute this value without actually computing <em>A</em><sup>−1</sup>.

<a id="b2"></a>

Gaussian elimination, upon which the LU and LUP decompositions are based, was the first systematic method for solving linear systems of equations. It was also one of the earliest numerical algorithms. Although it was known earlier, its discovery is commonly attributed to C. F. Gauss (1777–1855). In his famous paper [\[424\]](clrs-bibliography-401.md#b23), Strassen showed that an <em>n</em>×<em>n</em> matrix can be inverted in <em>O</em>(<em>n</em><sup>lg 7</sup>) time. Winograd [\[460\]](clrs-bibliography-451.md#b9) originally proved that matrix multiplication is no harder than matrix inversion, and the converse is due to Aho, Hopcroft, and Ullman [\[5\]](clrs-bibliography.md#b4).

<a id="b3"></a>

Another important matrix decomposition is the <strong><em>singular value decomposition</em></strong>, or <strong><em>SVD</em></strong>. The SVD factors an <em>m</em> × <em>n</em> matrix <em>A</em> into A = Q<sub>1</sub>ΣQ<sub>2</sub><sup>T</sup>, where Σ is an <em>m</em>×<em>n</em> matrix with nonzero values only on the diagonal, <em>Q</em><sub>1</sub> is <em>m</em>×<em>m</em> with mutually orthonormal columns, and <em>Q</em><sub>2</sub> is <em>n</em> × <em>n</em>, also with mutually orthonormal columns. Two vectors are <strong><em>orthonormal</em></strong> if their inner product is 0 and each vector has a norm of 1. The books by Strang \[422, 423\] and Golub and Van Loan [\[192\]](clrs-bibliography-151.md#b41) contain good treatments of the SVD.

<a id="b4"></a>

Strang [\[423\]](clrs-bibliography-401.md#b22) has an excellent presentation of symmetric positive-definite matrices and of linear algebra in general.

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1092) The year in which <em>Introduction to Algorithms</em> was first published.
