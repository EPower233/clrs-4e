# Lower bounds for sorting

Source pages 170–171 · [中文](../zh/clrs-sup-2-l-8-2.md) · [目录](../目录.md)

[Textbook](clrs-8-1.md#b0)

<a id="b0"></a>

### Lower bounds

<a id="b1"></a>

- Ω(n) to examine all the input.

<a id="b2"></a>

- All sorts seen so far are Ω(n lg n).

<a id="b3"></a>

- We’ll show that Ω(n lg n) is a lower bound for comparison sorts.

<a id="b4"></a>

### Decision tree

<a id="b5"></a>

- Abstraction of any comparison sort.

<a id="b6"></a>

- Represents comparisons made by

<a id="b7"></a>

- a specific sorting algorithm

<a id="b8"></a>

- on inputs of a given size.

<a id="b9"></a>

- Abstracts away everything else: control and data movement.

<a id="b10"></a>

- We’re counting <em>only</em> comparisons.

<a id="b11"></a>

For insertion sort on 3 elements:

<a id="b12"></a>

![Diagram from Lower bounds for sorting](../../assets/supfig/c020.svg)

<a id="b13"></a>

> \[Each internal node is labeled by indices of array elements <strong>from their original positions</strong>. Each leaf is labeled by the permutation of orders that the algorithm determines.\]

<a id="b14"></a>

How many leaves on the decision tree? There are ≥ n! leaves, because every permutation appears at least once.

<a id="b15"></a>

For any comparison sort,

<a id="b16"></a>

- 1 tree for each n.

<a id="b17"></a>

- View the tree as if the algorithm splits in two at each node, based on the information it has determined up to that point.

<a id="b18"></a>

- The tree models all possible execution traces.

<a id="b19"></a>

What is the length of the longest path from root to leaf?

<a id="b20"></a>

- Depends on the algorithm

<a id="b21"></a>

- Insertion sort: Θ(n<sup>2</sup>)

<a id="b22"></a>

- Merge sort: Θ(n lg n)

<a id="b23"></a>

#### Theorem

<a id="b24"></a>

Any decision tree that sorts n elements has height Ω(n lg n).

<a id="b25"></a>

<strong><em>Proof</em></strong> Let the decision tree have height h and l reachable leaves.

<a id="b26"></a>

- l ≥ n!

<a id="b27"></a>

- l ≤ 2<sup>h</sup> (see Section B.5.3: in a complete k-ary tree, there are k<sup>h</sup> leaves)

<a id="b28"></a>

- n! ≤ l ≤ 2<sup>h</sup> or 2<sup>h</sup> ≥ n!

<a id="b29"></a>

- Take logarithms: h ≥ lg(n!)

<a id="b30"></a>

- Use Stirling’s approximation: n! &gt; (n/e)<sup>n</sup> (by equation (3.23))

<a id="b31"></a>

$$
\begin{aligned}h&\ge\lg\left(\frac{n}{e}\right)^{n}\\&=n\lg\left(\frac{n}{e}\right)\\&=n\lg n-n\lg e\end{aligned}
$$

<a id="b32"></a>

$$
=\Omega(n\lg n).
$$

(theorem) ∎

<a id="b33"></a>

#### Corollary

<a id="b34"></a>

Heapsort and merge sort are asymptotically optimal comparison sorts.
