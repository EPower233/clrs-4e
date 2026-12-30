# 4.1 Multiplying square matrices

Source pages 125–131 · [中文](../zh/clrs-4-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-4-2.md#b0) · [Manual](clrs-sup-2-l-4-2.md#b0)

<a id="b0"></a>

We can use the divide-and-conquer method to multiply square matrices. If you’ve seen matrices before, then you probably know how to multiply them. (Otherwise, you should read [Section D.1](clrs-d-1.md).) Let <em>A</em> = (<em>a</em><sub><em>ik</em></sub>) and <em>B</em> = (<em>b</em><sub><em>jk</em></sub>) be square <em>n</em> × <em>n</em> matrices. The matrix product <em>C</em> = <em>A</em> · <em>B</em> is also an <em>n</em> × <em>n</em> matrix, where for <em>i</em>, <em>j</em> = 1, 2, … , <em>n</em>, the (<em>i</em>, <em>j</em>) entry of <em>C</em> is given by

<a id="b1"></a>

$$
c_{ij}=\sum_{k=1}^{n}a_{ik}\cdot b_{kj}\,.\tag{4.1}
$$

<a id="b2"></a>

Generally, we’ll assume that the matrices are <strong><em>dense</em></strong>, meaning that most of the <em>n</em><sup>2</sup> entries are not 0, as opposed to <strong><em>sparse</em></strong>, where most of the <em>n</em><sup>2</sup> entries are 0 and the nonzero entries can be stored more compactly than in an <em>n</em> × <em>n</em> array.

<a id="b3"></a>

Computing the matrix <em>C</em> requires computing <em>n</em><sup>2</sup> matrix entries, each of which is the sum of <em>n</em> pairwise products of input elements from <em>A</em> and <em>B</em>. The MATRIX-MULTIPLY procedure implements this strategy in a straightforward manner, and it generalizes the problem slightly. It takes as input three <em>n</em> × <em>n</em> matrices <em>A</em>, <em>B</em>, and <em>C</em>, and it adds the matrix product <em>A</em> · <em>B</em> to <em>C</em>, storing the result in <em>C</em>. Thus, it computes <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em>, instead of just <em>C</em> = <em>A</em> · <em>B</em>. If only the product <em>A</em> · <em>B</em> is needed, just initialize all <em>n</em><sup>2</sup> entries of <em>C</em> to 0 before calling the procedure, which takes an additional Θ(<em>n</em><sup>2</sup>) time. We’ll see that the cost of matrix multiplication asymptotically dominates this initialization cost.

<a id="b4"></a>

```
MATRIX-MULTIPLY(A, B, C, n)
1  for i = 1 to n   // compute entries in each of n rows
2      for j = 1 to n   // compute n entries in row i
3          for k = 1 to n
4              c_{ij} = c_{ij} + a_{ik} · b_{kj}   // add in another term of equation (4.1)
```

<a id="b5"></a>

The pseudocode for MATRIX-MULTIPLY works as follows. The <strong>for</strong> loop of lines 1–4 computes the entries of each row <em>i</em>, and within a given row <em>i</em>, the <strong>for</strong> loop of lines 2–4 computes each of the entries <em>c</em><sub><em>ij</em></sub> for each column <em>j</em>. Each iteration of the <strong>for</strong> loop of lines 3–4 adds in one more term of equation (4.1).

<a id="b6"></a>

Because each of the triply nested <strong>for</strong> loops runs for exactly <em>n</em> iterations, and each execution of line 4 takes constant time, the MATRIX-MULTIPLY procedure operates in Θ(<em>n</em><sup>3</sup>) time. Even if we add in the Θ(<em>n</em><sup>2</sup>) time for initializing <em>C</em> to 0, the running time is still Θ(<em>n</em><sup>3</sup>).

<a id="b7"></a>

### A simple divide-and-conquer algorithm

<a id="b8"></a>

Let’s see how to compute the matrix product <em>A</em> · <em>B</em> using divide-and-conquer. For <em>n</em> &gt; 1, the divide step partitions the <em>n</em> × <em>n</em> matrices into four <em>n</em>/2 × <em>n</em>/2 submatrices. We’ll assume that <em>n</em> is an exact power of 2, so that as the algorithm recurses, we are guaranteed that the submatrix dimensions are integer. ([Exercise 4.1-1](clrs-4-1.md#b32) asks you to relax this assumption.) As with MATRIX-MULTIPLY, we’ll actually compute <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em>. But to simplify the math behind the algorithm, let’s assume that <em>C</em> has been initialized to the zero matrix, so that we are indeed computing <em>C</em> = <em>A</em> · <em>B</em>.

<a id="b9"></a>

The divide step views each of the <em>n</em> × <em>n</em> matrices <em>A</em>, <em>B</em>, and <em>C</em> as four <em>n</em>/2 × <em>n</em>/2 submatrices:

<a id="b10"></a>

$$
A=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}\,,\quad B=\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix}\,,\quad C=\begin{bmatrix}C_{11}&C_{12}\\C_{21}&C_{22}\end{bmatrix}\,.\tag{4.2}
$$

<a id="b11"></a>

Then we can write the matrix product as

<a id="b12"></a>

$$
\begin{aligned}\begin{bmatrix}C_{11}&C_{12}\\C_{21}&C_{22}\end{bmatrix}&=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix}&\qquad&(4.3)\\&=\begin{bmatrix}A_{11}\cdot B_{11}+A_{12}\cdot B_{21}&A_{11}\cdot B_{12}+A_{12}\cdot B_{22}\\A_{21}\cdot B_{11}+A_{22}\cdot B_{21}&A_{21}\cdot B_{12}+A_{22}\cdot B_{22}\end{bmatrix}\,,&&(4.4)\end{aligned}
$$

<a id="b13"></a>

which corresponds to the equations

<a id="b14"></a>

$$
\begin{aligned}C_{11}&=A_{11}\cdot B_{11}+A_{12}\cdot B_{21}\,,&\qquad&(4.5)\\C_{12}&=A_{11}\cdot B_{12}+A_{12}\cdot B_{22}\,,&&(4.6)\\C_{21}&=A_{21}\cdot B_{11}+A_{22}\cdot B_{21}\,,&&(4.7)\\C_{22}&=A_{21}\cdot B_{12}+A_{22}\cdot B_{22}\,.&&(4.8)\end{aligned}
$$

<a id="b15"></a>

Equations (4.5)–(4.8) involve eight <em>n</em>/2 × <em>n</em>/2 multiplications and four additions of <em>n</em>/2 × <em>n</em>/2 submatrices.

<a id="b16"></a>

As we look to transform these equations to an algorithm that can be described with pseudocode, or even implemented for real, there are two common approaches for implementing the matrix partitioning.

<a id="b17"></a>

One strategy is to allocate temporary storage to hold <em>A</em>’s four submatrices <em>A</em><sub>11</sub>, <em>A</em><sub>12</sub>, <em>A</em><sub>21</sub>, and <em>A</em><sub>22</sub> and <em>B</em>’s four submatrices <em>B</em><sub>11</sub>, <em>B</em><sub>12</sub>, <em>B</em><sub>21</sub>, and <em>B</em><sub>22</sub>. Then copy each element in <em>A</em> and <em>B</em> to its corresponding location in the appropriate submatrix. After the recursive conquer step, copy the elements in each of <em>C</em>’s four submatrices <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, and <em>C</em><sub>22</sub> to their corresponding locations in <em>C</em>. This approach takes Θ(<em>n</em><sup>2</sup>) time, since 3<em>n</em><sup>2</sup> elements are copied.

<a id="b18"></a>

The second approach uses index calculations and is faster and more practical. A submatrix can be specified within a matrix by indicating where within the matrix the submatrix lies without touching any matrix elements. Partitioning a matrix (or recursively, a submatrix) only involves arithmetic on this location information, which has constant size independent of the size of the matrix. Changes to the submatrix elements update the original matrix, since they occupy the same storage.

<a id="b19"></a>

Going forward, we’ll assume that index calculations are used and that partitioning can be performed in Θ(1) time. [Exercise 4.1-3](clrs-4-1.md#b34) asks you to show that it makes no difference to the overall asymptotic running time of matrix multiplication, however, whether the partitioning of matrices uses the first method of copying or the second method of index calculation. But for other divide-and-conquer matrix calculations, such as matrix addition, it can make a difference, as [Exercise 4.1-4](clrs-4-1.md#b35) asks you to show.

<a id="b20"></a>

The procedure MATRIX-MULTIPLY-RECURSIVE uses equations (4.5)–(4.8) to implement a divide-and-conquer strategy for square-matrix multiplication. Like MATRIX-MULTIPLY, the procedure MATRIX-MULTIPLY-RECURSIVE computes <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em> since, if necessary, <em>C</em> can be initialized to 0 before the procedure is called in order to compute only <em>C</em> = <em>A</em> · <em>B</em>.

<a id="b21"></a>

```
MATRIX-MULTIPLY-RECURSIVE(A, B, C, n)
 1  if n == 1
 2  // Base case.
 3      c₁₁ = c₁₁ + a₁₁ · b₁₁
 4      return
 5  // Divide.
 6  partition A, B, and C into n/2 × n/2 submatrices A₁₁, A₁₂, A₂₁, A₂₂; B₁₁, B₁₂, B₂₁, B₂₂; and C₁₁, C₁₂, C₂₁, C₂₂; respectively
 7  // Conquer.
 8  MATRIX-MULTIPLY-RECURSIVE(A₁₁, B₁₁, C₁₁, n/2)
 9  MATRIX-MULTIPLY-RECURSIVE(A₁₁, B₁₂, C₁₂, n/2)
10  MATRIX-MULTIPLY-RECURSIVE(A₂₁, B₁₁, C₂₁, n/2)
11  MATRIX-MULTIPLY-RECURSIVE(A₂₁, B₁₂, C₂₂, n/2)
12  MATRIX-MULTIPLY-RECURSIVE(A₁₂, B₂₁, C₁₁, n/2)
13  MATRIX-MULTIPLY-RECURSIVE(A₁₂, B₂₂, C₁₂, n/2)
14  MATRIX-MULTIPLY-RECURSIVE(A₂₂, B₂₁, C₂₁, n/2)
15  MATRIX-MULTIPLY-RECURSIVE(A₂₂, B₂₂, C₂₂, n/2)
```

<a id="b22"></a>

As we walk through the pseudocode, we’ll derive a recurrence to characterize its running time. Let <em>T</em> (<em>n</em>) be the worst-case time to multiply two <em>n</em> × <em>n</em> matrices using this procedure.

<a id="b23"></a>

In the base case, when <em>n</em> = 1, line 3 performs just the one scalar multiplication and one addition, which means that <em>T</em> (1) = Θ(1). As is our convention for constant base cases, we can omit this base case in the statement of the recurrence.

<a id="b24"></a>

The recursive case occurs when <em>n</em> &gt; 1. As discussed, we’ll use index calculations to partition the matrices in line 6, taking Θ(1) time. Lines 8–15 recursively call MATRIX-MULTIPLY-RECURSIVE a total of eight times. The first four recursive calls compute the first terms of equations (4.5)–(4.8), and the subsequent four recursive calls compute and add in the second terms. Each recursive call adds the product of a submatrix of <em>A</em> and a submatrix of <em>B</em> to the appropriate submatrix of <em>C</em> in place, thanks to index calculations. Because each recursive call multiplies two <em>n</em>/2 × <em>n</em>/2 matrices, thereby contributing <em>T</em> (<em>n</em>/2) to the overall running time, the time taken by all eight recursive calls is 8<em>T</em> (<em>n</em>/2). There is no combine step, because the matrix <em>C</em> is updated in place. The total time for the recursive case, therefore, is the sum of the partitioning time and the time for all the recursive calls, or Θ(1) + 8<em>T</em> (<em>n</em>/2).

<a id="b25"></a>

Thus, omitting the statement of the base case, our recurrence for the running time of MATRIX-MULTIPLY-RECURSIVE is

<a id="b26"></a>

$$
T(n) = 8T\left(\frac{n}{2}\right) + \Theta (1).\tag{4.9}
$$

<a id="b27"></a>

As we’ll see from the master method in [Section 4.5](clrs-4-5.md), recurrence (4.9) has the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>3</sup>), which means that it has the same asymptotic running time as the straightforward MATRIX-MULTIPLY procedure.

<a id="b28"></a>

Why is the Θ(<em>n</em><sup>3</sup>) solution to this recurrence so much larger than the Θ(<em>n</em> lg <em>n</em>) solution to the merge-sort recurrence (2.3) on page 41? After all, the recurrence for merge sort contains a Θ(<em>n</em>) term, whereas the recurrence for recursive matrix multiplication contains only a Θ(1) term.

<a id="b29"></a>

Let’s think about what the recursion tree for recurrence (4.9) would look like as compared with the recursion tree for merge sort, illustrated in [Figure 2.5](clrs-2-3.md#b49) on page 43. The factor of 2 in the merge-sort recurrence determines how many children each tree node has, which in turn determines how many terms contribute to the sum at each level of the tree. In comparison, for the recurrence (4.9) for MATRIX-MULTIPLY-RECURSIVE, each internal node in the recursion tree has eight children, not two, leading to a “bushier” recursion tree with many more leaves, despite the fact that the internal nodes are each much smaller. Consequently, the solution to recurrence (4.9) grows much more quickly than the solution to recurrence (2.3), which is borne out in the actual solutions: Θ(<em>n</em><sup>3</sup>) versus Θ(<em>n</em> lg <em>n</em>).

<a id="b30"></a>

### Exercises

<a id="b31"></a>

<em>Note:</em> You may wish to read [Section 4.5](clrs-4-5.md) before attempting some of these exercises.

<a id="b32"></a>

<strong>4.1-1</strong> Generalize MATRIX-MULTIPLY-RECURSIVE to multiply <em>n</em> × <em>n</em> matrices for which <em>n</em> is not necessarily an exact power of 2. Give a recurrence describing its running time. Argue that it runs in Θ(<em>n</em><sup>3</sup>) time in the worst case.

[Solution](clrs-sup-3-s-4-1-1.md#b0) · [Manual](clrs-sup-2-s-4-1-1.md#b0)

<a id="b33"></a>

<strong>4.1-2</strong> How quickly can you multiply a <em>k n</em> × <em>n</em> matrix (<em>k n</em> rows and <em>n</em> columns) by an <em>n</em> × <em>k n</em> matrix, where <em>k</em> ≥ 1, using MATRIX-MULTIPLY-RECURSIVE as a subroutine? Answer the same question for multiplying an <em>n</em> × <em>k n</em> matrix by a <em>k n</em> × <em>n</em> matrix. Which is asymptotically faster, and by how much?

[Solution](clrs-sup-3-s-4-1-2.md#b0) · [Manual](clrs-sup-2-s-4-1-2.md#b0)

<a id="b34"></a>

<strong>4.1-3</strong> Suppose that instead of partitioning matrices by index calculation in MATRIX-MULTIPLY-RECURSIVE, you copy the appropriate elements of <em>A</em>, <em>B</em>, and <em>C</em> into separate <em>n</em>/2 × <em>n</em>/2 submatrices <em>A</em><sub>11</sub>, <em>A</em><sub>12</sub>, <em>A</em><sub>21</sub>, <em>A</em><sub>22</sub>; <em>B</em><sub>11</sub>, <em>B</em><sub>12</sub>, <em>B</em><sub>21</sub>, <em>B</em><sub>22</sub>; and <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, <em>C</em><sub>22</sub>, respectively. After the recursive calls, you copy the results from <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, and <em>C</em><sub>22</sub> back into the appropriate places in <em>C</em>. How does recurrence (4.9) change, and what is its solution?

[Solution](clrs-sup-3-s-4-1-3.md#b0) · [Manual](clrs-sup-2-s-4-1-3.md#b0)

<a id="b35"></a>

<strong>4.1-4</strong> Write pseudocode for a divide-and-conquer algorithm MATRIX-ADD-RECURSIVE that sums two <em>n</em> × <em>n</em> matrices <em>A</em> and <em>B</em> by partitioning each of them into four <em>n</em>/2 × <em>n</em>/2 submatrices and then recursively summing corresponding pairs of submatrices. Assume that matrix partitioning uses Θ(1)-time index calculations. Write a recurrence for the worst-case running time of MATRIX-ADD-RECURSIVE, and solve your recurrence. What happens if you use Θ(<em>n</em><sup>2</sup>)-time copying to implement the partitioning instead of index calculations?
