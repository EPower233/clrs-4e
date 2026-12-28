# Problems

Source pages 436–440 · [中文](../zh/clrs-12-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>12-1 Binary search trees with equal keys</em></strong>

<a id="b1"></a>

Equal keys pose a problem for the implementation of binary search trees.

<a id="b2"></a>

<strong><em>a.</em></strong> What is the asymptotic performance of TREE-INSERT when used to insert <em>n</em> items with identical keys into an initially empty binary search tree?

<a id="b3"></a>

Consider changing TREE-INSERT to test whether <em>z</em><em>.</em><em>key</em> = <em>x</em><em>.</em><em>key</em> before line 5 and to test whether <em>z</em><em>.</em><em>key</em> = <em>y</em><em>.</em><em>key</em> before line 11. If equality holds, implement one of the following strategies. For each strategy, find the asymptotic performance of inserting <em>n</em> items with identical keys into an initially empty binary search tree. (The strategies are described for line 5, which compares the keys of <em>z</em> and <em>x</em>. Substitute <em>y</em> for <em>x</em> to arrive at the strategies for line 11.)

<a id="b4"></a>

<strong><em>b.</em></strong> Keep a boolean flag <em>x</em><em>.</em><em>b</em> at node <em>x</em>, and set <em>x</em> to either <em>x</em><em>.</em><em>left</em> or <em>x</em><em>.</em><em>right</em> based on the value of <em>x</em><em>.</em><em>b</em>, which alternates between FALSE and TRUE each time TREE-INSERT visits <em>x</em> while inserting a node with the same key as <em>x</em>.

<a id="b5"></a>

<strong><em>c.</em></strong> Keep a list of nodes with equal keys at <em>x</em>, and insert <em>z</em> into the list.

<a id="b6"></a>

<strong><em>d.</em></strong> Randomly set <em>x</em> to either <em>x</em><em>.</em><em>left</em> or <em>x</em><em>.</em><em>right</em>. (Give the worst-case performance and informally derive the expected running time.)

<a id="b7"></a>

<strong><em>12-2 Radix trees</em></strong>

[答案](clrs-sup-3-s-12-2.md#b0) · [手册](clrs-sup-2-s-12-2.md#b0)

<a id="b8"></a>

Given two strings <em>a</em> = <em>a</em><sub>0</sub><em>a</em><sub>1</sub> … <em>a</em><sub><em>p</em></sub> and <em>b</em> = <em>b</em><sub>0</sub><em>b</em><sub>1</sub> … <em>b</em><sub><em>q</em></sub>, where each <em>a</em><sub><em>i</em></sub> and each <em>b</em><sub><em>j</em></sub> belongs to some ordered set of characters, we say that string <em>a</em> is <strong><em>lexicographically less than</em></strong> string <em>b</em> if either

<a id="b9"></a>

1\. there exists an integer <em>j</em>, where 0 ≤ <em>j</em> ≤ min {<em>p</em>, <em>q</em>}, such that <em>a</em><sub><em>i</em></sub> = <em>b</em><sub><em>i</em></sub> for all <em>i</em> = 0, 1, …, <em>j</em> − 1 and <em>a</em><sub><em>j</em></sub> &lt; <em>b</em><sub><em>j</em></sub>, or

<a id="b10"></a>

2\. <em>p</em> &lt; <em>q</em> and <em>a</em><sub><em>i</em></sub> = <em>b</em><sub><em>i</em></sub> for all <em>i</em> = 0, 1, …, <em>p</em>.

<a id="b11"></a>

For example, if <em>a</em> and <em>b</em> are bit strings, then 10100 &lt; 10110 by rule 1 (letting <em>j</em> = 3) and 10100 &lt; 101000 by rule 2. This ordering is similar to that used in English-language dictionaries.

<a id="b12"></a>

The <strong><em>radix tree</em></strong> data structure shown in [Figure 12.5](clrs-12-problems.md#b13) (also known as a <strong><em>trie</em></strong>) stores the bit strings 1011, 10, 011, 100, and 0. When searching for a key <em>a</em> = <em>a</em><sub>0</sub><em>a</em><sub>1</sub> … <em>a</em><sub><em>p</em></sub>, go left at a node of depth <em>i</em> if <em>a</em><sub><em>i</em></sub> = 0 and right if <em>a</em><sub><em>i</em></sub> = 1. Let <em>S</em> be a set of distinct bit strings whose lengths sum to <em>n</em>. Show how to use a radix tree to sort <em>S</em> lexicographically in Θ(<em>n</em>) time. For the example in [Figure 12.5](clrs-12-problems.md#b13), the output of the sort should be the sequence 0, 011, 10, 100, 1011.

<a id="b13"></a>

![Figure 12.5 A radix tree storing the bit strings 1011, 10, 011, 100, and 0. To determin…](../../assets/clrs/i7062.jpg)

<a id="b14"></a>

<strong>[Figure 12.5](clrs-12-problems.md#b13)</strong> A radix tree storing the bit strings 1011, 10, 011, 100, and 0. To determine each node’s key, traverse the simple path from the root to that node. There is no need, therefore, to store the keys in the nodes. The keys appear here for illustrative purposes only. Keys corresponding to blue nodes are not in the tree. Such nodes are present only to establish a path to other nodes.

<a id="b15"></a>

<strong><em>12-3 Average node depth in a randomly built binary search tree</em></strong>

[答案](clrs-sup-3-s-12-3.md#b0) · [手册](clrs-sup-2-s-12-3.md#b0)

<a id="b16"></a>

A <strong><em>randomly built binary search tree</em></strong> on <em>n</em> keys is a binary search tree created by starting with an empty tree and inserting the keys in random order, where each of the <em>n</em>! permutations of the keys is equally likely. In this problem, you will prove that the average depth of a node in a randomly built binary search tree with <em>n</em> nodes is <em>O</em>(lg <em>n</em>). The technique reveals a surprising similarity between the building of a binary search tree and the execution of RANDOMIZED-QUICKSORT from [Section 7.3](clrs-7-3.md).

<a id="b17"></a>

Denote the depth of any node <em>x</em> in tree <em>T</em> by <em>d</em>(<em>x</em>, <em>T</em>). Then the <strong><em>total path length</em></strong> <em>P</em>(<em>T</em>) of a tree <em>T</em> is the sum, over all nodes <em>x</em> in <em>T</em>, of <em>d</em>(<em>x</em>, <em>T</em>).

<a id="b18"></a>

<strong><em>a.</em></strong> Argue that the average depth of a node in <em>T</em> is

<a id="b19"></a>

$$
\frac1n\sum_{x\in T}d(x,T)=\frac1n P(T)\,.
$$

<a id="b20"></a>

Thus, you need to show that the expected value of <em>P</em>(<em>T</em>) is <em>O</em>(<em>n</em> lg <em>n</em>).

<a id="b21"></a>

<strong><em>b.</em></strong> Let <em>T</em><sub><em>L</em></sub> and <em>T</em><sub><em>R</em></sub> denote the left and right subtrees of tree <em>T</em>, respectively. Argue that if <em>T</em> has <em>n</em> nodes, then

<a id="b22"></a>

<em>P</em>(<em>T</em>) = <em>P</em>(<em>T</em><sub><em>L</em></sub>) + <em>P</em>(<em>T</em><sub><em>R</em></sub>) + <em>n</em> − 1.

<a id="b23"></a>

<strong><em>c.</em></strong> Let <em>P</em>(<em>n</em>) denote the average total path length of a randomly built binary search tree with <em>n</em> nodes. Show that

<a id="b24"></a>

$$
P(n)=\frac1n\sum_{i=0}^{n-1}(P(i)+P(n-i-1)+n-1)\,.
$$

<a id="b25"></a>

<strong><em>d.</em></strong> Show how to rewrite <em>P</em>(<em>n</em>) as

<a id="b26"></a>

$$
P(n)=\frac2n\sum_{k=1}^{n-1}P(k)+\Theta(n)\,.
$$

<a id="b27"></a>

<strong><em>e.</em></strong> Recalling the alternative analysis of the randomized version of quicksort given in [Problem 7-3](clrs-7-problems.md#b21), conclude that <em>P</em>(<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>).

<a id="b28"></a>

Each recursive invocation of randomized quicksort chooses a random pivot element to partition the set of elements being sorted. Each node of a binary search tree partitions the set of elements that fall into the subtree rooted at that node.

<a id="b29"></a>

<strong><em>f.</em></strong> Describe an implementation of quicksort in which the comparisons to sort a set of elements are exactly the same as the comparisons to insert the elements into a binary search tree. (The order in which comparisons are made may differ, but the same comparisons must occur.)

<a id="b30"></a>

<strong><em>12-4 Number of different binary trees</em></strong>

<a id="b31"></a>

Let <em>b</em><sub><em>n</em></sub> denote the number of different binary trees with <em>n</em> nodes. In this problem, you will find a formula for <em>b</em><sub><em>n</em></sub>, as well as an asymptotic estimate.

<a id="b32"></a>

<strong><em>a.</em></strong> Show that <em>b</em><sub>0</sub> = 1 and that, for <em>n</em> ≥ 1,

<a id="b33"></a>

$$
b_n=\sum_{k=0}^{n-1}b_k b_{n-1-k}\,.
$$

<a id="b34"></a>

<strong><em>b.</em></strong> Referring to [Problem 4-5](clrs-4-problems.md#b43) on page 121 for the definition of a generating function, let <em>B</em>(<em>x</em>) be the generating function

<a id="b35"></a>

$$
B(x)=\sum_{n=0}^\infty b_nx^n\,.
$$

<a id="b36"></a>

Show that <em>B</em>(<em>x</em>) = <em>xB</em>(<em>x</em>)<sup>2</sup> + 1, and hence one way to express <em>B</em>(<em>x</em>) in closed form is

<a id="b37"></a>

$$
B(x)=\frac1{2x}\left(1-\sqrt{1-4x}\right)\,.
$$

<a id="b38"></a>

The <strong><em>Taylor expansion</em></strong> of <em>f</em>(<em>x</em>) around the point <em>x</em> = <em>a</em> is given by

<a id="b39"></a>

$$
f(x)=\sum_{k=0}^\infty\frac{f^{(k)}(a)}{k!}(x-a)^k\,,
$$

<a id="b40"></a>

where <em>f</em><sup>(<em>k</em>)</sup>(<em>x</em>) is the <em>k</em>th derivative of <em>f</em> evaluated at <em>x</em>.

<a id="b41"></a>

<strong><em>c.</em></strong> Show that

<a id="b42"></a>

$$
b_n=\frac1{n+1}\binom{2n}{n}
$$

<a id="b43"></a>

(the <em>n</em>th <strong><em>Catalan number</em></strong>) by using the Taylor expansion of √(1 − 4x) around <em>x</em> = 0. (If you wish, instead of using the Taylor expansion, you may use the generalization of the binomial theorem, equation (C.4) on page 1181, to noninteger exponents <em>n</em>, where for any real number <em>n</em> and for any integer <em>k</em>, you can interpret $\binom nk$ to be <em>n</em>(<em>n</em> − 1) … (<em>n</em> − <em>k</em> + 1)/<em>k</em>! if <em>k</em> ≥ 0, and 0 otherwise.)

<a id="b44"></a>

<strong><em>d.</em></strong> Show that

<a id="b45"></a>

$$
b_n=\frac{4^n}{\sqrt{\pi}\,n^{3/2}}(1+O(1/n))\,.
$$
