# Problems

Source pages 623–627 · [中文](../zh/clrs-16-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>16-1 Binary reflected Gray code</em></strong>

[Solution](clrs-sup-3-s-16-1.md#b0) · [Manual](clrs-sup-2-s-16-1.md#b0)

<a id="b1"></a>

A <strong><em>binary Gray code</em></strong> represents a sequence of nonnegative integers in binary such that to go from one integer to the next, exactly one bit flips every time. The <strong><em>binary reflected Gray code</em></strong> represents a sequence of the integers 0 to 2<sup><em>k</em></sup> − 1 for some positive integer <em>k</em> according to the following recursive method:

<a id="b2"></a>

- For <em>k</em> = 1, the binary reflected Gray code is 〈0, 1〉.

<a id="b3"></a>

- For <em>k</em> ≥ 2, first form the binary reflected Gray code for <em>k</em> − 1, giving the 2<sup><em>k</em>−1</sup> integers 0 to 2<sup><em>k</em>−1</sup> − 1. Then form the reflection of this sequence, which is just the sequence in reverse. (That is, the <em>j</em> th integer in the sequence becomes the (2<sup><em>k</em>−1</sup> − <em>j</em> − 1)st integer in the reflection). Next, add 2<sup><em>k</em>−1</sup> to each of the 2<sup><em>k</em>−1</sup> integers in the reflected sequence. Finally, concatenate the two sequences.

<a id="b4"></a>

For example, for <em>k</em> = 2, first form the binary reflected Gray code 〈0, 1〉 for <em>k</em> = 1. Its reflection is the sequence 〈1, 0〉. Adding 2<sup><em>k</em>−1</sup> = 2 to each integer in the reflection gives the sequence 〈3, 2〉. Concatenating the two sequences gives 〈0, 1, 3, 2〉 or, in binary, 〈00, 01, 11, 10〉, so that each integer differs from its predecessor by exactly one bit. For <em>k</em> = 3, the reflection of the binary reflected Gray code for <em>k</em> = 2 is 〈2, 3, 1, 0〉 and adding 2<sup><em>k</em>−1</sup> = 4 gives 〈6, 7, 5, 4〉. Concatenating produces the sequence 〈0, 1, 3, 2, 6, 7, 5, 4〉, which in binary is 〈000, 001, 011, 010, 110, 111, 101,100〉. In the binary reflected Gray code, only one bit flips even when wrapping around from the last integer to the first.

<a id="b5"></a>

<strong><em>a.</em></strong> Index the integers in a binary reflected Gray code from 0 to 2<sup><em>k</em></sup> − 1, and consider the <em>i</em>th integer in the binary reflected Gray code. To go from the (<em>i</em> −1)st integer to the <em>i</em>th integer in the binary reflected Gray code, exactly one bit flips. Show how to determine which bit flips, given the index <em>i</em>.

<a id="b6"></a>

<strong><em>b.</em></strong> Assuming that given a bit number <em>j</em>, you can flip bit <em>j</em> of an integer in constant time, show how to compute the entire binary reflected Gray code sequence of 2<sup><em>k</em></sup> numbers in Θ(2<sup><em>k</em></sup>) time.

<a id="b7"></a>

<strong><em>16-2 Making binary search dynamic</em></strong>

[Solution](clrs-sup-3-s-16-2.md#b0) · [Manual](clrs-sup-2-s-16-2.md#b0)

<a id="b8"></a>

Binary search of a sorted array takes logarithmic search time, but the time to insert a new element is linear in the size of the array. You can improve the time for insertion by keeping several sorted arrays.

<a id="b9"></a>

Specifically, suppose that you wish to support SEARCH and INSERT on a set of <em>n</em> elements. Let <em>k</em> = ⌈lg(<em>n</em> + 1)⌉, and let the binary representation of <em>n</em> be 〈<em>n</em><sub><em>k</em>−1</sub>, <em>n</em><sub><em>k</em>−2</sub>, … , <em>n</em><sub>0</sub>〉. Maintain <em>k</em> sorted arrays <em>A</em><sub>0</sub>, <em>A</em><sub>1</sub>, … , <em>A</em><sub><em>k</em>−1</sub>, where for <em>i</em> = 0, 1, … , <em>k</em> − 1, the length of array <em>A</em><sub><em>i</em></sub> is 2<sup><em>i</em></sup>. Each array is either full or empty, depending on whether <em>n</em><sub><em>i</em></sub> = 1 or <em>n</em><sub><em>i</em></sub> = 0, respectively. The total number of elements held in all <em>k</em> arrays is therefore ∑<sub>i=0</sub><sup>k−1</sup> n<sub>i</sub> 2<sup>i</sup> = n. Although each individual array is sorted, elements in different arrays bear no particular relationship to each other.

<a id="b10"></a>

<strong><em>a.</em></strong> Describe how to perform the SEARCH operation for this data structure. Analyze its worst-case running time.

<a id="b11"></a>

<strong><em>b.</em></strong> Describe how to perform the INSERT operation. Analyze its worst-case and amortized running times, assuming that the only operations are INSERT and SEARCH.

<a id="b12"></a>

<strong><em>c.</em></strong> Describe how to implement DELETE. Analyze its worst-case and amortized running times, assuming that there can be DELETE, INSERT, and SEARCH operations.

<a id="b13"></a>

<strong><em>16-3 Amortized weight-balanced trees</em></strong>

<a id="b14"></a>

Consider an ordinary binary search tree augmented by adding to each node <em>x</em> the attribute <em>x</em>.<em>size</em>, which gives the number of keys stored in the subtree rooted at <em>x</em>. Let <em>α</em> be a constant in the range 1/2 ≤ <em>α</em> &lt; 1. We say that a given node <em>x</em> is <strong><em>α</em></strong><strong><em>-balanced</em></strong> if <em>x</em>.<em>left</em>.<em>size</em> ≤ <em>α</em> · <em>x</em>.<em>size</em> and <em>x</em>.<em>right</em>.<em>size</em> ≤ <em>α</em> · <em>x</em>.<em>size</em>. The tree as a whole is <strong><em>α</em></strong><strong><em>-balanced</em></strong> if every node in the tree is <em>α</em>-balanced. The following amortized approach to maintaining weight-balanced trees was suggested by G. Varghese.

<a id="b15"></a>

<strong><em>a.</em></strong> A 1/2-balanced tree is, in a sense, as balanced as it can be. Given a node <em>x</em> in an arbitrary binary search tree, show how to rebuild the subtree rooted at <em>x</em> so that it becomes 1/2-balanced. Your algorithm should run in Θ(<em>x</em>.<em>size</em>) time, and it can use <em>O</em>(<em>x</em>.<em>size</em>) auxiliary storage.

<a id="b16"></a>

<strong><em>b.</em></strong> Show that performing a search in an <em>n</em>-node <em>α</em>-balanced binary search tree takes <em>O</em>(lg <em>n</em>) worst-case time.

<a id="b17"></a>

For the remainder of this problem, assume that the constant <em>α</em> is strictly greater than 1/2. Suppose that you implement INSERT and DELETE as usual for an <em>n</em>-node binary search tree, except that after every such operation, if any node in the tree is no longer <em>α</em>-balanced, then you “rebuild” the subtree rooted at the highest such node in the tree so that it becomes 1/2-balanced.

<a id="b18"></a>

We’ll analyze this rebuilding scheme using the potential method. For a node <em>x</em> in a binary search tree <em>T</em>, define

<a id="b19"></a>

$$
\Delta (x) = |x.\mathrm{left}.\mathrm{size} - x.\mathrm{right}.\mathrm{size}|.
$$

<a id="b20"></a>

Define the potential of <em>T</em> as

<a id="b21"></a>

$$
\Phi(T)=c\sum_{x\in T:\Delta(x)\ge2}\Delta(x)\,,
$$

<a id="b22"></a>

where <em>c</em> is a sufficiently large constant that depends on <em>α</em>.

<a id="b23"></a>

<strong><em>c.</em></strong> Argue that any binary search tree has nonnegative potential and also that a 1/2-balanced tree has potential 0.

<a id="b24"></a>

<strong><em>d.</em></strong> Suppose that <em>m</em> units of potential can pay for rebuilding an <em>m</em>-node subtree. How large must <em>c</em> be in terms of <em>α</em> in order for it to take <em>O</em>(1) amortized time to rebuild a subtree that is not <em>α</em>-balanced?

<a id="b25"></a>

<strong><em>e.</em></strong> Show that inserting a node into or deleting a node from an <em>n</em>-node <em>α</em>-balanced tree costs <em>O</em>(lg <em>n</em>) amortized time.

<a id="b26"></a>

<strong><em>16-4 The cost of restructuring red-black trees</em></strong>

[Solution](clrs-sup-3-s-16-4.md#b0) · [Manual](clrs-sup-2-s-16-4.md#b0)

<a id="b27"></a>

There are four basic operations on red-black trees that perform <strong><em>structural modifications</em></strong>: node insertions, node deletions, rotations, and color changes. We have seen that RB-INSERT and RB-DELETE use only <em>O</em>(1) rotations, node insertions, and node deletions to maintain the red-black properties, but they may make many more color changes.

<a id="b28"></a>

<strong><em>a.</em></strong> Describe a legal red-black tree with <em>n</em> nodes such that calling RB-INSERT to add the (<em>n</em> + 1)st node causes Ω(lg <em>n</em>) color changes. Then describe a legal red-black tree with <em>n</em> nodes for which calling RB-DELETE on a particular node causes Ω(lg <em>n</em>) color changes.

<a id="b29"></a>

Although the worst-case number of color changes per operation can be logarithmic, you will prove that any sequence of <em>m</em> RB-INSERT and RB-DELETE operations on an initially empty red-black tree causes <em>O</em>(<em>m</em>) structural modifications in the worst case.

<a id="b30"></a>

<strong><em>b.</em></strong> Some of the cases handled by the main loop of the code of both RB-INSERT-FIXUP and RB-DELETE-FIXUP are <strong><em>terminating</em></strong>: once encountered, they cause the loop to terminate after a constant number of additional operations. For each of the cases of RB-INSERT-FIXUP and RB-DELETE-FIXUP, specify which are terminating and which are not. (<em>Hint</em>: Look at [Figures 13.5](clrs-13-3.md#b24), [13.6](clrs-13-3.md#b26), and [13.7](clrs-13-4.md#b26) in [Sections 13.3](clrs-13-3.md) and [13.4](clrs-13-4.md).)

<a id="b31"></a>

You will first analyze the structural modifications when only insertions are performed. Let <em>T</em> be a red-black tree, and define Φ(<em>T</em>) to be the number of red nodes in <em>T</em>. Assume that one unit of potential can pay for the structural modifications performed by any of the three cases of RB-INSERT-FIXUP.

<a id="b32"></a>

<strong><em>c.</em></strong> Let <em>T</em>′ be the result of applying Case 1 of RB-INSERT-FIXUP to <em>T</em>. Argue that Φ(<em>T</em>′) = Φ(<em>T</em>) − 1.

<a id="b33"></a>

<strong><em>d.</em></strong> We can break the operation of the RB-INSERT procedure into three parts. List the structural modifications and potential changes resulting from lines 1–16 of RB-INSERT, from nonterminating cases of RB-INSERT-FIXUP, and from terminating cases of RB-INSERT-FIXUP.

<a id="b34"></a>

<strong><em>e.</em></strong> Using part (d), argue that the amortized number of structural modifications performed by any call of RB-INSERT is <em>O</em>(1).

<a id="b35"></a>

Next you will prove that there are <em>O</em>(<em>m</em>) structural modifications when both insertions and deletions occur. Define, for each node <em>x</em>,

<a id="b36"></a>

$$
w(x)=\begin{cases}0&\text{if }x\text{ is red}\,,\\1&\text{if }x\text{ is black and has no red children}\,,\\0&\text{if }x\text{ is black and has one red child}\,,\\2&\text{if }x\text{ is black and has two red children}\,.\end{cases}
$$

<a id="b37"></a>

Now redefine the potential of a red-black tree <em>T</em> as

<a id="b38"></a>

$$
\Phi(T)=\sum_{x\in T}w(x)\,,
$$

<a id="b39"></a>

and let <em>T</em>′ be the tree that results from applying any nonterminating case of RB-INSERT-FIXUP or RB-DELETE-FIXUP to <em>T</em>.

<a id="b40"></a>

<strong><em>f.</em></strong> Show that Φ(<em>T</em>′) ≤ Φ(<em>T</em>) − 1 for all nonterminating cases of RB-INSERT-FIXUP. Argue that the amortized number of structural modifications performed by any call of RB-INSERT-FIXUP is <em>O</em>(1).

<a id="b41"></a>

<strong><em>g.</em></strong> Show that Φ(<em>T</em>′) ≤ Φ(<em>T</em>) − 1 for all nonterminating cases of RB-DELETE-FIXUP. Argue that the amortized number of structural modifications performed by any call of RB-DELETE-FIXUP is <em>O</em>(1).

<a id="b42"></a>

<strong><em>h.</em></strong> Complete the proof that in the worst case, any sequence of <em>m</em> RB-INSERT and RB-DELETE operations performs <em>O</em>(<em>m</em>) structural modifications.
