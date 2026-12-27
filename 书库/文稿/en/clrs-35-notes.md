# Chapter notes

原版第 1463–1465 页 · [中文](../zh/clrs-35-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Although methods that do not necessarily compute exact solutions have been known for thousands of years (for example, methods to approximate the value of <em>π</em>), the notion of an approximation algorithm is much more recent. Hochbaum [\[221\]](clrs-bibliography-201.md#b20) credits Garey, Graham, and Ullman [\[175\]](clrs-bibliography-151.md#b24) and Johnson [\[236\]](clrs-bibliography-201.md#b35) with formalizing the concept of a polynomial-time approximation algorithm. The first such algorithm is often credited to Graham [\[197\]](clrs-bibliography-151.md#b46).

<a id="b1"></a>

Since this early work, thousands of approximation algorithms have been designed for a wide range of problems, and there is a wealth of literature on this field. Texts by Ausiello et al. [\[29\]](clrs-bibliography.md#b28), Hochbaum [\[221\]](clrs-bibliography-201.md#b20), Vazirani [\[446\]](clrs-bibliography-401.md#b45), and Williamson and Shmoys [\[459\]](clrs-bibliography-451.md#b8) deal exclusively with approximation algorithms, as do surveys by Shmoys [\[409\]](clrs-bibliography-401.md#b8) and Klein and Young [\[256\]](clrs-bibliography-251.md#b5). Several other texts, such as Garey and Johnson [\[176\]](clrs-bibliography-151.md#b25) and Papadimitriou and Steiglitz [\[353\]](clrs-bibliography-351.md#b2), have significant coverage of approximation algorithms as well. Books edited by Lawler, Lenstra, Rinnooy Kan, and Shmoys [\[277\]](clrs-bibliography-251.md#b26) and by Gutin and Punnen [\[204\]](clrs-bibliography-201.md#b3) provide extensive treatments of approximation algorithms and heuristics for the traveling-salesperson problem.

<a id="b2"></a>

Papadimitriou and Steiglitz attribute the algorithm APPROX-VERTEX-COVER to F. Gavril and M. Yannakakis. The vertex-cover problem has been studied extensively (Hochbaum [\[221\]](clrs-bibliography-201.md#b20) lists 16 different approximation algorithms for this problem), but all the approximation ratios are at least 2 − <em>o</em>(1).

<a id="b3"></a>

The algorithm APPROX-TSP-TOUR appears in a paper by Rosenkrantz, Stearns, and Lewis [\[384\]](clrs-bibliography-351.md#b33). Christofides improved on this algorithm and gave a 3/2-approximation algorithm for the traveling-salesperson problem with the triangle inequality. Arora [\[23\]](clrs-bibliography.md#b22) and Mitchell [\[330\]](clrs-bibliography-301.md#b29) have shown that if the points lie in the euclidean plane, there is a polynomial-time approximation scheme. [Theorem 35.3](clrs-35-2.md#b36) is due to Sahni and Gonzalez [\[392\]](clrs-bibliography-351.md#b41).

<a id="b4"></a>

The algorithm APPROX-SUBSET-SUM and its analysis are loosely modeled after related approximation algorithms for the knapsack and subset-sum problems by Ibarra and Kim [\[234\]](clrs-bibliography-201.md#b33).

<a id="b5"></a>

[Problem 35-7](clrs-35-problems.md#b45) is a combinatorial version of a more general result on approximating knapsack-type integer programs by Bienstock and McClosky [\[55\]](clrs-bibliography-51.md#b4).

<a id="b6"></a>

The randomized algorithm for MAX-3-CNF satisfiability is implicit in the work of Johnson [\[236\]](clrs-bibliography-201.md#b35). The weighted vertex-cover algorithm is by Hochbaum [\[220\]](clrs-bibliography-201.md#b19). [Section 35.4](clrs-35-4.md) only touches on the power of randomization and linear programming in the design of approximation algorithms. A combination of these two ideas yields a technique called “randomized rounding,” which formulates a problem as an integer linear program, solves the linear-programming relaxation, and interprets the variables in the solution as probabilities. These probabilities then help guide the solution of the original problem. This technique was first used by Raghavan and Thompson [\[374\]](clrs-bibliography-351.md#b23), and it has had many subsequent uses. (See Motwani, Naor, and Raghavan [\[335\]](clrs-bibliography-301.md#b34) for a survey.) Several other notable ideas in the field of approximation algorithms include the primal-dual method (see Goemans and Williamson [\[184\]](clrs-bibliography-151.md#b33) for a survey), finding sparse cuts for use in divide-and-conquer algorithms [\[288\]](clrs-bibliography-251.md#b37), and the use of semidefinite programming [\[183\]](clrs-bibliography-151.md#b32).

<a id="b7"></a>

As mentioned in the chapter notes for [Chapter 34](clrs-34.md), results in probabilistically checkable proofs have led to lower bounds on the approximability of many problems, including several in this chapter. In addition to the references there, the chapter by Arora and Lund [\[26\]](clrs-bibliography.md#b25) contains a good description of the relationship between probabilistically checkable proofs and the hardness of approximating various problems.

<a id="b8"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1424) When the approximation ratio is independent of <em>n</em>, we use the terms “approximation ratio of <em>ρ</em>” and “<em>ρ</em>-approximation algorithm,” indicating no dependence on <em>n</em>.
