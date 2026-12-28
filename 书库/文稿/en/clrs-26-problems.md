# Problems

Source pages 1015–1023 · [中文](../zh/clrs-26-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>26-1 Implementing parallel loops using recursive spawning</em></strong>

[答案](clrs-sup-3-s-26-1.md#b0) · [手册](clrs-sup-2-s-26-1.md#b0)

<a id="b1"></a>

Consider the parallel procedure SUM-ARRAYS for performing pairwise addition on <em>n</em>-element arrays <em>A</em>\[1 : <em>n</em>\] and <em>B</em>\[1 : <em>n</em>\], storing the sums in <em>C</em> \[1 : <em>n</em>\].

<a id="b2"></a>

```
SUM-ARRAYS (A, B, C, n)
1  parallel for i = 1 to n
2      C [i] = A[i] + B[i]
```

<a id="b3"></a>

<strong><em>a.</em></strong> Rewrite the parallel loop in SUM-ARRAYS using recursive spawning in the manner of P-MAT-VEC-RECURSIVE. Analyze the parallelism.

<a id="b4"></a>

Consider another implementation of the parallel loop in SUM-ARRAYS given by the procedure SUM-ARRAYS′, where the value <em>grain</em>-<em>size</em> must be specified.

<a id="b5"></a>

```
SUM-ARRAYS′(A, B, C, n)
1  grain-size = ?   // to be determined
2  r = ⌈n/grain-size⌉
3  for k = 0 to r − 1
4      spawn ADD-SUBARRAY (A, B, C, k · grain-size + 1, min {(k + 1) · grain-size, n})
5  sync
```

<a id="b6"></a>

```
ADD-SUBARRAY (A, B, C, i, j)
1  for k = i to j
2      C [k] = A[k] + B[k]
```

<a id="b7"></a>

<strong><em>b.</em></strong> Suppose that you set <em>grain</em>-<em>size</em> = 1. What is the resulting parallelism?

<a id="b8"></a>

<strong><em>c.</em></strong> Give a formula for the span of SUM-ARRAYS′ in terms of <em>n</em> and <em>grain</em>-<em>size</em>. Derive the best value for <em>grain</em>-<em>size</em> to maximize parallelism.

<a id="b9"></a>

<strong><em>26-2 Avoiding a temporary matrix in recursive matrix multiplication</em></strong>

[答案](clrs-sup-3-s-26-2.md#b0) · [手册](clrs-sup-2-s-26-2.md#b0)

<a id="b10"></a>

The [P-MATRIX-MULTIPLY-RECURSIVE](clrs-26-2.md#b9) procedure must allocate a temporary matrix <em>D</em> of size <em>n</em> × <em>n</em>, which can adversely affect the constants hidden by the Θ-notation. The procedure has high parallelism, however: Θ(<em>n</em><sup>3</sup>/log<sup>2</sup> <em>n</em>). For example, ignoring the constants in the Θ-notation, the parallelism for multiplying 1000 × 1000 matrices comes to approximately 1000<sup>3</sup>/10<sup>2</sup> = 10<sup>7</sup>, since lg 1000 ≈ 10. Most parallel computers have far fewer than 10 million processors.

<a id="b11"></a>

<strong><em>a.</em></strong> Parallelize MATRIX-MULTIPLY-RECURSIVE without using temporary matrices so that it retains its Θ(<em>n</em><sup>3</sup>) work. (<em>Hint:</em> Spawn the recursive calls, but insert a <strong>sync</strong> in a judicious location to avoid races.)

<a id="b12"></a>

<strong><em>b.</em></strong> Give and solve recurrences for the work and span of your implementation.

<a id="b13"></a>

<strong><em>c.</em></strong> Analyze the parallelism of your implementation. Ignoring the constants in the Θ-notation, estimate the parallelism on 1000 × 1000 matrices. Compare with the parallelism of P-MATRIX-MULTIPLY-RECURSIVE, and discuss whether the trade-off would be worthwhile.

<a id="b14"></a>

<strong><em>26-3 Parallel matrix algorithms</em></strong>

<a id="b15"></a>

Before attempting this problem, it may be helpful to read [Chapter 28](clrs-28.md).

<a id="b16"></a>

<strong><em>a.</em></strong> Parallelize the [LU-DECOMPOSITION](clrs-28-1.md#b94) procedure by giving pseudocode for a parallel version of this algorithm. Make your implementation as parallel as possible, and analyze its work, span, and parallelism.

<a id="b17"></a>

<strong><em>b.</em></strong> Do the same for [LUP-DECOMPOSITION](clrs-28-1.md#b113).

<a id="b18"></a>

<strong><em>c.</em></strong> Do the same for [LUP-SOLVE](clrs-28-1.md#b59).

<a id="b19"></a>

<strong><em>d.</em></strong> Using equation (28.14) on page 835, write pseudocode for a parallel algorithm to invert a symmetric positive-definite matrix. Make your implementation as parallel as possible, and analyze its work, span, and parallelism.

<a id="b20"></a>

<strong><em>26-4 Parallel reductions and scan (prefix) computations</em></strong>

[答案](clrs-sup-3-s-26-4.md#b0) · [手册](clrs-sup-2-s-26-4.md#b0)

<a id="b21"></a>

A ⊗<strong>-<em>reduction</em></strong> of an array <em>x</em>\[1 : <em>n</em>\], where ⊗ is an associative operator, is the value <em>y</em> = <em>x</em>\[1\] ⊗ <em>x</em>\[2\] ⊗ ⋯ ⊗ <em>x</em>\[<em>n</em>\]. The REDUCE procedure computes the ⊗-reduction of a subarray <em>x</em>\[<em>i</em> : <em>j</em>\] serially.

<a id="b22"></a>

```
REDUCE (x, i, j)
1  y = x[i]
2  for k = i + 1 to j
3      y = y ⊗ x[k]
4  return y
```

<a id="b23"></a>

<strong><em>a.</em></strong> Design and analyze a parallel algorithm P-REDUCE that uses recursive spawning to perform the same function with Θ(<em>n</em>) work and Θ(lg <em>n</em>) span.

<a id="b24"></a>

A related problem is that of computing a ⊗<strong><em>-scan</em></strong>, sometimes called a ⊗<strong><em>-prefix computation</em></strong>, on an array <em>x</em>\[1 : <em>n</em>\], where ⊗ is once again an associative operator. The ⊗-scan, implemented by the serial procedure SCAN, produces the array <em>y</em>\[1 : <em>n</em>\] given by

<a id="b25"></a>

<em>y</em>\[1\] = <em>x</em>\[1\],<br><em>y</em>\[2\] = <em>x</em>\[1\] ⊗ <em>x</em>\[2\],<br><em>y</em>\[3\] = <em>x</em>\[1\] ⊗ <em>x</em>\[2\] ⊗ <em>x</em>\[3\],

<a id="b26"></a>

⋮ <em>y</em>\[<em>n</em>\] = <em>x</em>\[1\] ⊗ <em>x</em>\[2\] ⊗ <em>x</em>\[3\] ⊗ ⋯ ⊗ <em>x</em>\[<em>n</em>\],

<a id="b27"></a>

that is, all prefixes of the array <em>x</em> “summed” using the ⊗ operator.

<a id="b28"></a>

```
SCAN (x, n)
1  let y[1 : n] be a new array
2  y[1] = x[1]
3  for i = 2 to n
4      y[i] = y[i − 1] ⊗ 1 ⊗ x[i]
5  return y
```

<a id="b29"></a>

Parallelizing SCAN is not straightforward. For example, simply changing the <strong>for</strong> loop to a <strong>parallel for</strong> loop would create races, since each iteration of the loop body depends on the previous iteration. The procedures P-SCAN-1 and P-SCAN-1-AUX perform the ⊗-scan in parallel, albeit inefficiently.

<a id="b30"></a>

```
P-SCAN-1(x, n)
1  let y[1] : n be a new array
2  P-SCAN-1-AUX (x, y, 1, n)
3  return y
```

<a id="b31"></a>

```
P-SCAN-1-AUX (x, y, i, j)
1  parallel for l = i to j
2      y[l] = P-REDUCE (x, 1, l)
```

<a id="b32"></a>

<strong><em>b.</em></strong> Analyze the work, span, and parallelism of P-SCAN-1.

<a id="b33"></a>

The procedures P-SCAN-2 and P-SCAN-2-AUX use recursive spawning to perform a more efficient ⊗-scan.

<a id="b34"></a>

```
P-SCAN-2(x, n)
1  let y[1] : n be a new array
2  P-SCAN-2-AUX (x, y, 1, n)
3  return y
```

<a id="b35"></a>

```
P-SCAN-2-AUX (x, y, i, j)
1  if i == j
2      y[i] = x[i]
3  else k = ⌊(i + j)/2⌋
4      spawn P-SCAN-2-AUX (x, y, i, k)
5      P-SCAN-2-AUX (x, y, k + 1, j)
6      sync
7      parallel for l = k + 1 to j
8          y[l] = y[k] ⊗ y[l]
```

<a id="b36"></a>

<strong><em>c.</em></strong> Argue that P-SCAN-2 is correct, and analyze its work, span, and parallelism.

<a id="b37"></a>

To improve on both P-SCAN-1 and P-SCAN-2, perform the ⊗-scan in two distinct passes over the data. The first pass gathers the terms for various contiguous subarrays of <em>x</em> into a temporary array <em>t</em>, and the second pass uses the terms in <em>t</em> to compute the final result <em>y</em>. The pseudocode in the procedures [P-SCAN-3](clrs-26-problems.md#b43), [P-SCAN-UP](clrs-26-problems.md#b44), and [P-SCAN-DOWN](clrs-26-problems.md#b45) implements this strategy, but certain expressions have been omitted.

<a id="b38"></a>

<strong><em>d.</em></strong> Fill in the three missing expressions in line 8 of P-SCAN-UP and lines 5 and 6 of P-SCAN-DOWN. Argue that with the expressions you supplied, P-SCAN-3 is correct. (<em>Hint:</em> Prove that the value <em>v</em> passed to P-SCAN-DOWN (<em>v</em>, <em>x</em>, <em>t</em>, <em>y</em>, <em>i</em>, <em>j</em>) satisfies <em>v</em> = <em>x</em>\[1\] ⊗ <em>x</em>\[2\] ⊗ ⋯ ⊗ <em>x</em>\[<em>i</em> − 1\].)

<a id="b39"></a>

<strong><em>e.</em></strong> Analyze the work, span, and parallelism of P-SCAN-3.

<a id="b40"></a>

<strong><em>f.</em></strong> Describe how to rewrite P-SCAN-3 so that it doesn’t require the use of the temporary array <em>t</em>.

<a id="b41"></a>

<strong>★ <em>g.</em></strong> Give an algorithm P-SCAN-4(<em>x</em>, <em>n</em>) for a scan that operates in place. It should place its output in <em>x</em> and require only constant auxiliary storage.

<a id="b42"></a>

<strong><em>h.</em></strong> Describe an efficient parallel algorithm that uses a +-scan to determine whether a string of parentheses is well formed. For example, the string ( ( ) ( ) ) ( ) is well formed, but the string ( ( ) ) ) ( ( ) is not. (<em>Hint:</em> Interpret ( as a 1 and ) as a −1, and then perform a +-scan.)

<a id="b43"></a>

```
P-SCAN-3(x, n)
1  let y[1] : n and t[1 : n] be new arrays
2  y[1] = x[1]
3  if n > 1
4      P-SCAN-UP (x, t, 2, n)
5      P-SCAN-DOWN (x[1], x, t, y, 2, n)
6  return y
```

<a id="b44"></a>

```
P-SCAN-UP (x, t, i, j)
1  if i == j
2      return x[i]
3  else
4      k = ⌊(i + j)/2⌋
5      t[k] = spawn P-SCAN-UP (x, t, i, k)
6      right = P-SCAN-UP (x, t, k + 1, j)
7      sync
8      return ____   // fill in the blank
```

<a id="b45"></a>

```
P-SCAN-DOWN (v, x, t, y, i, j)
1  if i == j
2      y[i] = v ⊗ x[i]
3  else
4      k = ⌊(i + j)/2⌋
5      spawn P-SCAN-DOWN (____, x, t, y, i, k)   // fill in the blank
6      P-SCAN-DOWN (____, x, t, y, k + 1, j)   // fill in the blank
7      sync
```

<a id="b46"></a>

<strong><em>26-5 Parallelizing a simple stencil calculation</em></strong>

[答案](clrs-sup-3-s-26-5.md#b0) · [手册](clrs-sup-2-s-26-5.md#b0)

<a id="b47"></a>

Computational science is replete with algorithms that require the entries of an array to be filled in with values that depend on the values of certain already computed neighboring entries, along with other information that does not change over the course of the computation. The pattern of neighboring entries does not change during the computation and is called a <strong><em>stencil</em></strong>. For example, [Section 14.4](clrs-14-4.md) presents a stencil algorithm to compute a longest common subsequence, where the value in entry <em>c</em>\[<em>i</em>, <em>j</em>\] depends only on the values in <em>c</em>\[<em>i</em> − 1, <em>j</em>\], <em>c</em>\[<em>i</em>, <em>j</em> − 1\], and <em>c</em>\[<em>i</em> − 1, <em>j</em> − 1\], as well as the elements <em>x</em><sub><em>i</em></sub> and <em>y</em><sub><em>j</em></sub> within the two sequences given as inputs. The input sequences are fixed, but the algorithm fills in the two-dimensional array <em>c</em> so that it computes entry <em>c</em>\[<em>i</em>, <em>j</em>\] after computing all three entries <em>c</em>\[<em>i</em> − 1, <em>j</em>\], <em>c</em>\[<em>i</em>, <em>j</em> − 1\], and <em>c</em>\[<em>i</em> − 1, <em>j</em> − 1\].

<a id="b48"></a>

This problem examines how to use recursive spawning to parallelize a simple stencil calculation on an <em>n</em> × <em>n</em> array <em>A</em> in which the value placed into entry <em>A</em>\[<em>i</em>, <em>j</em>\] depends only on values in <em>A</em>\[<em>i</em>′, <em>j</em>′\], where <em>i</em>′ ≤ <em>i</em> and <em>j</em>′ ≤ <em>j</em> (and of course, <em>i</em>′ ≠ <em>i</em> or <em>j</em>′ ≠ <em>j</em>). In other words, the value in an entry depends only on values in entries that are above it and/or to its left, along with static information outside of the array. Furthermore, we assume throughout this problem that once the entries upon which <em>A</em>\[<em>i</em>, <em>j</em>\] depends have been filled in, the entry <em>A</em>\[<em>i</em>, <em>j</em>\] can be computed in Θ(1) time (as in the LCS-LENGTH procedure of [Section 14.4](clrs-14-4.md)).

<a id="b49"></a>

Partition the <em>n</em> × <em>n</em> array <em>A</em> into four <em>n</em>/2 × <em>n</em>/2 subarrays as follows:

<a id="b50"></a>

$$
A=\begin{pmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{pmatrix}.\tag{26.9}
$$

<a id="b51"></a>

You can immediately fill in subarray <em>A</em><sub>11</sub> recursively, since it does not depend on the entries in the other three subarrays. Once the computation of <em>A</em><sub>11</sub> finishes, you can fill in <em>A</em><sub>12</sub> and <em>A</em><sub>21</sub> recursively in parallel, because although they both depend on <em>A</em><sub>11</sub>, they do not depend on each other. Finally, you can fill in <em>A</em><sub>22</sub> recursively.

<a id="b52"></a>

<strong><em>a.</em></strong> Give parallel pseudocode that performs this simple stencil calculation using a divide-and-conquer algorithm SIMPLE-STENCIL based on the decomposition (26.9) and the discussion above. (Don’t worry about the details of the base case, which depends on the specific stencil.) Give and solve recurrences for the work and span of this algorithm in terms of <em>n</em>. What is the parallelism?

<a id="b53"></a>

<strong><em>b.</em></strong> Modify your solution to part (a) to divide an <em>n</em> × <em>n</em> array into nine <em>n</em>/3 × <em>n</em>/3 subarrays, again recursing with as much parallelism as possible. Analyze this algorithm. How much more or less parallelism does this algorithm have compared with the algorithm from part (a)?

<a id="b54"></a>

<strong><em>c.</em></strong> Generalize your solutions to parts (a) and (b) as follows. Choose an integer <em>b</em> ≥ 2. Divide an <em>n</em> × <em>n</em> array into <em>b</em><sup>2</sup> subarrays, each of size <em>n</em>/<em>b</em> × <em>n</em>/<em>b</em>, recursing with as much parallelism as possible. In terms of <em>n</em> and <em>b</em>, what are the work, span, and parallelism of your algorithm? Argue that, using this approach, the parallelism must be <em>o</em>(<em>n</em>) for any choice of <em>b</em> ≥ 2. (<em>Hint:</em> For this argument, show that the exponent of <em>n</em> in the parallelism is strictly less than 1 for any choice of <em>b</em> ≥ 2.)

<a id="b55"></a>

<strong><em>d.</em></strong> Give pseudocode for a parallel algorithm for this simple stencil calculation that achieves Θ(<em>n</em>/lg <em>n</em>) parallelism. Argue using notions of work and span that the problem has Θ(<em>n</em>) inherent parallelism. Unfortunately, simple fork-join parallelism does not let you achieve this maximal parallelism.

<a id="b56"></a>

<strong><em>26-6 Randomized parallel algorithms</em></strong>

<a id="b57"></a>

Like serial algorithms, parallel algorithms can employ random-number generators. This problem explores how to adapt the measures of work, span, and parallelism to handle the expected behavior of randomized task-parallel algorithms. It also asks you to design and analyze a parallel algorithm for randomized quicksort.

<a id="b58"></a>

<strong><em>a.</em></strong> Explain how to modify the work law (26.2), span law (26.3), and greedy scheduler bound (26.4) to work with expectations when <em>T</em><sub><em>P</em></sub>, <em>T</em><sub>1</sub>, and <em>T</em><sub>∞</sub>are all random variables.

<a id="b59"></a>

<strong><em>b.</em></strong> Consider a randomized parallel algorithm for which 1% of the time, <em>T</em><sub>1</sub> = 10<sup>4</sup> and <em>T</em><sub>10,000</sub> = 1, but for the remaining 99% of the time, <em>T</em><sub>1</sub> = <em>T</em><sub>10,000</sub> = 10<sup>9</sup>. Argue that the <strong><em>speedup</em></strong> of a randomized parallel algorithm should be defined as <em>E</em>\[<em>T</em><sub>1</sub>\]/<em>E</em>\[<em>T</em><sub><em>P</em></sub>\], rather than <em>E</em>\[<em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub>\].

<a id="b60"></a>

<strong><em>c.</em></strong> Argue that the <strong><em>parallelism</em></strong> of a randomized task-parallel algorithm should be defined as the ratio <em>E</em>\[<em>T</em><sub>1</sub>\]/<em>E</em>\[<em>T</em><sub>∞</sub>\].

<a id="b61"></a>

<strong><em>d.</em></strong> Parallelize the [RANDOMIZED-QUICKSORT](clrs-7-3.md#b4) algorithm by using recursive spawning to produce P-RANDOMIZED-QUICKSORT. (Do not parallelize RANDOMIZED-PARTITION.)

<a id="b62"></a>

<strong><em>e.</em></strong> Analyze your parallel algorithm for randomized quicksort. (<em>Hint:</em> Review [the analysis of RANDOMIZED-SELECT](clrs-9-2.md#b6).)

<a id="b63"></a>

<strong><em>f.</em></strong> Parallelize [RANDOMIZED-SELECT](clrs-9-2.md#b2). Make your implementation as parallel as possible. Analyze your algorithm. (<em>Hint:</em> Use the partitioning algorithm from [Exercise 26.3-3](clrs-26-3.md#b53).)
