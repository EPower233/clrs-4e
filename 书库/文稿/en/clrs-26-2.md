# 26.2 Parallel matrix multiplication

Source pages 998–1004 · [中文](../zh/clrs-26-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 27.2 多线程矩阵乘法 · 第 479 页

<a id="b0"></a>

In this section, we’ll explore how to parallelize the three matrix-multiplication algorithms from [Sections 4.1](clrs-4-1.md) and [4.2](clrs-4-2.md). We’ll see that each algorithm can be parallelized in a straightforward fashion using either parallel loops or recursive spawning. We’ll analyze them using work/span analysis, and we’ll see that each parallel algorithm attains the same performance on one processor as its corresponding serial algorithm, while scaling up to large numbers of processors.

<a id="b1"></a>

### A parallel algorithm for matrix multiplication using parallel loops

<a id="b2"></a>

The first algorithm we’ll study is P-MATRIX-MULTIPLY, which simply parallelizes the two outer loops in the procedure [MATRIX-MULTIPLY](clrs-4-1.md#b4).

<a id="b3"></a>

```
P-MATRIX-MULTIPLY (A, B, C, n)
1  parallel for i = 1 to n   // compute entries in each of n rows
2      parallel for j = 1 to n   // compute n entries in row i
3          for k = 1 to n
4              c_{ij} = c_{ij} + a_{ik} · b_{kj}   // add in another term of equation (4.1)
```

<a id="b4"></a>

Let’s analyze P-MATRIX-MULTIPLY. Since the serial projection of the algorithm is just MATRIX-MULTIPLY, the work is the same as the running time of MATRIX-MULTIPLY: <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em><sup>3</sup>). The span is <em>T</em><sub>∞</sub>(<em>n</em>) = Θ(<em>n</em>), because it follows a path down the tree of recursion for the <strong>parallel for</strong> loop starting in line 1, then down the tree of recursion for the <strong>parallel for</strong> loop starting in line 2, and then executes all <em>n</em> iterations of the ordinary <strong>for</strong> loop starting in line 3, resulting in a total span of Θ(lg <em>n</em>) + Θ(lg <em>n</em>) + Θ(<em>n</em>) = Θ(<em>n</em>). Thus the parallelism is Θ(<em>n</em><sup>3</sup>)/Θ(<em>n</em>) = Θ(<em>n</em><sup>2</sup>). ([Exercise 26.2-3](clrs-26-2.md#b27) asks you to parallelize the inner loop to obtain a parallelism of Θ(<em>n</em><sup>3</sup>/lg <em>n</em>), which you cannot do straightforwardly using <strong>parallel for</strong>, because you would create races.)

<a id="b5"></a>

### A parallel divide-and-conquer algorithm for matrix multiplication

<a id="b6"></a>

[Section 4.1](clrs-4-1.md) shows how to multiply <em>n</em> × <em>n</em> matrices serially in Θ(<em>n</em><sup>3</sup>) time using a divide-and-conquer strategy. Let’s see how to parallelize that algorithm using recursive spawning instead of calls.

<a id="b7"></a>

The serial [MATRIX-MULTIPLY-RECURSIVE](clrs-4-1.md#b21) procedure takes as input three <em>n</em> × <em>n</em> matrices <em>A</em>, <em>B</em>, and <em>C</em> and performs the matrix calculation <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em> by recursively performing eight multiplications of <em>n</em>/2 × <em>n</em>/2 submatrices of <em>A</em> and <em>B</em>. The [P-MATRIX-MULTIPLY-RECURSIVE](clrs-26-2.md#b9) procedure implements the same divide-and-conquer strategy, but it uses spawning to perform the eight multiplications in parallel. To avoid determinacy races in updating the elements of <em>C</em>, it creates a temporary matrix <em>D</em> to store four of the submatrix products. At the end, it adds <em>C</em> and <em>D</em> together to produce the final result. ([Problem 26-2](clrs-26-problems.md#b9) asks you to eliminate the temporary matrix <em>D</em> at the expense of some parallelism.)

<a id="b8"></a>

Lines 2–3 of P-MATRIX-MULTIPLY-RECURSIVE handle the base case of multiplying 1 × 1 matrices. The remainder of the procedure deals with the recursive case. Line 4 allocates a temporary matrix <em>D</em>, and lines 5–7 zero it. Line 8 partitions each of the four matrices <em>A</em>, <em>B</em>, <em>C</em>, and <em>D</em> into <em>n</em>/2 × <em>n</em>/2 submatrices. (As with [MATRIX-MULTIPLY-RECURSIVE](clrs-4-1.md#b21), we’re glossing over the subtle issue of how to use index calculations to represent submatrix sections of a matrix.) The spawned recursive call in line 9 sets <em>C</em><sub>11</sub> = <em>C</em><sub>11</sub> + <em>A</em><sub>11</sub> · <em>B</em><sub>11</sub>, so that <em>C</em><sub>11</sub> accumulates the first of the two terms in equation (4.5) on page 82. Similarly, lines 10–12 cause each of <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, and <em>C</em><sub>22</sub> in parallel to accumulate the first of the two terms in equations (4.6)–(4.8), respectively. Line 13 sets the submatrix <em>D</em><sub>11</sub> to the submatrix product <em>A</em><sub>12</sub> · <em>B</em><sub>21</sub>, so that <em>D</em><sub>11</sub> equals the second of the two terms in equation (4.5). Lines 14–16 set each of <em>D</em><sub>12</sub>, <em>D</em><sub>21</sub>, and <em>D</em><sub>22</sub> in parallel to the second of the two terms in equations (4.6)–(4.8), respectively. The <strong>sync</strong> statement in line 17 ensures that all the spawned submatrix products in lines 9–16 have been computed, after which the doubly nested <strong>parallel for</strong> loops in lines 18–20 add the elements of <em>D</em> to the corresponding elements of <em>C</em>.

<a id="b9"></a>

```
P-MATRIX-MULTIPLY-RECURSIVE (A, B, C, n)
 1  if n == 1   // just one element in each matrix?
 2      c₁₁ = c₁₁ + a₁₁ · b₁₁
 3      return
 4  let D be a new n × n matrix   // temporary matrix
 5  parallel for i = 1 to n   // set D = 0
 6      parallel for j = 1 to n
 7          d_{ij} = 0
 8  partition A, B, C, and D into n/2 × n/2 submatrices A₁₁, A₁₂, A₂₁, A₂₂; B₁₁, B₁₂, B₂₁, B₂₂; C₁₁, C₁₂, C₂₁, C₂₂; and D₁₁, D₁₂, D₂₁, D₂₂; respectively
 9  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₁₁, B₁₁, C₁₁, n/2)
10  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₁₁, B₁₂, C₁₂, n/2)
11  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₂₁, B₁₁, C₂₁, n/2)
12  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₂₁, B₁₂, C₂₂, n/2)
13  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₁₂, B₂₁, D₁₁, n/2)
14  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₁₂, B₂₂, D₁₂, n/2)
15  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₂₂, B₂₁, D₂₁, n/2)
16  spawn P-MATRIX-MULTIPLY-RECURSIVE (A₂₂, B₂₂, D₂₂, n/2)
17  sync   // wait for spawned submatrix products
18  parallel for i = 1 to n   // update C = C + D
19      parallel for j = 1 to n
20          c_{ij} = c_{ij} + d_{ij}
```

<a id="b10"></a>

Let’s analyze the P-MATRIX-MULTIPLY-RECURSIVE procedure. We start by analyzing the work <em>M</em><sub>1</sub>(<em>n</em>), echoing the serial running-time analysis of its progenitor MATRIX-MULTIPLY-RECURSIVE. The recursive case allocates and zeros the temporary matrix <em>D</em> in Θ(<em>n</em><sup>2</sup>) time, partitions in Θ(1) time, performs eight recursive multiplications of <em>n</em>/2 × <em>n</em>/2 matrices, and finishes up with the Θ(<em>n</em><sup>2</sup>) work from adding two <em>n</em>×<em>n</em> matrices. Thus the work outside the spawned recursive calls is Θ(<em>n</em><sup>2</sup>), and the recurrence for the work <em>M</em><sub>1</sub>(<em>n</em>) becomes

<a id="b11"></a>

$$
\begin{aligned}M_{1}(n) &= 8M_{1}\left(\frac{n}{2}\right) + \Theta (n^{2})\\&= \Theta (n^{3})\end{aligned}
$$

<a id="b12"></a>

by case 1 of the master theorem ([Theorem 4.1](clrs-4-5.md#b8)). Not surprisingly, the work of this parallel algorithm is asymptotically the same as the running time of the procedure [MATRIX-MULTIPLY](clrs-4-1.md#b4), with its triply nested loops.

<a id="b13"></a>

Let’s determine the span <em>M</em><sub>∞</sub>(<em>n</em>) of P-MATRIX-MULTIPLY-RECURSIVE. Because the eight parallel recursive spawns all execute on matrices of the same size, the maximum span for any recursive spawn is just the span of a single one of them, or <em>M</em><sub>∞</sub>(<em>n</em>/2). The span for the doubly nested <strong>parallel for</strong> loops in lines 5–7 is Θ(lg <em>n</em>) because each loop control adds Θ(lg <em>n</em>) to the constant span of line 7. Similarly, the doubly nested <strong>parallel for</strong> loops in lines 18–20 add another Θ(lg <em>n</em>). Matrix partitioning by index calculation has Θ(1) span, which is dominated by the Θ(lg <em>n</em>) span of the nested loops. We obtain the recurrence

<a id="b14"></a>

$$
M_{\infty }(n) = M_{\infty }\left(\frac{n}{2}\right) + \Theta (\lg n).\tag{26.6}
$$

<a id="b15"></a>

Since this recurrence falls under case 2 of the master theorem with <em>k</em> = 1, the solution is <em>M</em><sub>∞</sub>(<em>n</em>) = Θ(lg<sup>2</sup> <em>n</em>).

<a id="b16"></a>

The parallelism of P-MATRIX-MULTIPLY-RECURSIVE is <em>M</em><sub>1</sub>(<em>n</em>)/<em>M</em><sub>∞</sub>(<em>n</em>) = Θ(<em>n</em><sup>3</sup>/lg<sup>2</sup><em>n</em>), which is huge. ([Problem 26-2](clrs-26-problems.md#b9) asks you to simplify this parallel algorithm at the expense of just a little less parallelism.)

<a id="b17"></a>

### Parallelizing Strassen’s method

<a id="b18"></a>

To parallelize Strassen’s algorithm, we can follow the same general outline as on pages 86–87, but use spawning. You may find it helpful to compare each step below with the corresponding step there. We’ll analyze costs as we go along to develop recurrences <em>T</em><sub>1</sub>(<em>n</em>) and <em>T</em><sub>∞</sub>(<em>n</em>) for the overall work and span, respectively.

<a id="b19"></a>

1\. If <em>n</em> = 1, the matrices each contain a single element. Perform a single scalar multiplication and a single scalar addition, and return. Otherwise, partition the input matrices <em>A</em> and <em>B</em> and output matrix <em>C</em> into <em>n</em>/2 × <em>n</em>/2 submatrices, as in equation (4.2) on page 82. This step takes Θ(1) work and Θ(1) span by index calculation.

<a id="b20"></a>

2\. Create <em>n</em>/2 × <em>n</em>/2 matrices <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, … , <em>S</em><sub>10</sub>, each of which is the sum or difference of two submatrices from step 1. Create and zero the entries of seven <em>n</em>/2×<em>n</em>/2 matrices <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub>7</sub> to hold seven <em>n</em>/2×<em>n</em>/2 matrix products. All 17 matrices can be created, and the <em>P</em><sub><em>i</em></sub> initialized, with doubly nested <strong>parallel for</strong> loops using Θ(<em>n</em><sup>2</sup>) work and Θ(lg <em>n</em>) span.

<a id="b21"></a>

3\. Using the submatrices from step 1 and the matrices <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, … , <em>S</em><sub>10</sub> created in step 2, recursively spawn computations of each of the seven <em>n</em>/2 × <em>n</em>/2 matrix products <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub>7</sub>, taking 7<em>T</em><sub>1</sub>(<em>n</em>/2) work and <em>T</em><sub>∞</sub>(<em>n</em>/2) span.

<a id="b22"></a>

4\. Update the four submatrices <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, <em>C</em><sub>22</sub> of the result matrix <em>C</em> by adding or subtracting various <em>P</em><sub><em>i</em></sub> matrices. Using doubly nested <strong>parallel for</strong> loops, computing all four submatrices takes Θ(<em>n</em><sup>2</sup>) work and Θ(lg <em>n</em>) span.

<a id="b23"></a>

Let’s analyze this algorithm. Since the serial projection is the same as the original serial algorithm, the work is just the running time of the serial projection, namely, Θ(<em>n</em><sup>lg 7</sup>). As we did with P-MATRIX-MULTIPLY-RECURSIVE, we can devise a recurrence for the span. In this case, seven recursive calls execute in parallel, but since they all operate on matrices of the same size, we obtain the same recurrence (26.6) as we did for P-MATRIX-MULTIPLY-RECURSIVE, with solution Θ(lg<sup>2</sup> <em>n</em>). Thus the parallel version of Strassen’s method has parallelism Θ(<em>n</em><sup>lg 7</sup>/lg<sup>2</sup> <em>n</em>), which is large. Although the parallelism is slightly less than that of P-MATRIX-MULTIPLY-RECURSIVE, that’s just because the work is also less.

<a id="b24"></a>

### Exercises

<a id="b25"></a>

<strong>26.2-1</strong> Draw the trace for computing P-MATRIX-MULTIPLY on 2 × 2 matrices, labeling how the vertices in your diagram correspond to strands in the execution of the algorithm. Assuming that each strand executes in unit time, analyze the work, span, and parallelism of this computation.

<a id="b26"></a>

<strong>26.2-2</strong> Repeat [Exercise 26.2-1](clrs-26-2.md#b25) for P-MATRIX-MULTIPLY-RECURSIVE.

<a id="b27"></a>

<strong>26.2-3</strong> Give pseudocode for a parallel algorithm that multiplies two <em>n</em> × <em>n</em> matrices with work Θ(<em>n</em><sup>3</sup>) but span only Θ(lg <em>n</em>). Analyze your algorithm.

[Solution](clrs-sup-3-s-26-2-3.md#b0) · [Manual](clrs-sup-2-s-26-2-3.md#b0)

<a id="b28"></a>

<strong>26.2-4</strong> Give pseudocode for an efficient parallel algorithm that multiplies a <em>p</em> × <em>q</em> matrix by a <em>q</em> × <em>r</em> matrix. Your algorithm should be highly parallel even if any of <em>p</em>, <em>q</em>, and <em>r</em> equal 1. Analyze your algorithm.

[Solution](clrs-sup-3-s-26-2-4.md#b0) · [Manual](clrs-sup-2-s-26-2-4.md#b0)

<a id="b29"></a>

<strong>26.2-5</strong> Give pseudocode for an efficient parallel version of the Floyd-Warshall algorithm (see [Section 23.2](clrs-23-2.md)), which computes shortest paths between all pairs of vertices in an edge-weighted graph. Analyze your algorithm.

[Solution](clrs-sup-3-s-26-2-5.md#b0) · [Manual](clrs-sup-2-s-26-2-5.md#b0)
