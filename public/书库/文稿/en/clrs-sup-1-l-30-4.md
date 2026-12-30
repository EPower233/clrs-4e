# FFT circuits

Source pages 302–305 · [中文](../zh/clrs-sup-1-l-30-4.md) · [目录](../目录.md)

[Textbook](clrs-30-3.md#b0)

<a id="b0"></a>

- Because FFT’s applications in signal processing require fast speed, often implemented as a circuit in hardware.

<a id="b1"></a>

- FFT’s divide-and-conquer structure allows for a circuit with a parallel structure.

<a id="b2"></a>

- The circuit <strong><em>depth</em></strong> (maximum number of computational elements between any output and any input that can reach it) is Θ(lg n).

<a id="b3"></a>

### Butterfly operations

<a id="b4"></a>

In the <strong>for</strong> loop of the FFT procedure, the value ω<sup>k</sup><sub>n</sub> y<sup>odd</sup><sub>k</sub> is computed twice per iteration, in the lines y<sub>k</sub> = y<sup>even</sup><sub>k</sub> + ω y<sup>odd</sup><sub>k</sub> and y<sub>k +(n/2)</sub> = y<sup>even</sup><sub>k</sub> − ω y<sup>odd</sup><sub>k</sub>. An optimizing compiler would produce code that evaluates this <strong><em>common subexpression</em></strong> just once, storing its value into a temporary variable, so that the two lines would be treated like the three lines

<a id="b5"></a>

$$
\begin{aligned}&t=\omega y^{\text{odd}}_{k}\\&y_{k}=y^{\text{even}}_{k}+t\\&y_{k+\left(\frac{n}{2}\right)}=y^{\text{even}}_{k}-t\end{aligned}
$$

<a id="b6"></a>

This is called the <strong><em>butterfly operation</em></strong>.

<a id="b7"></a>

The figure below on the left shows the circuit for the butterfly operation, with two input values entering from the left, the twiddle factor ω<sup>k</sup><sub>n</sub> multiplied by y<sup>odd</sup><sub>k</sub>, and the sum and difference output on the right. The right figure shows a simplified drawing of a butterfly operation.

<a id="b8"></a>

![Diagram from FFT circuits](../../assets/supfig/c128.svg)

<a id="b9"></a>

### Recursive circuit structure

<a id="b10"></a>

Recall that the FFT procedure follows the divide-and-conquer strategy:

<a id="b11"></a>

<strong>Divide</strong> the n-element input vector into its n/2 even-indexed and n/2 odd-indexed elements.

<a id="b12"></a>

<strong>Conquer</strong> by recursively computing the DFTs of the two subproblems, each of size n/2.

<a id="b13"></a>

<strong>Combine</strong> by performing n/2 butterfly operations. These butterfly operations work with twiddle factors ω<sup>0</sup><sub>n</sub>, ω<sup>1</sup><sub>n</sub>, …, ω<sup>n/2−1</sup><sub>n</sub>.

<a id="b14"></a>

The circuit below shows the schema for the conquer and combine steps for an FFT circuit FFT<sub>n</sub> with n inputs and n outputs.

<a id="b15"></a>

- The inputs enter from the left, and the outputs exit from the right.

<a id="b16"></a>

- The input values first go through two FFT<sub>n/2</sub> circuits, which are also constructed recursively.

<a id="b17"></a>

- The values produced by the two FFT<sub>n/2</sub> circuits go into n/2 butterfly circuits, which combine the results.

<a id="b18"></a>

- The base case occurs when n = 1, where the one output value is equal to the one input value, so an FFT<sub>1</sub> circuit would do nothing.

<a id="b19"></a>

![Diagram from FFT circuits](../../assets/supfig/c129.svg)

<a id="b20"></a>

### Permuting the inputs

<a id="b21"></a>

How does the circuit incorporate the divide step?

<a id="b22"></a>

<strong><em>Idea:</em></strong> Understand how input vectors to the various recursive calls of the FFT procedure relate to the original input vector in order to emulate the divide step at the start for all levels of recursion.

<a id="b23"></a>

The tree of input vectors to the recursive calls of the FFT procedure for n = 8:

<a id="b24"></a>

![Diagram from FFT circuits](../../assets/supfig/c130.svg)

<a id="b25"></a>

Intuition from looking at the tree:

<a id="b26"></a>

- Arrange the elements of the initial vector a into the order in which they appear in the leaves, then trace the execution of the FFT procedure bottom up instead of top down.

<a id="b27"></a>

- Take the elements in pairs, compute the DFT of each pair using one butterfly operation, and replace the pair with its DFT.

<a id="b28"></a>

- The vector then holds n/2 2-element DFTs.

<a id="b29"></a>

- Next, take these n/2 DFTs in pairs and compute the DFT of the four vector elements they come from by executing two butterfly operations, replacing two 2-element DFTs with one 4-element DFT.

<a id="b30"></a>

- The vector then holds n/4 4-element DFTs.

<a id="b31"></a>

- Continue in this manner until the vector holds two (n/2)-element DFTs, which n/2 butterfly operations combine into the final n-element DFT.

<a id="b32"></a>

Therefore, can start with the elements of the initial vector a, rearranged as in the leaves of the tree, and then feed them directly into a circuit that follows the schema described in the previous figure.

<a id="b33"></a>

The order in which the leaves appear in the tree is a <strong><em>bit-reversal permutation</em></strong>: Let rev(k) be the lg n-bit integer formed by reversing the bits of the binary representation of k. Vector element a<sub>k</sub> moves to position rev(k).

<a id="b34"></a>

<strong><em>Example:</em></strong> In the above tree, the leaves appear in the order 0, 4, 2, 6, 1, 5, 3, 7. This sequence in binary is 000, 100, 010, 110, 001, 101, 011, 111. Can obtain it by reversing the bits of each number in the sequence 0, 1, 2, 3, 4, 5, 6, 7 or, in binary, 000, 001, 010, 011, 100, 101, 110, 111.

> 校注　位逆序前的十进制序列在 4 和 6 之间漏印了 5。下方对应的三位二进制序列中保留了 101。

<a id="b35"></a>

Generally, at the top level of the tree, indices whose low-order bit is 0 go into the left subtree and indices whose low-order bit is 1 go into the right subtree. Strip off the low-order bit at each level, and continue this process down the tree, until reaching the order given by the bit-reversal permutation at the leaves.

<a id="b36"></a>

### The full FFT circuit

<a id="b37"></a>

![Diagram from FFT circuits](../../assets/supfig/c131.svg)

<a id="b38"></a>

The above figure shows the entire FFT circuit for n = 8.

<a id="b39"></a>

- Begins with a bit-reversal permutation of the inputs.

<a id="b40"></a>

- Then, there are lg n stages, each consisting of n/2 butterflies executed in parallel, which is possible since the butterfly operations at each level of recursion are independent.

<a id="b41"></a><a id="b42"></a>

- Assuming each butterfly circuit has constant depth, the full circuit has depth $\Theta (\lg  n)$.

<a id="b43"></a>

- For s = 1, 2, …, lg n, stage s consists of n/2<sup>s</sup> groups of butterflies, with 2<sup>s −1</sup> butterflies per group.

<a id="b44"></a>

- The twiddle factors in stage s are ω<sup>0</sup><sub>m</sub>, ω<sup>1</sup><sub>m</sub>, …, ω<sup>m/2−1</sup><sub>m</sub>, where m = 2<sup>s</sup>.
