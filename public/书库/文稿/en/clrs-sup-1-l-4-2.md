# Multiplying square matrices

Source pages 42–46 · [中文](../zh/clrs-sup-1-l-4-2.md) · [目录](../目录.md)

[Textbook](clrs-4-1.md#b0)

<a id="b0"></a>

<strong>Input:</strong> Three n × n (square) matrices, A = (a<sub>ij</sub>), B = (b<sub>ij</sub>), and C = (c<sub>ij</sub>).

<a id="b1"></a>

<strong>Result:</strong> The matrix product A ⋅ B is added into C, so that

<a id="b2"></a>

$$
\begin{aligned}&c_{ij}=c_{ij}+\sum_{k=1}^{n}a_{ik}\cdot b_{kj}\\&\text{for }i,j=1,2,\ldots,n.\end{aligned}
$$

<a id="b3"></a>

If only the product A ⋅ B is needed, then zero out all entries of C beforehand.

<a id="b4"></a>

### Straightforward method

<a id="b5"></a>

```
MATRIX-MULTIPLY(A, B, C, n)
  for i = 1 to n  // compute entries in each of n rows
    for j = 1 to n  // compute n entries in row i
      for k = 1 to n
        c_{ij} = c_{ij} + a_{ik} ⋅ b_{kj} // add in another term
```

<a id="b6"></a>

<strong><em>Time:</em></strong> Θ(n<sup>3</sup>) because of triply nested loops.

<a id="b7"></a>

### Simple divide-and-conquer algorithm

<a id="b8"></a>

For simplicity, assume that C is initialized to 0, so computing C = A ⋅ B.

<a id="b9"></a>

If n &gt; 1, partition each of A, B, C into four n/2 × n/2 matrices:

<a id="b10"></a>

$$
A=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix},\quad B=\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix},\quad C=\begin{bmatrix}C_{11}&C_{12}\\C_{21}&C_{22}\end{bmatrix}.
$$

<a id="b11"></a>

Rewrite C = A ⋅ B as

<a id="b12"></a>

$$
\begin{bmatrix}C_{11}&C_{12}\\C_{21}&C_{22}\end{bmatrix}=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}\cdot\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix},
$$

<a id="b13"></a>

giving the four equations

<a id="b14"></a>

$$
\begin{aligned}C_{11}&=A_{11}\cdot B_{11}+A_{12}\cdot B_{21},\\C_{12}&=A_{11}\cdot B_{12}+A_{12}\cdot B_{22},\\C_{21}&=A_{21}\cdot B_{11}+A_{22}\cdot B_{21},\\C_{22}&=A_{21}\cdot B_{12}+A_{22}\cdot B_{22}.\end{aligned}
$$

<a id="b15"></a>

Each of these equations multiplies two n/2 × n/2 matrices and then adds their n/2 × n/2 products. Assume that n is an exact power of 2, so that submatrix dimensions are always integer.

<a id="b16"></a>

Use these equations to get a divide-and-conquer algorithm:

<a id="b17"></a>

```
MATRIX-MULTIPLY-RECURSIVE(A, B, C, n)
  if n == 1
    // Base case.
    c₁₁ = c₁₁ + a₁₁ ⋅ b₁₁
    return
  // Divide.
  partition A, B, and C into n/2 × n/2 submatrices
    A₁₁, A₁₂, A₂₁, A₂₂; B₁₁, B₁₂, B₂₁, B₂₂;
    and C₁₁, C₁₂, C₂₁, C₂₂; respectively
  // Conquer.
  MATRIX-MULTIPLY-RECURSIVE(A₁₁, B₁₁, C₁₁, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₁₁, B₁₂, C₁₂, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₂₁, B₁₁, C₂₁, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₂₁, B₁₂, C₂₂, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₁₂, B₂₁, C₁₁, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₁₂, B₂₂, C₁₂, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₂₂, B₂₁, C₂₁, n/2)
  MATRIX-MULTIPLY-RECURSIVE(A₂₂, B₂₂, C₂₂, n/2)
```

<a id="b18"></a>

> \[The book briefly discusses the question of how to avoid copying entries when partitioning matrices. Can partition matrices without copying entries by instead using index calculations. Identify a submatrix by ranges of row and column matrices from the original matrix. End up representing a submatrix differently from how we represent the original matrix. The advantage of avoiding copying is that partitioning would take only constant time, instead of Θ(n<sup>2</sup>) time. The result of the asymptotic analysis won’t change, but using index calculations to avoid copying gives better constant factors.\]

<a id="b19"></a>

#### Analysis

<a id="b20"></a>

Let T(n) be the time to multiply two n × n matrices.

<a id="b21"></a>

<strong><em>Base case:</em></strong> n = 1. Perform one scalar multiplication: Θ(1).

<a id="b22"></a>

<strong><em>Recursive case:</em></strong> n &gt; 1.

<a id="b23"></a>

- Dividing takes Θ(1) time, using index calculations. \[Otherwise, Θ(n<sup>2</sup>) time.\]

<a id="b24"></a>

- Conquering makes 8 recursive calls, each multiplying n/2 × n/2 matrices ⇒

<a id="b25"></a>

$$
8T\left(\frac{n}{2}\right) .
$$

<a id="b26"></a>

- No combine step, because C is updated in place.

<a id="b27"></a>

Recurrence (omitting the base case) is T(n) = 8T(n/2) + Θ(1). Can use master method to show that it has solution T(n) = Θ(n<sup>3</sup>). Asymptotically, no better than the obvious method.

<a id="b28"></a>

<strong><em>Bushiness of recursion trees:</em></strong> Compare this recurrence with the merge-sort recurrence T(n) = 2T(n/2) + Θ(n). If we draw out the recursion trees, the factor of 2 in the merge-sort recurrenece says that each non-leaf node has 2 children. But the factor of 8 in the recurrence for `MATRIX-MULTIPLY-RECURSIVE` says that each non-leaf node has 8 children. Get a bushier tree with many more leaves, even though internal nodes have a smaller cost.

<a id="b29"></a>

### Strassen’s algorithm

[Textbook](clrs-4-2.md#b0)

<a id="b30"></a>

<strong><em>Idea:</em></strong> Make the recursion tree less bushy. Perform only 7 recursive multiplications of n/2 × n/2 matrices, rather than 8. Will cost several additions/subtractions of n/2 × n/2 matrices.

<a id="b31"></a>

Since a subtraction is a “negative addition,” just refer to all additions and subtractions as additions.

<a id="b32"></a>

<strong><em>Example of reducing multiplications:</em></strong> Given x and y, compute x<sup>2</sup> − y<sup>2</sup>. Obvious way uses 2 multiplications and one subtraction. But observe:

<a id="b33"></a>

$$
\begin{aligned}x^{2}-y^{2}&=x^{2}-xy+xy-y^{2}\\&=x(x-y)+y(x-y)\\&=(x+y)(x-y),\end{aligned}
$$

<a id="b34"></a>

so at the expense of one extra addition, can get by with only 1 multiplication. Not a big deal if x, y are scalars, but can make a difference if they are matrices.

<a id="b35"></a>

The algorithm:

<a id="b36"></a>

1\. Same base case as before, when n = 1.

<a id="b37"></a>

2\. When n &gt; 1, then as in the recursive method, partition each of the matrices into four n/2 × n/2 submatrices. Time: Θ(1), using index calculations.

<a id="b38"></a>

3\. Create 10 matrices S<sub>1</sub>, S<sub>2</sub>, …, S<sub>10</sub>. Each is n/2 × n/2 and is the sum or difference of two matrices created in previous step. Time: Θ(n<sup>2</sup>) to create all 10 matrices.

<a id="b39"></a>

4\. Create and zero the entries of 7 matrices P<sub>1</sub>, P<sub>2</sub>, …, P<sub>7</sub>, each n/2 × n/2. Time:

<a id="b40"></a>

$$
\Theta (n^{2}) .
$$

<a id="b41"></a>

5\. Using the submatrices of A and B and the matrices S<sub>1</sub>, S<sub>2</sub>, …, S<sub>10</sub>, recursively compute P<sub>1</sub>, P<sub>2</sub>, …, P<sub>7</sub>. Time: 7T(n/2).

<a id="b42"></a>

6\. Update the four n/2 × n/2 submatrices C<sub>11</sub>, C<sub>12</sub>, C<sub>21</sub>, C<sub>22</sub> of C by adding and subtracting various combinations of the P<sub>i</sub>. Time: Θ(n<sup>2</sup>).

<a id="b43"></a>

#### Analysis

<a id="b44"></a>

Recurrence will be T(n) = 7T(n/2) + Θ(n<sup>2</sup>). By the master method, solution is T(n) = Θ(n<sup>lg7</sup>). Since lg 7 &lt; 2.81, the running time is O(n<sup>2.81</sup>), beating the Θ(n<sup>3</sup>)-time methods.

<a id="b45"></a>

#### Details

<a id="b46"></a>

<strong><em>Step 2:</em></strong> Create the 10 matrices

<a id="b47"></a>

$$
\begin{aligned}S_{1}&=B_{12}-B_{22},\\S_{2}&=A_{11}+A_{12},\\S_{3}&=A_{21}+A_{22},\\S_{4}&=B_{21}-B_{11},\\S_{5}&=A_{11}+A_{22},\\S_{6}&=B_{11}+B_{22},\\S_{7}&=A_{12}-A_{22},\\S_{8}&=B_{21}+B_{22},\\S_{9}&=A_{11}-A_{21},\\S_{10}&=B_{11}+B_{12}.\end{aligned}
$$

<a id="b48"></a>

Add or subtract n/2 × n/2 matrices 10 times ⇒ time is Θ(n<sup>2</sup>).

<a id="b49"></a>

<strong><em>Step 4:</em></strong> Compute the 7 matrices

<a id="b50"></a>

$$
\begin{aligned}P_{1}&=A_{11}\cdot S_{1}&&=A_{11}\cdot B_{12}-A_{11}\cdot B_{22},\\P_{2}&=S_{2}\cdot B_{22}&&=A_{11}\cdot B_{22}+A_{12}\cdot B_{22},\\P_{3}&=S_{3}\cdot B_{11}&&=A_{21}\cdot B_{11}+A_{22}\cdot B_{11},\\P_{4}&=A_{22}\cdot S_{4}&&=A_{22}\cdot B_{21}-A_{22}\cdot B_{11},\\P_{5}&=S_{5}\cdot S_{6}&&=A_{11}\cdot B_{11}+A_{11}\cdot B_{22}+A_{22}\cdot B_{11}+A_{22}\cdot B_{22},\\P_{6}&=S_{7}\cdot S_{8}&&=A_{12}\cdot B_{21}+A_{12}\cdot B_{22}-A_{22}\cdot B_{21}-A_{22}\cdot B_{22},\\P_{7}&=S_{9}\cdot S_{10}&&=A_{11}\cdot B_{11}+A_{11}\cdot B_{12}-A_{21}\cdot B_{11}-A_{21}\cdot B_{12}.\end{aligned}
$$

<a id="b51"></a>

The only multiplications needed are in the middle column; right-hand column just shows the products in terms of the original submatrices of A and B.

<a id="b52"></a>

<strong><em>Step 5:</em></strong> Add and subtract the P<sub>i</sub> to construct submatrices of C:

<a id="b53"></a>

$$
\begin{aligned}C_{11}&=P_5+P_4-P_2+P_6,\\C_{12}&=P_1+P_2,\\C_{21}&=P_3+P_4,\\C_{22}&=P_5+P_1-P_3-P_7.\end{aligned}
$$

<a id="b54"></a>

To see how these computations work, expand each right-hand side, replacing each P<sub>i</sub> with the submatrices of A and B that form it, and cancel terms: \[We expand out all four right-hand sides here. You might want to do just one or two of them, to convince students that it works.\]

<a id="b55"></a>

$$
\begin{array}{rrrrrrr}A_{11}\cdot B_{11}&+A_{11}\cdot B_{22}&+A_{22}\cdot B_{11}&+A_{22}\cdot B_{22}&&&\\&&-A_{22}\cdot B_{11}&&+A_{22}\cdot B_{21}&&\\&-A_{11}\cdot B_{22}&&&&-A_{12}\cdot B_{22}&\\&&&-A_{22}\cdot B_{22}&-A_{22}\cdot B_{21}&+A_{12}\cdot B_{22}&+A_{12}\cdot B_{21}\\\hline A_{11}\cdot B_{11}&&&&&&+A_{12}\cdot B_{21}\end{array}
$$

<a id="b56"></a>

$$
\begin{array}{lll}A_{11}\cdot B_{12}&{}-A_{11}\cdot B_{22}&\\&{}+A_{11}\cdot B_{22}&{}+A_{12}\cdot B_{22}\\\hline A_{11}\cdot B_{12}&&{}+A_{12}\cdot B_{22}\end{array}
$$

<a id="b57"></a>

$$
\begin{array}{lll}A_{21}\cdot B_{11}&{}+A_{22}\cdot B_{11}&\\&{}-A_{22}\cdot B_{11}&{}+A_{22}\cdot B_{21}\\\hline A_{21}\cdot B_{11}&&{}+A_{22}\cdot B_{21}\end{array}
$$

<a id="b58"></a>

$$
\begin{array}{rrrrrrr}A_{11}\cdot B_{11}&+A_{11}\cdot B_{22}&+A_{22}\cdot B_{11}&+A_{22}\cdot B_{22}&&&\\&-A_{11}\cdot B_{22}&&&+A_{11}\cdot B_{12}&&\\&&-A_{22}\cdot B_{11}&&&-A_{21}\cdot B_{11}&\\-A_{11}\cdot B_{11}&&&&-A_{11}\cdot B_{12}&+A_{21}\cdot B_{11}&+A_{21}\cdot B_{12}\\\hline &&&A_{22}\cdot B_{22}&&&+A_{21}\cdot B_{12}\end{array}
$$

<a id="b59"></a>

### Theoretical and practical notes

<a id="b60"></a>

Strassen’s algorithm was the first to beat Θ(n<sup>3</sup>) time, but it’s not the asymptotically fastest known. A method by Coppersmith and Winograd runs in O(n<sup>2.376</sup>) time. Current best asymptotic bound (not practical) is O(n<sup>2.37286</sup>).

<a id="b61"></a>

Practical issues against Strassen’s algorithm:

<a id="b62"></a>

- Higher constant factor than the obvious Θ(n<sup>3</sup>)-time method.

<a id="b63"></a>

- Not good for sparse matrices.

<a id="b64"></a>

- Not numerically stable: larger errors accumulate than in the obvious method.

<a id="b65"></a>

- Submatrices consume space, especially if copying.

<a id="b66"></a>

Numerical stability problem is not as bad as previously thought. And can use index calculations to reduce space requirement.

<a id="b67"></a>

Various researchers have tried to find the crossover point, where Strassen’s algorthm runs faster than the obvious Θ(n<sup>3</sup>)-time method. Answers vary.
