# 28 Matrix Operations

原版第 1060 页 · [中文](../zh/clrs-28.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 第28章 矩阵运算](../../references/clrs.pdf#page=492)

<a id="b0"></a>

Because operations on matrices lie at the heart of scientific computing, efficient algorithms for working with matrices have many practical applications. This chapter focuses on how to multiply matrices and solve sets of simultaneous linear equations. [Appendix D](clrs-d.md) reviews the basics of matrices.

<a id="b1"></a>

[Section 28.1](clrs-28-1.md) shows how to solve a set of linear equations using LUP decompositions. Then, [Section 28.2](clrs-28-2.md) explores the close relationship between multiplying and inverting matrices. Finally, [Section 28.3](clrs-28-3.md) discusses the important class of symmetric positive-definite matrices and shows how to use them to find a least-squares solution to an overdetermined set of linear equations.

<a id="b2"></a>

One important issue that arises in practice is <strong><em>numerical stability</em></strong>. Because actual computers have limits to how precisely they can represent floating-point numbers, round-off errors in numerical computations may become amplified over the course of a computation, leading to incorrect results. Such computations are called <strong><em>numerically unstable</em></strong>. Although we’ll briefly consider numerical stability on occasion, we won’t focus on it in this chapter. We refer you to the excellent book by Higham [\[216\]](clrs-bibliography-201.md#b15) for a thorough discussion of stability issues.
