# Chapter notes

原版第 1130–1131 页 · [中文](../zh/clrs-29-notes.md) · [目录](../目录.md)

<a id="b0"></a>

This chapter only begins to study the wide field of linear programming. A number of books are devoted exclusively to linear programming, including those by Chvátal [\[94\]](clrs-bibliography-51.md#b43), Gass [\[178\]](clrs-bibliography-151.md#b27), Karloff [\[246\]](clrs-bibliography-201.md#b45), Schrijver [\[398\]](clrs-bibliography-351.md#b47), and Vanderbei [\[444\]](clrs-bibliography-401.md#b43). Many other books give a good coverage of linear programming, including those by Papadimitriou and Steiglitz [\[353\]](clrs-bibliography-351.md#b2) and Ahuja, Magnanti, and Orlin [\[7\]](clrs-bibliography.md#b6). The coverage in this chapter draws on the approach taken by Chvátal.

<a id="b1"></a>

The simplex algorithm for linear programming was invented by G. Dantzig in 1947. Shortly after, researchers discovered how to formulate a number of problems in a variety of fields as linear programs and solve them with the simplex algorithm. As a result, applications of linear programming flourished, along with several algorithms. Variants of the simplex algorithm remain the most popular methods for solving linear-programming problems. This history appears in a number of places, including the notes in [\[94\]](clrs-bibliography-51.md#b43) and [\[246\]](clrs-bibliography-201.md#b45).

<a id="b2"></a>

The ellipsoid algorithm was the first polynomial-time algorithm for linear programming and is due to L. G. Khachian in 1979. It was based on earlier work by N. Z. Shor, D. B. Judin, and A. S. Nemirovskii. Grötschel, Lovász, and Schrijver [\[201\]](clrs-bibliography-201.md#b0) describe how to use the ellipsoid algorithm to solve a variety of problems in combinatorial optimization. To date, the ellipsoid algorithm does not appear to be competitive with the simplex algorithm in practice.

<a id="b3"></a>

Karmarkar’s paper [\[247\]](clrs-bibliography-201.md#b46) includes a description of the first interior-point algorithm. Many subsequent researchers designed interior-point algorithms. Good surveys appear in the article of Goldfarb and Todd [\[189\]](clrs-bibliography-151.md#b38) and the book by Ye [\[463\]](clrs-bibliography-451.md#b12).

<a id="b4"></a>

Analysis of the simplex algorithm remains an active area of research. V. Klee and G. J. Minty constructed an example on which the simplex algorithm runs through 2<sup><em>n</em></sup> − 1 iterations. The simplex algorithm usually performs well in practice, and many researchers have tried to give theoretical justification for this empirical observation. A line of research begun by K. H. Borgwardt, and carried on by many others, shows that under certain probabilistic assumptions on the input, the simplex algorithm converges in expected polynomial time. Spielman and Teng [\[421\]](clrs-bibliography-401.md#b20) made progress in this area, introducing the “smoothed analysis of algorithms” and applying it to the simplex algorithm.

<a id="b5"></a>

The simplex algorithm is known to run efficiently in certain special cases. Particularly noteworthy is the network-simplex algorithm, which is the simplex algorithm, specialized to network-flow problems. For certain network problems, including the shortest-paths, maximum-flow, and minimum-cost-flow problems, variants of the network-simplex algorithm run in polynomial time. See, for example, the article by Orlin [\[349\]](clrs-bibliography-301.md#b48) and the citations therein.

<a id="b6"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1104) An intuitive definition of a convex region is that it fulfills the requirement that for any two points in the region, all points on a line segment between them are also in the region.
