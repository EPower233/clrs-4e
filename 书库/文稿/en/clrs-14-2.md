# 14.2 Matrix-chain multiplication

Source pages 495–506 · [中文](../zh/clrs-14-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 15.2 矩阵链乘法 · 第 224 页

<a id="b0"></a>

Our next example of dynamic programming is an algorithm that solves the problem of matrix-chain multiplication. Given a sequence (chain) 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, …, <em>A</em><sub><em>n</em></sub>〉 of <em>n</em> matrices to be multiplied, where the matrices aren’t necessarily square, the goal is to compute the product

<a id="b1"></a>

A<sub>1</sub>A<sub>2</sub> ⋯ A<sub>n</sub>.  (14.5)

<a id="b2"></a>

using the standard algorithm[<sup>3</sup>](clrs-14-notes.md#b8) for multiplying rectangular matrices, which we’ll see in a moment, while minimizing the number of scalar multiplications.

<a id="b3"></a>

You can evaluate the expression (14.5) using the algorithm for multiplying pairs of rectangular matrices as a subroutine once you have parenthesized it to resolve all ambiguities in how the matrices are multiplied together. Matrix multiplication is associative, and so all parenthesizations yield the same product. A product of matrices is <strong><em>fully parenthesized</em></strong> if it is either a single matrix or the product of two fully parenthesized matrix products, surrounded by parentheses. For example, if the chain of matrices is 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, <em>A</em><sub>3</sub>, <em>A</em><sub>4</sub>〉, then you can fully parenthesize the product <em>A</em><sub>1</sub><em>A</em><sub>2</sub><em>A</em><sub>3</sub><em>A</em><sub>4</sub> in five distinct ways:

<a id="b4"></a>

(<em>A</em><sub>1</sub>(<em>A</em><sub>2</sub>(<em>A</em><sub>3</sub><em>A</em><sub>4</sub>))), (<em>A</em><sub>1</sub>((<em>A</em><sub>2</sub><em>A</em><sub>3</sub>)<em>A</em><sub>4</sub>)), ((<em>A</em><sub>1</sub><em>A</em><sub>2</sub>)(<em>A</em><sub>3</sub><em>A</em><sub>4</sub>)), ((<em>A</em><sub>1</sub>(<em>A</em><sub>2</sub><em>A</em><sub>3</sub>))<em>A</em><sub>4</sub>), (((<em>A</em><sub>1</sub><em>A</em><sub>2</sub>)<em>A</em><sub>3</sub>)<em>A</em><sub>4</sub>).

<a id="b5"></a>

How you parenthesize a chain of matrices can have a dramatic impact on the cost of evaluating the product. Consider first the cost of multiplying two rectangular matrices. The standard algorithm is given by the procedure RECTANGULAR-MATRIX-MULTIPLY, which generalizes the square-matrix multiplication procedure [MATRIX-MULTIPLY](clrs-4-1.md#b4). The RECTANGULAR-MATRIX-MULTIPLY procedure computes <em>C</em> = <em>C</em> + <em>A</em> ·<em>B</em> for three matrices <em>A</em> = (<em>a</em><sub><em>ij</em></sub>), <em>B</em> = (<em>b</em><sub><em>ij</em></sub>), and <em>C</em> = (<em>c</em><sub><em>ij</em></sub>), where <em>A</em> is <em>p</em> × <em>q</em>, <em>B</em> is <em>q</em> × <em>r</em>, and <em>C</em> is <em>p</em> × <em>r</em>.

<a id="b6"></a>

```
RECTANGULAR-MATRIX-MULTIPLY(A, B, C, p, q, r)
1  for i = 1 to p
2      for j = 1 to r
3          for k = 1 to q
4              c_{ij} = c_{ij} + a_{ik} · b_{kj}
```

<a id="b7"></a>

The running time of RECTANGULAR-MATRIX-MULTIPLY is dominated by the number of scalar multiplications in line 4, which is <em>pqr</em>. Therefore, we’ll consider the cost of multiplying matrices to be the number of scalar multiplications. (The number of scalar multiplications dominates even if we consider initializing <em>C</em> = 0 to perform just <em>C</em> = <em>A</em> ·<em>B</em>.)

<a id="b8"></a>

To illustrate the different costs incurred by different parenthesizations of a matrix product, consider the problem of a chain 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, <em>A</em><sub>3</sub>〉 of three matrices. Suppose that the dimensions of the matrices are 10 × 100, 100 × 5, and 5 × 50, respectively. Multiplying according to the parenthesization ((<em>A</em><sub>1</sub><em>A</em><sub>2</sub>)<em>A</em><sub>3</sub>) performs 10 · 100 · 5 = 5000 scalar multiplications to compute the 10 × 5 matrix product <em>A</em><sub>1</sub><em>A</em><sub>2</sub>, plus another 10 · 5 · 50 = 2500 scalar multiplications to multiply this matrix by <em>A</em><sub>3</sub>, for a total of 7500 scalar multiplications. Multiplying according to the alternative parenthesization (<em>A</em><sub>1</sub>(<em>A</em><sub>2</sub><em>A</em><sub>3</sub>)) performs 100 · 5 · 50 = 25,000 scalar multiplications to compute the 100 × 50 matrix product <em>A</em><sub>2</sub><em>A</em><sub>3</sub>, plus another 10 · 100 · 50 = 50,000 scalar multiplications to multiply <em>A</em><sub>1</sub> by this matrix, for a total of 75,000 scalar multiplications. Thus, computing the product according to the first parenthesization is 10 times faster.

<a id="b9"></a>

We state the <strong><em>matrix-chain multiplication problem</em></strong> as follows: given a chain 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, …, <em>A</em><sub><em>n</em></sub>〉 of <em>n</em> matrices, where for <em>i</em> = 1, 2, …, <em>n</em>, matrix <em>A</em><sub><em>i</em></sub> has dimension <em>p</em><sub><em>i</em>−1</sub> × <em>p</em><sub><em>i</em></sub>, fully parenthesize the product <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>n</em></sub> in a way that minimizes the number of scalar multiplications. The input is the sequence of dimensions 〈<em>p</em><sub>0</sub>, <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>n</em></sub>〉.

<a id="b10"></a>

The matrix-chain multiplication problem does not entail actually multiplying matrices. The goal is only to determine an order for multiplying matrices that has the lowest cost. Typically, the time invested in determining this optimal order is more than paid for by the time saved later on when actually performing the matrix multiplications (such as performing only 7500 scalar multiplications instead of 75,000).

<a id="b11"></a>

### Counting the number of parenthesizations

<a id="b12"></a>

Before solving the matrix-chain multiplication problem by dynamic programming, let us convince ourselves that exhaustively checking all possible parenthesizations is not an efficient algorithm. Denote the number of alternative parenthesizations of a sequence of <em>n</em> matrices by <em>P</em>(<em>n</em>). When <em>n</em> = 1, the sequence consists of just one matrix, and therefore there is only one way to fully parenthesize the matrix product. When <em>n</em> ≥ 2, a fully parenthesized matrix product is the product of two fully parenthesized matrix subproducts, and the split between the two subproducts may occur between the <em>k</em>th and (<em>k</em> + 1)st matrices for any <em>k</em> = 1, 2, …, <em>n</em> − 1. Thus, we obtain the recurrence

<a id="b13"></a>

$$
P(n)=\begin{cases}1&\text{if }n=1\,,\\\displaystyle\sum_{k=1}^{n-1}P(k)P(n-k)&\text{if }n\ge2\,.\end{cases}\tag{14.6}
$$

<a id="b14"></a>

[Problem 12-4](clrs-12-problems.md#b30) on page 329 asked you to show that the solution to a similar recurrence is the sequence of <strong><em>Catalan numbers</em></strong>, which grows as Ω(4<sup><em>n</em></sup>/<em>n</em><sup>3/2</sup>). A simpler exercise (see [Exercise 14.2-3](clrs-14-2.md#b53)) is to show that the solution to the recurrence (14.6) is Ω(2<sup><em>n</em></sup>). The number of solutions is thus exponential in <em>n</em>, and the brute-force method of exhaustive search makes for a poor strategy when determining how to optimally parenthesize a matrix chain.

<a id="b15"></a>

### Applying dynamic programming

<a id="b16"></a>

Let’s use the dynamic-programming method to determine how to optimally parenthesize a matrix chain, by following the four-step sequence that we stated at the beginning of this chapter:

<a id="b17"></a>

1\. Characterize the structure of an optimal solution.

<a id="b18"></a>

2\. Recursively define the value of an optimal solution.

<a id="b19"></a>

3\. Compute the value of an optimal solution.

<a id="b20"></a>

4\. Construct an optimal solution from computed information.

<a id="b21"></a>

We’ll go through these steps in order, demonstrating how to apply each step to the problem.

<a id="b22"></a>

### Step 1: The structure of an optimal parenthesization

<a id="b23"></a>

In the first step of the dynamic-programming method, you find the optimal substructure and then use it to construct an optimal solution to the problem from optimal solutions to subproblems. To perform this step for the matrix-chain multiplication problem, it’s convenient to first introduce some notation. Let <em>A</em><sub><em>i</em>:<em>j</em></sub>, where <em>i</em> ≤ <em>j</em>, denote the matrix that results from evaluating the product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>. If the problem is nontrivial, that is, <em>i</em> &lt; <em>j</em>, then to parenthesize the product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>, the product must split between <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub> for some integer <em>k</em> in the range <em>i</em> ≤ <em>k</em> &lt; <em>j</em>. That is, for some value of <em>k</em>, first compute the matrices <em>A</em><sub><em>i</em>:<em>k</em></sub> and <em>A</em><sub><em>k</em>+1:<em>j</em></sub>, and then multiply them together to produce the final product <em>A</em><sub><em>i</em>:<em>j</em></sub>. The cost of parenthesizing this way is the cost of computing the matrix <em>A</em><sub><em>i</em>:<em>k</em></sub>, plus the cost of computing <em>A</em><sub><em>k</em>+1:<em>j</em></sub>, plus the cost of multiplying them together.

<a id="b24"></a>

The optimal substructure of this problem is as follows. Suppose that to optimally parenthesize <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>, you split the product between <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub>. Then the way you parenthesize the “prefix” subchain <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> within this optimal parenthesization of <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> must be an optimal parenthesization of <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub>. Why? If there were a less costly way to parenthesize <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub>, then you could substitute that parenthesization in the optimal parenthesization of <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> to produce another way to parenthesize <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> whose cost is lower than the optimum: a contradiction. A similar observation holds for how to parenthesize the subchain <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub> in the optimal parenthesization of <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>: it must be an optimal parenthesization of <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub>.

<a id="b25"></a>

Now let’s use the optimal substructure to show how to construct an optimal solution to the problem from optimal solutions to subproblems. Any solution to a nontrivial instance of the matrix-chain multiplication problem requires splitting the product, and any optimal solution contains within it optimal solutions to subproblem instances. Thus, to build an optimal solution to an instance of the matrix-chain multiplication problem, split the problem into two subproblems (optimally parenthesizing <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub>), find optimal solutions to the two subproblem instances, and then combine these optimal subproblem solutions. To ensure that you’ve examined the optimal split, you must consider all possible splits.

<a id="b26"></a>

### Step 2: A recursive solution

<a id="b27"></a>

The next step is to define the cost of an optimal solution recursively in terms of the optimal solutions to subproblems. For the matrix-chain multiplication problem, a subproblem is to determine the minimum cost of parenthesizing <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> for 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>. Given the input dimensions 〈<em>p</em><sub>0</sub>, <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>n</em></sub>〉, an index pair <em>i</em>, <em>j</em> specifies a subproblem. Let <em>m</em>\[<em>i</em>, <em>j</em>\] be the minimum number of scalar multiplications needed to compute the matrix <em>A</em><sub><em>i</em>:<em>j</em></sub>. For the full problem, the lowest-cost way to compute <em>A</em><sub>1:<em>n</em></sub> is thus <em>m</em>\[1, <em>n</em>\].

<a id="b28"></a>

We can define <em>m</em>\[<em>i</em>, <em>j</em>\] recursively as follows. If <em>i</em> = <em>j</em>, the problem is trivial: the chain consists of just one matrix <em>A</em><sub><em>i</em>:<em>i</em></sub> = <em>A</em><sub><em>i</em></sub>, so that no scalar multiplications are necessary to compute the product. Thus, <em>m</em>\[<em>i</em>, <em>i</em>\] = 0 for <em>i</em> = 1, 2, …, <em>n</em>. To compute <em>m</em>\[<em>i</em>, <em>j</em>\] when <em>i</em> &lt; <em>j</em>, we take advantage of the structure of an optimal solution from step 1. Suppose that an optimal parenthesization splits the product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> between <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub>, where <em>i</em> ≤ <em>k</em> &lt; <em>j</em>. Then, <em>m</em>\[<em>i</em>, <em>j</em>\] equals the minimum cost <em>m</em>\[<em>i</em>, <em>k</em>\] for computing the subproduct <em>A</em><sub><em>i</em>:<em>k</em></sub>, plus the minimum cost <em>m</em>\[<em>k</em>+1, <em>j</em>\] for computing the subproduct, <em>A</em><sub><em>k</em>+1:<em>j</em></sub>, plus the cost of multiplying these two matrices together. Because each matrix <em>A</em><sub><em>i</em></sub> is <em>p</em><sub><em>i</em>−1</sub> × <em>p</em><sub><em>i</em></sub>, computing the matrix product <em>A</em><sub><em>i</em>:<em>k</em></sub><em>A</em><sub><em>k</em>+1:<em>j</em></sub> takes <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub> scalar multiplications. Thus, we obtain

<a id="b29"></a>

<em>m</em>\[<em>i</em>, <em>j</em>\] = <em>m</em>\[<em>i</em>, <em>k</em>\] + <em>m</em>\[<em>k</em> + 1, <em>j</em>\] + <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub>.

<a id="b30"></a>

This recursive equation assumes that you know the value of <em>k</em>. But you don’t, at least not yet. You have to try all possible values of <em>k</em>. How many are there? Just <em>j</em> − <em>i</em>, namely <em>k</em> = <em>i</em>, <em>i</em> + 1, …, <em>j</em> − 1. Since the optimal parenthesization must use one of these values for <em>k</em>, you need only check them all to find the best. Thus, the recursive definition for the minimum cost of parenthesizing the product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> becomes

<a id="b31"></a>

$$
m[i,j]=\begin{cases}0&\text{if }i=j\,,\\\min\{m[i,k]+m[k+1,j]+p_{i-1}p_k p_j:i\le k<j\}&\text{if }i<j\,.\end{cases}\tag{14.7}
$$

<a id="b32"></a>

The <em>m</em>\[<em>i</em>, <em>j</em>\] values give the costs of optimal solutions to subproblems, but they do not provide all the information you need to construct an optimal solution. To help you do so, let’s define <em>s</em>\[<em>i</em>, <em>j</em>\] to be a value of <em>k</em> at which you split the product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> in an optimal parenthesization. That is, <em>s</em>\[<em>i</em>, <em>j</em>\] equals a value <em>k</em> such that <em>m</em>\[<em>i</em>, <em>j</em>\] = <em>m</em>\[<em>i</em>, <em>k</em>\] + <em>m</em>\[<em>k</em> + 1, <em>j</em>\] + <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub>.

<a id="b33"></a>

### Step 3: Computing the optimal costs

<a id="b34"></a>

At this point, you could write a recursive algorithm based on recurrence (14.7) to compute the minimum cost <em>m</em>\[1, <em>n</em>\] for multiplying <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>n</em></sub>. But as we saw for the rod-cutting problem, and as we shall see in [Section 14.3](clrs-14-3.md), this recursive algorithm takes exponential time. That’s no better than the brute-force method of checking each way of parenthesizing the product.

<a id="b35"></a>

Fortunately, there aren’t all that many distinct subproblems: just one subproblem for each choice of <em>i</em> and <em>j</em> satisfying 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>, or $\binom n2+n=\Theta(n^2)$ in all.[<sup>4</sup>](clrs-14-notes.md#b9) A recursive algorithm may encounter each subproblem many times in different branches of its recursion tree. This property of overlapping subproblems is the second hallmark of when dynamic programming applies (the first hallmark being optimal substructure).

<a id="b36"></a>

Instead of computing the solution to recurrence (14.7) recursively, let’s compute the optimal cost by using a tabular, bottom-up approach, as in the procedure MATRIX-CHAIN-ORDER. (The corresponding top-down approach using memoization appears in [Section 14.3](clrs-14-3.md).) The input is a sequence <em>p</em> = 〈<em>p</em><sub>0</sub>, <em>p</em><sub>1</sub>, …, <em>p</em><sub><em>n</em></sub>〉 of matrix dimensions, along with <em>n</em>, so that for <em>i</em> = 1, 2, …, <em>n</em>, matrix <em>A</em><sub><em>i</em></sub> has dimensions <em>p</em><sub><em>i</em>−1</sub> × <em>p</em><sub><em>i</em></sub>. The procedure uses an auxiliary table <em>m</em>\[1 : <em>n</em>, 1 : <em>n</em>\] to store the <em>m</em>\[<em>i</em>, <em>j</em>\] costs and another auxiliary table <em>s</em>\[1 : <em>n</em> − 1, 2 : <em>n</em>\] that records which index <em>k</em> achieved the optimal cost in computing <em>m</em>\[<em>i</em>, <em>j</em>\]. The table <em>s</em> will help in constructing an optimal solution.

<a id="b37"></a>

```
MATRIX-CHAIN-ORDER(p, n)
 1  let m[1 : n, 1 : n] and s[1 : n − 1, 2 : n] be new tables
 2  for i = 1 to n   // chain length 1
 3      m[i, i] = 0
 4  for l = 2 to n   // l is the chain length
 5      for i = 1 to n − l + 1   // chain begins at A_{i}
 6          j = i + l − 1   // chain ends at A_{j}
 7          m[i, j] = ∞
 8          for k = i to j − 1   // try A_{i:k}A_{k+1:j}
 9              q = m[i, k] + m[k + 1, j] + p_{i−1}p_{k} p_{j}
10              if q < m[i, j]
11                  m[i, j] = q   // remember this cost
12                  s[i, j] = k   // remember this index
13  return m and s
```

<a id="b38"></a>

In what order should the algorithm fill in the table entries? To answer this question, let’s see which entries of the table need to be accessed when computing the cost <em>m</em>\[<em>i</em>, <em>j</em>\]. Equation (14.7) tells us that to compute the cost of matrix product <em>A</em><sub><em>i</em>:<em>j</em></sub>, first the costs of the products <em>A</em><sub><em>i</em>:<em>k</em></sub> and <em>A</em><sub><em>k</em>+1:<em>j</em></sub> need to have been computed for all <em>k</em> = <em>i</em>, <em>i</em> + 1, …, <em>j</em> − 1. The chain <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> consists of <em>j</em> − <em>i</em> + 1 matrices, and the chains <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> … <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub> <em>A</em><sub><em>k</em>+2</sub> … <em>A</em><sub><em>j</em></sub> consist of <em>k</em> − <em>i</em> + 1 and <em>j</em> − <em>k</em> matrices, respectively. Since <em>k</em> &lt; <em>j</em>, a chain of <em>k</em> − <em>i</em> + 1 matrices consists of fewer than <em>j</em> − <em>i</em> + 1 matrices. Likewise, since <em>k</em> ≥ <em>i</em>, a chain of <em>j</em> − <em>k</em> matrices consists of fewer than <em>j</em> − <em>i</em> + 1 matrices. Thus, the algorithm should fill in the table <em>m</em> from shorter matrix chains to longer matrix chains. That is, for the subproblem of optimally parenthesizing the chain <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>, it makes sense to consider the subproblem size as the length <em>j</em> − <em>i</em> + 1 of the chain.

<a id="b39"></a>

Now, let’s see how the MATRIX-CHAIN-ORDER procedure fills in the <em>m</em>\[<em>i</em>, <em>j</em>\] entries in order of increasing chain length. Lines 2–3 initialize <em>m</em>\[<em>i</em>, <em>i</em>\] = 0 for <em>i</em> = 1, 2, …, <em>n</em>, since any matrix chain with just one matrix requires no scalar multiplications. In the <strong>for</strong> loop of lines 4–12, the loop variable <em>l</em> denotes the length of matrix chains whose minimum costs are being computed. Each iteration of this loop uses recurrence (14.7) to compute <em>m</em>\[<em>i</em>, <em>i</em> + <em>l</em> − 1\] for <em>i</em> = 1, 2, …, <em>n</em> − <em>l</em> + 1. In the first iteration, <em>l</em> = 2, and so the loop computes <em>m</em>\[<em>i</em>, <em>i</em> + 1\] for <em>i</em> = 1, 2, …, <em>n</em> − 1: the minimum costs for chains of length <em>l</em> = 2. The second time through the loop, it computes <em>m</em>\[<em>i</em>, <em>i</em> + 2\] for <em>i</em> = 1, 2, …, <em>n</em> − 2: the minimum costs for chains of length <em>l</em> = 3. And so on, ending with a single matrix chain of length <em>l</em> = <em>n</em> and computing <em>m</em>\[1, <em>n</em>\]. When lines 7–12 compute an <em>m</em>\[<em>i</em>, <em>j</em>\] cost, this cost depends only on table entries <em>m</em>\[<em>i</em>, <em>k</em>\] and <em>m</em>\[<em>k</em> + 1, <em>j</em>\], which have already been computed.

<a id="b40"></a>

[Figure 14.5](clrs-14-2.md#b42) illustrates the <em>m</em> and <em>s</em> tables, as filled in by the MATRIX-CHAIN-ORDER procedure on a chain of <em>n</em> = 6 matrices. Since <em>m</em>\[<em>i</em>, <em>j</em>\] is defined only for <em>i</em> ≤ <em>j</em>, only the portion of the table <em>m</em> on or above the main diagonal is used. The figure shows the table rotated to make the main diagonal run horizontally. The matrix chain is listed along the bottom. Using this layout, the minimum cost <em>m</em>\[<em>i</em>, <em>j</em>\] for multiplying a subchain <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> of matrices appears at the intersection of lines running northeast from <em>A</em><sub><em>i</em></sub> and northwest from <em>A</em><sub><em>j</em></sub>. Reading across, each diagonal in the table contains the entries for matrix chains of the same length. MATRIX-CHAIN-ORDER computes the rows from bottom to top and from left to right within each row. It computes each entry <em>m</em>\[<em>i</em>, <em>j</em>\] using the products <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub> for <em>k</em> = <em>i</em>, <em>i</em> + 1, …, <em>j</em> − 1 and all entries southwest and southeast from <em>m</em>\[<em>i</em>, <em>j</em>\].

<a id="b41"></a>

A simple inspection of the nested loop structure of MATRIX-CHAIN-ORDER yields a running time of <em>O</em>(<em>n</em><sup>3</sup>) for the algorithm. The loops are nested three deep, and each loop index (<em>l</em>, <em>i</em>, and <em>k</em>) takes on at most <em>n</em> − 1 values. [Exercise 14.2-5](clrs-14-2.md#b55) asks you to show that the running time of this algorithm is in fact also Ω(<em>n</em><sup>3</sup>). The algorithm requires Θ(<em>n</em><sup>2</sup>) space to store the <em>m</em> and <em>s</em> tables. Thus, MATRIX-CHAIN-ORDER is much more efficient than the exponential-time method of enumerating all possible parenthesizations and checking each one.

<a id="b42"></a>

<table style="--n:14;--unit:4.2em"><thead><tr><th scope="colgroup" colspan="6" style="--x:7;--y:1"><i>m</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:13;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:7">1</th><th scope="col" style="--x:2;--y:6">2</th><th scope="col" style="--x:3;--y:5">3</th><th scope="col" style="--x:4;--y:4">4</th><th scope="col" style="--x:5;--y:3">5</th><th scope="col" style="--x:6;--y:2">6</th></tr></thead><tbody><tr><th scope="row" style="--x:8;--y:2">1</th><td style="--x:2;--y:8">0</td><td style="--x:3;--y:7">15,750</td><td style="--x:4;--y:6">7,875</td><td style="--x:5;--y:5">9,375</td><td style="--x:6;--y:4">11,875</td><td style="--x:7;--y:3">15,125</td></tr><tr><th scope="row" style="--x:9;--y:3">2</th><td style="--x:4;--y:8">0</td><td style="--x:5;--y:7">2,625</td><td style="--x:6;--y:6">4,375</td><td style="--x:7;--y:5">7,125</td><td style="--x:8;--y:4">10,500</td></tr><tr><th scope="row" style="--x:10;--y:4">3</th><td style="--x:6;--y:8">0</td><td style="--x:7;--y:7">750</td><td style="--x:8;--y:6">2,500</td><td style="--x:9;--y:5">5,375</td></tr><tr><th scope="row" style="--x:11;--y:5">4</th><td style="--x:8;--y:8">0</td><td style="--x:9;--y:7">1,000</td><td style="--x:10;--y:6">3,500</td></tr><tr><th scope="row" style="--x:12;--y:6">5</th><td style="--x:10;--y:8">0</td><td style="--x:11;--y:7">5,000</td></tr><tr><th scope="row" style="--x:13;--y:7">6</th><td style="--x:12;--y:8">0</td></tr><tr><th scope="col" style="--x:2;--y:10"><i>A</i><sub>1</sub></th><th scope="col" style="--x:4;--y:10"><i>A</i><sub>2</sub></th><th scope="col" style="--x:6;--y:10"><i>A</i><sub>3</sub></th><th scope="col" style="--x:8;--y:10"><i>A</i><sub>4</sub></th><th scope="col" style="--x:10;--y:10"><i>A</i><sub>5</sub></th><th scope="col" style="--x:12;--y:10"><i>A</i><sub>6</sub></th></tr></tbody></table>



<table style="--n:12;--unit:2.7em"><thead><tr><th scope="colgroup" colspan="5" style="--x:6;--y:1"><i>s</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:11;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:6">2</th><th scope="col" style="--x:2;--y:5">3</th><th scope="col" style="--x:3;--y:4">4</th><th scope="col" style="--x:4;--y:3">5</th><th scope="col" style="--x:5;--y:2">6</th></tr></thead><tbody><tr><th scope="row" style="--x:7;--y:2">1</th><td style="--x:2;--y:7">1</td><td style="--x:3;--y:6">1</td><td style="--x:4;--y:5">3</td><td style="--x:5;--y:4">3</td><td style="--x:6;--y:3">3</td></tr><tr><th scope="row" style="--x:8;--y:3">2</th><td style="--x:4;--y:7">2</td><td style="--x:5;--y:6">3</td><td style="--x:6;--y:5">3</td><td style="--x:7;--y:4">3</td></tr><tr><th scope="row" style="--x:9;--y:4">3</th><td style="--x:6;--y:7">3</td><td style="--x:7;--y:6">3</td><td style="--x:8;--y:5">3</td></tr><tr><th scope="row" style="--x:10;--y:5">4</th><td style="--x:8;--y:7">4</td><td style="--x:9;--y:6">5</td></tr><tr><th scope="row" style="--x:11;--y:6">5</th><td style="--x:10;--y:7">5</td></tr></tbody></table>

<a id="b43"></a>

<strong>[Figure 14.5](clrs-14-2.md#b42)</strong> The <em>m</em> and <em>s</em> tables computed by MATRIX-CHAIN-ORDER for <em>n</em> = 6 and the following matrix dimensions:

<a id="b44"></a>

| matrix | <em>A</em><sub>1</sub> | <em>A</em><sub>2</sub> | <em>A</em><sub>3</sub> | <em>A</em><sub>4</sub> | <em>A</em><sub>5</sub> | <em>A</em><sub>6</sub> |
| --- | --- | --- | --- | --- | --- | --- |
| dimension | 30 × 35 | 35 × 15 | 15 × 5 | 5 × 10 | 10 × 20 | 20 × 25 |

<a id="b45"></a>

The tables are rotated so that the main diagonal runs horizontally. The <em>m</em> table uses only the main diagonal and upper triangle, and the <em>s</em> table uses only the upper triangle. The minimum number of scalar multiplications to multiply the 6 matrices is <em>m</em>\[1, 6\] = 15,125. Of the entries that are not tan, the pairs that have the same color are taken together in line 9 when computing

<a id="b46"></a>

$$
\begin{aligned}m[2,5]&=\min\left\{\begin{aligned}m[2,2]+m[3,5]+p_1p_2p_5&=0+2500+35\cdot15\cdot20&&=13{,}000\,,\\m[2,3]+m[4,5]+p_1p_3p_5&=2625+1000+35\cdot5\cdot20&&=7125\,,\\m[2,4]+m[5,5]+p_1p_4p_5&=4375+0+35\cdot10\cdot20&&=11{,}375\end{aligned}\right.\\&=7125\,.\end{aligned}
$$

<a id="b47"></a>

### Step 4: Constructing an optimal solution

<a id="b48"></a>

Although MATRIX-CHAIN-ORDER determines the optimal number of scalar multiplications needed to compute a matrix-chain product, it does not directly show how to multiply the matrices. The table <em>s</em>\[1 : <em>n</em> − 1, 2 : <em>n</em>\] provides the information needed to do so. Each entry <em>s</em>\[<em>i</em>, <em>j</em>\] records a value of <em>k</em> such that an optimal parenthesization of <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> splits the product between <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub>. The final matrix multiplication in computing <em>A</em><sub>1:<em>n</em></sub> optimally is <em>A</em><sub>1:<em>s</em>\[1,<em>n</em>\]</sub><em>A</em><sub><em>s</em>\[1,<em>n</em>\]+1:<em>n</em></sub>. The <em>s</em> table contains the information needed to determine the earlier matrix multiplications as well, using recursion: <em>s</em>\[1, <em>s</em>\[1, <em>n</em>\]\] determines the last matrix multiplication when computing <em>A</em><sub>1:<em>s</em>\[1,<em>n</em>\]</sub> and <em>s</em>\[<em>s</em>\[1,<em>n</em>\] + 1, <em>n</em>\] determines the last matrix multiplication when computing <em>A</em><sub><em>s</em>\[1,<em>n</em>\]+1:<em>n</em></sub>. The recursive procedure [PRINT-OPTIMAL-PARENS](clrs-14-2.md#b49) prints an optimal parenthesization of the matrix chain product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>, given the <em>s</em> table computed by MATRIX-CHAIN-ORDER and the indices <em>i</em> and <em>j</em>. The initial call PRINT-OPTIMAL-PARENS(<em>s</em>, 1, <em>n</em>) prints an optimal parenthesization of the full matrix chain product <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>n</em></sub>. In the example of [Figure 14.5](clrs-14-2.md#b42), the call PRINT-OPTIMAL-PARENS(<em>s</em>, 1, 6) prints the optimal parenthesization ((<em>A</em><sub>1</sub>(<em>A</em><sub>2</sub><em>A</em><sub>3</sub>))((<em>A</em><sub>4</sub><em>A</em><sub>5</sub>)<em>A</em><sub>6</sub>)).

<a id="b49"></a>

```
PRINT-OPTIMAL-PARENS(s, i, j)
1  if i == j
2      print “A”_{i}
3  else print “(”
4      PRINT-OPTIMAL-PARENS(s, i, s[i, j])
5      PRINT-OPTIMAL-PARENS(s, s[i, j] + 1, j)
6      print “)”
```

<a id="b50"></a>

### Exercises

<a id="b51"></a>

<strong>14.2-1</strong> Find an optimal parenthesization of a matrix-chain product whose sequence of dimensions is 〈5, 10, 3, 12, 5, 50, 6〉.

[答案](clrs-sup-3-s-14-2-1.md#b0) · [手册](clrs-sup-2-s-14-2-1.md#b0)

<a id="b52"></a>

<strong>14.2-2</strong> Give a recursive algorithm MATRIX-CHAIN-MULTIPLY(<em>A</em>, <em>s</em>, <em>i</em>, <em>j</em>) that actually performs the optimal matrix-chain multiplication, given the sequence of matrices 〈<em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, …, <em>A</em><sub><em>n</em></sub>〉, the <em>s</em> table computed by MATRIX-CHAIN-ORDER, and the indices <em>i</em> and <em>j</em>. (The initial call is MATRIX-CHAIN-MULTIPLY(<em>A</em>, <em>s</em>, 1, <em>n</em>).) Assume that the call RECTANGULAR-MATRIX-MULTIPLY(<em>A</em>, <em>B</em>) returns the product of matrices <em>A</em> and <em>B</em>.

[答案](clrs-sup-3-s-14-2-2.md#b0) · [手册](clrs-sup-2-s-14-2-2.md#b0)

<a id="b53"></a>

<strong>14.2-3</strong> Use the substitution method to show that the solution to the recurrence (14.6) is Ω(2<sup><em>n</em></sup>).

[答案](clrs-sup-3-s-14-2-3.md#b0) · [手册](clrs-sup-2-s-14-2-3.md#b0)

<a id="b54"></a>

<strong>14.2-4</strong> Describe the subproblem graph for matrix-chain multiplication with an input chain of length <em>n</em>. How many vertices does it have? How many edges does it have, and which edges are they?

[答案](clrs-sup-3-s-14-2-4.md#b0) · [手册](clrs-sup-2-s-14-2-4.md#b0)

<a id="b55"></a>

<strong>14.2-5</strong> Let <em>R</em>(<em>i</em>, <em>j</em>) be the number of times that table entry <em>m</em>\[<em>i</em>, <em>j</em>\] is referenced while computing other table entries in a call of MATRIX-CHAIN-ORDER. Show that the total number of references for the entire table is

[答案](clrs-sup-3-s-14-2-5.md#b0) · [手册](clrs-sup-2-s-14-2-5.md#b0)

<a id="b56"></a>

$$
\sum_{i=1}^n\sum_{j=i}^n R(i,j)=\frac{n^3-n}3\,.
$$

<a id="b57"></a>

(<em>Hint:</em> You may find equation (A.4) on page 1141 useful.)

<a id="b58"></a>

<strong>14.2-6</strong> Show that a full parenthesization of an <em>n</em>-element expression has exactly <em>n</em> − 1 pairs of parentheses.

[答案](clrs-sup-3-s-14-2-6.md#b0) · [手册](clrs-sup-2-s-14-2-6.md#b0)
