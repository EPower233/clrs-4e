# Longest common subsequence

Source pages 159–163 · [中文](../zh/clrs-sup-1-l-14-4.md) · [目录](../目录.md)

[Textbook](clrs-14-4.md#b0)

<a id="b0"></a>

> \[The textbook has the section on elements of dynamic programming next, but these lecture notes reserve that section for the end of the chapter so that it may refer to two more examples of dynamic programming.\]

<a id="b1"></a>

<strong><em>Problem:</em></strong> Given two sequences, X = ⟨x<sub>1</sub>, …, x<sub>m</sub>⟩ and Y = ⟨y<sub>1</sub>, …, y<sub>n</sub>⟩. Find a subsequence common to both whose length is longest. A subsequence doesn’t have to be consecutive, but it has to be in order.

<a id="b2"></a>

> \[To come up with examples of longest common subsequences, search the dictionary for all words that contain the word you are looking for as a subsequence. On a UNIX system, for example, to find all the words with `pine` as a subsequence, use the command `grep ’.*p.*i.*n.*e.*’ dict`, where `dict` is your local dictionary. Then check if that word is actually a longest common subsequence. Working C code for finding a longest common subsequence of two strings appears at `http://www.cs.dartmouth.edu/~thc/code/lcs.c` The comments in the code refer to the second edition of the textbook, but the code is correct.\]

<a id="b3"></a>

#### Examples

<a id="b4"></a>

> \[The examples are of different types of trees.\]

<a id="b5"></a>

![Diagram from Longest common subsequence](../../assets/supfig/c057.svg)

<a id="b6"></a>

Brute-force algorithm:

<a id="b7"></a>

For every subsequence of X, check whether it’s a subsequence of Y.

<a id="b8"></a>

Time: Θ(n2<sup>m</sup>).

<a id="b9"></a>

- 2<sup>m</sup> subsequences of X to check.

<a id="b10"></a>

- Each subsequence takes Θ(n) time to check: scan Y for first letter, from there scan for second, and so on.

<a id="b11"></a>

### Step 1: Characterize an LCS

<a id="b12"></a>

Notation:

<a id="b13"></a>

X<sub>i</sub> = prefix ⟨x<sub>1</sub>, …, x<sub>i</sub>⟩

<a id="b14"></a>

Y<sub>i</sub> = prefix ⟨y<sub>1</sub>, …, y<sub>i</sub>⟩

<a id="b15"></a>

#### Theorem

<a id="b16"></a>

Let Z = ⟨z<sub>1</sub>, …, z<sub>k</sub>⟩ be any LCS of X and Y.

<a id="b17"></a>

1\. If x<sub>m</sub> = y<sub>n</sub>, then z<sub>k</sub> = x<sub>m</sub> = y<sub>n</sub> and Z<sub>k −1</sub> is an LCS of X<sub>m−1</sub> and Y<sub>n−1</sub>.

<a id="b18"></a>

2\. If x<sub>m</sub> ≠ y<sub>n</sub> and z<sub>k</sub> ≠ x<sub>m</sub>, then Z is an LCS of X<sub>m−1</sub> and Y.

<a id="b19"></a>

3\. If x<sub>m</sub> ≠ y<sub>n</sub> and z<sub>k</sub> ≠ y<sub>n</sub>, then Z is an LCS of X and Y<sub>n−1</sub>.

<a id="b20"></a>

#### Proof

<a id="b21"></a>

1\. First show that z<sub>k</sub> = x<sub>m</sub> = y<sub>n</sub>. Suppose not. Then make a subsequence Z′ = ⟨z<sub>1</sub>, …, z<sub>k</sub>, x<sub>m</sub>⟩. It’s a common subsequence of X and Y and has length k + 1 ⇒ Z′ is a longer common subsequence than Z ⇒ contradicts Z being an LCS.

<a id="b22"></a>

Now show Z<sub>k −1</sub> is an LCS of X<sub>m−1</sub> and Y<sub>n−1</sub>. Clearly, it’s a common subsequence. Now suppose there exists a common subsequence W of X<sub>m−1</sub> and Y<sub>n−1</sub> that’s longer than Z<sub>k −1</sub> ⇒ length of W ≥ k. Make subsequence W′ by appending x<sub>m</sub> to W. W′ is common subsequence of X and Y, has length ≥ k + 1 ⇒ contradicts Z being an LCS.

<a id="b23"></a>

2\. If z<sub>k</sub> ≠ x<sub>m</sub>, then Z is a common subsequence of X<sub>m−1</sub> and Y. Suppose there exists a subsequence W of X<sub>m−1</sub> and Y with length &gt; k. Then W is a common subsequence of X and Y ⇒ contradicts Z being an LCS.

<a id="b24"></a>

3\. Symmetric to 2. (theorem) ∎

<a id="b25"></a>

Therefore, an LCS of two sequences contains as a prefix an LCS of prefixes of the sequences.

<a id="b26"></a>

### Step 2: Recursively define an optimal solution

<a id="b27"></a>

Define c\[i, j\] = length of LCS of X<sub>i</sub> and Y<sub>j</sub>. Want c\[m, n\].

<a id="b28"></a>

$$
c[i,j]=\begin{cases}0&\text{if }i=0\text{ or }j=0,\\c[i-1,j-1]+1&\text{if }i,j>0\text{ and }x_i=y_j,\\\max(c[i-1,j],c[i,j-1])&\text{if }i,j>0\text{ and }x_i\ne y_j.\end{cases}
$$

<a id="b29"></a>

Again, could write a recursive algorithm based on this formulation.

<a id="b30"></a>

Try with X = ⟨a, t, o, m⟩ and Y = ⟨a, n, t⟩. Numbers in nodes are values of i, j in each recursive call. Dashed lines indicate subproblems already computed.

<a id="b31"></a>

![Diagram from Longest common subsequence](../../assets/supfig/c058.svg)

<a id="b32"></a>

- Lots of repeated subproblems.

<a id="b33"></a>

- Instead of recomputing, store in a table.

<a id="b34"></a>

### Step 3: Compute the length of an LCS

<a id="b35"></a>

```
LCS-LENGTH(X, Y, m, n)
  let b[1 : m, 1 : n] and c[0 : m, 0 : n] be new tables
  for i = 1 to m
    c[i, 0] = 0
  for j = 0 to n
    c[0, j] = 0
  for i = 1 to m  // compute table entries in row-major order
    for j = 1 to n
      if x_{i} == y_{j}
        c[i, j] = c[i − 1, j − 1] + 1
        b[i, j] = “↖”
      else if c[i − 1, j] ≥ c[i, j − 1]
          c[i, j] = c[i − 1, j]
          b[i, j] = “↑”
        else c[i, j] = c[i, j − 1]
          b[i, j] = “←”
  return c and b
```

<a id="b36"></a>

```
PRINT-LCS(b, X, i, j)
  if i == 0 or j = 0
    return  // the LCS has length 0
  if b[i, j] == “↖”
    PRINT-LCS(b, X, i − 1, j − 1)
    print x_{i}  // same as y_{j}
  elseif b[i, j] == “↑”
    PRINT-LCS(b, X, i − 1, j)
  else PRINT-LCS(b, X, i, j − 1)
```

<a id="b37"></a>

- Initial call is `PRINT-LCS`(b, X, m, n).

<a id="b38"></a>

- b\[i, j\] points to table entry whose subproblem was used in solving LCS of X<sub>i</sub> and Y<sub>j</sub>.

<a id="b39"></a>

- When b\[i, j\] = ↖, LCS extended by one character. So longest common subsequence = entries with ↖ in them.

<a id="b40"></a>

#### Demonstration

<a id="b41"></a>

What do `spanking` and `amputation` have in common? \[Show only c\[i, j\].\]

<a id="b42"></a>

<table><caption>Arrows trace the path back from the bottom right. Circled values mark matched letters.</caption><thead><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center">a</th><th style="text-align:center">m</th><th style="text-align:center">p</th><th style="text-align:center">u</th><th style="text-align:center">t</th><th style="text-align:center">a</th><th style="text-align:center">t</th><th style="text-align:center">i</th><th style="text-align:center">o</th><th style="text-align:center">n</th></tr></thead><tbody><tr><th style="text-align:center"> </th><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">0</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←0</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td></tr><tr><th style="text-align:center">s</th><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↑0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td></tr><tr><th style="text-align:center">p</th><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align:center">0</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↖①</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←1</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td></tr><tr><th style="text-align:center">a</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↖②</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←2</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">2</td></tr><tr><th style="text-align:center">n</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↑2</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">3</td></tr><tr><th style="text-align:center">k</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↑2</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">3</td></tr><tr><th style="text-align:center">i</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↖③</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">←3</td><td style="text-align:center">3</td></tr><tr><th style="text-align:center">n</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">3</td><td style="text-align:center">3</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↖④</td></tr><tr><th style="text-align:center">g</th><td style="text-align:center">0</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">1</td><td style="text-align:center">2</td><td style="text-align:center">2</td><td style="text-align:center">3</td><td style="text-align:center">3</td><td style="text-align: center; background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">↑4</td></tr><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center">p</th><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center">a</th><th style="text-align:center"></th><th style="text-align:center">i</th><th style="text-align:center"></th><th style="text-align:center">n</th></tr></tbody></table>

<a id="b43"></a>

Answer: `pain`.

<a id="b44"></a>

#### Time

<a id="b45"></a>

$$
\Theta (mn)
$$

<a id="b46"></a>

### Improving the code

<a id="b47"></a>

Don’t really need the b table. c\[i, j\] depends only on c\[i − 1, j − 1\], c\[i − 1, j\], and c\[i, j − 1\]. Given c\[i, j\], can determine in constant time which of the three values was used to compute c\[i, j\]. \[[Exercise 14.4-2](clrs-14-4.md#b38).\]

<a id="b48"></a>

Or, if only need the length of an LCS, and don’t need to construct the LCS itself, can get away with storing only one row of the c table plus a constant amount of additional entries. \[[Exercise 14.4-4](clrs-14-4.md#b40).\]
