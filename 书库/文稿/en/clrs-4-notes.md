# Chapter notes

原版第 181–183 页 · [中文](../zh/clrs-4-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Divide-and-conquer as a technique for designing algorithms dates back at least to 1962 in an article by Karatsuba and Ofman [\[242\]](clrs-bibliography-201.md#b41), but it might have been used well before then. According to Heideman, Johnson, and Burrus [\[211\]](clrs-bibliography-201.md#b10), C. F. Gauss devised the first fast Fourier transform algorithm in 1805, and Gauss’s formulation breaks the problem into smaller subproblems whose solutions are combined.

<a id="b1"></a>

Strassen’s algorithm [\[424\]](clrs-bibliography-401.md#b23) caused much excitement when it appeared in 1969. Before then, few imagined the possibility of an algorithm asymptotically faster than the basic MATRIX-MULTIPLY procedure. Shortly thereafter, S. Winograd reduced the number of submatrix additions from 18 to 15 while still using seven submatrix multiplications. This improvement, which Winograd apparently never published (and which is frequently miscited in the literature), may enhance the practicality of the method, but it does not affect its asymptotic performance. Probert [\[368\]](clrs-bibliography-351.md#b17) described Winograd’s algorithm and showed that with seven multiplications, 15 additions is the minimum possible.

<a id="b2"></a>

Strassen’s Θ(<em>n</em><sup>lg 7</sup>) = <em>O</em>(<em>n</em><sup>2.81</sup>) bound for matrix multiplication held until 1987, when Coppersmith and Winograd [\[103\]](clrs-bibliography-101.md#b2) made a significant advance, improving the bound to <em>O</em>(<em>n</em><sup>2.376</sup>) time with a mathematically sophisticated but wildly impractical algorithm based on tensor products. It took approximately 25 years before the asymptotic upper bound was again improved. In 2012 Vassilevska Williams [\[445\]](clrs-bibliography-401.md#b44) improved it to <em>O</em>(<em>n</em><sup>2.37287</sup>), and two years later Le Gall [\[278\]](clrs-bibliography-251.md#b27) achieved <em>O</em>(<em>n</em><sup>2.37286</sup>), both of them using mathematically fascinating but impractical algorithms. The best lower bound to date is just the obvious Ω(<em>n</em><sup>2</sup>) bound (obvious because any algorithm for matrix multiplication must fill in the <em>n</em><sup>2</sup> elements of the product matrix).

<a id="b3"></a>

The performance of MATRIX-MULTIPLY-RECURSIVE can be improved in practice by coarsening the leaves of the recursion. It also exhibits better cache behavior than MATRIX-MULTIPLY, although MATRIX-MULTIPLY can be improved by “tiling.” Leiserson et al. [\[293\]](clrs-bibliography-251.md#b42) conducted a performance-engineering study of matrix multiplication in which a parallel and vectorized divide-and-conquer algorithm achieved the highest performance. Strassen’s algorithm can be practical for large dense matrices, although large matrices tend to be sparse, and sparse methods can be much faster. When using limited-precision floating-point values, Strassen’s algorithm produces larger numerical errors than the Θ(<em>n</em><sup>3</sup>) algorithms do, although Higham [\[215\]](clrs-bibliography-201.md#b14) demonstrated that Strassen’s algorithm is amply accurate for some applications.

<a id="b4"></a>

Recurrences were studied as early as 1202 by Leonardo Bonacci [\[66\]](clrs-bibliography-51.md#b15), also known as Fibonacci, for whom the Fibonacci numbers are named, although Indian mathematicians had discovered Fibonacci numbers centuries before. The French mathematician De Moivre [\[108\]](clrs-bibliography-101.md#b7) introduced the method of generating functions with which he studied Fibonacci numbers (see [Problem 4-5](clrs-4-problems.md#b43)). Knuth [\[259\]](clrs-bibliography-251.md#b8) and Liu [\[302\]](clrs-bibliography-301.md#b1) are good resources for learning the method of generating functions.

<a id="b5"></a>

Aho, Hopcroft, and Ullman \[5, 6\] offered one of the first general methods for solving recurrences arising from the analysis of divide-and-conquer algorithms. The master method was adapted from Bentley, Haken, and Saxe [\[52\]](clrs-bibliography-51.md#b1). The Akra-Bazzi method is due (unsurprisingly) to Akra and Bazzi [\[13\]](clrs-bibliography.md#b12). Divide-and-conquer recurrences have been studied by many researchers, including Campbell [\[79\]](clrs-bibliography-51.md#b28), Graham, Knuth, and Patashnik [\[199\]](clrs-bibliography-151.md#b48), Kuszmaul and Leiserson [\[274\]](clrs-bibliography-251.md#b23), Leighton [\[287\]](clrs-bibliography-251.md#b36), Purdom and Brown [\[371\]](clrs-bibliography-351.md#b20), Roura [\[389\]](clrs-bibliography-351.md#b38), Verma [\[447\]](clrs-bibliography-401.md#b46), and Yap [\[462\]](clrs-bibliography-451.md#b11).

<a id="b6"></a>

The issue of floors and ceilings in divide-and-conquer recurrences, including a theorem similar to [Theorem 4.5](clrs-4-7.md#b14), was studied by Leighton [\[287\]](clrs-bibliography-251.md#b36). Leighton proposed a version of the polynomial-growth condition. Campbell [\[79\]](clrs-bibliography-51.md#b28) removed several limitations in Leighton’s statement of it and showed that there were polynomially bounded functions that do not satisfy Leighton’s condition. Campbell also carefully studied many other technical issues, including the well-definedness of divide-and-conquer recurrences. Kuszmaul and Leiserson [\[274\]](clrs-bibliography-251.md#b23) provided a proof of [Theorem 4.5](clrs-4-7.md#b14) that does not involve calculus or other higher math. Both Campbell and Leighton explored the perturbations of arguments beyond simple floors and ceilings.

<a id="b7"></a>

> [<sup>1</sup>](../../original/0.pdf#page=160) This terminology does not mean that either <em>T</em> (<em>n</em>) or <em>f</em> (<em>n</em>) need be continuous, only that the domain of <em>T</em> (<em>n</em>) is the real numbers, as opposed to integers.
