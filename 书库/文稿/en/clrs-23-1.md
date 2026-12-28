# 23.1 Shortest paths and matrix multiplication

Source pages 841–849 · [中文](../zh/clrs-23-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 25.1 最短路径和矩阵乘法 · 第 414 页

<a id="b0"></a>

This section presents a dynamic-programming algorithm for the all-pairs shortest-paths problem on a directed graph <em>G</em> = (<em>V</em>, <em>E</em>). Each major loop of the dynamic program invokes an operation similar to matrix multiplication, so that the algorithm looks like repeated matrix multiplication. We’ll start by developing a Θ(<em>V</em><sup>4</sup>)-time algorithm for the all-pairs shortest-paths problem, and then we’ll improve its running time to Θ(<em>V</em><sup>3</sup> lg <em>V</em>).

<a id="b1"></a>

Before proceeding, let’s briefly recap the steps given in [Chapter 14](clrs-14.md) for developing a dynamic-programming algorithm:

<a id="b2"></a>

1\. Characterize the structure of an optimal solution.

<a id="b3"></a>

2\. Recursively define the value of an optimal solution.

<a id="b4"></a>

3\. Compute the value of an optimal solution in a bottom-up fashion.

<a id="b5"></a>

We reserve the fourth step—constructing an optimal solution from computed information—for the exercises.

<a id="b6"></a>

### The structure of a shortest path

<a id="b7"></a>

Let’s start by characterizing the structure of an optimal solution. [Lemma 22.1](clrs-22.md#b16) tells us that all subpaths of a shortest path are shortest paths. Consider a shortest path <em>p</em> from vertex <em>i</em> to vertex <em>j</em>, and suppose that <em>p</em> contains at most <em>r</em> edges. Assuming that there are no negative-weight cycles, <em>r</em> is finite. If <em>i = j</em>, then <em>p</em> has weight 0 and no edges. If vertices <em>i</em> and <em>j</em> are distinct, then decompose path <em>p</em> into $i\overset{p'}{\leadsto}k\to j$, where path <em>p</em>′ now contains at most <em>r</em> − 1 edges. [Lemma 22.1](clrs-22.md#b16) says that <em>p</em>′ is a shortest path from <em>i</em> to <em>k</em>, and so δ(<em>i</em>, <em>j</em>) = δ(<em>i</em>, <em>k</em>) + <em>w</em><sub><em>kj</em></sub>.

<a id="b8"></a>

### A recursive solution to the all-pairs shortest-paths problem

<a id="b9"></a>

Now, let l<sub>ij</sub><sup>(r)</sup> be the minimum weight of any path from vertex <em>i</em> to vertex <em>j</em> that contains at most <em>r</em> edges. When <em>r</em> = 0, there is a shortest path from <em>i</em> to <em>j</em> with no edges if and only if <em>i</em> = <em>j</em>, yielding

<a id="b10"></a>

$$
l_{ij}^{(0)}=\begin{cases}0&\text{if }i=j,\\\infty&\text{if }i\ne j.\end{cases}\tag{23.2}
$$

<a id="b11"></a>

For <em>r</em> ≥ 1, one way to achieve a minimum-weight path from <em>i</em> to <em>j</em> with at most <em>r</em> edges is by taking a path containing at most <em>r</em> − 1 edges, so that l<sub>ij</sub><sup>(r)</sup> = l<sub>ij</sub><sup>(r−1)</sup>. Another way is by taking a path of at most <em>r</em> − 1 edges from <em>i</em> to some vertex <em>k</em> and then taking the edge (<em>k</em>, <em>j</em>), so that l<sub>ij</sub><sup>(r)</sup> = l<sub>ik</sub><sup>(r−1)</sup> + w(k, j). Therefore, to examine paths from <em>i</em> to <em>j</em> consisting of at most <em>r</em> edges, try all possible predecessors <em>k</em> of <em>j</em>, giving the recursive definition

<a id="b12"></a>

$$
\begin{aligned}l_{ij}^{(r)}&=\min\left\{l_{ij}^{(r-1)},\min\left\{l_{ik}^{(r-1)}+w_{kj}:1\le k\le n\right\}\right\}\\&=\min\left\{l_{ik}^{(r-1)}+w_{kj}:1\le k\le n\right\}.\end{aligned}\tag{23.3}
$$

<a id="b13"></a>

The last equality follows from the observation that <em>w</em><sub><em>jj</em></sub> = 0 for all <em>j</em>.

<a id="b14"></a>

What are the actual shortest-path weights δ(<em>i</em>, <em>j</em>)? If the graph contains no negative-weight cycles, then whenever δ(<em>i</em>, <em>j</em>) &lt; ∞, there is a shortest path from vertex <em>i</em> to vertex <em>j</em> that is simple. (A path <em>p</em> from <em>i</em> to <em>j</em> that is not simple contains a cycle. Since each cycle’s weight is nonnegative, removing all cycles from the path leaves a simple path with weight no greater than <em>p</em>’s weight.) Because any simple path contains at most <em>n</em> − 1 edges, a path from vertex <em>i</em> to vertex <em>j</em> with more than <em>n</em> − 1 edges cannot have lower weight than a shortest path from <em>i</em> to <em>j</em>. The actual shortest-path weights are therefore given by

<a id="b15"></a>

<math displaystyle="true"><mi>δ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msubsup><mi>l</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msubsup><mi>l</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><msubsup><mi>l</mi><mrow><mi>i</mi><mi>j</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mo lspace="0" rspace="0">⋯</mo><mo lspace="0" rspace="0">.</mo></math>(23.4)

<a id="b16"></a>

### Computing the shortest-path weights bottom up

<a id="b17"></a>

Taking as input the matrix <em>W</em> = (<em>w</em><sub><em>ij</em></sub>), let’s see how to compute a series of matrices <em>L</em><sup>(0)</sup>, <em>L</em><sup>(1)</sup>, … , <em>L</em><sup>(<em>n</em>−1)</sup>, where L<sup>(r)</sup> = (l<sub>ij</sub><sup>(r)</sup>) for <em>r</em> = 0, 1, … , <em>n</em> − 1.

<a id="b18"></a>

The initial matrix is <em>L</em><sup>(0)</sup> given by equation (23.2). The final matrix <em>L</em><sup>(<em>n</em>−1)</sup> contains the actual shortest-path weights.

<a id="b19"></a>

The heart of the algorithm is the procedure EXTEND-SHORTEST-PATHS, which implements equation (23.3) for all <em>i</em> and <em>j</em>. The four inputs are the matrix <em>L</em><sup>(<em>r</em>−1)</sup> computed so far; the edge-weight matrix <em>W</em>; the output matrix <em>L</em><sup>(<em>r</em>)</sup>, which will hold the computed result and whose elements are all initialized to ∞ before invoking the procedure; and the number <em>n</em> of vertices. The superscripts <em>r</em> and <em>r</em> − 1 help to make the correspondence of the pseudocode with equation (23.3) plain, but they play no actual role in the pseudocode. The procedure extends the shortest paths computed so far by one more edge, producing the matrix <em>L</em><sup>(<em>r</em>)</sup> of shortest-path weights from the matrix <em>L</em><sup>(<em>r</em>−1)</sup> computed so far. Its running time is Θ(<em>n</em><sup>3</sup>) due to the three nested <strong>for</strong> loops.

<a id="b20"></a>

```
EXTEND-SHORTEST-PATHS(L^{(r−1)}, W, L^{(r)}, n)
1  // Assume that the elements of L^{(r)} are initialized to ∞.
2  for i = 1 to n
3      for j = 1 to n
4          for k = 1 to n
5              l_{ij}^{(r)} = min {l_{ij}^{(r)}, l_{ik}^{(r−1)} + w_{kj}}
```

<a id="b21"></a>

Let’s now understand the relation of this computation to matrix multiplication. Consider how to compute the matrix product <em>C</em> = <em>A</em> · <em>B</em> of two <em>n</em> × <em>n</em> matrices <em>A</em> and <em>B</em>. The straightforward method used by [MATRIX-MULTIPLY](clrs-4-1.md#b4) uses a triply nested loop to implement equation (4.1), which we repeat here for convenience:

<a id="b22"></a>

$$
c_{ij}=\sum_{k=1}^n a_{ik}\cdot b_{kj},\tag{23.5}
$$

<a id="b23"></a>

for <em>i</em>, <em>j</em> = 1, 2, … , <em>n</em>. Now make the substitutions

> 校注　英文原页最后一行的箭头后只有一个低点。对照式 (23.3) 与 (23.5)，此处是把加法替换为乘法，即 + → ·。

<a id="b24"></a>

$\begin{aligned}l^{(r-1)}&\to a,\\w&\to b,\\l^{(r)}&\to c,\\\min&\to +,\\+&\to\cdot\end{aligned}$

<a id="b25"></a>

in equation (23.3). You get equation (23.5)! Making these changes to EXTEND-SHORTEST-PATHS, and also replacing ∞ (the identity for min) by 0 (the identity for +), yields the procedure MATRIX-MULTIPLY. We can see that the procedure EXTEND-SHORTEST-PATHS(<em>L</em><sup>(<em>r</em>−1)</sup>, <em>W</em>, <em>L</em><sup>(<em>r</em>)</sup>, <em>n</em>) computes the matrix “product” <em>L</em><sup>(<em>r</em>)</sup> = <em>L</em><sup>(<em>r</em>−1)</sup>. <em>W</em> using this unusual definition of matrix multiplication.[<sup>2</sup>](clrs-23-notes.md#b8)

<a id="b26"></a>

Thus, we can solve the all-pairs shortest-paths problem by repeatedly multiplying matrices. Each step extends the shortest-path weights computed so far by one more edge using EXTEND-SHORTEST-PATHS(<em>L</em><sup>(<em>r</em>−1)</sup>, <em>W</em>, <em>L</em><sup>(<em>r</em>)</sup>, <em>n</em>) to perform the matrix multiplication. Starting with the matrix <em>L</em><sup>(0)</sup>, we produce the following sequence of <em>n</em> − 1 matrices corresponding to powers of <em>W</em>:

<a id="b27"></a>

<em>L</em><sup>(1)</sup> = <em>L</em><sup>(0)</sup> · <em>W</em> = <em>W</em><sup>1</sup>,

<a id="b28"></a>

<em>L</em><sup>(2)</sup> = <em>L</em><sup>(1)</sup> · <em>W</em> = <em>W</em><sup>2</sup>,

<a id="b29"></a>

<em>L</em><sup>(3)</sup> = <em>L</em><sup>(2)</sup> · <em>W</em> = <em>W</em><sup>3</sup>,

<a id="b30"></a>

⋮

<a id="b31"></a>

<em>L</em><sup>(<em>n</em>−1)</sup> = <em>L</em><sup>(<em>n</em>−2)</sup> · <em>W</em> = <em>W</em><sup><em>n</em>−1</sup>.

<a id="b32"></a>

At the end, the matrix <em>L</em><sup>(<em>n</em>−1)</sup> = <em>W</em><sup><em>n</em>−1</sup> contains the shortest-path weights.

<a id="b33"></a>

The procedure [SLOW-APSP](clrs-23-1.md#b36) computes this sequence in Θ(<em>n</em><sup>4</sup>) time. The procedure takes the <em>n</em> × <em>n</em> matrices <em>W</em> and <em>L</em><sup>(0)</sup> as inputs, along with <em>n</em>. [Figure 23.1](clrs-23-1.md#b34) illustrates its operation. The pseudocode uses two <em>n</em> × <em>n</em> matrices <em>L</em> and <em>M</em> to store powers of <em>W</em>, computing <em>M</em> = <em>L</em> · <em>W</em> on each iteration. Line 2 initializes <em>L</em> = <em>L</em><sup>(0)</sup>. For each iteration <em>r</em>, line 4 initializes <em>M</em> = ∞, where ∞ in this context is a matrix of scalar ∞ values. The <em>r</em>th iteration starts with the invariant <em>L</em> = <em>L</em><sup>(<em>r</em>−1)</sup> = <em>W</em><sup><em>r</em>−1</sup>. Line 6 computes <em>M</em> = <em>L</em> · <em>W</em> = <em>L</em><sup>(<em>r</em>−1)</sup> · <em>W</em> = <em>W</em><sup><em>r</em>−1</sup> · <em>W</em> = <em>W</em><sup><em>r</em></sup> = <em>L</em><sup>(<em>r</em>)</sup> so that the invariant can be restored for the next iteration by line 7, which sets <em>L</em> = <em>M</em>. At the end, the matrix <em>L</em> = <em>L</em><sup>(<em>n</em>−1)</sup> = <em>W</em><sup><em>n</em>−1</sup> of shortest-path weights is returned. The assignments to <em>n</em> × <em>n</em> matrices in lines 2, 4, and 7 implicitly run doubly nested loops that take Θ(<em>n</em><sup>2</sup>) time for each assignment. The <em>n</em> − 1 invocations of EXTEND-SHORTEST-PATHS, each of which takes Θ(<em>n</em><sup>3</sup>) time, dominate the computation, yielding a total running time of Θ(<em>n</em><sup>4</sup>).

<a id="b34"></a>

![Weighted directed graph, vertices 1–5](../../assets/cfig/graph-116.png)$L^{(1)}=\begin{pmatrix}0&3&8&\infty&-4\\\infty&0&\infty&1&7\\\infty&4&0&\infty&\infty\\2&\infty&-5&0&\infty\\\infty&\infty&\infty&6&0\end{pmatrix}$$L^{(2)}=\begin{pmatrix}0&3&8&2&-4\\3&0&-4&1&7\\\infty&4&0&5&11\\2&-1&-5&0&-2\\8&\infty&1&6&0\end{pmatrix}$$L^{(3)}=\begin{pmatrix}0&3&-3&2&-4\\3&0&-4&1&-1\\7&4&0&5&11\\2&-1&-5&0&-2\\8&5&1&6&0\end{pmatrix}$$L^{(4)}=\begin{pmatrix}0&1&-3&2&-4\\3&0&-4&1&-1\\7&4&0&5&3\\2&-1&-5&0&-2\\8&5&1&6&0\end{pmatrix}$

<a id="b35"></a>

<strong>[Figure 23.1](clrs-23-1.md#b34)</strong> A directed graph and the sequence of matrices <em>L</em><sup>(<em>r</em>)</sup> computed by SLOW-APSP. You might want to verify that <em>L</em><sup>(5)</sup>, defined as <em>L</em><sup>(4)</sup> · <em>W</em>, equals <em>L</em><sup>(4)</sup>, and thus <em>L</em><sup>(<em>r</em>)</sup> = <em>L</em><sup>(4)</sup> for all <em>r</em> ≥ 4.

<a id="b36"></a>

```
SLOW-APSP(W, L^{(0)}, n)
1  let L = (l_{ij}) and M = (m_{ij}) be new n × n matrices
2  L = L^{(0)}
3  for r = 1 to n − 1
4      M = ∞   // initialize M
5      // Compute the matrix “product” M = L · W.
6      EXTEND-SHORTEST-PATHS(L, W, M, n)
7      L = M
8  return L
```

<a id="b37"></a>

### Improving the running time

<a id="b38"></a>

Bear in mind that the goal is not to compute <em>all</em> the <em>L</em><sup>(<em>r</em>)</sup> matrices: only the matrix <em>L</em><sup>(<em>n</em>−1)</sup> matters. Recall that in the absence of negative-weight cycles, equation (23.4) implies <em>L</em><sup>(<em>r</em>)</sup> = <em>L</em><sup>(<em>n</em>−1)</sup> for all integers <em>r</em> ≥ <em>n</em> − 1. Just as traditional matrix multiplication is associative, so is matrix multiplication defined by the EXTEND-SHORTEST-PATHS procedure (see [Exercise 23.1-4](clrs-23-1.md#b52)). In fact, we can compute <em>L</em><sup>(<em>n</em>−1)</sup> with only ⌈lg(<em>n</em> – 1)⌉ matrix products by using the technique of <strong><em>repeated squaring</em></strong>:

<a id="b39"></a>

$$
\begin{array}{rcccl}L^{(1)}&=&W,\\L^{(2)}&=&W^2&=&W\cdot W,\\L^{(4)}&=&W^4&=&W^2\cdot W^2,\\L^{(8)}&=&W^8&=&W^4\cdot W^4,\\&&\vdots\\L^{(2^{\lceil\lg(n-1)\rceil})}&=&W^{2^{\lceil\lg(n-1)\rceil}}&=&W^{2^{\lceil\lg(n-1)\rceil-1}}\cdot W^{2^{\lceil\lg(n-1)\rceil-1}}.\end{array}
$$

<a id="b40"></a>

Since 2<sup>⌈lg(<em>n</em> – 1)⌉</sup> ≥ <em>n</em> – 1, the final product is L<sup>(2<sup>⌈lg(n−1)⌉</sup>)</sup> = L<sup>(n−1)</sup>.

<a id="b41"></a>

The procedure FASTER-APSP implements this idea. It takes just the <em>n</em> × <em>n</em> matrix <em>W</em> and the size <em>n</em> as inputs. Each iteration of the <strong>while</strong> loop of lines 4–8 starts with the invariant <em>L</em> = <em>W</em><sup><em>r</em></sup>, which it squares using EXTEND-SHORTEST-PATHS to obtain the matrix <em>M</em> = <em>L</em><sup>2</sup> = (<em>W</em><sup><em>r</em></sup>)<sup>2</sup> = <em>W</em><sup>2<em>r</em></sup>. At the end of each iteration, the value of <em>r</em> doubles, and <em>L</em> for the next iteration becomes <em>M</em>, restoring the invariant. Upon exiting the loop when <em>r</em> ≥ <em>n</em> − 1, the procedure returns <em>L</em> = <em>W</em><sup>r</sup> = <em>L</em><sup>(<em>r</em>)</sup> = <em>L</em><sup>(<em>n</em>−1)</sup> by equation (23.4). As in SLOW-APSP, the assignments to <em>n</em> × <em>n</em> matrices in lines 2, 5, and 8 implicitly run doubly nested loops, taking Θ(<em>n</em><sup>2</sup>) time for each assignment.

<a id="b42"></a>

```
FASTER-APSP(W, n)
1  let L and M be new n × n matrices
2  L = W
3  r = 1
4  while r < n − 1
5      M = ∞   // initialize M
6      EXTEND-SHORTEST-PATHS(L, L, M, n)   // compute M = L²
7      r = 2r
8      L = M   // ready for the next iteration
9  return L
```

<a id="b43"></a>

Because each of the ⌈lg(<em>n</em> – 1)⌉ matrix products takes Θ(<em>n</em><sup>3</sup>) time, FASTER-APSP runs in Θ(<em>n</em><sup>3</sup> lg <em>n</em>) time. The code is tight, containing no elaborate data structures, and the constant hidden in the Θ-notation is therefore small.

<a id="b44"></a>

### Exercises

<a id="b45"></a>

<strong>23.1-1</strong> Run SLOW-APSP on the weighted, directed graph of [Figure 23.2](clrs-23-1.md#b46), showing the matrices that result for each iteration of the loop. Then do the same for FASTER-APSP.

<a id="b46"></a>

![Figure 23.2 A weighted, directed graph for use in Exercises 23.1-1, 23.2-1, and 23.3-1.](../../assets/credC2/fig-23-2.svg)

<a id="b47"></a>

<strong>[Figure 23.2](clrs-23-1.md#b46)</strong> A weighted, directed graph for use in [Exercises 23.1-1](clrs-23-1.md#b45), 23.2-1, and 23.3-1.

<a id="b48"></a>

<strong>23.1-2</strong> Why is it convenient for both SLOW-APSP and FASTER-APSP that <em>w</em><sub><em>ii</em></sub> = 0 for <em>i</em> = 1, 2, … , <em>n</em>?

[答案](clrs-sup-3-s-23-1-2.md#b0) · [手册](clrs-sup-2-s-23-1-2.md#b0)

<a id="b49"></a>

<strong>23.1-3</strong> What does the matrix

[答案](clrs-sup-3-s-23-1-3.md#b0) · [手册](clrs-sup-2-s-23-1-3.md#b0)

<a id="b50"></a>

$$
L^{(0)}=\begin{pmatrix}0&\infty&\infty&\cdots&\infty\\\infty&0&\infty&\cdots&\infty\\\infty&\infty&0&\cdots&\infty\\\vdots&\vdots&\vdots&\ddots&\vdots\\\infty&\infty&\infty&\cdots&0\end{pmatrix}
$$

<a id="b51"></a>

used in the shortest-paths algorithms correspond to in regular matrix multiplication?

<a id="b52"></a>

<strong>23.1-4</strong> Show that matrix multiplication defined by EXTEND-SHORTEST-PATHS is associative.

[答案](clrs-sup-3-s-23-1-4.md#b0) · [手册](clrs-sup-2-s-23-1-4.md#b0)

<a id="b53"></a>

<strong>23.1-5</strong> Show how to express the single-source shortest-paths problem as a product of matrices and a vector. Describe how evaluating this product corresponds to a Bellman-Ford-like algorithm (see [Section 22.1](clrs-22-1.md)).

[答案](clrs-sup-3-s-23-1-5.md#b0) · [手册](clrs-sup-2-s-23-1-5.md#b0)

<a id="b54"></a>

<strong>23.1-6</strong> Argue that we don’t need the matrix <em>M</em> in SLOW-APSP because by substituting <em>L</em> for <em>M</em> and leaving out the initialization of <em>M</em>, the code still works correctly. (<em>Hint:</em> Relate line 5 of EXTEND-SHORTEST-PATHS to [RELAX](clrs-22.md#b46).) Do we need the matrix <em>M</em> in FASTER-APSP?

<a id="b55"></a>

<strong>23.1-7</strong> Suppose that you also want to compute the vertices on shortest paths in the algorithms of this section. Show how to compute the predecessor matrix Π from the completed matrix <em>L</em> of shortest-path weights in <em>O</em>(<em>n</em><sup>3</sup>) time.

[答案](clrs-sup-3-s-23-1-7.md#b0) · [手册](clrs-sup-2-s-23-1-7.md#b0)

<a id="b56"></a>

<strong>23.1-8</strong> You can also compute the vertices on shortest paths along with computing the shortest-path weights. Define π<sub>ij</sub><sup>(r)</sup> as the predecessor of vertex <em>j</em> on any minimum-weight path from vertex <em>i</em> to vertex <em>j</em> that contains at most <em>r</em> edges. Modify the EXTEND-SHORTEST-PATHS and SLOW-APSP procedures to compute the matrices Π<sup>(1)</sup>, Π<sup>(2)</sup>, … , Π<sup>(<em>n</em>−1)</sup> as they compute the matrices <em>L</em><sup>(1)</sup>, <em>L</em><sup>(2)</sup>, … , <em>L</em><sup>(<em>n</em>−1)</sup>.

[答案](clrs-sup-3-s-23-1-8.md#b0) · [手册](clrs-sup-2-s-23-1-8.md#b0)

<a id="b57"></a>

<strong>23.1-9</strong> Modify FASTER-APSP so that it can determine whether the graph contains a negative-weight cycle.

[答案](clrs-sup-3-s-23-1-9.md#b0) · [手册](clrs-sup-2-s-23-1-9.md#b0)

<a id="b58"></a>

<strong>23.1-10</strong> Give an efficient algorithm to find the length (number of edges) of a minimum-length negative-weight cycle in a graph.

[答案](clrs-sup-3-s-23-1-10.md#b0) · [手册](clrs-sup-2-s-23-1-10.md#b0)
