# Solution to Problem 4-3

Source pages 93–95 · [中文](../zh/clrs-sup-2-s-4-3.md) · [目录](../目录.md)

[Question](clrs-4-problems.md#b20)

<a id="b0"></a>

<strong><em>a.</em></strong> Since m = lg n, we also have n = 2<sup>m</sup>. The recurrence becomes T(2<sup>m</sup>) = 2T(2<sup>m/2</sup>) + Θ(m). As a recurrence for S(m), it becomes

<a id="b1"></a>

$$
S(m)=2S\!\left(\frac{m}{2}\right)+\Theta(m).
$$

<a id="b2"></a>

<strong><em>b.</em></strong> The recurrence for S(m) falls into case 2 of the master theorem, with a = b = 2 and k = 1, so that its solution is S(m) = Θ(m lg m).

<a id="b3"></a>

<strong><em>c.</em></strong> Substituting back into the recurrence for T(n), we get that T(n) = T(2<sup>m</sup>) = S(m) = Θ(m lg m) = Θ(lg n lg lg n).

<a id="b4"></a>

<strong><em>d.</em></strong> Here is the recursion tree:

<a id="b5"></a>

![Diagram from Solution to Problem 4-3](../../assets/supfig/c143.svg)

<a id="b6"></a>

The constant c stands for the constant in the Θ(lg n) term. The root contributes a cost of c lg n. Each child of the root has a subproblem size of $\sqrt{n}=n^{1/2}$, contributing a cost of c lg n<sup>1/2</sup> = (c lg n)/2, for a combined cost of c lg n for both children. At the next level down, the subproblem sizes are n<sup>1/4</sup>, each contributing a cost of (c lg n)/4; with 4 such subproblems, the combined cost at this level is also c lg n. At each level above the leaves, the cost per level is c lg n.

<a id="b7"></a>

How many levels until we get down to a subproblem size of 1? We never do, because if n &gt; 1, repeatedly taking square roots will never get down to 1. We can use a subproblem size of 2 as a base case, however. How many levels until getting down to a subproblem of size 2? Think of how many bits we need to represent the subproblem size. At each level, the number of bits is halved, until we get down to 1 bit to represent a subproblem of size 2. That is, the number of levels is (lg the number of bits for the original problem). Since the original problem requires lg n bits to represent n, the number of levels is lg lg n. The total cost of all levels above the leaves is then c lg n lg lg n.

<a id="b8"></a>

How many leaves are there? The number of leaves doubles in each level, and there are lg lg n levesl, so that the total number of leaves becomes 2<sup>lg lg n</sup> = lg n. Since each leaf costs Θ(1), the total cost of the leaves is Θ(lg n).

<a id="b9"></a>

Adding up the costs at all levels, we get a total cost of c lg n lg lg n + Θ(lg n) = Θ(lg n lg lg n).

<a id="b10"></a>

$$
\boldsymbol{e.}\quad T(n)=2T(\sqrt{n})+\Theta(1).
$$

<a id="b11"></a>

Again, we let m = lg n so that n = 2<sup>m</sup>. The recurrence is then T(2<sup>m</sup>) = T(2<sup>m/2</sup>) + Θ(1). As a recurrence for S(m), it becomes S(m) = 2S(m/2) + Θ(1). This recurrence falls into case 2 of the master theorem with a = 2 and b = 2 so that its solution is S(m) = Θ(m). Substituting back into the recurrence for T(n), we get T(n) = Θ(lg n).

<a id="b12"></a>

$$
\boldsymbol{f.}\quad T(n)=3T(\sqrt [3]{n})+\Theta(n).
$$

<a id="b13"></a>

This time, we let m = log<sub>3</sub> n so that n = 3<sup>m</sup>. The recurrence is T(3<sup>m</sup>) = 3T(3<sup>m/3</sup>) + Θ(3<sup>m</sup>). As a recurrence for S(m), it becomes S(m) = 3S(m/3) + Θ(3<sup>m</sup>). If we were to draw out recursion tree for this recurrence, it would have log<sub>3</sub> m levels with the costs summing as 3<sup>m</sup> + 3 ⋅ 3<sup>m/3</sup> + 3<sup>2</sup> ⋅ 3<sup>m/9</sup> + ⋯ (ignoring for the moment the constant in the Θ(3<sup>m</sup>) term). The 3<sup>m</sup> term dominates this summation, so that S(m) = Θ(3<sup>m</sup>). Substituting back into the recurrence for T(n), we get T(n) = Θ(n).
