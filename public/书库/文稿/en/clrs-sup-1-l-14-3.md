# Matrix-chain multiplication

Source pages 156–159 · [中文](../zh/clrs-sup-1-l-14-3.md) · [目录](../目录.md)

[Textbook](clrs-14-2.md#b0)

<a id="b0"></a>

<strong><em>Problem:</em></strong> Given a sequence (chain) ⟨A<sub>1</sub>, A<sub>2</sub>, …, A<sub>n</sub>⟩ of n matrices, compute the product A<sub>1</sub>A<sub>2</sub> ⋯ A<sub>n</sub> using standard matrix multiplication (not Strassen’s method) while minimizing the number of scalar multiplications.

<a id="b1"></a>

How to parenthesize the product to minimize the number of scalar multiplications?

<a id="b2"></a>

Suppose multiplying matrices A and B: C = A ⋅ B. \[The textbook has a procedure to compute C = C + A ⋅ B, but it’s easier in a lecture situation to just use C = A ⋅ B.\] The matrices must be compatible: number of columns of A equals number of rows of B. If A is p × q and B is q × r, then C is p × r and takes pqr scalar multiplications.

<a id="b3"></a><a id="b4"></a>

<strong><em>Example:</em></strong> A<sub>1</sub>: 10 × 100, A<sub>2</sub>: 100 × 5, A<sub>3</sub>: 5 × 50. Compute A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>, which is $10 \times  50$.

<a id="b5"></a>

- Try parenthesizing by ((A<sub>1</sub>A<sub>2</sub>)A<sub>3</sub>). First perform 10 ⋅ 100 ⋅ 5 = 5000 multiplications, then perform 10 ⋅ 5 ⋅ 50 = 2500, for a total of 7500.

<a id="b6"></a>

- Try parenthesizing by (A<sub>1</sub>(A<sub>2</sub>A<sub>3</sub>)). First perform 100 ⋅ 5 ⋅ 50 = 25,000 multiplications, then perform 10 ⋅ 100 ⋅ 50 = 50,000, for a total of 75,000.

<a id="b7"></a>

- The first way is 10 times faster.

<a id="b8"></a>

<strong><em>Input to the problem:</em></strong> Let A<sub>i</sub> be p<sub>i −1</sub> × p<sub>i</sub>. The input is the sequence of dimensions

<a id="b9"></a>

$$
\langle p_{0},\allowbreak  p_{1},\allowbreak  p_{2},\allowbreak  \ldots ,\allowbreak  p_{n}\rangle .
$$

<a id="b10"></a>

<strong><em>Note:</em></strong> Not actually multiplying matrices. Just deciding an order with the lowest cost.

<a id="b11"></a>

### Counting the number of parenthesizations

<a id="b12"></a>

Let P(n) denote the number of ways to parenthesize a product of n matrices.

<a id="b13"></a>

$$
P(1) = 1 .
$$

<a id="b14"></a>

When n ≥ 2, can split anywhere between A<sub>k</sub> and A<sub>k +1</sub> for k = 1, 2, …, n − 1. Then have to split the subproducts. Get

<a id="b15"></a>

$$
P(n)=\begin{cases}1&\text{if }n=1,\\\displaystyle\sum_{k=1}^{n-1}P(k)P(n-k)&\text{if }n\ge 2.\end{cases}
$$

<a id="b16"></a>

The solution is P(n) = Ω(4<sup>n</sup>/n<sup>3/2</sup>). \[The textbook does not prove the solution to this recurrence.\] So brute force is a bad strategy.

<a id="b17"></a>

### Step 1: Structure of an optimal solution

<a id="b18"></a>

Let A<sub>i:j</sub> be the matrix product A<sub>i</sub>A<sub>i +1</sub> ⋯ A<sub>j</sub>.

<a id="b19"></a>

If i &lt; j, then must split between A<sub>k</sub> and A<sub>k +1</sub> for some i ≤ k &lt; j ⇒ compute A<sub>i:k</sub> and A<sub>k +1:j</sub> and then multiply them together. Cost is

<a id="b20"></a>

cost of computing A<sub>i:k</sub> + cost of computing A<sub>k +1:j</sub> + cost of multiplying them together .

<a id="b21"></a>

<strong><em>Optimal substructure:</em></strong> Suppose that optimal parenthesization of A<sub>i:j</sub> splits between A<sub>k</sub> and A<sub>k +1</sub>. Then the parenthesization of A<sub>i:k</sub> must be optimal. Otherwise, if there’s a less costly way to parenthesize it, you’d use it and get a parenthesization of A<sub>i:j</sub> with a lower cost. Same for A<sub>k +1:j</sub>.

<a id="b22"></a>

Therefore, to build an optimal solution to A<sub>i:j</sub>, split it into how to optimally parenthesize A<sub>i:k</sub> and A<sub>k +1:j</sub>, find optimal solutions to these subproblems, and then combine the optimal solutions. Need to consider all possible splits.

<a id="b23"></a>

### Step 2: A recursive solution

<a id="b24"></a>

Define the cost of an optimal solution recursively in terms of optimal subproblem solutions.

<a id="b25"></a>

Let m\[i, j\] be the minimum number of scalar multiplications to compute A<sub>i:j</sub>. For the full problem, want m\[1, n\].

<a id="b26"></a>

If i = j, then just one matrix ⇒ m\[i, i\] = 0 for i = 1, 2, …, n.

<a id="b27"></a>

If i &lt; j, then suppose the optimal split is between A<sub>k</sub> and A<sub>k +1</sub>, where i ≤ k &lt; j. Then m\[i, j\] = m\[i, k\] + m\[k + 1, j\] + p<sub>i −1</sub>p<sub>i</sub>p<sub>j</sub>.

> 校注　此处给出了分割点 k。左右子链分别以 k 结尾和从 k + 1 开始，原页最后一项把 pₖ 印成了 pᵢ。可对照本页下方递推式。

<a id="b28"></a>

But that’s assuming you know the value of k. Have to try all possible values and pick the best, so that

<a id="b29"></a>

$$
m[i,j]=\begin{cases}0&\text{if }i=j,\\\min\{m[i,k]+m[k+1,j]+p_{i-1}p_kp_j:i\le k<j\}&\text{if }i<j.\end{cases}
$$

<a id="b30"></a>

That formula gives the cost of an optimal solution, but not how to construct it. Define s\[i, j\] to be a value of k to split A<sub>i:j</sub> in an optimal parenthesization. Then s\[i, j\] = k such that m\[i, j\] = m\[i, k\] + m\[k<sub>1</sub>, j\] + p<sub>i −1</sub>p<sub>k</sub>p<sub>j</sub>.

> 校注　此处将右子问题的起点印成 k₁。根据上方的分割定义，右子问题应为 m\[k + 1, j\]。

<a id="b31"></a>

### Step 3: Compute the optimal costs

<a id="b32"></a>

Could implement a recursive algorithm based on the above equation for m\[i, j\]. <em>Problem:</em> It would take exponential time.

<a id="b33"></a>

There are not all that many subproblems: just one for each i, j such that 1 ≤ i ≤ j ≤ n. There are $\binom{n}{2}+n=\Theta(n^2)$ of them. Thus, a recursive algorithm would solve the same subproblems over and over.

<a id="b34"></a>

In other words, this problem has overlapping subproblems.

<a id="b35"></a>

Here is a tabular, bottom-up method to solve the problem. It solves subproblems in order of increasing chain length. The variable l = j − i + 1 indicates the chain length.

<a id="b36"></a>

```
MATRIX-CHAIN-ORDER(p, n)
  let m[1 : n, 1 : n] and s[1 : n − 1, 2 : n] be new tables
  for i = 1 to n  // chain length 1
    m[i, i] = 0
  for l = 2 to n  // l is the chain length
    for i = 1 to n − l + 1  // chain begins at A_{i}
      j = i + l − 1  // chain ends at A_{j}
      m[i, j] = ∞
      m[i, j] = ∞
      for k = i to j − 1
        q = m[i, k] + m[k + 1, j] + p_{i −1}p_{k}p_{j}
        if q < m[i, j]
          m[i, j] = q  // remember this cost
          s[i, j] = k  // remember this index
  return m and s
```

<a id="b37"></a>

All n chains of length 1 are initialized so that m\[i, i\] = 0 for i = 1, 2, …, n. Then n − 1 chains of length 2 are computed, then n − 2 chains of length 3, and so on, up to 1 chain of length n.

<a id="b38"></a>

> \[We don’t include an example here because the arithmetic is hard for students to process in real time.\]

<a id="b39"></a>

<strong><em>Time:</em></strong> O(n<sup>3</sup>), from triply nested loops. Also Ω(n<sup>3</sup>) ⇒ Θ(n<sup>3</sup>).

<a id="b40"></a>

### Step 4: Construct an optimal solution

<a id="b41"></a>

With the s table filled in, recursively print an optimal solution.

<a id="b42"></a>

```
PRINT-OPTIMAL-PARENS(s, i, j)
  if i == j
    print “A”_{i}
  else print “(”
    PRINT-OPTIMAL-PARENS(s, i, s[i, j])
    PRINT-OPTIMAL-PARENS(s, s[i, j] + 1, j)
    print “)”
```

<a id="b43"></a>

Initial call is `PRINT-OPTIMAL-PARENS`(s, 1, n)
