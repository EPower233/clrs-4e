# 14.5 Optimal binary search trees

Source pages 529–539 · [中文](../zh/clrs-14-5.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-14-5.md#b0) · [Manual](clrs-sup-2-l-14-5.md#b0)

参校 · 中文第 3 版 · 15.5 最优二叉搜索树 · 第 240 页

<a id="b0"></a>

Suppose that you are designing a program to translate text from English to Latvian. For each occurrence of each English word in the text, you need to look up its Latvian equivalent. You can perform these lookup operations by building a binary search tree with <em>n</em> English words as keys and their Latvian equivalents as satellite data. Because you will search the tree for each individual word in the text, you want the total time spent searching to be as low as possible. You can ensure an <em>O</em>(lg <em>n</em>) search time per occurrence by using a red-black tree or any other balanced binary search tree. Words appear with different frequencies, however, and a frequently used word such as <em>the</em> can end up appearing far from the root while a rarely used word such as <em>naumachia</em> appears near the root. Such an organization would slow down the translation, since the number of nodes visited when searching for a key in a binary search tree equals 1 plus the depth of the node containing the key. You want words that occur frequently in the text to be placed nearer the root.[<sup>8</sup>](clrs-14-notes.md#b13) Moreover, some words in the text might have no Latvian translation,[<sup>9</sup>](clrs-14-notes.md#b14) and such words would not appear in the binary search tree at all. How can you organize a binary search tree so as to minimize the number of nodes visited in all searches, given that you know how often each word occurs?

<a id="b1"></a>

What you need is an <strong><em>optimal binary search tree</em></strong>. Formally, given a sequence <em>K</em> = 〈<em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, …, <em>k</em><sub><em>n</em></sub>〉 of <em>n</em> distinct keys such that <em>k</em><sub>1</sub> &lt; <em>k</em><sub>2</sub> &lt; … &lt; <em>k</em><sub><em>n</em></sub>, build a binary search tree containing them. For each key <em>k</em><sub><em>i</em></sub>, you are given the probability <em>p</em><sub><em>i</em></sub> that any given search is for key <em>k</em><sub><em>i</em></sub>. Since some searches may be for values not in <em>K</em>, you also have <em>n</em> + 1 “dummy” keys <em>d</em><sub>0</sub>, <em>d</em><sub>1</sub>, <em>d</em><sub>2</sub>, …, <em>d</em><sub><em>n</em></sub> representing those values. In particular, <em>d</em><sub>0</sub> represents all values less than <em>k</em><sub>1</sub>, <em>d</em><sub><em>n</em></sub> represents all values greater than <em>k</em><sub><em>n</em></sub>, and for <em>i</em> = 1, 2, …, <em>n</em> − 1, the dummy key <em>d</em><sub><em>i</em></sub> represents all values between <em>k</em><sub><em>i</em></sub> and <em>k</em><sub><em>i</em>+1</sub>. For each dummy key <em>d</em><sub><em>i</em></sub>, you have the probability <em>q</em><sub><em>i</em></sub> that a search corresponds to <em>d</em><sub><em>i</em></sub>. [Figure 14.9](clrs-14-5.md#b3) shows two binary search trees for a set of <em>n</em> = 5 keys. Each key <em>k</em><sub><em>i</em></sub> is an internal node, and each dummy key <em>d</em><sub><em>i</em></sub> is a leaf. Since every search is either successful (finding some key <em>k</em><sub><em>i</em></sub>) or unsuccessful (finding some dummy key <em>d</em><sub><em>i</em></sub>), we have

<a id="b2"></a>

$$
\sum_{i=1}^n p_i+\sum_{i=0}^n q_i=1\,.\tag{14.10}
$$

<a id="b3"></a>

(a)<br>![Figure 14.9 · Binary search tree (a)](../../assets/art4/bst-a-en.svg)

| node | depth | probability | contribution |
| --- | --- | --- | --- |
| k<sub>1</sub> | 1 | 0.15 | 0.30 |
| k<sub>2</sub> | 0 | 0.10 | 0.10 |
| k<sub>3</sub> | 2 | 0.05 | 0.15 |
| k<sub>4</sub> | 1 | 0.10 | 0.20 |
| k<sub>5</sub> | 2 | 0.20 | 0.60 |
| d<sub>0</sub> | 2 | 0.05 | 0.15 |
| d<sub>1</sub> | 2 | 0.10 | 0.30 |
| d<sub>2</sub> | 3 | 0.05 | 0.20 |
| d<sub>3</sub> | 3 | 0.05 | 0.20 |
| d<sub>4</sub> | 3 | 0.05 | 0.20 |
| d<sub>5</sub> | 3 | 0.10 | 0.40 |
| Total |   |   | 2.80 |



(b)<br>![Figure 14.9 · Binary search tree (b)](../../assets/art4/bst-b-en.svg)

| node | depth | probability | contribution |
| --- | --- | --- | --- |
| k<sub>1</sub> | 1 | 0.15 | 0.30 |
| k<sub>2</sub> | 0 | 0.10 | 0.10 |
| k<sub>3</sub> | 3 | 0.05 | 0.20 |
| k<sub>4</sub> | 2 | 0.10 | 0.30 |
| k<sub>5</sub> | 1 | 0.20 | 0.40 |
| d<sub>0</sub> | 2 | 0.05 | 0.15 |
| d<sub>1</sub> | 2 | 0.10 | 0.30 |
| d<sub>2</sub> | 4 | 0.05 | 0.25 |
| d<sub>3</sub> | 4 | 0.05 | 0.25 |
| d<sub>4</sub> | 3 | 0.05 | 0.20 |
| d<sub>5</sub> | 2 | 0.10 | 0.30 |
| Total |   |   | 2.75 |

<a id="b4"></a>

<strong>[Figure 14.9](clrs-14-5.md#b3)</strong> Two binary search trees for a set of <em>n</em> = 5 keys with the following probabilities:

<a id="b5"></a>

| <em>i</em> | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| <em>p</em><sub><em>i</em></sub> |   | 0.15 | 0.10 | 0.05 | 0.10 | 0.20 |
| <em>q</em><sub><em>i</em></sub> | 0.05 | 0.10 | 0.05 | 0.05 | 0.05 | 0.10 |

<a id="b6"></a>

<strong>(a)</strong> A binary search tree with expected search cost 2.80. <strong>(b)</strong> A binary search tree with expected search cost 2.75. This tree is optimal.

<a id="b7"></a>

Knowing the probabilities of searches for each key and each dummy key allows us to determine the expected cost of a search in a given binary search tree <em>T</em>. Let us assume that the actual cost of a search equals the number of nodes examined, which is the depth of the node found by the search in <em>T</em>, plus 1. Then the expected cost of a search in <em>T</em> is

<a id="b8"></a>

$$
\begin{aligned}\mathrm E[\text{search cost in }T]&=\sum_{i=1}^n(\mathrm{depth}_T(k_i)+1)\cdot p_i+\sum_{i=0}^n(\mathrm{depth}_T(d_i)+1)\cdot q_i\\&=1+\sum_{i=1}^n\mathrm{depth}_T(k_i)\cdot p_i+\sum_{i=0}^n\mathrm{depth}_T(d_i)\cdot q_i\,,\end{aligned}\tag{14.11}
$$

<a id="b9"></a>

where depth<sub><em>T</em></sub> denotes a node’s depth in the tree <em>T</em>. The last equation follows from equation (14.10). [Figure 14.9](clrs-14-5.md#b3) shows how to calculate the expected search cost node by node.

<a id="b10"></a>

For a given set of probabilities, your goal is to construct a binary search tree whose expected search cost is smallest. We call such a tree an <strong><em>optimal binary search tree</em></strong>. [Figure 14.9](clrs-14-5.md#b3)(a) shows one binary search tree, with expected cost 2.80, for the probabilities given in the figure caption. Part (b) of the figure displays an optimal binary search tree, with expected cost 2.75. This example demonstrates that an optimal binary search tree is not necessarily a tree whose overall height is smallest. Nor does an optimal binary search tree always have the key with the greatest probability at the root. Here, key <em>k</em><sub>5</sub> has the greatest search probability of any key, yet the root of the optimal binary search tree shown is <em>k</em><sub>2</sub>. (The lowest expected cost of any binary search tree with <em>k</em><sub>5</sub> at the root is 2.85.)

<a id="b11"></a>

As with matrix-chain multiplication, exhaustive checking of all possibilities fails to yield an efficient algorithm. You can label the nodes of any <em>n</em>-node binary tree with the keys <em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, …, <em>k</em><sub><em>n</em></sub> to construct a binary search tree, and then add in the dummy keys as leaves. In [Problem 12-4](clrs-12-problems.md#b30) on page 329, we saw that the number of binary trees with <em>n</em> nodes is Ω(4<sup><em>n</em></sup>/<em>n</em><sup>3/2</sup>). Thus you would need to examine an exponential number of binary search trees to perform an exhaustive search. We’ll see how to solve this problem more efficiently with dynamic programming.

<a id="b12"></a>

### Step 1: The structure of an optimal binary search tree

<a id="b13"></a>

To characterize the optimal substructure of optimal binary search trees, we start with an observation about subtrees. Consider any subtree of a binary search tree. It must contain keys in a contiguous range <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>, for some 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>. In addition, a subtree that contains keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub> must also have as its leaves the dummy keys <em>d</em><sub><em>i</em>−1</sub>, …, <em>d</em><sub><em>j</em></sub>.

<a id="b14"></a>

Now we can state the optimal substructure: if an optimal binary search tree <em>T</em> has a subtree <em>T</em>′ containing keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>, then this subtree <em>T</em>′ must be optimal as well for the subproblem with keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub> and dummy keys <em>d</em><sub><em>i</em>−1</sub>, …, <em>d</em><sub><em>j</em></sub>. The usual cut-and-paste argument applies. If there were a subtree <em>T</em>″ whose expected cost is lower than that of <em>T</em>′, then cutting <em>T</em>′ out of <em>T</em> and pasting in <em>T</em>″ would result in a binary search tree of lower expected cost than <em>T</em>, thus contradicting the optimality of <em>T</em>.

<a id="b15"></a>

With the optimal substructure in hand, here is how to construct an optimal solution to the problem from optimal solutions to subproblems. Given keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>, one of these keys, say <em>k</em><sub><em>r</em></sub> (<em>i</em> ≤ <em>r</em> ≤ <em>j</em>), is the root of an optimal subtree containing these keys. The left subtree of the root <em>k</em><sub><em>r</em></sub> contains the keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>r</em>−1</sub> (and dummy keys <em>d</em><sub><em>i</em>−1</sub>, …, <em>d</em><sub><em>r</em>−1</sub>), and the right subtree contains the keys <em>k</em><sub><em>r</em>+1</sub>, …, <em>k</em><sub><em>j</em></sub> (and dummy keys <em>d</em><sub><em>r</em></sub>, …, <em>d</em><sub><em>j</em></sub>). As long as you examine all candidate roots <em>k</em><sub><em>r</em></sub>, where <em>i</em> ≤ <em>r</em> ≤ <em>j</em>, and you determine all optimal binary search trees containing <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>r</em>−1</sub> and those containing <em>k</em><sub><em>r</em>+1</sub>, …, <em>k</em><sub><em>j</em></sub>, you are guaranteed to find an optimal binary search tree.

<a id="b16"></a>

There is one technical detail worth understanding about “empty” subtrees. Suppose that in a subtree with keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>, you select <em>k</em><sub><em>i</em></sub> as the root. By the above argument, <em>k</em><sub><em>i</em></sub>’s left subtree contains the keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>i</em>−1</sub>: no keys at all. Bear in mind, however, that subtrees also contain dummy keys. We adopt the convention that a subtree containing keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>i</em>−1</sub> has no actual keys but does contain the single dummy key <em>d</em><sub><em>i</em>−1</sub>. Symmetrically, if you select <em>k</em><sub><em>j</em></sub> as the root, then <em>k</em><sub><em>j</em></sub>’s right subtree contains the keys <em>k</em><sub><em>j</em>+1</sub>, …, <em>k</em><sub><em>j</em></sub>. This right subtree contains no actual keys, but it does contain the dummy key <em>d</em><sub><em>j</em></sub>.

<a id="b17"></a>

### Step 2: A recursive solution

<a id="b18"></a>

To define the value of an optimal solution recursively, the subproblem domain is finding an optimal binary search tree containing the keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>, where <em>i</em> ≥ 1, <em>j</em> ≤ <em>n</em>, and <em>j</em> ≥ <em>i</em> − 1. (When <em>j</em> = <em>i</em> − 1, there is just the dummy key <em>d</em><sub><em>i</em>−1</sub>, but no actual keys.) Let <em>e</em>\[<em>i</em>, <em>j</em>\] denote the expected cost of searching an optimal binary search tree containing the keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>. Your goal is to compute <em>e</em>\[1, <em>n</em>\], the expected cost of searching an optimal binary search tree for all the actual and dummy keys.

<a id="b19"></a>

The easy case occurs when <em>j</em> = <em>i</em> − 1. Then the subproblem consists of just the dummy key <em>d</em><sub><em>i</em>−1</sub>. The expected search cost is <em>e</em>\[<em>i</em>, <em>i</em> − 1\] = <em>q</em><sub><em>i</em>−1</sub>.

<a id="b20"></a>

When <em>j</em> ≥ <em>i</em>, you need to select a root <em>k</em><sub><em>r</em></sub> from among <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub> and then make an optimal binary search tree with keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>r</em>−1</sub> as its left subtree and an optimal binary search tree with keys <em>k</em><sub><em>r</em>+1</sub>, …, <em>k</em><sub><em>j</em></sub> as its right subtree. What happens to the expected search cost of a subtree when it becomes a subtree of a node? The depth of each node in the subtree increases by 1. By equation (14.11), the expected search cost of this subtree increases by the sum of all the probabilities in the subtree. For a subtree with keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>, denote this sum of probabilities as

<a id="b21"></a>

$$
w(i,j)=\sum_{l=i}^{j}p_l+\sum_{l=i-1}^j q_l\,.\tag{14.12}
$$

<a id="b22"></a>

Thus, if <em>k</em><sub><em>r</em></sub> is the root of an optimal subtree containing keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>, we have

<a id="b23"></a>

$$
e[i,\allowbreak  j] = p_{r} + (e[i,\allowbreak  r - 1] + w(i,\allowbreak  r - 1)) + (e[r + 1,\allowbreak  j] + w(r + 1,\allowbreak  j)).
$$

<a id="b24"></a>

Noting that

<a id="b25"></a>

$$
w(i,\allowbreak  j) = w(i,\allowbreak  r - 1) + p_{r} + w(r + 1,\allowbreak  j),\allowbreak
$$

<a id="b26"></a>

we rewrite <em>e</em>\[<em>i</em>, <em>j</em>\] as

<a id="b27"></a>

$$
e[i,\allowbreak  j] = e[i,\allowbreak  r - 1] + e[r + 1,\allowbreak  j] + w(i,\allowbreak  j).\tag{14.13}
$$

<a id="b28"></a>

The recursive equation (14.13) assumes that you know which node <em>k</em><sub><em>r</em></sub> to use as the root. Of course, you choose the root that gives the lowest expected search cost, giving the final recursive formulation:

<a id="b29"></a>

$$
e[i,j]=\begin{cases}q_{i-1}&\text{if }j=i-1\,,\\\min\{e[i,r-1]+e[r+1,j]+w(i,j):i\le r\le j\}&\text{if }i\le j\,.\end{cases}\tag{14.14}
$$

<a id="b30"></a>

The <em>e</em>\[<em>i</em>, <em>j</em>\] values give the expected search costs in optimal binary search trees. To help keep track of the structure of optimal binary search trees, define <em>root</em>\[<em>i</em>, <em>j</em>\], for 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>, to be the index <em>r</em> for which <em>k</em><sub><em>r</em></sub> is the root of an optimal binary search tree containing keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>. Although we’ll see how to compute the values of <em>root</em>\[<em>i</em>, <em>j</em>\], the construction of an optimal binary search tree from these values is left as [Exercise 14.5-1](clrs-14-5.md#b43).

<a id="b31"></a>

### Step 3: Computing the expected search cost of an optimal binary search tree

<a id="b32"></a>

At this point, you may have noticed some similarities between our characterizations of optimal binary search trees and matrix-chain multiplication. For both problem domains, the subproblems consist of contiguous index subranges. A direct, recursive implementation of equation (14.14) would be just as inefficient as a direct, recursive matrix-chain multiplication algorithm. Instead, you can store the <em>e</em>\[<em>i</em>, <em>j</em>\] values in a table <em>e</em>\[1 : <em>n</em> + 1, 0 : <em>n</em>\]. The first index needs to run to <em>n</em> + 1 rather than <em>n</em> because in order to have a subtree containing only the dummy key <em>d</em><sub><em>n</em></sub>, you need to compute and store <em>e</em>\[<em>n</em> + 1, <em>n</em>\]. The second index needs to start from 0 because in order to have a subtree containing only the dummy key <em>d</em><sub>0</sub>, you need to compute and store <em>e</em>\[1, 0\]. Only the entries <em>e</em>\[<em>i</em>, <em>j</em>\] for which <em>j</em> ≥ <em>i</em> − 1 are filled in. The table <em>root</em>\[<em>i</em>, <em>j</em>\] records the root of the subtree containing keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub> and uses only the entries for which 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>.

<a id="b33"></a>

One other table makes the dynamic-programming algorithm a little faster. Instead of computing the value of <em>w</em>(<em>i</em>, <em>j</em>) from scratch every time you compute <em>e</em>\[<em>i</em>, <em>j</em>\], which would take Θ(<em>j</em> − <em>i</em>) additions, store these values in a table <em>w</em>\[1 : <em>n</em> + 1, 0 : <em>n</em>\]. For the base case, compute <em>w</em>\[<em>i</em>, <em>i</em> − 1\] = <em>q</em><sub><em>i</em>−1</sub> for 1 ≤ <em>i</em> ≤ <em>n</em> + 1. For <em>j</em> ≥ <em>i</em>, compute

<a id="b34"></a>

$$
w[i,\allowbreak  j] = w[i,\allowbreak  j - 1] + p_{j} + q_{j}.\tag{14.15}
$$

<a id="b35"></a>

Thus, you can compute the Θ(<em>n</em><sup>2</sup>) values of <em>w</em>\[<em>i</em>, <em>j</em>\] in Θ(1) time each.

<a id="b36"></a>

The [OPTIMAL-BST](clrs-14-5.md#b37) procedure takes as inputs the probabilities <em>p</em><sub>1</sub>, …, <em>p</em><sub><em>n</em></sub> and <em>q</em><sub>0</sub>, …, <em>q</em><sub><em>n</em></sub> and the size <em>n</em>, and it returns the tables <em>e</em> and <em>root</em>. From the description above and the similarity to the MATRIX-CHAIN-ORDER procedure in [Section 14.2](clrs-14-2.md), you should find the operation of this procedure to be fairly straightforward. The <strong>for</strong> loop of lines 2–4 initializes the values of <em>e</em>\[<em>i</em>, <em>i</em> − 1\]and <em>w</em>\[<em>i</em>, <em>i</em> − 1\]. Then the <strong>for</strong> loop of lines 5–14 uses the recurrences (14.14) and (14.15) to compute <em>e</em>\[<em>i</em>, <em>j</em>\] and <em>w</em>\[<em>i</em>, <em>j</em>\] for all 1 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em>. In the first iteration, when <em>l</em> = 1, the loop computes <em>e</em>\[<em>i</em>, <em>i</em>\] and <em>w</em>\[<em>i</em>, <em>i</em>\] for <em>i</em> = 1, 2, …, <em>n</em>. The second iteration, with <em>l</em> = 2, computes <em>e</em>\[<em>i</em>, <em>i</em> + 1\] and <em>w</em>\[<em>i</em>, <em>i</em> + 1\] for <em>i</em> = 1, 2, …, <em>n</em> − 1, and so on. The innermost <strong>for</strong> loop, in lines 10–14, tries each candidate index <em>r</em> to determine which key <em>k</em><sub><em>r</em></sub> to use as the root of an optimal binary search tree containing keys <em>k</em><sub><em>i</em></sub>, …, <em>k</em><sub><em>j</em></sub>. This <strong>for</strong> loop saves the current value of the index <em>r</em> in <em>root</em>\[<em>i</em>, <em>j</em>\] whenever it finds a better key to use as the root.

<a id="b37"></a>

```
OPTIMAL-BST(p, q, n)
 1  let e[1 : n + 1, 0 : n], w[1 : n + 1, 0 : n], and root[1 : n, 1 : n] be new tables
 2  for i = 1 to n + 1   // base cases
 3      e[i, i − 1] = q_{i−1}   // equation (14.14)
 4      w[i, i − 1] = q_{i−1}
 5  for l = 1 to n
 6      for i = 1 to n − l + 1
 7          j = i + l − 1
 8          e[i, j] = ∞
 9          w[i, j] = w[i, j − 1] + p_{j} + q_{j}   // equation (14.15)
10          for r = i to j   // try all possible roots r
11              t = e[i, r − 1] + e[r + 1, j] + w[i, j]   // equation (14.14)
12              if t < e[i, j]   // new minimum?
13                  e[i, j] = t
14                  root[i, j] = r
15  return e and root
```

<a id="b38"></a>

[Figure 14.10](clrs-14-5.md#b40) shows the tables <em>e</em>\[<em>i</em>, <em>j</em>\], <em>w</em>\[<em>i</em>, <em>j</em>\], and <em>root</em>\[<em>i</em>, <em>j</em>\] computed by the procedure OPTIMAL-BST on the key distribution shown in [Figure 14.9](clrs-14-5.md#b3). As in the matrix-chain multiplication example of [Figure 14.5](clrs-14-2.md#b42), the tables are rotated to make the diagonals run horizontally. OPTIMAL-BST computes the rows from bottom to top and from left to right within each row.

<a id="b39"></a>

The OPTIMAL-BST procedure takes Θ(<em>n</em><sup>3</sup>) time, just like MATRIX-CHAIN-ORDER. Its running time is <em>O</em>(<em>n</em><sup>3</sup>), since its <strong>for</strong> loops are nested three deep and each loop index takes on at most <em>n</em> values. The loop indices in OPTIMAL-BST do not have exactly the same bounds as those in MATRIX-CHAIN-ORDER, but they are within at most 1 in all directions. Thus, like MATRIX-CHAIN-ORDER, the OPTIMAL-BST procedure takes Ω(<em>n</em><sup>3</sup>) time.

<a id="b40"></a>

<table style="--n:14;--unit:3.1em"><thead><tr><th scope="colgroup" colspan="6" style="--x:7;--y:1"><i>e</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:13;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:7">0</th><th scope="col" style="--x:2;--y:6">1</th><th scope="col" style="--x:3;--y:5">2</th><th scope="col" style="--x:4;--y:4">3</th><th scope="col" style="--x:5;--y:3">4</th><th scope="col" style="--x:6;--y:2">5</th></tr></thead><tbody><tr><th scope="row" style="--x:8;--y:2">1</th><td style="--x:2;--y:8">0.05</td><td style="--x:3;--y:7">0.45</td><td style="--x:4;--y:6">0.90</td><td style="--x:5;--y:5">1.25</td><td style="--x:6;--y:4">1.75</td><td style="--x:7;--y:3">2.75</td></tr><tr><th scope="row" style="--x:9;--y:3">2</th><td style="--x:4;--y:8">0.10</td><td style="--x:5;--y:7">0.40</td><td style="--x:6;--y:6">0.70</td><td style="--x:7;--y:5">1.20</td><td style="--x:8;--y:4">2.00</td></tr><tr><th scope="row" style="--x:10;--y:4">3</th><td style="--x:6;--y:8">0.05</td><td style="--x:7;--y:7">0.25</td><td style="--x:8;--y:6">0.60</td><td style="--x:9;--y:5">1.30</td></tr><tr><th scope="row" style="--x:11;--y:5">4</th><td style="--x:8;--y:8">0.05</td><td style="--x:9;--y:7">0.30</td><td style="--x:10;--y:6">0.90</td></tr><tr><th scope="row" style="--x:12;--y:6">5</th><td style="--x:10;--y:8">0.05</td><td style="--x:11;--y:7">0.50</td></tr><tr><th scope="row" style="--x:13;--y:7">6</th><td style="--x:12;--y:8">0.10</td></tr></tbody></table>



<table style="--n:14;--unit:3.1em"><thead><tr><th scope="colgroup" colspan="6" style="--x:7;--y:1"><i>w</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:13;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:7">0</th><th scope="col" style="--x:2;--y:6">1</th><th scope="col" style="--x:3;--y:5">2</th><th scope="col" style="--x:4;--y:4">3</th><th scope="col" style="--x:5;--y:3">4</th><th scope="col" style="--x:6;--y:2">5</th></tr></thead><tbody><tr><th scope="row" style="--x:8;--y:2">1</th><td style="--x:2;--y:8">0.05</td><td style="--x:3;--y:7">0.30</td><td style="--x:4;--y:6">0.45</td><td style="--x:5;--y:5">0.55</td><td style="--x:6;--y:4">0.70</td><td style="--x:7;--y:3">1.00</td></tr><tr><th scope="row" style="--x:9;--y:3">2</th><td style="--x:4;--y:8">0.10</td><td style="--x:5;--y:7">0.25</td><td style="--x:6;--y:6">0.35</td><td style="--x:7;--y:5">0.50</td><td style="--x:8;--y:4">0.80</td></tr><tr><th scope="row" style="--x:10;--y:4">3</th><td style="--x:6;--y:8">0.05</td><td style="--x:7;--y:7">0.15</td><td style="--x:8;--y:6">0.30</td><td style="--x:9;--y:5">0.60</td></tr><tr><th scope="row" style="--x:11;--y:5">4</th><td style="--x:8;--y:8">0.05</td><td style="--x:9;--y:7">0.20</td><td style="--x:10;--y:6">0.50</td></tr><tr><th scope="row" style="--x:12;--y:6">5</th><td style="--x:10;--y:8">0.05</td><td style="--x:11;--y:7">0.35</td></tr><tr><th scope="row" style="--x:13;--y:7">6</th><td style="--x:12;--y:8">0.10</td></tr></tbody></table>



<table style="--n:12;--unit:2.7em"><thead><tr><th scope="colgroup" colspan="5" style="--x:6;--y:1"><i>root</i></th><th scope="colgroup" style="--x:1;--y:4">j</th><th scope="colgroup" style="--x:11;--y:4">i</th></tr><tr><th scope="col" style="--x:1;--y:6">1</th><th scope="col" style="--x:2;--y:5">2</th><th scope="col" style="--x:3;--y:4">3</th><th scope="col" style="--x:4;--y:3">4</th><th scope="col" style="--x:5;--y:2">5</th></tr></thead><tbody><tr><th scope="row" style="--x:7;--y:2">1</th><td style="--x:2;--y:7">1</td><td style="--x:3;--y:6">1</td><td style="--x:4;--y:5">2</td><td style="--x:5;--y:4">2</td><td style="--x:6;--y:3">2</td></tr><tr><th scope="row" style="--x:8;--y:3">2</th><td style="--x:4;--y:7">2</td><td style="--x:5;--y:6">2</td><td style="--x:6;--y:5">2</td><td style="--x:7;--y:4">4</td></tr><tr><th scope="row" style="--x:9;--y:4">3</th><td style="--x:6;--y:7">3</td><td style="--x:7;--y:6">4</td><td style="--x:8;--y:5">5</td></tr><tr><th scope="row" style="--x:10;--y:5">4</th><td style="--x:8;--y:7">4</td><td style="--x:9;--y:6">5</td></tr><tr><th scope="row" style="--x:11;--y:6">5</th><td style="--x:10;--y:7">5</td></tr></tbody></table>

<a id="b41"></a>

<strong>[Figure 14.10](clrs-14-5.md#b40)</strong> The tables <em>e</em>\[<em>i</em>, <em>j</em>\], <em>w</em>\[<em>i</em>, <em>j</em>\], and <em>root</em>\[<em>i</em>, <em>j</em>\] computed by OPTIMAL-BST on the key distribution shown in [Figure 14.9](clrs-14-5.md#b3). The tables are rotated so that the diagonals run horizontally.

<a id="b42"></a>

### Exercises

<a id="b43"></a>

<strong>14.5-1</strong> Write pseudocode for the procedure CONSTRUCT-OPTIMAL-BST(<em>root, n</em>) which, given the table <em>root</em>\[1 : <em>n</em>, 1 : <em>n</em>\], outputs the structure of an optimal binary search tree. For the example in [Figure 14.10](clrs-14-5.md#b40), your procedure should print out the structure

[Solution](clrs-sup-3-s-14-5-1.md#b0) · [Manual](clrs-sup-2-s-14-5-1.md#b0)

<a id="b44"></a>

> <em>k</em><sub>2</sub> is the root<br> <em>k</em><sub>1</sub> is the left child of <em>k</em><sub>2</sub><br> <em>d</em><sub>0</sub> is the left child of <em>k</em><sub>1</sub><br> <em>d</em><sub>1</sub> is the right child of <em>k</em><sub>1</sub><br> <em>k</em><sub>5</sub> is the right child of <em>k</em><sub>2</sub><br> <em>k</em><sub>4</sub> is the left child of <em>k</em><sub>5</sub><br> <em>k</em><sub>3</sub> is the left child of <em>k</em><sub>4</sub><br> <em>d</em><sub>2</sub> is the left child of <em>k</em><sub>3</sub><br> <em>d</em><sub>3</sub> is the right child of <em>k</em><sub>3</sub><br> <em>d</em><sub>4</sub> is the right child of <em>k</em><sub>4</sub><br> <em>d</em><sub>5</sub> is the right child of <em>k</em><sub>5</sub>

<a id="b45"></a>

corresponding to the optimal binary search tree shown in [Figure 14.9](clrs-14-5.md#b3)(b).

<a id="b46"></a>

<strong>14.5-2</strong> Determine the cost and structure of an optimal binary search tree for a set of <em>n</em> = 7 keys with the following probabilities:

[Solution](clrs-sup-3-s-14-5-2.md#b0) · [Manual](clrs-sup-2-s-14-5-2.md#b0)

<a id="b47"></a>

| <em>i</em> | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>p</em><sub><em>i</em></sub> |   | 0.04 | 0.06 | 0.08 | 0.02 | 0.10 | 0.12 | 0.14 |
| <em>q</em><sub><em>i</em></sub> | 0.06 | 0.06 | 0.06 | 0.06 | 0.05 | 0.05 | 0.05 | 0.05 |

<a id="b48"></a>

<strong>14.5-3</strong> Suppose that instead of maintaining the table <em>w</em>\[<em>i</em>, <em>j</em>\], you computed the value of <em>w</em>(<em>i</em>, <em>j</em>) directly from equation (14.12) in line 9 of OPTIMAL-BST and used this computed value in line 11. How would this change affect the asymptotic running time of OPTIMAL-BST?

[Solution](clrs-sup-3-s-14-5-3.md#b0) · [Manual](clrs-sup-2-s-14-5-3.md#b0)

<a id="b49"></a>

<strong>★ 14.5-4</strong> Knuth [\[264\]](clrs-bibliography-251.md#b13) has shown that there are always roots of optimal subtrees such that <em>root</em>\[<em>i</em>, <em>j</em> − 1\] ≤ <em>root</em>\[<em>i</em>, <em>j</em>\] ≤ <em>root</em>\[<em>i</em> + 1, <em>j</em>\] for all 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>n</em>. Use this fact to modify the OPTIMAL-BST procedure to run in Θ(<em>n</em><sup>2</sup>) time.
