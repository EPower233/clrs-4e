# C.1 Counting

Source pages 1514–1522 · [中文](../zh/clrs-c-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · C.1 计数 · 第 707 页

<a id="b0"></a>

Counting theory tries to answer the question “How many?” without actually enumerating all the choices. For example, you might ask, “How many different <em>n</em>-bit numbers are there?” or “How many orderings of <em>n</em> distinct elements are there?” This section reviews the elements of counting theory. Since some of the material assumes a basic understanding of sets, you might wish to start by reviewing the material in [Section B.1](clrs-b-1.md).

<a id="b1"></a>

### Rules of sum and product

<a id="b2"></a>

We can sometimes express a set of items that we wish to count as a union of disjoint sets or as a Cartesian product of sets.

<a id="b3"></a>

The <strong><em>rule of sum</em></strong> says that the number of ways to choose one element from one of two <em>disjoint</em> sets is the sum of the cardinalities of the sets. That is, if <em>A</em> and <em>B</em> are two finite sets with no members in common, then |<em>A</em> ∪ <em>B</em>| = |<em>A</em>| + |<em>B</em>|, which follows from equation (B.3) on page 1156. For example, if each position on a car’s license plate is a letter or a digit, then the number of possibilities for each position is 26 + 10 = 36, since there are 26 choices if it is a letter and 10 choices if it is a digit.

<a id="b4"></a>

The <strong><em>rule of product</em></strong> says that the number of ways to choose an ordered pair is the number of ways to choose the first element times the number of ways to choose the second element. That is, if <em>A</em> and <em>B</em> are two finite sets, then |<em>A</em> × <em>B</em>| = |<em>A</em>|·|<em>B</em>|, which is simply equation (B.4) on page 1157. For example, if an ice-cream parlor offers 28 flavors of ice cream and four toppings, the number of possible sundaes with one scoop of ice cream and one topping is 28 · 4 = 112.

<a id="b5"></a>

### Strings

<a id="b6"></a>

A <strong><em>string</em></strong> over a finite set <em>S</em> is a sequence of elements of <em>S</em>. For example, there are eight binary strings of length 3:

<a id="b7"></a>

000, 001, 010, 011, 100, 101, 110, 111.

<a id="b8"></a>

(Here we use the shorthand of omitting the angle brackets when denoting a sequence.) We sometimes call a string of length <em>k</em> a <strong><em>k-string</em></strong>. A <strong><em>substring</em></strong> <em>s</em>′ of a string <em>s</em> is an ordered sequence of consecutive elements of <em>s</em>. A <strong><em>k-substring</em></strong> of a string is a substring of length <em>k</em>. For example, 010 is a 3-substring of 01101001 (the 3-substring that begins in position 4), but 111 is not a substring of 01101001.

<a id="b9"></a>

We can view a <em>k</em>-string over a set <em>S</em> as an element of the Cartesian product <em>S</em><sup><em>k</em></sup> of <em>k</em>-tuples, which means that there are |<em>S</em>|<sup><em>k</em></sup> strings of length <em>k</em>. For example, the number of binary <em>k</em>-strings is 2<sup><em>k</em></sup>. Intuitively, to construct a <em>k</em>-string over an <em>n</em>-set, there are <em>n</em> ways to pick the first element; for each of these choices, there are <em>n</em> ways to pick the second element; and so forth <em>k</em> times. This construction leads to the <em>k</em>-fold product $\underbrace{n\cdot n\cdots n}_{k\ \text{times}}=n^k$ as the number of <em>k</em>-strings.

> 校注　底本的下括号误写为 n 次。长度为 k 的串有 k 个位置，每个位置有 n 种选择，乘积中有 k 个因子 n。这里已改为 k 次。

<a id="b10"></a>

### Permutations

<a id="b11"></a>

A <strong><em>permutation</em></strong> of a finite set <em>S</em> is an ordered sequence of all the elements of <em>S</em>, with each element appearing exactly once. For example, if <em>S</em> = {<em>a</em>, <em>b</em>, <em>c</em>}, then <em>S</em> has 6 permutations:

<a id="b12"></a>

<em>abc</em>, <em>acb</em>, <em>bac</em>, <em>bca</em>, <em>cab</em>, <em>cba</em>.

<a id="b13"></a>

(Again, we use the shorthand of omitting the angle brackets when denoting a sequence.) There are <em>n</em>! permutations of a set of <em>n</em> elements, since there are <em>n</em> ways to choose the first element of the sequence, <em>n</em> − 1 ways for the second element, <em>n</em> − 2 ways for the third, and so on.

<a id="b14"></a>

A <strong><em>k-permutation</em></strong> of <em>S</em> is an ordered sequence of <em>k</em> elements of <em>S</em>, with no element appearing more than once in the sequence. (Thus, an ordinary permutation is an <em>n</em>-permutation of an <em>n</em>-set.) Here are the 2-permutations of the set {<em>a</em>, <em>b</em>, <em>c</em>, <em>d</em>}:

<a id="b15"></a>

$$
ab,\allowbreak  ac,\allowbreak  ad,\allowbreak  ba,\allowbreak  bc,\allowbreak  bd,\allowbreak  ca,\allowbreak  cb,\allowbreak  cd,\allowbreak  da,\allowbreak  db,\allowbreak  dc .
$$

<a id="b16"></a>

The number of <em>k</em>-permutations of an <em>n</em>-set is

<a id="b17"></a>

$$
n(n-1)(n-2)\cdots(n-k+1)=\frac{n!}{(n-k)!},\tag{C.1}
$$

<a id="b18"></a>

since there are <em>n</em> ways to choose the first element, <em>n</em> − 1 ways to choose the second element, and so on, until <em>k</em> elements are chosen, with the last element chosen from the remaining <em>n</em> − <em>k</em> + 1 elements. For the above example, with <em>n</em> = 4 and <em>k</em> = 2, the formula (C.1) evaluates to 4!/2! = 12, matching the number of 2-permutations listed.

<a id="b19"></a>

### Combinations

<a id="b20"></a>

A <strong><em>k-combination</em></strong> of an <em>n</em>-set <em>S</em> is simply a <em>k</em>-subset of <em>S</em>. For example, the 4-set {<em>a, b, c, d</em>} has six 2-combinations:

<a id="b21"></a>

$$
ab,\allowbreak  ac,\allowbreak  ad,\allowbreak  bc,\allowbreak  bd,\allowbreak  cd .
$$

<a id="b22"></a>

(Here we use the shorthand of omitting the braces around each subset.) To construct a <em>k</em>-combination of an <em>n</em>-set, choose <em>k</em> distinct (different) elements from the <em>n</em>-set. The order of selecting the elements does not matter.

<a id="b23"></a>

We can express the number of <em>k</em>-combinations of an <em>n</em>-set in terms of the number of <em>k</em>-permutations of an <em>n</em>-set. Every <em>k</em>-combination has exactly <em>k</em>! permutations of its elements, each of which is a distinct <em>k</em>-permutation of the <em>n</em>-set. Thus the number of <em>k</em>-combinations of an <em>n</em>-set is the number of <em>k</em>-permutations divided by <em>k</em>!. From equation (C.1), this quantity is

<a id="b24"></a>

$$
\frac{n!}{k!\,(n-k)!}.\tag{C.2}
$$

<a id="b25"></a>

For <em>k</em> = 0, this formula tells us that the number of ways to choose 0 elements from an <em>n</em>-set is 1 (not 0), since 0! = 1.

<a id="b26"></a>

### Binomial coefficients

<a id="b27"></a>

The notation $\tbinom nk$ (read “<em>n</em> choose <em>k</em>”) denotes the number of <em>k</em>-combinations of an <em>n</em>-set. Equation (C.2) gives

<a id="b28"></a>

$$
\binom nk=\frac{n!}{k!\,(n-k)!}.
$$

<a id="b29"></a>

This formula is symmetric in <em>k</em> and <em>n</em> − <em>k</em>:

<a id="b30"></a>

$$
\binom nk=\binom n{n-k}.\tag{C.3}
$$

<a id="b31"></a>

These numbers are also known as <strong><em>binomial coefficients</em></strong>, due to their appearance in the <strong><em>binomial theorem</em></strong>:

<a id="b32"></a>

$$
(x+y)^n=\sum_{k=0}^n\binom nk x^k\,y^{n-k},\tag{C.4}
$$

<a id="b33"></a>

where <em>n</em> ∈ ℕ and <em>x</em>, <em>y</em> ∈ ℝ. The right-hand side of equation (C.4) is called the <strong><em>binomial expansion</em></strong> of the left-hand side. A special case of the binomial theorem occurs when <em>x</em> = <em>y</em> = 1:

<a id="b34"></a>

$$
2^n=\sum_{k=0}^n\binom nk.
$$

<a id="b35"></a>

This formula corresponds to counting the 2<sup><em>n</em></sup> binary <em>n</em>-strings by the number of 1s they contain: $\tbinom nk$ binary <em>n</em>-strings contain exactly <em>k</em> 1s, since there are $\tbinom nk$ ways to choose <em>k</em> out of the <em>n</em> positions in which to place the 1s.

<a id="b36"></a>

Many identities involve binomial coefficients. The exercises at the end of this section give you the opportunity to prove a few.

<a id="b37"></a>

### Binomial bounds

<a id="b38"></a>

You sometimes need to bound the size of a binomial coefficient. For 1 ≤ <em>k</em> ≤ <em>n</em>, we have the lower bound

<a id="b39"></a>

$$
\begin{aligned}\binom nk&=\frac{n(n-1)\cdots(n-k+1)}{k(k-1)\cdots 1}\\&=\left(\frac nk\right)\left(\frac{n-1}{k-1}\right)\cdots\left(\frac{n-k+1}{1}\right)\\&\ge\left(\frac nk\right)^k.\end{aligned}\tag{C.5}
$$

<a id="b40"></a>

Taking advantage of the inequality <em>k</em>! ≥ (<em>k</em>/<em>e</em>)<sup><em>k</em></sup> derived from Stirling’s approximation (3.25) on page 67, we obtain the upper bounds

<a id="b41"></a>

$$
\begin{aligned}\binom nk&=\frac{n(n-1)\cdots(n-k+1)}{k(k-1)\cdots 1}\\&\le\frac{n^k}{k!}\\&\le\left(\frac{en}{k}\right)^k.\end{aligned}\tag{C.6}
$$

<a id="b42"></a>

For all integers <em>k</em> such that 0 ≤ <em>k</em> ≤ <em>n</em>, you can use induction (see [Exercise C.1-12](clrs-c-1.md#b69)) to prove the bound

<a id="b43"></a>

$$
\binom nk\le\frac{n^n}{k^k(n-k)^{n-k}},\tag{C.7}
$$

<a id="b44"></a>

where for convenience we assume that 0<sup>0</sup> = 1. For <em>k</em> = <em>λn</em>, where 0 ≤ <em>λ</em> ≤ 1, we can rewrite this bound as

<a id="b45"></a>

$$
\begin{aligned}\binom n{\lambda n}&\le\frac{n^n}{(\lambda n)^{\lambda n}((1-\lambda)n)^{(1-\lambda)n}}\\&=\left(\left(\frac1\lambda\right)^\lambda\left(\frac1{1-\lambda}\right)^{1-\lambda}\right)^n\\&=2^{n\,H(\lambda)},\end{aligned}
$$

<a id="b46"></a>

where

<a id="b47"></a>

$$
H(\lambda ) = -\lambda  \lg  \lambda  - (1 - \lambda ) \lg (1 - \lambda )\tag{C.8}
$$

<a id="b48"></a>

is the <strong><em>(binary) entropy function</em></strong> and where, for convenience, we assume that 0 lg 0 = 0, so that <em>H</em>(0) = <em>H</em>(1) = 0.

<a id="b49"></a>

### Exercises

<a id="b50"></a>

<strong>C.1-1</strong> How many <em>k</em>-substrings does an <em>n</em>-string have? (Consider identical <em>k</em>-substrings at different positions to be different.) How many substrings does an <em>n</em>-string have in total?

<a id="b51"></a>

<strong>C.1-2</strong> An <em>n</em>-input, <em>m</em>-output <strong><em>boolean function</em></strong> is a function from {0, 1}<sup><em>n</em></sup> to {0, 1}<sup><em>m</em></sup>. How many <em>n</em>-input, 1-output boolean functions are there? How many <em>n</em>-input, <em>m</em>-output boolean functions are there?

<a id="b52"></a>

<strong>C.1-3</strong> In how many ways can <em>n</em> professors sit around a circular conference table? Consider two seatings to be the same if one can be rotated to form the other.

<a id="b53"></a>

<strong>C.1-4</strong> In how many ways is it possible to choose three distinct numbers from the set {1, 2, … , 99} so that their sum is even?

<a id="b54"></a>

<strong>C.1-5</strong> Prove the identity

<a id="b55"></a>

$$
\binom nk=\frac nk\binom{n-1}{k-1}\tag{C.9}
$$

<a id="b56"></a>

$$
\text{for }0<k\le n\,.
$$

<a id="b57"></a>

<strong>C.1-6</strong> Prove the identity

<a id="b58"></a>

$$
\binom nk=\frac n{n-k}\binom{n-1}k
$$

<a id="b59"></a>

$$
\text{for }0\le k<n\,.
$$

<a id="b60"></a>

<strong>C.1-7</strong> To choose <em>k</em> objects from <em>n</em>, you can make one of the objects distinguished and consider whether the distinguished object is chosen. Use this approach to prove that

<a id="b61"></a>

$$
\binom nk=\binom{n-1}k+\binom{n-1}{k-1}.
$$

<a id="b62"></a>

<strong>C.1-8</strong> Using the result of [Exercise C.1-7](clrs-c-1.md#b60), make a table for <em>n</em> = 0, 1, … , 6 and 0 ≤ <em>k</em> ≤ <em>n</em> of the binomial coefficients $\tbinom nk$ with $\tbinom00$ at the top, $\tbinom10$ and $\tbinom11$ on the next line, then $\tbinom20$, $\tbinom21$, and $\tbinom22$, and so forth. Such a table of binomial coefficients is called <strong><em>Pascal’s triangle</em></strong>.

<a id="b63"></a>

<strong>C.1-9</strong> Prove that

<a id="b64"></a>

$$
\sum_{i=1}^n i=\binom{n+1}2.
$$

<a id="b65"></a>

<strong>C.1-10</strong> Show that for any integers <em>n</em> ≥ 0 and 0 ≤ <em>k</em> ≤ <em>n</em>, the expression $\tbinom nk$ achieves its maximum value when <em>k</em> = ⌊<em>n</em>/2⌋ or <em>k</em> = ⌈<em>n</em>/2⌉.

<a id="b66"></a>

<strong>★ C.1-11</strong> Argue that for any integers <em>n</em> ≥ 0, <em>j</em> ≥ 0, <em>k</em> ≥ 0, and <em>j</em> + <em>k</em> ≤ <em>n</em>,

<a id="b67"></a>

$$
\binom n{j+k}\le\binom nj\binom{n-j}k.\tag{C.10}
$$

<a id="b68"></a>

Provide both an algebraic proof and an argument based on a method for choosing <em>j</em> + <em>k</em> items out of <em>n</em>. Give an example in which equality does not hold.

<a id="b69"></a>

<strong>★ C.1-12</strong> Use induction on all integers <em>k</em> such that 0 ≤ <em>k</em> ≤ <em>n</em>/2 to prove inequality (C.7), and use equation (C.3) to extend it to all integers <em>k</em> such that 0 ≤ <em>k</em> ≤ <em>n</em>.

<a id="b70"></a>

<strong>★ C.1-13</strong> Use Stirling’s approximation to prove that

<a id="b71"></a>

$$
\binom{2n}n=\frac{2^{2n}}{\sqrt{\pi n}}\left(1+O\left(\frac{1}{n}\right)\right).\tag{C.11}
$$

<a id="b72"></a>

<strong>★ C.1-14</strong> By differentiating the entropy function <em>H</em>(<em>λ</em>), show that it achieves its maximum value at <em>λ</em> = 1/2. What is <em>H</em>(1/2)?

<a id="b73"></a>

<strong>★ C.1-15</strong> Show that for any integer <em>n</em> ≥ 0,

<a id="b74"></a>

$$
\sum_{k=0}^n\binom nk k=n\,2^{n-1}.\tag{C.12}
$$

<a id="b75"></a>

<strong>★ C.1-16</strong> Inequality (C.5) provides a lower bound on the binomial coefficient $\tbinom nk$. For small values of <em>k</em>, a stronger bound holds. Prove that

<a id="b76"></a>

$$
\binom nk\ge\frac{n^k}{4k!}\tag{C.13}
$$

<a id="b77"></a>

for k ≤ √n.
