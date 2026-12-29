# Problems

Source pages 251–252 · [中文](../zh/clrs-6-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>6-1 Building a heap using insertion</em></strong>

[Solution](clrs-sup-3-s-6-1.md#b0) · [Manual](clrs-sup-2-s-6-1.md#b0)

<a id="b1"></a>

One way to build a heap is by repeatedly calling MAX-HEAP-INSERT to insert the elements into the heap. Consider the procedure [BUILD-MAX-HEAP′](clrs-6-problems.md#b2). It assumes that the objects being inserted are just the heap elements.

<a id="b2"></a>

```
BUILD-MAX-HEAP′ (A, n)
1  A.heap-size = 1
2  for i = 2 to n
3      MAX-HEAP-INSERT(A, A[i], n)
```

<a id="b3"></a>

<strong><em>a.</em></strong> Do the procedures BUILD-MAX-HEAP and BUILD-MAX-HEAP′ always create the same heap when run on the same input array? Prove that they do, or provide a counterexample.

<a id="b4"></a>

<strong><em>b.</em></strong> Show that in the worst case, BUILD-MAX-HEAP′ requires Θ(<em>n</em> lg <em>n</em>) time to build an <em>n</em>-element heap.

<a id="b5"></a>

<strong><em>6-2 Analysis of d-ary heaps</em></strong>

[Solution](clrs-sup-3-s-6-2.md#b0) · [Manual](clrs-sup-2-s-6-2.md#b0)

<a id="b6"></a>

A <strong><em>d-ary heap</em></strong> is like a binary heap, but (with one possible exception) nonleaf nodes have <em>d</em> children instead of two children. In all parts of this problem, assume that the time to maintain the mapping between objects and heap elements is <em>O</em>(1) per operation.

<a id="b7"></a>

<strong><em>a.</em></strong> Describe how to represent a <em>d</em>-ary heap in an array.

<a id="b8"></a>

<strong><em>b.</em></strong> Using Θ-notation, express the height of a <em>d</em>-ary heap of <em>n</em> elements in terms of <em>n</em> and <em>d</em>.

<a id="b9"></a>

<strong><em>c.</em></strong> Give an efficient implementation of EXTRACT-MAX in a <em>d</em>-ary max-heap. Analyze its running time in terms of <em>d</em> and <em>n</em>.

<a id="b10"></a>

<strong><em>d.</em></strong> Give an efficient implementation of INCREASE-KEY in a <em>d</em>-ary max-heap. Analyze its running time in terms of <em>d</em> and <em>n</em>.

<a id="b11"></a>

<strong><em>e.</em></strong> Give an efficient implementation of INSERT in a <em>d</em>-ary max-heap. Analyze its running time in terms of <em>d</em> and <em>n</em>.

<a id="b12"></a>

<strong><em>6-3 Young tableaus</em></strong>

[Solution](clrs-sup-3-s-6-3.md#b0) · [Manual](clrs-sup-2-s-6-3.md#b0)

<a id="b13"></a>

An <em>m</em> × <em>n</em> <strong><em>Young tableau</em></strong> is an <em>m</em> × <em>n</em> matrix such that the entries of each row are in sorted order from left to right and the entries of each column are in sorted order from top to bottom. Some of the entries of a Young tableau may be ∞, which we treat as nonexistent elements. Thus, a Young tableau can be used to hold <em>r</em> ≤ <em>mn</em> finite numbers.

<a id="b14"></a>

<strong><em>a.</em></strong> Draw a 4 × 4 Young tableau containing the elements {9, 16, 3, 2, 4, 8, 5, 14, 12}.

<a id="b15"></a>

<strong><em>b.</em></strong> Argue that an <em>m</em> × <em>n</em> Young tableau <em>Y</em> is empty if <em>Y</em> \[1, 1\] = ∞. Argue that <em>Y</em> is full (contains <em>mn</em> elements) if <em>Y</em> \[<em>m</em>, <em>n</em>\] &lt; ∞.

<a id="b16"></a>

<strong><em>c.</em></strong> Give an algorithm to implement EXTRACT-MIN on a nonempty <em>m</em> × <em>n</em> Young tableau that runs in <em>O</em>(<em>m</em> + <em>n</em>) time. Your algorithm should use a recursive subroutine that solves an <em>m</em> × <em>n</em> problem by recursively solving either an (<em>m</em> – 1) × <em>n</em> or an <em>m</em> × (<em>n</em> – 1) subproblem. (<em>Hint:</em> Think about MAX-HEAPIFY.) Explain why your implementation of EXTRACT-MIN runs in <em>O</em>(<em>m</em> + <em>n</em>) time.

<a id="b17"></a>

<strong><em>d.</em></strong> Show how to insert a new element into a nonfull <em>m</em> × <em>n</em> Young tableau in <em>O</em>(<em>m</em> + <em>n</em>) time.

<a id="b18"></a>

<strong><em>e.</em></strong> Using no other sorting method as a subroutine, show how to use an <em>n</em> × <em>n</em> Young tableau to sort <em>n</em><sup>2</sup> numbers in <em>O</em>(<em>n</em><sup>3</sup>) time.

<a id="b19"></a>

<strong><em>f.</em></strong> Give an <em>O</em>(<em>m</em> + <em>n</em>)-time algorithm to determine whether a given number is stored in a given <em>m</em> × <em>n</em> Young tableau.
