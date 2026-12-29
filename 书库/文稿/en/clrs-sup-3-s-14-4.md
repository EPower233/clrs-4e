# Solution to Problem 14-4

Source pages 199–201 · [中文](../zh/clrs-sup-3-s-14-4.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b12)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

We start by defining some quantities so that we can state the problem more uniformly. Special cases about the last line and worries about whether a sequence of words fits in a line will be handled in these definitions, so that we can forget about them when framing our overall strategy.

<a id="b2"></a>

- Define <em>extras</em>$[i,j]=M-j+i-\sum^{j}_{k=i}l_{k}$ to be the number of extra spaces at the end of a line containing words i through j. Note that <em>extras</em> may be negative.

<a id="b3"></a>

- Now define the cost of including a line containing words i through j in the sum we want to minimize:

<a id="b4"></a>

$$
\mathit{lc}[i,j]=\begin{cases} \infty&\text{if }\mathit{extras}[i,j]<0\ \text{(i.e., words }i,\ldots,j\text{ don’t fit)},\\ 0&\text{if }j=n\text{ and }\mathit{extras}[i,j]\ge0\ \text{(last line costs 0)},\\ (\mathit{extras}[i,j])^3&\text{otherwise}. \end{cases}
$$

<a id="b5"></a>

By making the line cost infinite when the words don’t fit on it, we prevent such an arrangement from being part of a minimum sum, and by making the cost 0 for the last line (if the words fit), we prevent the arrangement of the last line from influencing the sum being minimized.

<a id="b6"></a>

We want to minimize the sum of <em>lc</em> over all lines of the paragraph.

<a id="b7"></a>

Our subproblems are how to optimally arrange words 1, …, j, where j runs from 1 to n.

<a id="b8"></a>

Consider an optimal arrangement of words 1, …, j. Suppose we know that the last line, which ends in word j, begins with word i. The preceding lines, therefore, contain words 1, …, i − 1. In fact, they must contain an optimal arrangement of words 1, …, i − 1. (The usual type of cut-and-paste argument applies.)

<a id="b9"></a>

Let c\[j\] be the cost of an optimal arrangement of words 1, …, j. If we know that the last line contains words i, …, j, then c\[j\] = c\[i − 1\] + <em>lc</em>\[i, j\]. As a base case, when we’re computing c\[1\], we need c\[0\]. If we set c\[0\] = 0, then c\[1\] = <em>lc</em>\[1, 1\], which is what we want.

<a id="b10"></a>

But of course we have to figure out which word begins the last line for the subproblem of words 1, …, j. So we try all possibilities for word i, and we pick the one that gives the lowest cost. Here, i ranges from 1 to j. Thus, we can define c\[j\] recursively by

<a id="b11"></a>

$$
c[j]=\begin{cases}0&\text{if }j=0,\\\min\{c[i-1]+\mathit{lc}[i,j]:1\le i\le j\}&\text{if }j>0.\end{cases}
$$

<a id="b12"></a>

Note that the way we defined <em>lc</em> ensures that

<a id="b13"></a>

- all choices made will fit on the line (since an arrangement with <em>lc</em> = ∞ cannot be chosen as the minimum), and

<a id="b14"></a>

- the cost of putting words i, …, j on the last line cannot be 0 unless this really is the last line of the paragraph (j = n) or words i…j fill the entire line.

<a id="b15"></a>

We can compute a table of c values from left to right, since each value depends only on earlier values.

<a id="b16"></a>

To keep track of what words go on what lines, we can keep a parallel p table that points to where each c value came from. When c\[j\] is computed, if c\[j\] is based on the value of c\[k − 1\], set p\[j\] = k. Then after c\[n\] is computed, we can trace the pointers to see where to break the lines. The last line starts at word p\[n\] and goes through word n. The previous line starts at word p\[p\[n\]\] and goes through word p\[n\] − 1, etc.

<a id="b17"></a>

In pseudocode, here’s how we construct the tables:

<a id="b18"></a>

```
PRINT-NEATLY(l, n, M)
  let extras[1 : n, 1 : n], lc[1 : n, 1 : n], c[0 : n], and p[1 : n] be new tables
  // Compute extras[i, j] for 1 ≤ i ≤ j ≤ n.
  for i = 1 to n
    extras[i, i] = M − l_{i}
    for j = i + 1 to n
      extras[i, j] = extras[i, j − 1] − l_{j} − 1
  // Compute lc[i, j] for 1 ≤ i ≤ j ≤ n.
  for i = 1 to n
    for j = i to n
      if extras[i, j] < 0
        lc[i, j] = ∞
      elseif j == n and extras[i, j] ≥ 0
        lc[i, j] = 0
      else lc[i, j] = (extras[i, j])³
  // Compute c[j] for 0 ≤ j ≤ n and p[j] for 1 ≤ j ≤ n.
  c[0] = 0
  for j = 1 to n
    c[j] = ∞
    for i = 1 to j
      if c[i − 1] + lc[i, j] < c[j]
        c[j] = c[i − 1] + lc[i, j]
        p[j] = i
  return c and p
```

<a id="b19"></a>

Quite clearly, both the time and space are Θ(n<sup>2</sup>).

<a id="b20"></a>

In fact, we can do a bit better: we can get both the time and space down to Θ(nM). The key observation is that at most ⌈M/2⌉ words can fit on a line. (Each word is at least one character long, and there’s a space between words.) Since a line with words i, …, j contains j − i + 1 words, if j − i + 1 &gt; ⌈M/2⌉ then we know that <em>lc</em>\[i, j\] = ∞. We need compute and store only <em>extras</em>\[i, j\] and <em>lc</em>\[i, j\] for j − i + 1 ≤ ⌈M/2⌉. And the inner <strong>for</strong> loop header in the computation of c\[j\] and p\[j\] can run from max {1, j − ⌈M/2⌉ + 1} to j.

<a id="b21"></a>

We can reduce the space even further to Θ(n). We do so by not storing the <em>lc</em> and <em>extras</em> tables, and instead computing the value of <em>lc</em>\[i, j\] as needed in the last loop. The idea is that we could compute <em>lc</em>\[i, j\] in O(1) time if we knew the value of <em>extras</em>\[i, j\]. And if we scan for the minimum value in <em>descending</em> order of i, we can compute that as <em>extras</em>\[i, j\] = <em>extras</em>\[i + 1, j\] − l<sub>i</sub> − 1. (Initially, <em>extras</em>\[j, j\] = M − l<sub>j</sub>.) This improvement reduces the space to Θ(n), since now the only tables we store are c and p.

<a id="b22"></a>

Here’s how we print the output. The call `PRINT-LINES`(p, j) prints all words from word 1 through word j.

<a id="b23"></a>

```
PRINT-LINES(p, j)
  if j > 0
    i = p[j]
    PRINT-LINES(p, i − 1)
    print the line containing words i through j,
      with one space between each pair of words
```

<a id="b24"></a>

The initial call is `PRINT-LINES`(p, n). Since the value of j decreases in each recursive call, `PRINT-LINES` takes a total of O(n + k) time to print all n words, where k is the total length of all the words. (Note that because each word contains at least one character, even counting spaces and linefeeds as printed characters, the total number of characters printed is at most 2k.)
