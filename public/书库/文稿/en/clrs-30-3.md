# 30.3 FFT circuits

Source pages 1152–1157 · [中文](../zh/clrs-30-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-30-4.md#b0) · [Manual](clrs-sup-2-l-30-4.md#b0)

参校 · 中文第 3 版 · 30.3 高效FFT实现 · 第 550 页

<a id="b0"></a>

Many of the FFT’s applications in signal processing require the utmost speed, and so the FFT is often implemented as a circuit in hardware. The FFT’s divide-and-conquer structure enables the circuit to have a parallel structure so that the <strong><em>depth</em></strong> of the circuit—the maximum number of computational elements between any output and any input that can reach it—is Θ(lg <em>n</em>). Moreover, the structure of the FFT circuit has several interesting mathematical properties, which we won’t go into here.

<a id="b1"></a>

### Butterfly operations

<a id="b2"></a>

Notice that the <strong>for</strong> loop of lines 9–12 of the FFT procedure computes the value ω<sub>n</sub><sup>k</sup> y<sub>k</sub><sup>odd</sup> twice per iteration: once in line 10 and once in line 11. A good optimizing compiler produces code that evaluates this <strong><em>common subexpression</em></strong> just once, storing its value into a temporary variable, so that lines 10–11 are treated like the three lines

<a id="b3"></a>

```
t = ω y_{k}^{odd}
y_{k} = y_{k}^{even} + t
y_{k+(n/2)} = y_{k}^{even} − t
```

<a id="b4"></a>

This operation, multiplying the twiddle factor ω = ω<sub>n</sub><sup>k</sup> by y<sub>k</sub><sup>odd</sup>, storing the product into the temporary variable <em>t</em>, and adding and subtracting <em>t</em> from y<sub>k</sub><sup>even</sup>, is known as a <strong><em>butterfly operation</em></strong>. [Figure 30.3](clrs-30-3.md#b5) shows it as a circuit, and you can see how it vaguely resembles the shape of a butterfly. (Although less colorfully, it could have been called a “bowtie” operation.)

<a id="b5"></a>

![Figure 30.3 A circuit for a butterfly operation. (a) The two input values enter from th…](../../assets/credB2/fig-30-3.svg)

<a id="b6"></a>

<strong>[Figure 30.3](clrs-30-3.md#b5)</strong> A circuit for a butterfly operation. <strong>(a)</strong> The two input values enter from the left, the twiddle factor ω<sub>n</sub><sup>k</sup> is multiplied by y<sub>k</sub><sup>odd</sup>, and the sum and difference are output on the right. <strong>(b)</strong> A simplified drawing of a butterfly operation, which we’ll use when drawing the parallel FFT circuit.

<a id="b7"></a>

![Figure 30.4 The schema for the conquer and combine steps of an n-input, n-output FFT ci…](../../assets/credB2/fig-30-4.svg)

<a id="b8"></a>

<strong>[Figure 30.4](clrs-30-3.md#b7)</strong> The schema for the conquer and combine steps of an <em>n</em>-input, <em>n</em>-output FFT circuit, FFT<sub><em>n</em></sub>, shown for <em>n</em> = 8. Inputs enter from the left, and outputs exit from the right. The input values first go through two FFT<sub><em>n</em>/2</sub> circuits, and then <em>n</em>/2 butterfly circuits combine the results. Only the top and bottom wires entering a butterfly interact with it: wires that pass through the middle of a butterfly do not affect that butterfly, nor are their values changed by that butterfly.

<a id="b9"></a>

### Recursive circuit structure

<a id="b10"></a>

The FFT procedure follows the divide-and-conquer strategy that we first saw in [Section 2.3.1](clrs-2-3.md#b2):

<a id="b11"></a>

<strong>Divide</strong> the <em>n</em>-element input vector into its <em>n</em>/2 even-indexed and <em>n</em>/2 odd-indexed elements.

<a id="b12"></a>

<strong>Conquer</strong> by recursively computing the DFTs of the two subproblems, each of size <em>n</em>/2.

<a id="b13"></a>

<strong>Combine</strong> by performing <em>n</em>/2 butterfly operations. These butterfly operations work with twiddle factors ω<sub>n</sub><sup>0</sup>, ω<sub>n</sub><sup>1</sup>, …, ω<sub>n</sub><sup>n/2−1</sup>.

<a id="b14"></a>

The circuit schema in [Figure 30.4](clrs-30-3.md#b7) follows the conquer and combine steps of this pattern for an FFT circuit with <em>n</em> inputs and <em>n</em> outputs, denoted by FFT<sub><em>n</em></sub>. Each line is a wire that carries a value. Inputs enter from the left, one per wire, and outputs exit from the right. The conquer step runs the inputs through two FFT<sub><em>n</em>/2</sub> circuits, which are also constructed recursively. The values produced by the two FFT<sub><em>n</em>/2</sub> circuits feed into <em>n</em>/2 butterfly circuits, with twiddle factors ω<sub>n</sub><sup>0</sup>, ω<sub>n</sub><sup>1</sup>, …, ω<sub>n</sub><sup>n/2</sup> − 1, to combine the results. The base case of the recursion occurs when <em>n</em> = 1, where the sole output value equals the sole input value. An FFT<sub>1</sub> circuit, therefore, does nothing, and so the smallest nontrivial FFT circuit is FFT<sub>2</sub>, a single butterfly operation whose twiddle factor is ω<sub>2</sub><sup>0</sup> = 1 .

<a id="b15"></a>

![Figure 30.5 The tree of input vectors to the recursive calls of the FFT procedure. The …](../../assets/credC3/fig-158.svg)

<a id="b16"></a>

<strong>[Figure 30.5](clrs-30-3.md#b15)</strong> The tree of input vectors to the recursive calls of the FFT procedure. The initial invocation is for <em>n</em> = 8.

<a id="b17"></a>

### Permuting the inputs

<a id="b18"></a>

How does the divide step enter into the circuit design? Let’s examine how input vectors to the various recursive calls of the FFT procedure relate to the original input vector, so that the circuit can emulate the divide step at the start for all levels of recursion. [Figure 30.5](clrs-30-3.md#b15) arranges the input vectors to the recursive calls in an invocation of FFT in a tree structure, where the initial call is for <em>n</em> = 8. The tree has one node for each call of the procedure, labeled by the elements of the initial call as they appear in the corresponding input vector. Each FFT invocation makes two recursive calls, unless it has received a 1-element vector. The first call appears in the left child, and the second call appears in the right child.

<a id="b19"></a>

Looking at the tree, observe that if you arrange the elements of the initial vector <em>a</em> into the order in which they appear in the leaves, you can trace the execution of the FFT procedure, but bottom up instead of top down. First, take the elements in pairs, compute the DFT of each pair using one butterfly operation, and replace the pair with its DFT. The vector then holds <em>n</em>/2 two-element DFTs. Next, take these <em>n</em>/2 DFTs in pairs and compute the DFT of the four vector elements they come from by executing two butterfly operations, replacing two two-element DFTs with one four-element DFT. The vector then holds <em>n</em>/4 four-element DFTs. Continue in this manner until the vector holds two (<em>n</em>/2)-element DFTs, which <em>n</em>/2 butterfly operations combine into the final <em>n</em>-element DFT. In other words, you can start with the elements of the initial vector <em>a</em>, but rearranged as in the leaves of [Figure 30.5](clrs-30-3.md#b15), and then feed them directly into a circuit that follows the schema in [Figure 30.4](clrs-30-3.md#b7).

<a id="b20"></a>

Let’s think about the permutation that rearranges the input vector. The order in which the leaves appear in [Figure 30.5](clrs-30-3.md#b15) is a <strong><em>bit-reversal permutation</em></strong>. That is, letting rev(<em>k</em>) be the lg <em>n</em>-bit integer formed by reversing the bits of the binary representation of <em>k</em>, then vector element <em>a</em><sub><em>k</em></sub> moves to position rev(<em>k</em>). In [Figure 30.5](clrs-30-3.md#b15), for example, the leaves appear in the order 0, 4, 2, 6, 1, 5, 3, 7. This sequence in binary is 000, 100, 010, 110, 001, 101, 011, 111, and you can obtain it by reversing the bits of each number in the sequence 0, 1, 2, 3, 4, 6, 7 or, in binary, 000, 001, 010, 011, 100, 101, 110, 111. To see in general that the input vector should be rearranged by a bit-reversal permutation, note that at the top level of the tree, indices whose low-order bit is 0 go into the left subtree and indices whose low-order bit is 1 go into the right subtree. Stripping off the low-order bit at each level, continue this process down the tree, until you get the order given by the bit-reversal permutation at the leaves.

<a id="b21"></a>

### The full FFT circuit

<a id="b22"></a>

[Figure 30.6](clrs-30-3.md#b27) depicts the entire circuit for <em>n</em> = 8. The circuit begins with a bit-reversal permutation of the inputs, followed by lg <em>n</em> stages, each stage consisting of <em>n</em>/2 butterflies executed in parallel. Assuming that each butterfly circuit has constant depth, the full circuit has depth Θ(lg <em>n</em>). The butterfly operations at each level of recursion in the FFT procedure are independent, and so the circuit performs them in parallel. The figure shows wires running from left to right, carrying values through the lg <em>n</em> stages. For <em>s</em> = 1, 2, … , lg <em>n</em>, stage <em>s</em> consists of <em>n</em>/2<sup><em>s</em></sup> groups of butterflies, with 2<sup><em>s</em>−1</sup> butterflies per group. The twiddle factors in stage <em>s</em> are ω<sub>m</sub><sup>0</sup>, ω<sub>m</sub><sup>1</sup>, …, ω<sub>m</sub><sup>m/2−1</sup>, where <em>m</em> = 2<sup><em>s</em></sup>.

<a id="b23"></a>

### Exercises

<a id="b24"></a>

<strong>30.3-1</strong> Show the values on the wires for each butterfly input and output in the FFT circuit of [Figure 30.6](clrs-30-3.md#b27), given the input vector (0, 2, 3, −1, 4, 5, 7, 9).

<a id="b25"></a>

<strong>30.3-2</strong> Consider an FFT<sub><em>n</em></sub> circuit, such as in [Figure 30.6](clrs-30-3.md#b27), with wires 0, 1, … , <em>n</em>−1 (wire <em>j</em> has output <em>y</em><sub><em>j</em></sub>) and stages numbered as in the figure. Stage <em>s</em>, for <em>s</em> = 1, 2 … , lg <em>n</em>, consists of <em>n</em>/2<sup><em>s</em></sup> groups of butterflies. Which two wires are inputs and outputs for the <em>j</em>th butterfly circuit in the <em>g</em>th group in stage <em>s</em>?

<a id="b26"></a>

<strong>30.3-3</strong> Consider a <em>b</em>-bit integer <em>k</em> in the range 0 ≤ <em>k</em> &lt; 2<sup><em>b</em></sup>. Treating <em>k</em> as a <em>b</em>-element vector over {0, 1}, describe a <em>b</em> × <em>b</em> matrix <em>M</em> such that the matrix-vector product <em>Mk</em> is the binary representation of rev(<em>k</em>).

[Solution](clrs-sup-3-s-30-3-3.md#b0) · [Manual](clrs-sup-2-s-30-3-3.md#b0)

<a id="b27"></a>

![Figure 30.6 A full circuit that computes the FFT in parallel, here shown for n = 8 inpu…](../../assets/credB2/fig-30-6-en.svg)

<a id="b28"></a>

<strong>[Figure 30.6](clrs-30-3.md#b27)</strong> A full circuit that computes the FFT in parallel, here shown for <em>n</em> = 8 inputs. It has lg <em>n</em> stages, and each stage comprises <em>n</em>/2 butterflies that can operate in parallel. As in [Figure 30.4](clrs-30-3.md#b7), only the top and bottom wires entering a butterfly interact with it. For example, the top butterfly in stage 2 has inputs and outputs only on wires 0 and 2 (the wires with outputs <em>y</em><sub>0</sub> and <em>y</em><sub>2</sub>, respectively). This circuit has depth Θ(lg <em>n</em>) and performs Θ(<em>n</em> lg <em>n</em>) butterfly operations altogether.

<a id="b29"></a>

<strong>30.3-4</strong> Write pseudocode for the procedure BIT-REVERSE-PERMUTATION(<em>a</em>, <em>n</em>), which performs the bit-reversal permutation on a vector <em>a</em> of length <em>n</em> in-place. Assume that you may call the procedure BIT-REVERSE-OF(<em>k</em>, <em>b</em>), which returns an integer that is the <em>b</em>-bit reversal of the nonnegative integer <em>k</em>, where 0 ≤ <em>k</em> &lt; 2<sup><em>b</em></sup>.

[Solution](clrs-sup-3-s-30-3-4.md#b0) · [Manual](clrs-sup-2-s-30-3-4.md#b0)

<a id="b30"></a>

<strong>★ 30.3-5</strong> Suppose that the adders within the butterfly operations of a given FFT circuit sometimes fail in such a manner that they always produce a 0 output, independent of their inputs. In addition, suppose that exactly one adder has failed, but you don’t know which one. Describe how you can identify the failed adder by supplying inputs to the overall FFT circuit and observing the outputs. How efficient is your method?
