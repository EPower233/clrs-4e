# Problems

Source pages 865–866 · [中文](../zh/clrs-23-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>23-1 Transitive closure of a dynamic graph</em></strong>

[Solution](clrs-sup-3-s-23-1.md#b0) · [Manual](clrs-sup-2-s-23-1.md#b0)

<a id="b1"></a>

You wish to maintain the transitive closure of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) as you insert edges into <em>E</em>. That is, after inserting an edge, you update the transitive closure of the edges inserted so far. Start with <em>G</em> having no edges initially, and represent the transitive closure by a boolean matrix.

<a id="b2"></a>

<strong><em>a.</em></strong> Show how to update the transitive closure <em>G</em><sup>\*</sup> = (<em>V</em>, <em>E</em><sup>\*</sup>) of a graph <em>G</em> = (<em>V</em>, <em>E</em>) in <em>O</em>(<em>V</em><sup>2</sup>) time when a new edge is added to <em>G</em>.

<a id="b3"></a>

<strong><em>b.</em></strong> Give an example of a graph <em>G</em> and an edge <em>e</em> such that Ω(<em>V</em><sup>2</sup>) time is required to update the transitive closure after inserting <em>e</em> into <em>G</em>, no matter what algorithm is used.

<a id="b4"></a>

<strong><em>c.</em></strong> Give an algorithm for updating the transitive closure as edges are inserted into the graph. For any sequence of <em>r</em> insertions, your algorithm should run in time ∑<sub>i=1</sub><sup>r</sup> t<sub>i</sub> = O(V<sup>3</sup>), where <em>t</em><sub><em>i</em></sub> is the time to update the transitive closure upon inserting the <em>i</em>th edge. Prove that your algorithm attains this time bound.

<a id="b5"></a>

<strong><em>23-2 Shortest paths in</em></strong> <strong><em>ϵ</em></strong><strong><em>-dense graphs</em></strong>

<a id="b6"></a>

A graph <em>G</em> = (<em>V</em>, <em>E</em>) is <strong><em>ϵ</em></strong><strong><em>-dense</em></strong> if |<em>E</em>| = Θ(<em>V</em><sup>1+<em>ϵ</em></sup>) for some constant in the range 0 &lt; <em>ϵ</em> ≤ 1. <em>d</em>-ary min-heaps (see [Problem 6-2](clrs-6-problems.md#b5) on page 179) provide a way to match the running times of Fibonacci-heap-based shortest-path algorithms on <em>ϵ</em>-dense graphs without using as complicated a data structure.

<a id="b7"></a>

<strong><em>a.</em></strong> What are the asymptotic running times for the operations INSERT, EXTRACT-MIN, and DECREASE-KEY, as a function of <em>d</em> and the number <em>n</em> of elements in a <em>d</em>-ary min-heap? What are these running times if you choose <em>d</em> = Θ(<em>n</em><sup><em>π</em></sup>) for some constant 0 &lt; <em>α</em> ≤ 1? Compare these running times to the amortized costs of these operations for a Fibonacci heap.

<a id="b8"></a>

<strong><em>b.</em></strong> Show how to compute shortest paths from a single source on an <em>ϵ</em>-dense directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with no negative-weight edges in <em>O</em>(<em>E</em>) time. (<em>Hint:</em> Pick <em>d</em> as a function of <em>ϵ</em>.)

<a id="b9"></a>

<strong><em>c.</em></strong> Show how to solve the all-pairs shortest-paths problem on an <em>ϵ</em>-dense directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with no negative-weight edges in <em>O</em>(<em>VE</em>) time.

<a id="b10"></a>

<strong><em>d.</em></strong> Show how to solve the all-pairs shortest-paths problem in <em>O</em>(<em>VE</em>) time on an <em>ϵ</em>-dense directed graph <em>G</em> = (<em>V</em>, <em>E</em>) that may have negative-weight edges but has no negative-weight cycles.
