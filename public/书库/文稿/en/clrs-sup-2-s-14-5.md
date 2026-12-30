# Solution to Problem 14-5

Source pages 367–370 · [中文](../zh/clrs-sup-2-s-14-5.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b14)

<a id="b0"></a>

<strong><em>a.</em></strong> This problem is a little like the longest-common-subsequence problem. In fact, we define the notational conveniences X<sub>i</sub> and Y<sub>j</sub> in the similar manner as we did for the LCS problem: X<sub>i</sub> = x\[1: i\] and Y<sub>j</sub> = y\[1: j\].

<a id="b1"></a>

Our subproblems are be determining an optimal sequence of operations that converts X<sub>i</sub> to Y<sub>j</sub>, for 0 ≤ i ≤ m and 0 ≤ j ≤ n. We call this the “X<sub>i</sub> → Y<sub>j</sub> problem.” The original problem is the X<sub>m</sub> → Y<sub>n</sub> problem.

<a id="b2"></a>

Let’s suppose for the moment that we know what was the last operation used to convert X<sub>i</sub> to Y<sub>j</sub>. There are six possibilities. We denote by c\[i, j\] the cost of an optimal solution to the X<sub>i</sub> → Y<sub>j</sub> problem.

<a id="b3"></a>

- If the last operation was a copy, then we must have had x\[i\] = y\[j\]. The subproblem that remains is converting X<sub>i −1</sub> to Y<sub>j −1</sub>. And an optimal solution to the X<sub>i</sub> → Y<sub>j</sub> problem must include an optimal solution to the X<sub>i −1</sub> → Y<sub>j −1</sub> problem. The cut-and-paste argument applies. Thus, assuming that the last operation was a copy, we have c\[i, j\] = c\[i − 1, j − 1\] + Q<sub>C</sub>.

<a id="b4"></a>

- If it was a replace, then we must have had x\[i\] ≠ y\[j\]. (Here, we assume that we cannot replace a character with itself. It is a straightforward modification if we allow replacement of a character with itself.) We have the same optimal substructure argument as for copy, and assuming that the last operation was a replace, we have c\[i, j\] = c\[i − 1, j − 1\] + Q<sub>R</sub>.

<a id="b5"></a>

- If it was a twiddle, then we must have had both x\[i\] = y\[j − 1\] and x\[i − 1\] = y\[j\], along with the implicit assumption that i, j ≥ 2. Now our subproblem is X<sub>i −2</sub> → Y<sub>j −2</sub> and, assuming that the last operation was a twiddle, we have c\[i, j\] = c\[i − 2, j − 2\] + Q<sub>T</sub>.

<a id="b6"></a>

- If it was a delete, then we have no restrictions on x or y. Since we can view delete as removing a character from X<sub>i</sub> and leaving Y<sub>j</sub> alone, our subproblem is X<sub>i −1</sub> → Y<sub>j</sub>. Assuming that the last operation was a delete, we have

<a id="b7"></a>

$$
c[i,\allowbreak  j] = c[i - 1,\allowbreak  j] + Q_{D} .
$$

<a id="b8"></a>

- If it was an insert, then we have no restrictions on x or y. Our subproblem is X<sub>i</sub> → Y<sub>j −1</sub>. Assuming that the last operation was an insert, we have

<a id="b9"></a>

$$
c[i,\allowbreak  j] = c[i,\allowbreak  j - 1] + Q_{I} .
$$

<a id="b10"></a>

- If it was a kill, then we had to have completed converting X<sub>m</sub> to Y<sub>n</sub>, so that the current problem must be the X<sub>m</sub> → Y<sub>n</sub> problem. In other words, we must have i = m and j = n. If we think of a kill as a multiple delete, we can get any X<sub>i</sub> → Y<sub>n</sub>, where 0 ≤ i &lt; m, as a subproblem. We pick the best one, and so assuming that the last operation was a kill, we have

<a id="b11"></a>

$$
c[m,\allowbreak  n] = \min  \{ c[i,\allowbreak  n]: 0 \le  i < m\}  + Q_{K}.
$$

<a id="b12"></a>

We have not handled the base cases, in which i = 0 or j = 0. These are easy. X<sub>0</sub> and Y<sub>0</sub> are the empty strings. We convert an empty string into Y<sub>j</sub> by a sequence of j inserts, so that c\[0, j\] = j ⋅ Q<sub>I</sub>. Similarly, we convert X<sub>i</sub> into Y<sub>0</sub> by a sequence of i deletes, so that c\[i, 0\] = i ⋅ Q<sub>D</sub>. When i = j = 0, either formula gives us c\[0, 0\] = 0, which makes sense, since there’s no cost to convert the empty string to the empty string.

<a id="b13"></a>

For i, j &gt; 0, our recursive formulation for c\[i, j\] applies the above formulas in the situations in which they hold:

<a id="b14"></a>

$$
c[i,j]=\min\left\{\begin{array}{l} \begin{array}{ll} c[i-1,j-1]+Q_C&\text{if }x[i]=y[j],\\ c[i-1,j-1]+Q_R&\text{if }x[i]\ne y[j],\\ c[i-2,j-2]+Q_T&\text{if }i,j\ge2,\ x[i]=y[j-1],\\ &\text{and }x[i-1]=y[j],\\ c[i-1,j]+Q_D&\text{always},\\ c[i,j-1]+Q_I&\text{always}, \end{array}\\ \min\{c[i,n]:0\le i<m\}+Q_K\quad\text{if }i=m\text{ and }j=n. \end{array}\right.
$$

<a id="b15"></a>

Like we did for LCS, our pseudocode fills in the table in row-major order, i.e., row-by-row from top to bottom, and left to right within each row. Columnmajor order (column-by-column from left to right, and top to bottom within each column) would also work. Along with the c\[i, j\] table, the code fills in the table <em>op</em>\[i, j\], holding which operation was used.

<a id="b16"></a>

```
EDIT-DISTANCE(x, y, m, n)
  let c[0 : m, 0 : n] and op[0 : m, 0 : n] be new tables
  for i = 0 to m
    c[i, 0] = i ⋅ Q_{D}
    op[i, 0] = DELETE
  for j = 1 to n
    c[0, j] = j ⋅ Q_{I}
    op[0, j] = INSERT
  for i = 1 to m
    for j = 1 to n
      c[i, j] = ∞
      if x[i] == y[j]
        c[i, j] = c[i − 1, j − 1] + Q_{C}
        op[i, j] = COPY
      else c[i, j] = c[i − 1, j − 1] + Q_{R}
        op[i, j] = REPLACE (by y[j])
      if i ≥ 2 and j ≥ 2 and x[i] == y[j − 1] and
        x[i − 1] == y[j] and
        c[i − 2, j − 2] + Q_{T} < c[i, j]
        c[i, j] = c[i − 2, j − 2] + Q_{T}
        op[i, j] = TWIDDLE
      if c[i − 1, j] + Q_{D} < c[i, j]
        c[i, j] = c[i − 1, j] + Q_{D}
        op[i, j] = DELETE
      if c[i, j − 1] + Q_{I} < c[i, j]
        c[i, j] = c[i, j − 1] + Q_{I}
        op[i, j] = INSERT (y[j])
  for i = 0 to m − 1
    if c[i, n] + Q_{K} < c[m, n]
      c[m, n] = c[i, n] + Q_{K}
      op[m, n] = KILL i
  return c and op
```

<a id="b17"></a>

The time and space are both Θ(mn). If we store a `KILL` operation in <em>op</em>\[m, n\], we also include the index i after which we killed, to help us reconstruct the optimal sequence of operations. (We don’t need to store y\[i\] in the <em>op</em> table for replace or insert operations.)

<a id="b18"></a>

To reconstruct this sequence, we use the <em>op</em> table returned by `EDIT-DISTANCE`. The procedure `OP-SEQUENCE`(<em>op</em>, i, j) reconstructs the optimal operation sequence that we found to transform X<sub>i</sub> into Y<sub>j</sub>. The base case occurs when i = j = 0. The first call is `OP-SEQUENCE`(<em>op</em>, m, n).

<a id="b19"></a>

```
OP-SEQUENCE(op, i, j)
  if i == 0 and j == 0
    return
  if op[i, j] == COPY or op[i, j] == REPLACE
    i′ = i − 1
    j′ = j − 1
  elseif op[i, j] == TWIDDLE
    i′ = i − 2
    j′ = j − 2
  elseif op[i, j] == DELETE
    i′ = i − 1
    j′ = j
  elseif op[i, j] == INSERT  // don’t care yet what character is inserted
    i′ = i
    j′ = j − 1
  else  // must be KILL, and must have i = m and j = n
    let op[i, j] == KILL k
    i′ = k
    j′ = j
  OP-SEQUENCE(op, i′, j′)
  print op[i, j]
```

<a id="b20"></a>

This procedure determines which subproblem we used, recurses on it, and then prints its own last operation.

<a id="b21"></a>

<strong><em>b.</em></strong> The DNA-alignment problem is just the edit-distance problem, with

<a id="b22"></a>

$$
\begin{aligned}Q_C&=-1,\\Q_R&=+1,\\Q_D&=+2,\\Q_I&=+2,\end{aligned}
$$

<a id="b23"></a>

and the twiddle and kill operations are not permitted.

<a id="b24"></a>

The score that we are trying to maximize in the DNA-alignment problem is precisely the negative of the cost we are trying to minimize in the edit-distance problem. The negative cost of copy is not an impediment, since we can apply the copy operation only when the characters are equal.
