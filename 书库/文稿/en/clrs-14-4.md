# 14.4 Longest common subsequence

Source pages 521–529 · [中文](../zh/clrs-14-4.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-14-4.md#b0) · [Manual](clrs-sup-2-l-14-4.md#b0)

参校 · 中文第 3 版 · 15.4 最长公共子序列 · 第 236 页

<a id="b0"></a>

Biological applications often need to compare the DNA of two (or more) different organisms. A strand of DNA consists of a string of molecules called <strong><em>bases</em></strong>, where the possible bases are adenine, cytosine, guanine, and thymine. Representing each of these bases by its initial letter, we can express a strand of DNA as a string over the 4-element set {`A`, `C`, `G`, `T`}. (See [Section C.1](clrs-c-1.md) for the definition of a string.) For example, the DNA of one organism may be <em>S</em><sub>1</sub> = `ACCGGTCGAGTGCGCGGAAGCCGGCCGAA`, and the DNA of another organism may be <em>S</em><sub>2</sub> = `GTCGTTCGGAATGCCGTTGCTCTGTAAA`. One reason to compare two strands of DNA is to determine how “similar” the two strands are, as some measure of how closely related the two organisms are. We can, and do, define similarity in many different ways. For example, we can say that two DNA strands are similar if one is a substring of the other. ([Chapter 32](clrs-32.md) explores algorithms to solve this problem.) In our example, neither <em>S</em><sub>1</sub> nor <em>S</em><sub>2</sub> is a substring of the other. Alternatively, we could say that two strands are similar if the number of changes needed to turn one into the other is small. ([Problem 14-5](clrs-14-problems.md#b14) looks at this notion.) Yet another way to measure the similarity of strands <em>S</em><sub>1</sub> and <em>S</em><sub>2</sub> is by finding a third strand <em>S</em><sub>3</sub> in which the bases in <em>S</em><sub>3</sub> appear in each of <em>S</em><sub>1</sub> and <em>S</em><sub>2</sub>. These bases must appear in the same order, but not necessarily consecutively. The longer the strand <em>S</em><sub>3</sub> we can find, the more similar <em>S</em><sub>1</sub> and <em>S</em><sub>2</sub> are. In our example, the longest strand <em>S</em><sub>3</sub> is `GTCGTCGGAAGCCGGCCGAA`.

<a id="b1"></a>

We formalize this last notion of similarity as the longest-common-subsequence problem. A subsequence of a given sequence is just the given sequence with 0 or more elements left out. Formally, given a sequence <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉, another sequence <em>Z</em> = 〈<em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>, …, <em>z</em><sub><em>k</em></sub>〉 is a <strong><em>subsequence</em></strong> of <em>X</em> if there exists a strictly increasing sequence 〈<em>i</em><sub>1</sub>, <em>i</em><sub>2</sub>, …, <em>i</em><sub><em>k</em></sub>〉 of indices of <em>X</em> such that for all <em>j</em> = 1, 2, …, <em>k</em>, we have x<sub>i<sub>j</sub></sub> = z<sub>j</sub>. For example, <em>Z</em> = 〈<em>B</em>, <em>C</em>, <em>D</em>, <em>B</em>〉 is a subsequence of <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 with corresponding index sequence 〈2, 3, 5, 7〉.

<a id="b2"></a>

Given two sequences <em>X</em> and <em>Y</em>, we say that a sequence <em>Z</em> is a <strong><em>common subsequence</em></strong> of <em>X</em> and <em>Y</em> if <em>Z</em> is a subsequence of both <em>X</em> and <em>Y</em>. For example, if <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 and <em>Y</em> = 〈<em>B</em>, <em>D</em>, <em>C</em>, <em>A</em>, <em>B</em>, <em>A</em>〉, the sequence 〈<em>B</em>, <em>C</em>, <em>A</em>〉 is a common subsequence of both <em>X</em> and <em>Y</em>. The sequence 〈<em>B</em>, <em>C</em>, <em>A</em>〉 is not a <em>longest</em> common subsequence (<strong><em>LCS</em></strong>) of <em>X</em> and <em>Y</em>, however, since it has length 3 and the sequence 〈<em>B</em>, <em>C</em>, <em>B</em>, <em>A</em>〉, which is also common to both sequences <em>X</em> and <em>Y</em>, has length 4. The sequence 〈<em>B</em>, <em>C</em>, <em>B</em>, <em>A</em>〉 is an LCS of <em>X</em> and <em>Y</em>, as is the sequence 〈<em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉, since <em>X</em> and <em>Y</em> have no common subsequence of length 5 or greater.

<a id="b3"></a>

In the <strong><em>longest-common-subsequence problem</em></strong>, the input is two sequences <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 and <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉, and the goal is to find a maximum-length common subsequence of <em>X</em> and <em>Y</em>. This section shows how to efficiently solve the LCS problem using dynamic programming.

<a id="b4"></a>

### Step 1: Characterizing a longest common subsequence

<a id="b5"></a>

You can solve the LCS problem with a brute-force approach: enumerate all subsequences of <em>X</em> and check each subsequence to see whether it is also a subsequence of <em>Y</em>, keeping track of the longest subsequence you find. Each subsequence of <em>X</em> corresponds to a subset of the indices {1, 2, …, <em>m</em>} of <em>X</em>. Because <em>X</em> has 2<sup><em>m</em></sup> subsequences, this approach requires exponential time, making it impractical for long sequences.

<a id="b6"></a>

The LCS problem has an optimal-substructure property, however, as the following theorem shows. As we’ll see, the natural classes of subproblems correspond to pairs of “prefixes” of the two input sequences. To be precise, given a sequence <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉, we define the <em>i</em>th <strong><em>prefix</em></strong> of <em>X</em>, for <em>i</em> = 0, 1, …, <em>m</em>, as <em>X</em><sub><em>i</em></sub> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>i</em></sub>〉. For example, if <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉, then <em>X</em><sub>4</sub> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>〉 and <em>X</em><sub>0</sub> is the empty sequence.

<a id="b7"></a>

> <strong><em>Theorem 14.1 (Optimal substructure of an LCS)</em></strong>

<a id="b8"></a>

Let <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 and <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉 be sequences, and let <em>Z</em> = 〈<em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>, …, <em>z</em><sub><em>k</em></sub>〉 be any LCS of <em>X</em> and <em>Y</em>.

<a id="b9"></a>

1\. If <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>, then <em>z</em><sub><em>k</em></sub> = <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub> and <em>Z</em><sub><em>k</em>−1</sub> is an LCS of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em><sub><em>n</em>−1</sub>.

<a id="b10"></a>

2\. If <em>x</em><sub><em>m</em></sub> ≠ <em>y</em><sub><em>n</em></sub> and <em>z</em><sub><em>k</em></sub> ≠ <em>x</em><sub><em>m</em></sub>, then <em>Z</em> is an LCS of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em>.

<a id="b11"></a>

3\. If <em>x</em><sub><em>m</em></sub> ≠ <em>y</em><sub><em>n</em></sub> and <em>z</em><sub><em>k</em></sub> ≠ <em>y</em><sub><em>n</em></sub>, then <em>Z</em> is an LCS of <em>X</em> and <em>Y</em><sub><em>n</em>−1</sub>.

<a id="b12"></a>

<strong><em>Proof</em></strong> (1) If <em>z</em><sub><em>k</em></sub> ≠ <em>x</em><sub><em>m</em></sub>, then we could append <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub> to <em>Z</em> to obtain a common subsequence of <em>X</em> and <em>Y</em> of length <em>k</em> + 1, contradicting the supposition that <em>Z</em> is a <em>longest</em> common subsequence of <em>X</em> and <em>Y</em>. Thus, we must have <em>z</em><sub><em>k</em></sub> = <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>. Now, the prefix <em>Z</em><sub><em>k</em>−1</sub> is a length-(<em>k</em> − 1) common subsequence of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em><sub><em>n</em>−1</sub>. We wish to show that it is an LCS. Suppose for the purpose of contradiction that there exists a common subsequence <em>W</em> of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em><sub><em>n</em>−1</sub> with length greater than <em>k</em> − 1. Then, appending <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub> to <em>W</em> produces a common subsequence of <em>X</em> and <em>Y</em> whose length is greater than <em>k</em>, which is a contradiction.

<a id="b13"></a>

(2) If <em>z</em><sub><em>k</em></sub> ≠ <em>x</em><sub><em>m</em></sub>, then <em>Z</em> is a common subsequence of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em>. If there were a common subsequence <em>W</em> of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em> with length greater than <em>k</em>, then <em>W</em> would also be a common subsequence of <em>X</em><sub><em>m</em></sub> and <em>Y</em>, contradicting the assumption that <em>Z</em> is an LCS of <em>X</em> and <em>Y</em>.

<a id="b14"></a>

(3) The proof is symmetric to (2). ▪

<a id="b15"></a>

The way that [Theorem 14.1](clrs-14-4.md#b7) characterizes longest common subsequences says that an LCS of two sequences contains within it an LCS of prefixes of the two sequences. Thus, the LCS problem has an optimal-substructure property. A recursive solution also has the overlapping-subproblems property, as we’ll see in a moment.

<a id="b16"></a>

### Step 2: A recursive solution

<a id="b17"></a>

[Theorem 14.1](clrs-14-4.md#b7) implies that you should examine either one or two subproblems when finding an LCS of <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 and <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉. If <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub>, you need to find an LCS of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em><sub><em>n</em>−1</sub>. Appending <em>x</em><sub><em>m</em></sub> = <em>y</em><sub><em>n</em></sub> to this LCS yields an LCS of <em>X</em> and <em>Y</em>. If <em>x</em><sub><em>m</em></sub> ≠ <em>y</em><sub><em>n</em></sub>, then you have to solve two subproblems: finding an LCS of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em> and finding an LCS of <em>X</em> and <em>Y</em><sub><em>n</em>−1</sub>. Whichever of these two LCSs is longer is an LCS of <em>X</em> and <em>Y</em>. Because these cases exhaust all possibilities, one of the optimal subproblem solutions must appear within an LCS of <em>X</em> and <em>Y</em>.

<a id="b18"></a>

The LCS problem has the overlapping-subproblems property. Here’s how. To find an LCS of <em>X</em> and <em>Y</em>, you might need to find the LCSs of <em>X</em> and <em>Y</em><sub><em>n</em>−1</sub> and of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em>. But each of these subproblems has the subsubproblem of finding an LCS of <em>X</em><sub><em>m</em>−1</sub> and <em>Y</em><sub><em>n</em>−1</sub>. Many other subproblems share subsubproblems.

<a id="b19"></a>

As in the matrix-chain multiplication problem, solving the LCS problem recursively involves establishing a recurrence for the value of an optimal solution. Let’s define <em>c</em>\[<em>i</em>, <em>j</em>\] to be the length of an LCS of the sequences <em>X</em><sub><em>i</em></sub> and <em>Y</em><sub><em>j</em></sub>. If either <em>i</em> = 0 or <em>j</em> = 0, one of the sequences has length 0, and so the LCS has length 0. The optimal substructure of the LCS problem gives the recursive formula

<a id="b20"></a>

$$
c[i,j]=\begin{cases}0&\text{if }i=0\text{ or }j=0\,,\\c[i-1,j-1]+1&\text{if }i,j>0\text{ and }x_i=y_j\,,\\\max\{c[i,j-1],c[i-1,j]\}&\text{if }i,j>0\text{ and }x_i\ne y_j\,.\end{cases}\tag{14.9}
$$

<a id="b21"></a>

In this recursive formulation, a condition in the problem restricts which subproblems to consider. When <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>j</em></sub>, you can and should consider the subproblem of finding an LCS of <em>X</em><sub><em>i</em>−1</sub> and <em>Y</em><sub><em>j</em>−1</sub>. Otherwise, you instead consider the two subproblems of finding an LCS of <em>X</em><sub><em>i</em></sub> and <em>Y</em><sub><em>j</em>−1</sub> and of <em>X</em><sub><em>i</em>−1</sub> and <em>Y</em><sub><em>j</em></sub>. In the previous dynamic-programming algorithms we have examined—for rod cutting and matrix-chain multiplication—we didn’t rule out any subproblems due to conditions in the problem. Finding an LCS is not the only dynamic-programming algorithm that rules out subproblems based on conditions in the problem. For example, the edit-distance problem (see [Problem 14-5](clrs-14-problems.md#b14)) has this characteristic.

<a id="b22"></a>

### Step 3: Computing the length of an LCS

<a id="b23"></a>

Based on equation (14.9), you could write an exponential-time recursive algorithm to compute the length of an LCS of two sequences. Since the LCS problem has only Θ(<em>mn</em>) distinct subproblems (computing <em>c</em>\[<em>i</em>, <em>j</em>\] for 0 ≤ <em>i</em> ≤ <em>m</em> and 0 ≤ <em>j</em> ≤ <em>n</em>), dynamic programming can compute the solutions bottom up.

<a id="b24"></a>

The procedure [LCS-LENGTH](clrs-14-4.md#b25) takes two sequences <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 and <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉 as inputs, along with their lengths. It stores the <em>c</em>\[<em>i</em>, <em>j</em>\] values in a table <em>c</em>\[0 : <em>m</em>, 0 : <em>n</em>\], and it computes the entries in <strong><em>row-major</em></strong> order. That is, the procedure fills in the first row of <em>c</em> from left to right, then the second row, and so on. The procedure also maintains the table <em>b</em>\[1 : <em>m</em>, 1 : <em>n</em>\] to help in constructing an optimal solution. Intuitively, <em>b</em>\[<em>i</em>, <em>j</em>\] points to the table entry corresponding to the optimal subproblem solution chosen when computing <em>c</em>\[<em>i</em>, <em>j</em>\]. The procedure returns the <em>b</em> and <em>c</em> tables, where <em>c</em>\[<em>m</em>, <em>n</em>\] contains the length of an LCS of <em>X</em> and <em>Y</em>. [Figure 14.8](clrs-14-4.md#b29) shows the tables produced by LCS-LENGTH on the sequences <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 and <em>Y</em> = 〈<em>B</em>, <em>D</em>, <em>C</em>, <em>A</em>, <em>B</em>, <em>A</em>〉. The running time of the procedure is Θ(<em>mn</em>), since each table entry takes Θ(1) time to compute.

<a id="b25"></a>

```
LCS-LENGTH(X, Y, m, n)
 1  let b[1 : m, 1 : n] and c[0 : m, 0 : n] be new tables
 2  for i = 1 to m
 3      c[i, 0] = 0
 4  for j = 0 to n
 5      c[0, j] = 0
 6  for i = 1 to m   // compute table entries in row-major order
 7      for j = 1 to n
 8          if x_{i} == y_{j}
 9              c[i, j] = c[i − 1, j − 1] + 1
10              b[i, j] = “↖”
11          elseif c[i − 1, j] ≥ c[i, j − 1]
12              c[i, j] = c[i − 1, j]
13              b[i, j] = “↑”
14          else c[i, j] = c[i, j − 1]
15              b[i, j] = “←”
16  return c and b
```

<a id="b26"></a>

```
PRINT-LCS(b, X, i, j)
1  if i == 0 or j == 0
2      return   // the LCS has length 0
3  if b[i, j] == “↖”
4      PRINT-LCS(b, X, i − 1, j − 1)
5      print x_{i}   // same as y_{j}
6  elseif b[i, j] == “↑”
7      PRINT-LCS(b, X, i − 1, j)
8  else PRINT-LCS(b, X, i, j − 1)
```

<a id="b27"></a>

### Step 4: Constructing an LCS

<a id="b28"></a>

With the <em>b</em> table returned by LCS-LENGTH, you can quickly construct an LCS of <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 and <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉. Begin at <em>b</em>\[<em>m</em>, <em>n</em>\] and trace through the table by following the arrows. Each “↖” encountered in an entry <em>b</em>\[<em>i</em>, <em>j</em>\] implies that <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>j</em></sub> is an element of the LCS that LCS-LENGTH found. This method gives you the elements of this LCS in reverse order. The recursive procedure PRINT-LCS prints out an LCS of <em>X</em> and <em>Y</em> in the proper, forward order.

<a id="b29"></a>

<table><thead><tr><td></td><th scope="col"><i>j</i></th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th></tr><tr><th scope="col"><i>i</i></th><td></td><th scope="col"><i>y</i><sub>j</sub></th><th scope="col"><span><i>B</i></span></th><th scope="col"><i>D</i></th><th scope="col"><span><i>C</i></span></th><th scope="col"><i>A</i></th><th scope="col"><span><i>B</i></span></th><th scope="col"><span><i>A</i></span></th></tr></thead><tbody><tr><th scope="row">0</th><th scope="row"><i>x</i><sub>i</sub></th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th scope="row">1</th><th scope="row"><i>A</i></th><td>0</td><td><span>↑</span>0</td><td><span>↑</span>0</td><td><span>↑</span>0</td><td><span>↖</span>1</td><td><span>←</span>1</td><td><span>↖</span>1</td></tr><tr><th scope="row">2</th><th scope="row"><span><i>B</i></span></th><td>0</td><td><span>↖</span>1</td><td><span>←</span>1</td><td><span>←</span>1</td><td><span>↑</span>1</td><td><span>↖</span>2</td><td><span>←</span>2</td></tr><tr><th scope="row">3</th><th scope="row"><span><i>C</i></span></th><td>0</td><td><span>↑</span>1</td><td><span>↑</span>1</td><td><span>↖</span>2</td><td><span>←</span>2</td><td><span>↑</span>2</td><td><span>↑</span>2</td></tr><tr><th scope="row">4</th><th scope="row"><span><i>B</i></span></th><td>0</td><td><span>↖</span>1</td><td><span>↑</span>1</td><td><span>↑</span>2</td><td><span>↑</span>2</td><td><span>↖</span>3</td><td><span>←</span>3</td></tr><tr><th scope="row">5</th><th scope="row"><i>D</i></th><td>0</td><td><span>↑</span>1</td><td><span>↖</span>2</td><td><span>↑</span>2</td><td><span>↑</span>2</td><td><span>↑</span>3</td><td><span>↑</span>3</td></tr><tr><th scope="row">6</th><th scope="row"><span><i>A</i></span></th><td>0</td><td><span>↑</span>1</td><td><span>↑</span>2</td><td><span>↑</span>2</td><td><span>↖</span>3</td><td><span>↑</span>3</td><td><span>↖</span>4</td></tr><tr><th scope="row">7</th><th scope="row"><i>B</i></th><td>0</td><td><span>↖</span>1</td><td><span>↑</span>2</td><td><span>↑</span>2</td><td><span>↑</span>3</td><td><span>↖</span>4</td><td><span>↑</span>4</td></tr></tbody></table>

<a id="b30"></a>

<strong>[Figure 14.8](clrs-14-4.md#b29)</strong> The <em>c</em> and <em>b</em> tables computed by LCS-LENGTH on the sequences <em>X</em> = 〈<em>A</em>, <em>B</em>, <em>C</em>, <em>B</em>, <em>D</em>, <em>A</em>, <em>B</em>〉 and <em>Y</em> = 〈<em>B</em>, <em>D</em>, <em>C</em>, <em>A</em>, <em>B</em>, <em>A</em>〉. The square in row <em>i</em> and column <em>j</em> contains the value of <em>c</em>\[<em>i</em>, <em>j</em>\] and the appropriate arrow for the value of <em>b</em>\[<em>i</em>, <em>j</em>\]. The entry 4 in <em>c</em>\[7, 6\]—the lower right-hand corner of the table—is the length of an LCS 〈<em>B</em>, <em>C</em>, <em>B</em>, <em>A</em>〉 of <em>X</em> and <em>Y</em>. For <em>i</em>, <em>j</em> &gt; 0, entry <em>c</em>\[<em>i</em>, <em>j</em>\] depends only on whether <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>j</em></sub> and the values in entries <em>c</em>\[<em>i</em> − 1, <em>j</em>\], <em>c</em>\[<em>i</em>, <em>j</em> − 1\], and <em>c</em>\[<em>i</em> − 1, <em>j</em> − 1\], which are computed before <em>c</em>\[<em>i</em>, <em>j</em>\]. To reconstruct the elements of an LCS, follow the <em>b</em>\[<em>i</em>, <em>j</em>\] arrows from the lower right-hand corner, as shown by the sequence shaded blue. Each “↖” on the shaded-blue sequence corresponds to an entry (highlighted) for which <em>x</em><sub><em>i</em></sub> = <em>y</em><sub><em>j</em></sub> is a member of an LCS.

<a id="b31"></a>

The initial call is PRINT-LCS(<em>b</em>, <em>X</em>, <em>m</em>, <em>n</em>). For the <em>b</em> table in [Figure 14.8](clrs-14-4.md#b29), this procedure prints <em>BCBA</em>. The procedure takes <em>O</em>(<em>m</em> + <em>n</em>) time, since it decrements at least one of <em>i</em> and <em>j</em> in each recursive call.

<a id="b32"></a>

### Improving the code

<a id="b33"></a>

Once you have developed an algorithm, you will often find that you can improve on the time or space it uses. Some changes can simplify the code and improve constant factors but otherwise yield no asymptotic improvement in performance. Others can yield substantial asymptotic savings in time and space.

<a id="b34"></a>

In the LCS algorithm, for example, you can eliminate the <em>b</em> table altogether. Each <em>c</em>\[<em>i</em>, <em>j</em>\] entry depends on only three other <em>c</em> table entries: <em>c</em>\[<em>i</em> − 1, <em>j</em> − 1\], <em>c</em>\[<em>i</em> − 1, <em>j</em>\], and <em>c</em>\[<em>i</em>, <em>j</em> − 1\]. Given the value of <em>c</em>\[<em>i</em>, <em>j</em>\], you can determine in <em>O</em>(1) time which of these three values was used to compute <em>c</em>\[<em>i</em>, <em>j</em>\], without inspecting table <em>b</em>. Thus, you can reconstruct an LCS in <em>O</em>(<em>m</em>+<em>n</em>) time using a procedure similar to PRINT-LCS. ([Exercise 14.4-2](clrs-14-4.md#b38) asks you to give the pseudocode.) Although this method saves Θ(<em>mn</em>) space, the auxiliary space requirement for computing an LCS does not asymptotically decrease, since the <em>c</em> table takes Θ(<em>mn</em>) space anyway.

<a id="b35"></a>

You can, however, reduce the asymptotic space requirements for LCS-LENGTH, since it needs only two rows of table <em>c</em> at a time: the row being computed and the previous row. (In fact, as [Exercise 14.4-4](clrs-14-4.md#b40) asks you to show, you can use only slightly more than the space for one row of <em>c</em> to compute the length of an LCS.) This improvement works if you need only the length of an LCS. If you need to reconstruct the elements of an LCS, the smaller table does not keep enough information to retrace the algorithm’s steps in <em>O</em>(<em>m</em> + <em>n</em>) time.

<a id="b36"></a>

### Exercises

<a id="b37"></a>

<strong>14.4-1</strong> Determine an LCS of 〈1, 0, 0, 1, 0, 1, 0, 1〉 and 〈0, 1, 0, 1, 1, 0, 1, 1, 0〉.

[Solution](clrs-sup-3-s-14-4-1.md#b0) · [Manual](clrs-sup-2-s-14-4-1.md#b0)

<a id="b38"></a>

<strong>14.4-2</strong> Give pseudocode to reconstruct an LCS from the completed <em>c</em> table and the original sequences <em>X</em> = 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>m</em></sub>〉 and <em>Y</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, …, <em>y</em><sub><em>n</em></sub>〉 in <em>O</em>(<em>m</em> + <em>n</em>) time, without using the <em>b</em> table.

[Solution](clrs-sup-3-s-14-4-2.md#b0) · [Manual](clrs-sup-2-s-14-4-2.md#b0)

<a id="b39"></a>

<strong>14.4-3</strong> Give a memoized version of LCS-LENGTH that runs in <em>O</em>(<em>mn</em>) time.

[Solution](clrs-sup-3-s-14-4-3.md#b0) · [Manual](clrs-sup-2-s-14-4-3.md#b0)

<a id="b40"></a>

<strong>14.4-4</strong> Show how to compute the length of an LCS using only 2 · min {<em>m</em>, <em>n</em>} entries in the <em>c</em> table plus <em>O</em>(1) additional space. Then show how to do the same thing, but using min {<em>m</em>, <em>n</em>} entries plus <em>O</em>(1) additional space.

[Solution](clrs-sup-3-s-14-4-4.md#b0) · [Manual](clrs-sup-2-s-14-4-4.md#b0)

<a id="b41"></a>

<strong>14.4-5</strong> Give an <em>O</em>(<em>n</em><sup>2</sup>)-time algorithm to find the longest monotonically increasing subsequence of a sequence of <em>n</em> numbers.

[Solution](clrs-sup-3-s-14-4-5.md#b0) · [Manual](clrs-sup-2-s-14-4-5.md#b0)

<a id="b42"></a>

<strong>★ 14.4-6</strong> Give an <em>O</em>(<em>n</em> lg <em>n</em>)-time algorithm to find the longest monotonically increasing subsequence of a sequence of <em>n</em> numbers. (<em>Hint:</em> The last element of a candidate subsequence of length <em>i</em> is at least as large as the last element of a candidate subsequence of length <em>i</em> −1. Maintain candidate subsequences by linking them through the input sequence.)
