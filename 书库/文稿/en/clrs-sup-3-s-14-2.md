# Solution to Problem 14-2

Source pages 194–196 · [中文](../zh/clrs-sup-3-s-14-2.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b2)

<a id="b0"></a>

We solve the longest palindrome subsequence (LPS) problem in a manner similar to how we compute the longest common subsequence in [Section 14.4](clrs-14-4.md).

<a id="b1"></a>

### Step 1: Characterizing a longest palindrome subsequence

<a id="b2"></a>

The LPS problem has an optimal-substructure property, where the subproblems correspond to pairs of indices, starting and ending, of the input sequence.

<a id="b3"></a>

For a sequence X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>⟩, we denote the subsequence starting at x<sub>i</sub> and ending at x<sub>j</sub> by X<sub>ij</sub> = ⟨x<sub>i</sub>, x<sub>i +1</sub>, …, x<sub>j</sub>⟩.

<a id="b4"></a>

#### Theorem (Optimal substructure of an LPS)

<a id="b5"></a>

Let X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>⟩ be the input sequence, and let Z = ⟨z<sub>1</sub>, z<sub>2</sub>, …, z<sub>m</sub>⟩ be any LPS of X.

<a id="b6"></a>

1\. If n = 1, then m = 1 and z<sub>1</sub> = x<sub>1</sub>.

<a id="b7"></a>

2\. If n = 2 and x<sub>1</sub> = x<sub>2</sub>, then m = 2 and z<sub>1</sub> = z<sub>2</sub> = x<sub>1</sub> = x<sub>2</sub>.

<a id="b8"></a>

3\. If n = 2 and x<sub>1</sub> ≠ x<sub>2</sub>, then m = 1 and z<sub>1</sub> is equal to either x<sub>1</sub> or x<sub>n</sub>.

<a id="b9"></a><a id="b10"></a>

4\. If n &gt; 2 and x<sub>1</sub> = x<sub>n</sub>, then m &gt; 2, z<sub>1</sub> = z<sub>m</sub> = x<sub>1</sub> = x<sub>n</sub>, and Z<sub>2, m−1</sub> is an LPS of X<sub>2, n−1</sub>.

<a id="b11"></a>

5\. If n &gt; 2, x<sub>1</sub> ≠ x<sub>n</sub>, and z<sub>1</sub> ≠ x<sub>1</sub>, then Z<sub>1, m</sub> is an LPS of X<sub>2, n</sub>.

<a id="b12"></a>

6\. If n &gt; 2, x<sub>1</sub> ≠ x<sub>n</sub>, and z<sub>m</sub> ≠ x<sub>n</sub>, then Z<sub>1, m</sub> is an LPS of X<sub>1, n−1</sub>.

<a id="b13"></a>

<strong><em>Proof</em></strong> Properties (1), (2), and (3) follow trivially from the definition of LPS.

<a id="b14"></a>

(4) If n &gt; 2 and x<sub>1</sub> = x<sub>n</sub>, then we can choose x<sub>1</sub> and x<sub>n</sub> as the ends of Z and at least one more element of X as part of Z. Thus, it follows that m &gt; 2. If z<sub>1</sub> ≠ x<sub>1</sub>, then we could append x<sub>1</sub> = x<sub>n</sub> to the ends of Z to obtain a palindrome subsequence of X with length m + 2, contradicting the supposition that Z is a <em>longest</em> palindrome subsequence of X. Thus, we must have z<sub>1</sub> = x<sub>1</sub>(= x<sub>n</sub> = z<sub>m</sub>). Now, Z<sub>2, m−1</sub> is a length-(m − 2) palindrome subsequence of X<sub>2, n−1</sub>. We wish to show that it is an LPS. Suppose for the purpose of contradiction that there exists a palindrome subsequence W of X<sub>2, n−1</sub> with length greater than m − 2. Then, appending x<sub>1</sub> = x<sub>n</sub> to the ends of W produces a palindrome subsequence of X whose length is greater than m, which is a contradiction.

<a id="b15"></a>

(5) If z<sub>1</sub> ≠ x<sub>1</sub>, then Z is a palindrome subsequence of X<sub>2, n</sub>. If there were a palindrome subsequence W of X<sub>2, n</sub> with length greater than m, then W would also be a palindrome subsequence of X, contradicting the assumption that Z is an LPS of X.

<a id="b16"></a>

(6) The proof is symmetric to (2). ∎

<a id="b17"></a>

The way that the theorem characterizes longest palindrome subsequences tells us that an LPS of a sequence contains within it an LPS of a subsequence of the sequence. Thus, the LPS problem has an optimal-substructure property.

<a id="b18"></a>

### Step 2: A recursive solution

<a id="b19"></a>

The theorem implies that we should examine either one or two subproblems when finding an LPS of X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>⟩, depending on whether x<sub>1</sub> = x<sub>n</sub>.

<a id="b20"></a>

Let us define p\[i, j\] to be the length of an LPS of the subsequence X<sub>ij</sub>. If i = j, the LPS has length 1. If j = i + 1, then the LPS has length either 1 or 2, depending on whether x<sub>i</sub> = x<sub>j</sub>. The optimal substructure of the LPS problem gives the following recursive formula:

<a id="b21"></a>

$$
p[i,j]=\begin{cases} 1&\text{if }i=j,\\ 2&\text{if }j=i+1\text{ and }x_i=x_j,\\ 1&\text{if }j=i+1\text{ and }x_i\ne x_j,\\ p[i+1,j-1]+2&\text{if }j>i+1\text{ and }x_i=x_j,\\ \max\{p[i,j-1],p[i+1,j]\}&\text{if }j>i+1\text{ and }x_i\ne x_j. \end{cases}
$$

<a id="b22"></a>

### Step 3: Computing the length of an LPS

<a id="b23"></a>

The procedure `LONGEST-PALINDROME` takes a sequence X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>⟩ as input. The procedure fills table entries p\[i, i\], where 1 ≤ i ≤ n, and p\[i, i + 1\], where 1 ≤ i ≤ n − 1, as the base cases. It then starts filling entries p\[i, j\], where j &gt; i + 1. The procedure fills the p table row by row, starting with row n − 2 and moving toward row 1. (Rows n − 1 and n are already filled as part of the base cases.) Within each row, the procedure fills the entries from left to right. The procedure also maintains the table b\[1: n, 1: n\] to help us construct an optimal solution. Intuitively, b\[i, j\] points to the table entry corresponding to the optimal subproblem solution chosen when computing p\[i, j\]. The procedure returns the b and p tables. The entry p\[1, n\] contains the length of an LPS of X. The running time of `LONGEST-PALINDROME` is clearly Θ(n<sup>2</sup>).

<a id="b24"></a>

```
LONGEST-PALINDROME(X, n)
  let p[1 : n, 1 : n] and b[1 : n, 1 : n] be new tables
  for i = 1 to n − 1
    p[i, i] = 1
    j = i + 1
    if x_{i} == x_{j}
      p[i, j] = 2
      b[i, j] = “↙”
    else p[i, j] = 1
      b[i, j] = “↓”
  p[n, n] = 1
  for i = n − 2 downto 1
    for j = i + 2 to n
      if x_{i} == x_{j}
        p[i, j] = p[i + 1, j − 1] + 2
        b[i, j] = “↙”
      elseif p[i + 1, j] ≥ p[i, j − 1]
        p[i, j] = p[i + 1, j]
        b[i, j] = “↓”
      else p[i, j] = p[i, j − 1]
        b[i, j] = “←”
  return p and b
```

<a id="b25"></a>

### Step 4: Constructing an LPS

<a id="b26"></a>

The b table returned by `LONGEST-PALINDROME` enables us to quickly construct an LPS of X = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>m</sub>⟩. We simply begin at b\[1, n\] and trace through the table by following the arrows. A “↙” in entry b\[i, j\] means that x<sub>i</sub> = y<sub>j</sub> are the first and last elements of the LPS that `LONGEST-PALINDROME` found. The following recursive procedure returns a sequence S that contains an LPS of X. The initial call is `GENERATE-LPS`(b, X, 1, n, ⟨⟩), where ⟨⟩ denotes an empty sequence. Within the procedure, the symbol ‖ denotes concatenation of a symbol and a sequence.

<a id="b27"></a>

```
GENERATE-LPS(b, X, i, j, S)
  if i > j
    return S
  elseif i == j
    return S ‖ x_{i}
  elseif b[i, j] == “↙”
    return x_{i} ‖ GENERATE-LPS(b, X, i + 1, j − 1, S) ‖ x_{i}
  elseif b[i, j] == “↓”
    return GENERATE-LPS(b, X, i + 1, j, S)
  else return GENERATE-LPS(b, X, i, j − 1, S)
```
