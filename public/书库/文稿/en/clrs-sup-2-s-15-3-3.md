# Solution to Exercise 15.3-3

Source page 407 · [中文](../zh/clrs-sup-2-s-15-3-3.md) · [目录](../目录.md)

[Question](clrs-15-3.md#b62)

<a id="b0"></a>

An optimal Huffman code for the first 8 Fibonacci numbers:

<a id="b1"></a>

| frequency | character | codeword |
| --- | --- | --- |
| 1 | `a` | 0000000 |
| 1 | `b` | 0000001 |
| 2 | `c` | 000001 |
| 3 | `d` | 00001 |
| 5 | `e` | 0001 |
| 8 | `f` | 001 |
| 13 | `g` | 01 |
| 21 | `h` | 1 |

<a id="b2"></a>

In general, after merging i nodes, the tree is a rightgoing spine of internal nodes, with each internal node having a leaf as its left child and the deepest internal node having `a` and `b` as its children. The frequency in the root after merging i nodes is F<sub>i +2</sub> − 1, which can be shown by induction. Since F<sub>i +2</sub> − 1 = F<sub>i</sub> + F<sub>i +1</sub> − 1 and the character with frequency F<sub>i</sub> has already been merged after merging i nodes, the next merge takes the root with frequency F<sub>i +2</sub> − 1 and the character with frequency F<sub>i +1</sub>.

<a id="b3"></a>

To generalize the code for the first n Fibonacci numbers, the code for the character with frequency F<sub>i</sub> is 0<sup>n−1</sup> if i = 1 and 0<sup>n−i</sup>1 if i ≥ 2, where 0<sup>j</sup> represents a string of j 0s.
