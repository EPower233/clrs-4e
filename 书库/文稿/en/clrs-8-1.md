# 8.1 Lower bounds for sorting

Source pages 284–288 · [中文](../zh/clrs-8-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-8-2.md#b0) · [Manual](clrs-sup-2-l-8-2.md#b0)

参校 · 中文第 3 版 · 8.1 排序算法的下界 · 第 121 页

<a id="b0"></a>

A comparison sort uses only comparisons between elements to gain order information about an input sequence 〈<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>〉. That is, given two elements <em>a</em><sub><em>i</em></sub> and <em>a</em><sub><em>j</em></sub>, it performs one of the tests <em>a</em><sub><em>i</em></sub> &lt; <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> = <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> ≥ <em>a</em><sub><em>j</em></sub>, or <em>a</em><sub><em>i</em></sub> &gt; <em>a</em><sub><em>j</em></sub> to determine their relative order. It may not inspect the values of the elements or gain order information about them in any other way.

<a id="b1"></a>

Since we are proving a lower bound, we assume without loss of generality in this section that all the input elements are distinct. After all, a lower bound for distinct elements applies when elements may or may not be distinct. Consequently, comparisons of the form <em>a</em><sub><em>i</em></sub> = <em>a</em><sub><em>j</em></sub> are useless, which means that we can assume that no comparisons for exact equality occur. Moreover, the comparisons <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> ≥ <em>a</em><sub><em>j</em></sub>, <em>a</em><sub><em>i</em></sub> &gt; <em>a</em><sub><em>j</em></sub>, and <em>a</em><sub><em>i</em></sub> &lt; <em>a</em><sub><em>j</em></sub> are all equivalent in that they yield identical information about the relative order of <em>a</em><sub><em>i</em></sub> and <em>a</em><sub><em>j</em></sub>. We therefore assume that all comparisons have the form <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>.

<a id="b2"></a>

![Figure 8.1 The decision tree for insertion sort operating on three elements. An interna…](../../assets/credA/i4945.svg)

<a id="b3"></a>

<strong>[Figure 8.1](clrs-8-1.md#b2)</strong> The decision tree for insertion sort operating on three elements. An internal node (shown in blue) annotated by <em>i</em> : <em>j</em> indicates a comparison between <em>a</em><sub><em>i</em></sub> and <em>a</em><sub><em>j</em></sub>. A leaf annotated by the permutation 〈<em>π</em>(1), <em>π</em>(2), … , <em>π</em>(<em>n</em>)〉 indicates the ordering <em>a</em><sub><em>π</em>(1)</sub> ≤ <em>a</em><sub><em>π</em>(2)</sub> ≤ ⋯ ≤ <em>a</em><sub><em>π</em>(<em>n</em>)</sub>. The highlighted path indicates the decisions made when sorting the input sequence 〈<em>a</em><sub>1</sub> = 6, <em>a</em><sub>2</sub> = 8, <em>a</em><sub>3</sub> = 5〉. Going left from the root node, labeled 1:2, indicates that <em>a</em><sub>1</sub> ≤ <em>a</em><sub>2</sub>. Going right from the node labeled 2:3 indicates that <em>a</em><sub>2</sub> &gt; <em>a</em><sub>3</sub>. Going right from the node labeled 1:3 indicates that <em>a</em><sub>1</sub> &gt; <em>a</em><sub>3</sub>. Therefore, we have the ordering <em>a</em><sub>3</sub> ≤ <em>a</em><sub>1</sub> ≤ <em>a</em><sub>2</sub>, as indicated in the leaf labeled 〈3, 1, 2〉. Because the three input elements have 3! = 6 possible permutations, the decision tree must have at least 6 leaves.

<a id="b4"></a>

### The decision-tree model

<a id="b5"></a>

We can view comparison sorts abstractly in terms of decision trees. A <strong><em>decision tree</em></strong> is a full binary tree (each node is either a leaf or has both children) that represents the comparisons between elements that are performed by a particular sorting algorithm operating on an input of a given size. Control, data movement, and all other aspects of the algorithm are ignored. [Figure 8.1](clrs-8-1.md#b2) shows the decision tree corresponding to the insertion sort algorithm from [Section 2.1](clrs-2-1.md) operating on an input sequence of three elements.

<a id="b6"></a>

A decision tree has each internal node annotated by <em>i</em> : <em>j</em> for some <em>i</em> and <em>j</em> in the range 1 ≤ <em>i</em>, <em>j</em> ≤ <em>n</em>, where <em>n</em> is the number of elements in the input sequence. We also annotate each leaf by a permutation 〈<em>π</em>(1), <em>π</em>(2), … , <em>π</em>(<em>n</em>)〉. (See [Section C.1](clrs-c-1.md) for background on permutations.) Indices in the internal nodes and the leaves always refer to the original positions of the array elements at the start of the sorting algorithm. The execution of the comparison sorting algorithm corresponds to tracing a simple path from the root of the decision tree down to a leaf. Each internal node indicates a comparison <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>. The left subtree then dictates subsequent comparisons once we know that <em>a</em><sub><em>i</em></sub> ≤ <em>a</em><sub><em>j</em></sub>, and the right subtree dictates subsequent comparisons when <em>a</em><sub><em>i</em></sub> &gt; <em>a</em><sub><em>j</em></sub>. Arriving at a leaf, the sorting algorithm has established the ordering <em>a</em><sub><em>π</em>(1)</sub> ≤ <em>a</em><sub><em>π</em>(2)</sub> ≤ ⋯ ≤ <em>a</em><sub><em>π</em>(<em>n</em>)</sub>. Because any correct sorting algorithm must be able to produce each permutation of its input, each of the <em>n</em>! permutations on <em>n</em> elements must appear as at least one of the leaves of the decision tree for a comparison sort to be correct. Furthermore, each of these leaves must be reachable from the root by a downward path corresponding to an actual execution of the comparison sort. (We call such leaves “reachable.”) Thus, we consider only decision trees in which each permutation appears as a reachable leaf.

<a id="b7"></a>

### A lower bound for the worst case

<a id="b8"></a>

The length of the longest simple path from the root of a decision tree to any of its reachable leaves represents the worst-case number of comparisons that the corresponding sorting algorithm performs. Consequently, the worst-case number of comparisons for a given comparison sort algorithm equals the height of its decision tree. A lower bound on the heights of all decision trees in which each permutation appears as a reachable leaf is therefore a lower bound on the running time of any comparison sort algorithm. The following theorem establishes such a lower bound.

<a id="b9"></a>

> <strong><em>Theorem 8.1</em></strong>

<a id="b10"></a>

Any comparison sort algorithm requires Ω(<em>n</em> lg <em>n</em>) comparisons in the worst case.

<a id="b11"></a>

<strong><em>Proof</em></strong> From the preceding discussion, it suffices to determine the height of a decision tree in which each permutation appears as a reachable leaf. Consider a decision tree of height <em>h</em> with <em>l</em> reachable leaves corresponding to a comparison sort on <em>n</em> elements. Because each of the <em>n</em>! permutations of the input appears as one or more leaves, we have <em>n</em>! ≤ <em>l</em>. Since a binary tree of height <em>h</em> has no more than 2<sup><em>h</em></sup> leaves, we have

<a id="b12"></a>

$$
n! \le  l \le  2^{h},\allowbreak
$$

<a id="b13"></a>

which, by taking logarithms, implies

<a id="b14"></a>

<em>h</em> ≥ lg(<em>n</em>!) (since the lg function is monotonically increasing) = Ω (<em>n</em> lg <em>n</em>) (by equation (3.28) on page 67). ▪

<a id="b15"></a>

> <strong><em>Corollary 8.2</em></strong>

<a id="b16"></a>

Heapsort and merge sort are asymptotically optimal comparison sorts.

<a id="b17"></a>

<strong><em>Proof</em></strong> The <em>O</em>(<em>n</em> lg <em>n</em>) upper bounds on the running times for heapsort and merge sort match the Ω(<em>n</em> lg <em>n</em>) worst-case lower bound from [Theorem 8.1](clrs-8-1.md#b9). ▪

<a id="b18"></a>

### Exercises

<a id="b19"></a>

<strong>8.1-1</strong> What is the smallest possible depth of a leaf in a decision tree for a comparison sort?

<a id="b20"></a>

<strong>8.1-2</strong> Obtain asymptotically tight bounds on lg(<em>n</em>!) without using Stirling’s approximation. Instead, evaluate the summation ∑<sub>k=1</sub><sup>n</sup> lg k using techniques from [Section A.2](clrs-a-2.md).

[Solution](clrs-sup-3-s-8-1-2.md#b0) · [Manual](clrs-sup-2-s-8-1-2.md#b0)

<a id="b21"></a>

<strong>8.1-3</strong> Show that there is no comparison sort whose running time is linear for at least half of the <em>n</em>! inputs of length <em>n</em>. What about a fraction of 1/<em>n</em> of the inputs of length <em>n</em>? What about a fraction 1/2<sup><em>n</em></sup>?

[Solution](clrs-sup-3-s-8-1-3.md#b0) · [Manual](clrs-sup-2-s-8-1-3.md#b0)

<a id="b22"></a>

<strong>8.1-4</strong> You are given an <em>n</em>-element input sequence, and you know in advance that it is partly sorted in the following sense. Each element initially in position <em>i</em> such that <em>i</em> mod 4 = 0 is either already in its correct position, or it is one place away from its correct position. For example, you know that after sorting, the element initially in position 12 belongs in position 11, 12, or 13. You have no advance information about the other elements, in positions <em>i</em> where <em>i</em> mod 4 ≠ 0. Show that an Ω(<em>n</em> lg <em>n</em>) lower bound on comparison-based sorting still holds in this case.

[Solution](clrs-sup-3-s-8-1-4.md#b0) · [Manual](clrs-sup-2-s-8-1-4.md#b0)
