# 4.2 Strassen’s algorithm for matrix multiplication

原版第 131–137 页 · [中文](../zh/clrs-4-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 4.2 矩阵乘法的Strassen算法](../../references/clrs.pdf#page=57)

<a id="b0"></a>

You might find it hard to imagine that any matrix multiplication algorithm could take less than Θ(<em>n</em><sup>3</sup>) time, since the natural definition of matrix multiplication requires <em>n</em><sup>3</sup> scalar multiplications. Indeed, many mathematicians presumed that it was not possible to multiply matrices in <em>o</em>(<em>n</em><sup>3</sup>) time until 1969, when V. Strassen [\[424\]](clrs-bibliography-401.md#b23) published a remarkable recursive algorithm for multiplying <em>n</em> × <em>n</em> matrices. Strassen’s algorithm runs in Θ(<em>n</em><sup>lg 7</sup>) time. Since lg 7 = 2.8073549 …, Strassen’s algorithm runs in <em>O</em>(<em>n</em><sup>2.81</sup>) time, which is asymptotically better than the Θ(<em>n</em><sup>3</sup>) MATRIX-MULTIPLY and MATRIX-MULTIPLY-RECURSIVE procedures.

<a id="b1"></a>

The key to Strassen’s method is to use the divide-and-conquer idea from the MATRIX-MULTIPLY-RECURSIVE procedure, but make the recursion tree less bushy. We’ll actually increase the work for each divide and combine step by a constant factor, but the reduction in bushiness will pay off. We won’t reduce the bushiness from the eight-way branching of recurrence (4.9) all the way down to the two-way branching of recurrence (2.3), but we’ll improve it just a little, and that will make a big difference. Instead of performing eight recursive multiplications of <em>n</em>/2 × <em>n</em>/2 matrices, Strassen’s algorithm performs only seven. The cost of eliminating one matrix multiplication is several new additions and subtractions of <em>n</em>/2 × <em>n</em>/2 matrices, but still only a constant number. Rather than saying “additions and subtractions” everywhere, we’ll adopt the common terminology of calling them both “additions” because subtraction is structurally the same computation as addition, except for a change of sign.

<a id="b2"></a>

To get an inkling how the number of multiplications might be reduced, as well as why reducing the number of multiplications might be desirable for matrix calculations, suppose that you have two numbers <em>x</em> and <em>y</em>, and you want to calculate the quantity <em>x</em><sup>2</sup> – <em>y</em><sup>2</sup>. The straightforward calculation requires two multiplications to square <em>x</em> and <em>y</em>, followed by one subtraction (which you can think of as a “negative addition”). But let’s recall the old algebra trick <em>x</em><sup>2</sup> – <em>y</em><sup>2</sup> = <em>x</em><sup>2</sup> – <em>xy</em> + <em>xy</em> – <em>y</em><sup>2</sup> = <em>x</em>(<em>x</em> – <em>y</em>) + <em>y</em>(<em>x</em> – <em>y</em>) = (<em>x</em> + <em>y</em>)(<em>x</em> – <em>y</em>). Using this formulation of the desired quantity, you could instead compute the sum <em>x</em> + <em>y</em> and the difference <em>x</em> – <em>y</em> and then multiply them, requiring only a single multiplication and two additions. At the cost of an extra addition, only one multiplication is needed to compute an expression that looks as if it requires two. If <em>x</em> and <em>y</em> are scalars, there’s not much difference: both approaches require three scalar operations. If <em>x</em> and <em>y</em> are large matrices, however, the cost of multiplying outweighs the cost of adding, in which case the second method outperforms the first, although not asymptotically.

<a id="b3"></a>

Strassen’s strategy for reducing the number of matrix multiplications at the expense of more matrix additions is not at all obvious—perhaps the biggest understatement in this book! As with MATRIX-MULTIPLY-RECURSIVE, Strassen’s algorithm uses the divide-and-conquer method to compute <em>C</em> = <em>C</em> + <em>A</em> · <em>B</em>, where <em>A</em>, <em>B</em>, and <em>C</em> are all <em>n</em> × <em>n</em> matrices and <em>n</em> is an exact power of 2. Strassen’s algorithm computes the four submatrices <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, and <em>C</em><sub>22</sub> of <em>C</em> from equations (4.5)–(4.8) on page 82 in four steps. We’ll analyze costs as we go along to develop a recurrence <em>T</em> (<em>n</em>) for the overall running time. Let’s see how it works:

<a id="b4"></a>

1\. If <em>n</em> = 1, the matrices each contain a single element. Perform a single scalar multiplication and a single scalar addition, as in line 3 of MATRIX-MULTIPLY-RECURSIVE, taking Θ(1) time, and return. Otherwise, partition the input matrices <em>A</em> and <em>B</em> and output matrix <em>C</em> into <em>n</em>/2 × <em>n</em>/2 submatrices, as in equation (4.2). This step takes Θ(1) time by index calculation, just as in MATRIX-MULTIPLY-RECURSIVE.

<a id="b5"></a>

2\. Create <em>n</em>/2 × <em>n</em>/2 matrices <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, … , <em>S</em><sub>10</sub>, each of which is the sum or difference of two submatrices from step 1. Create and zero the entries of seven <em>n</em>/2 × <em>n</em>/2 matrices <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub>7</sub> to hold seven <em>n</em>/2 × <em>n</em>/2 matrix products. All 17 matrices can be created, and the <em>P</em><sub><em>i</em></sub> initialized, in Θ(<em>n</em><sup>2</sup>) time.

<a id="b6"></a>

3\. Using the submatrices from step 1 and the matrices <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, … , <em>S</em><sub>10</sub> created in step 2, recursively compute each of the seven matrix products <em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub>7</sub>, taking 7<em>T</em> (<em>n</em>/2) time.

<a id="b7"></a>

4\. Update the four submatrices <em>C</em><sub>11</sub>, <em>C</em><sub>12</sub>, <em>C</em><sub>21</sub>, <em>C</em><sub>22</sub> of the result matrix <em>C</em> by adding or subtracting various <em>P</em><sub><em>i</em></sub> matrices, which takes Θ(<em>n</em><sup>2</sup>) time.

<a id="b8"></a>

We’ll see the details of steps 2–4 in a moment, but we already have enough information to set up a recurrence for the running time of Strassen’s method. As is common, the base case in step 1 takes Θ(1) time, which we’ll omit when stating the recurrence. When <em>n</em> &gt; 1, steps 1, 2, and 4 take a total of Θ(<em>n</em><sup>2</sup>) time, and step 3 requires seven multiplications of <em>n</em>/2 × <em>n</em>/2 matrices. Hence, we obtain the following recurrence for the running time of Strassen’s algorithm:

<a id="b9"></a>

T(n) = 7T(n/2) + Θ(n<sup>2</sup>).  (4.10)

<a id="b10"></a>

Compared with MATRIX-MULTIPLY-RECURSIVE, we have traded off one recursive submatrix multiplication for a constant number of submatrix additions. Once you understand recurrences and their solutions, you’ll be able to see why this trade-off actually leads to a lower asymptotic running time. By the master method in [Section 4.5](clrs-4-5.md), recurrence (4.10) has the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>lg 7</sup>) = <em>O</em>(<em>n</em><sup>2.81</sup>), beating the Θ(<em>n</em><sup>3</sup>)-time algorithms.

<a id="b11"></a>

Now, let’s delve into the details. Step 2 creates the following 10 matrices:

<a id="b12"></a>

$\begin{aligned}S_{1}&=B_{12}-B_{22}\,,\\S_{2}&=A_{11}+A_{12}\,,\\S_{3}&=A_{21}+A_{22}\,,\\S_{4}&=B_{21}-B_{11}\,,\\S_{5}&=A_{11}+A_{22}\,,\\S_{6}&=B_{11}+B_{22}\,,\\S_{7}&=A_{12}-A_{22}\,,\\S_{8}&=B_{21}+B_{22}\,,\\S_{9}&=A_{11}-A_{21}\,,\\S_{10}&=B_{11}+B_{12}\,.\end{aligned}$

<a id="b13"></a>

This step adds or subtracts <em>n</em>/2 × <em>n</em>/2 matrices 10 times, taking Θ(<em>n</em><sup>2</sup>) time.

<a id="b14"></a>

Step 3 recursively multiplies <em>n</em>/2 × <em>n</em>/2 matrices 7 times to compute the following <em>n</em>/2 × <em>n</em>/2 matrices, each of which is the sum or difference of products of <em>A</em> and <em>B</em> submatrices:

<a id="b15"></a>

$\begin{aligned}P_1&=A_{11}\cdot S_{1} &&(=A_{11}\cdot B_{12}-A_{11}\cdot B_{22})\,,\\P_2&=S_{2}\cdot B_{22} &&(=A_{11}\cdot B_{22}+A_{12}\cdot B_{22})\,,\\P_3&=S_{3}\cdot B_{11} &&(=A_{21}\cdot B_{11}+A_{22}\cdot B_{11})\,,\\P_4&=A_{22}\cdot S_{4} &&(=A_{22}\cdot B_{21}-A_{22}\cdot B_{11})\,,\\P_5&=S_{5}\cdot S_{6} &&(=A_{11}\cdot B_{11}+A_{11}\cdot B_{22}+A_{22}\cdot B_{11}+A_{22}\cdot B_{22})\,,\\P_6&=S_{7}\cdot S_{8} &&(=A_{12}\cdot B_{21}+A_{12}\cdot B_{22}-A_{22}\cdot B_{21}-A_{22}\cdot B_{22})\,,\\P_7&=S_{9}\cdot S_{10} &&(=A_{11}\cdot B_{11}+A_{11}\cdot B_{12}-A_{21}\cdot B_{11}-A_{21}\cdot B_{12})\,.\end{aligned}$

<a id="b16"></a>

The only multiplications that the algorithm performs are those in the middle column of these equations. The right-hand column just shows what these products equal in terms of the original submatrices created in step 1, but the terms are never explicitly calculated by the algorithm.

<a id="b17"></a>

Step 4 adds to and subtracts from the four <em>n</em>/2 × <em>n</em>/2 submatrices of the product <em>C</em> the various <em>P</em><sub><em>i</em></sub> matrices created in step 3. We start with

<a id="b18"></a>

<em>C</em><sub>11</sub> = <em>C</em><sub>11</sub> + <em>P</em><sub>5</sub> + <em>P</em><sub>4</sub> – <em>P</em><sub>2</sub> + <em>P</em><sub>6</sub>.

<a id="b19"></a>

Expanding the calculation on the right-hand side, with the expansion of each <em>P</em><sub><em>i</em></sub> on its own line and vertically aligning terms that cancel out, we see that the update to <em>C</em><sub>11</sub> equals

<a id="b20"></a>

$$
\begin{array}{rrrrrrr}A_{11}\cdot B_{11}&+A_{11}\cdot B_{22}&+A_{22}\cdot B_{11}&+A_{22}\cdot B_{22}\\&&-A_{22}\cdot B_{11}&&+A_{22}\cdot B_{21}\\&-A_{11}\cdot B_{22}&&&&-A_{12}\cdot B_{22}\\&&&-A_{22}\cdot B_{22}&-A_{22}\cdot B_{21}&+A_{12}\cdot B_{22}&+A_{12}\cdot B_{21}\\\hline A_{11}\cdot B_{11}&&&&&&+A_{12}\cdot B_{21}\,,\end{array}
$$

<a id="b21"></a>

which corresponds to equation (4.5). Similarly, setting

<a id="b22"></a>

<em>C</em><sub>12</sub> = <em>C</em><sub>12</sub> + <em>P</em><sub>1</sub> + <em>P</em><sub>2</sub>

<a id="b23"></a>

means that the update to <em>C</em><sub>12</sub> equals

<a id="b24"></a>

$$
\begin{array}{rrr}A_{11}\cdot B_{12}&-A_{11}\cdot B_{22}\\&+A_{11}\cdot B_{22}&+A_{12}\cdot B_{22}\\\hline A_{11}\cdot B_{12}&&+A_{12}\cdot B_{22}\,,\end{array}
$$

<a id="b25"></a>

corresponding to equation (4.6). Setting

<a id="b26"></a>

<em>C</em><sub>21</sub> = <em>C</em><sub>21</sub> + <em>P</em><sub>3</sub> + <em>P</em><sub>4</sub>

<a id="b27"></a>

means that the update to <em>C</em><sub>21</sub> equals

<a id="b28"></a>

$$
\begin{array}{rrr}A_{21}\cdot B_{11}&+A_{22}\cdot B_{11}\\&-A_{22}\cdot B_{11}&+A_{22}\cdot B_{21}\\\hline A_{21}\cdot B_{11}&&+A_{22}\cdot B_{21}\,,\end{array}
$$

<a id="b29"></a>

corresponding to equation (4.7). Finally, setting

<a id="b30"></a>

<em>C</em><sub>22</sub> = <em>C</em><sub>22</sub> + <em>P</em><sub>5</sub> + <em>P</em><sub>1</sub> – <em>P</em><sub>3</sub> – <em>P</em><sub>7</sub>

<a id="b31"></a>

means that the update to <em>C</em><sub>22</sub> equals

<a id="b32"></a>

$$
\begin{array}{rrrrrrr}A_{11}\cdot B_{11}&+A_{11}\cdot B_{22}&+A_{22}\cdot B_{11}&+A_{22}\cdot B_{22}\\&-A_{11}\cdot B_{22}&&&+A_{11}\cdot B_{12}\\&&-A_{22}\cdot B_{11}&&&-A_{21}\cdot B_{11}\\-A_{11}\cdot B_{11}&&&&-A_{11}\cdot B_{12}&+A_{21}\cdot B_{11}&+A_{21}\cdot B_{12}\\\hline &&&A_{22}\cdot B_{22}&&&+A_{21}\cdot B_{12}\,,\end{array}
$$

<a id="b33"></a>

which corresponds to equation (4.8). Altogether, since we add or subtract <em>n</em>/2×<em>n</em>/2 matrices 12 times in step 4, this step indeed takes Θ(<em>n</em><sup>2</sup>) time.

<a id="b34"></a>

We can see that Strassen’s remarkable algorithm, comprising steps 1– 4, produces the correct matrix product using 7 submatrix multiplications and 18 submatrix additions. We can also see that recurrence (4.10) characterizes its running time. Since [Section 4.5](clrs-4-5.md) shows that this recurrence has the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>lg 7</sup>) = <em>o</em>(<em>n</em><sup>3</sup>), Strassen’s method asymptotically beats the Θ(<em>n</em><sup>3</sup>) MATRIX-MULTIPLY and MATRIX-MULTIPLY-RECURSIVE procedures.

<a id="b35"></a>

### Exercises

<a id="b36"></a>

<em>Note:</em> You may wish to read [Section 4.5](clrs-4-5.md) before attempting some of these exercises.

<a id="b37"></a>

<strong>4.2-1</strong> Use Strassen’s algorithm to compute the matrix product

[答案](clrs-sup-3-s-4-2-1.md#b0) · [手册](clrs-sup-2-s-4-2-1.md#b0)

<a id="b38"></a>

$$
\begin{pmatrix}1&3\\7&5\end{pmatrix}\begin{pmatrix}6&8\\4&2\end{pmatrix}\,.
$$

<a id="b39"></a>

Show your work.

<a id="b40"></a>

<strong>4.2-2</strong> Write pseudocode for Strassen’s algorithm.

[答案](clrs-sup-3-s-4-2-2.md#b0) · [手册](clrs-sup-2-s-4-2-2.md#b0)

<a id="b41"></a>

<strong>4.2-3</strong> What is the largest <em>k</em> such that if you can multiply 3 × 3 matrices using <em>k</em> multiplications (not assuming commutativity of multiplication), then you can multiply <em>n</em> × <em>n</em> matrices in <em>o</em>(<em>n</em><sup>lg 7</sup>) time? What is the running time of this algorithm?

[答案](clrs-sup-3-s-4-2-3.md#b0) · [手册](clrs-sup-2-s-4-2-3.md#b0)

<a id="b42"></a>

<strong>4.2-4</strong> V. Pan discovered a way of multiplying 68 × 68 matrices using 132,464 multiplications, a way of multiplying 70 × 70 matrices using 143,640 multiplications, and a way of multiplying 72 × 72 matrices using 155,424 multiplications. Which method yields the best asymptotic running time when used in a divide-and-conquer matrix-multiplication algorithm? How does it compare with Strassen’s algorithm?

[答案](clrs-sup-3-s-4-2-4.md#b0) · [手册](clrs-sup-2-s-4-2-4.md#b0)

<a id="b43"></a>

<strong>4.2-5</strong> Show how to multiply the complex numbers <em>a</em> + <em>bi</em> and <em>c</em> + <em>d i</em> using only three multiplications of real numbers. The algorithm should take <em>a</em>, <em>b</em>, <em>c</em>, and <em>d</em> as input and produce the real component <em>ac</em> – <em>bd</em> and the imaginary component <em>ad</em> + <em>bc</em> separately.

[答案](clrs-sup-3-s-4-2-5.md#b0) · [手册](clrs-sup-2-s-4-2-5.md#b0)

<a id="b44"></a>

<strong>4.2-6</strong> Suppose that you have a Θ(<em>n</em><sup><em>α</em></sup>)-time algorithm for squaring <em>n</em> × <em>n</em> matrices, where <em>α</em> ≥ 2. Show how to use that algorithm to multiply two different <em>n</em> × <em>n</em> matrices in Θ(<em>n</em><sup><em>α</em></sup>) time.

[答案](clrs-sup-3-s-4-2-6.md#b0) · [手册](clrs-sup-2-s-4-2-6.md#b0)
