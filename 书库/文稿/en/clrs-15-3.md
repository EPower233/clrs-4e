# 15.3 Huffman codes

原版第 570–581 页 · [中文](../zh/clrs-15-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 16.3 赫夫曼编码](../../references/clrs.pdf#page=259)

<a id="b0"></a>

Huffman codes compress data well: savings of 20% to 90% are typical, depending on the characteristics of the data being compressed. The data arrive as a sequence of characters. Huffman’s greedy algorithm uses a table giving how often each character occurs (its frequency) to build up an optimal way of representing each character as a binary string.

<a id="b1"></a>

Suppose that you have a 100,000-character data file that you wish to store compactly and you know that the 6 distinct characters in the file occur with the frequencies given by [Figure 15.4](clrs-15-3.md#b3). The character `a` occurs 45,000 times, the character `b` occurs 13,000 times, and so on.

<a id="b2"></a>

You have many options for how to represent such a file of information. Here, we consider the problem of designing a <strong><em>binary character code</em></strong> (or <strong><em>code</em></strong> for short) in which each character is represented by a unique binary string, which we call a <strong><em>codeword</em></strong>. If you use a <strong><em>fixed-length code</em></strong>, you need ⌈lg <em>n</em>⌉ bits to represent <em>n</em> ≥ 2 characters. For 6 characters, therefore, you need 3 bits: `a` = 000, `b` = 001, `c` = 010, `d` = 011, `e` = 100, and `f` = 101. This method requires 300,000 bits to encode the entire file. Can you do better?

<a id="b3"></a>

|   | a | b | c | d | e | f |
| --- | --- | --- | --- | --- | --- | --- |
| Frequency (in thousands) | 45 | 13 | 12 | 16 | 9 | 5 |
| Fixed-length codeword | 000 | 001 | 010 | 011 | 100 | 101 |
| Variable-length codeword | 0 | 101 | 100 | 111 | 1101 | 1100 |

<a id="b4"></a>

<strong>[Figure 15.4](clrs-15-3.md#b3)</strong> A character-coding problem. A data file of 100,000 characters contains only the characters `a`–`f`, with the frequencies indicated. With each character represented by a 3-bit codeword, encoding the file requires 300,000 bits. With the variable-length code shown, the encoding requires only 224,000 bits.

<a id="b5"></a>

A <strong><em>variable-length code</em></strong> can do considerably better than a fixed-length code. The idea is simple: give frequent characters short codewords and infrequent characters long codewords. [Figure 15.4](clrs-15-3.md#b3) shows such a code. Here, the 1-bit string 0 represents `a`, and the 4-bit string 1100 represents

<a id="b6"></a>

`f`. This code requires

<a id="b7"></a>

(45 · 1 + 13 · 3 + 12 · 3 + 16 · 3 + 9 · 4 + 5 · 4) · 1,000 = 224,000 bits

<a id="b8"></a>

to represent the file, a savings of approximately 25%. In fact, this is an optimal character code for this file, as we shall see.

<a id="b9"></a>

### Prefix-free codes

<a id="b10"></a>

We consider here only codes in which no codeword is also a prefix of some other codeword. Such codes are called <strong><em>prefix-free codes</em></strong>. Although we won’t prove it here, a prefix-free code can always achieve the optimal data compression among any character code, and so we suffer no loss of generality by restricting our attention to prefix-free codes.

<a id="b11"></a>

Encoding is always simple for any binary character code: just concatenate the codewords representing each character of the file. For example, with the variable-length prefix-free code of [Figure 15.4](clrs-15-3.md#b3), the 4-character file `face` has the encoding 1100 · 0 · 100 · 1101 = 110001001101, where “·” denotes concatenation.

<a id="b12"></a>

Prefix-free codes are desirable because they simplify decoding. Since no codeword is a prefix of any other, the codeword that begins an encoded file is unambiguous. You can simply identify the initial codeword, translate it back to the original character, and repeat the decoding process on the remainder of the encoded file. In our example, the string 100011001101 parses uniquely as 100 · 0 · 1100 · 1101, which decodes to `cafe`.

<a id="b13"></a>

![Figure 15.5 Trees corresponding to the coding schemes in Figure 15.4. Each leaf is labe…](../../assets/clrs/i8807.jpg)

<a id="b14"></a>

<strong>[Figure 15.5](clrs-15-3.md#b13)</strong> Trees corresponding to the coding schemes in [Figure 15.4](clrs-15-3.md#b3). Each leaf is labeled with a character and its frequency of occurrence. Each internal node is labeled with the sum of the frequencies of the leaves in its subtree. All frequencies are in thousands. <strong>(a)</strong> The tree corresponding to the fixed-length code `a` = 000, `b` = 001, `c` = 010, `d` = 011, `e` = 100, `f` = 101. <strong>(b)</strong> The tree corresponding to the optimal prefix-free code `a` = 0, `b` = 101, `c` = 100, `d` = 111, `e` = 1101, `f` = 1100.

<a id="b15"></a>

The decoding process needs a convenient representation for the prefix-free code so that you can easily pick off the initial codeword. A binary tree whose leaves are the given characters provides one such representation. Interpret the binary codeword for a character as the simple path from the root to that character, where 0 means “go to the left child” and 1 means “go to the right child.” [Figure 15.5](clrs-15-3.md#b13) shows the trees for the two codes of our example. Note that these are not binary search trees, since the leaves need not appear in sorted order and internal nodes do not contain character keys.

<a id="b16"></a>

An optimal code for a file is always represented by a <em>full</em> binary tree, in which every nonleaf node has two children (see [Exercise 15.3-2](clrs-15-3.md#b61)). The fixed-length code in our example is not optimal since its tree, shown in [Figure 15.5](clrs-15-3.md#b13)(a), is not a full binary tree: it contains codewords beginning with 10, but none beginning with 11. Since we can now restrict our attention to full binary trees, we can say that if <em>C</em> is the alphabet from which the characters are drawn and all character frequencies are positive, then the tree for an optimal prefix-free code has exactly |<em>C</em> | leaves, one for each letter of the alphabet, and exactly |<em>C</em> | − 1 internal nodes (see [Exercise B.5-3](clrs-b-5.md#b48) on page 1175).

<a id="b17"></a>

Given a tree <em>T</em> corresponding to a prefix-free code, we can compute the number of bits required to encode a file. For each character <em>c</em> in the alphabet <em>C</em>, let the attribute <em>c</em>.<em>freq</em> denote the frequency of <em>c</em> in the file and let <em>d</em><sub><em>T</em></sub>(<em>c</em>) denote the depth of <em>c</em>’s leaf in the tree. Note that <em>d</em><sub><em>T</em></sub> (<em>c</em>) is also the length of the codeword for character <em>c</em>. The number of bits required to encode a file is thus

<a id="b18"></a>

<math displaystyle="true"><mi>B</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mrow><mi>c</mi><mo>∈</mo><mi>C</mi></mrow></munder><mi>c</mi><mo lspace="0" rspace="0">.</mo><mi>𝑓𝑟𝑒𝑞</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">·</mo><msub><mi>d</mi><mi>T</mi></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>c</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>,</mo></math>(15.4)

<a id="b19"></a>

which we define as the <strong><em>cost</em></strong> of the tree <em>T</em>.

<a id="b20"></a>

### Constructing a Huffman code

<a id="b21"></a>

Huffman invented a greedy algorithm that constructs an optimal prefix-free code, called a <strong><em>Huffman code</em></strong> in his honor. In line with our observations in [Section 15.2](clrs-15-2.md), its proof of correctness relies on the greedy-choice property and optimal substructure. Rather than demonstrating that these properties hold and then developing pseudocode, we present the pseudocode first. Doing so will help clarify how the algorithm makes greedy choices.

<a id="b22"></a>

The procedure HUFFMAN assumes that <em>C</em> is a set of <em>n</em> characters and that each character <em>c</em> ∈ <em>C</em> is an object with an attribute <em>c</em>.<em>freq</em> giving its frequency. The algorithm builds the tree <em>T</em> corresponding to an optimal code in a bottom-up manner. It begins with a set of |<em>C</em> | leaves and performs a sequence of |<em>C</em> | − 1 “merging” operations to create the final tree. The algorithm uses a min-priority queue <em>Q</em>, keyed on the <em>freq</em> attribute, to identify the two least-frequent objects to merge together. The result of merging two objects is a new object whose frequency is the sum of the frequencies of the two objects that were merged.

<a id="b23"></a>

```
HUFFMAN(C)
 1  n = |C |
 2  Q = C
 3  for i = 1 to n − 1
 4      allocate a new node z
 5      x = EXTRACT-MIN(Q)
 6      y = EXTRACT-MIN(Q)
 7      z.left = x
 8      z.right = y
 9      z.freq = x.freq + y.freq
10      INSERT(Q, z)
11  return EXTRACT-MIN(Q)   // the root of the tree is the only node left
```

<a id="b24"></a>

For our example, Huffman’s algorithm proceeds as shown in [Figure 15.6](clrs-15-3.md#b25). Since the alphabet contains 6 letters, the initial queue size is <em>n</em> = 6, and 5 merge steps build the tree. The final tree represents the optimal prefix-free code. The codeword for a letter is the sequence of edge labels on the simple path from the root to the letter.

<a id="b25"></a>

![Figure 15.6 The steps of Huffman’s algorithm for the frequencies given in Figure 15.4. …](../../assets/clrs/i8821.jpg)

<a id="b26"></a>

<strong>[Figure 15.6](clrs-15-3.md#b25)</strong> The steps of Huffman’s algorithm for the frequencies given in [Figure 15.4](clrs-15-3.md#b3). Each part shows the contents of the queue sorted into increasing order by frequency. Each step merges the two trees with the lowest frequencies. Leaves are shown as rectangles containing a character and its frequency. Internal nodes are shown as circles containing the sum of the frequencies of their children. An edge connecting an internal node with its children is labeled 0 if it is an edge to a left child and 1 if it is an edge to a right child. The codeword for a letter is the sequence of labels on the edges connecting the root to the leaf for that letter. <strong>(a)</strong> The initial set of <em>n</em> = 6 nodes, one for each letter. <strong>(b)–(e)</strong> Intermediate stages. <strong>(f)</strong> The final tree.

<a id="b27"></a>

The HUFFMAN procedure works as follows. Line 2 initializes the min-priority queue <em>Q</em> with the characters in <em>C</em>. The <strong>for</strong> loop in lines 3– 10 repeatedly extracts the two nodes <em>x</em> and <em>y</em> of lowest frequency from the queue and replaces them in the queue with a new node <em>z</em> representing their merger. The frequency of <em>z</em> is computed as the sum of the frequencies of <em>x</em> and <em>y</em> in line 9. The node <em>z</em> has <em>x</em> as its left child and <em>y</em> as its right child. (This order is arbitrary. Switching the left and right child of any node yields a different code of the same cost.) After <em>n</em> − 1 mergers, line 11 returns the one node left in the queue, which is the root of the code tree.

<a id="b28"></a>

The algorithm produces the same result without the variables <em>x</em> and <em>y</em>, assigning the values returned by the EXTRACT-MIN calls directly to <em>z</em>.<em>left</em> and <em>z</em>.<em>right</em> in lines 7 and 8, and changing line 9 to <em>z</em>.<em>freq</em> = <em>z</em>.<em>left</em>.<em>freq</em>+<em>z</em>.<em>right</em>.<em>freq</em>. We’ll use the node names <em>x</em> and <em>y</em> in the proof of correctness, however, so we leave them in.

<a id="b29"></a>

The running time of Huffman’s algorithm depends on how the min-priority queue <em>Q</em> is implemented. Let’s assume that it’s implemented as a binary min-heap (see [Chapter 6](clrs-6.md)). For a set <em>C</em> of <em>n</em> characters, the BUILD-MIN-HEAP procedure discussed in [Section 6.3](clrs-6-3.md) can initialize <em>Q</em> in line 2 in <em>O</em>(<em>n</em>) time. The <strong>for</strong> loop in lines 3–10 executes exactly <em>n</em> − 1 times, and since each heap operation runs in <em>O</em>(lg <em>n</em>) time, the loop contributes <em>O</em>(<em>n</em> lg <em>n</em>) to the running time. Thus, the total running time of HUFFMAN on a set of <em>n</em> characters is <em>O</em>(<em>n</em> lg <em>n</em>).

<a id="b30"></a>

### Correctness of Huffman’s algorithm

<a id="b31"></a>

To prove that the greedy algorithm HUFFMAN is correct, we’ll show that the problem of determining an optimal prefix-free code exhibits the greedy-choice and optimal-substructure properties. The next lemma shows that the greedy-choice property holds.

<a id="b32"></a>

> <strong><em>Lemma 15.2 (Optimal prefix-free codes have the greedy-choice property)</em></strong>

<a id="b33"></a>

Let <em>C</em> be an alphabet in which each character <em>c</em> ∈ <em>C</em> has frequency <em>c</em>.<em>freq</em>. Let <em>x</em> and <em>y</em> be two characters in <em>C</em> having the lowest frequencies. Then there exists an optimal prefix-free code for <em>C</em> in which the codewords for <em>x</em> and <em>y</em> have the same length and differ only in the last bit.

<a id="b34"></a>

<strong><em>Proof</em></strong> The idea of the proof is to take the tree <em>T</em> representing an arbitrary optimal prefix-free code and modify it to make a tree representing another optimal prefix-free code such that the characters <em>x</em> and <em>y</em> appear as sibling leaves of maximum depth in the new tree. In such a tree, the codewords for <em>x</em> and <em>y</em> have the same length and differ only in the last bit.

<a id="b35"></a>

Let <em>a</em> and <em>b</em> be any two characters that are sibling leaves of maximum depth in <em>T</em>. Without loss of generality, assume that <em>a</em>.<em>freq</em> ≤ <em>b</em>.<em>freq</em> and <em>x</em>.<em>freq</em> ≤ <em>y</em>.<em>freq</em>. Since <em>x</em>.<em>freq</em> and <em>y</em>.<em>freq</em> are the two lowest leaf frequencies, in order, and <em>a</em>.<em>freq</em> and <em>b</em>.<em>freq</em> are two arbitrary frequencies, in order, we have <em>x</em>.<em>freq</em> ≤ <em>a</em>.<em>freq</em> and <em>y</em>.<em>freq</em> ≤ <em>b</em>.<em>freq</em>.

<a id="b36"></a>

In the remainder of the proof, it is possible that we could have <em>x</em>.<em>freq</em> = <em>a</em>.<em>freq</em> or <em>y</em>.<em>freq</em> = <em>b</em>.<em>freq</em>, but <em>x</em>.<em>freq</em> = <em>b</em>.<em>freq</em> implies that <em>a</em>.<em>freq</em> = <em>b</em>.<em>freq</em> = <em>x</em>.<em>freq</em> = <em>y</em>.<em>freq</em> (see [Exercise 15.3-1](clrs-15-3.md#b60)), and the lemma would be trivially true. Therefore, assume that <em>x</em><em>.freq</em> ≠ <em>b</em><em>.freq</em>, which means that <em>x</em> ≠ <em>b</em>.

<a id="b37"></a>

![Figure 15.7 An illustration of the key step in the proof of Lemma 15.2. In the optimal …](../../assets/clrs/i8829.jpg)

<a id="b38"></a>

<strong>[Figure 15.7](clrs-15-3.md#b37)</strong> An illustration of the key step in the proof of [Lemma 15.2](clrs-15-3.md#b32). In the optimal tree <em>T</em>, leaves <em>a</em> and <em>b</em> are two siblings of maximum depth. Leaves <em>x</em> and <em>y</em> are the two characters with the lowest frequencies. They appear in arbitrary positions in <em>T</em>. Assuming that <em>x</em> ≠ <em>b</em>, swapping leaves <em>a</em> and <em>x</em> produces tree <em>T</em>′, and then swapping leaves <em>b</em> and <em>y</em> produces tree <em>T</em> ″. Since each swap does not increase the cost, the resulting tree <em>T</em> ″ is also an optimal tree.

<a id="b39"></a>

As [Figure 15.7](clrs-15-3.md#b37) shows, imagine exchanging the positions in <em>T</em> of <em>a</em> and <em>x</em> to produce a tree <em>T</em>′, and then exchanging the positions in <em>T</em>′ of <em>b</em> and <em>y</em> to produce a tree <em>T</em>″ in which <em>x</em> and <em>y</em> are sibling leaves of maximum depth. (Note that if <em>x</em> = <em>b</em> but <em>y</em> ≠ <em>a</em>, then tree <em>T</em> ″ does not have <em>x</em> and <em>y</em> as sibling leaves of maximum depth. Because we assume that <em>x</em> ≠ <em>b</em>, this situation cannot occur.) By equation (15.4), the difference in cost between <em>T</em> and <em>T</em>′ is

<a id="b40"></a>

$$
\begin{aligned}&B(T)-B(T')\\&\qquad=\sum_{c\in C}c.\mathit{freq}\cdot d_T(c)-\sum_{c\in C}c.\mathit{freq}\cdot d_{T'}(c)\\&\qquad=x.\mathit{freq}\cdot d_T(x)+a.\mathit{freq}\cdot d_T(a)-x.\mathit{freq}\cdot d_{T'}(x)-a.\mathit{freq}\cdot d_{T'}(a)\\&\qquad=x.\mathit{freq}\cdot d_T(x)+a.\mathit{freq}\cdot d_T(a)-x.\mathit{freq}\cdot d_T(a)-a.\mathit{freq}\cdot d_T(x)\\&\qquad=(a.\mathit{freq}-x.\mathit{freq})(d_T(a)-d_T(x))\\&\qquad\ge0\,,\end{aligned}
$$

<a id="b41"></a>

because both <em>a</em>.<em>freq</em> − <em>x</em>.<em>freq</em> and <em>d</em><sub><em>T</em></sub> (<em>a</em>) − <em>d</em><sub><em>T</em></sub> (<em>x</em>) are nonnegative. More specifically, <em>a</em><em>.freq</em> − <em>x</em>.<em>freq</em> is nonnegative because <em>x</em> is a minimum-frequency leaf, and <em>d</em><sub><em>T</em></sub> (<em>a</em>) − <em>d</em><sub><em>T</em></sub> (<em>x</em>) is nonnegative because <em>a</em> is a leaf of maximum depth in <em>T</em>. Similarly, exchanging <em>y</em> and <em>b</em> does not increase the cost, and so <em>B</em>(<em>T</em>′) − <em>B</em>(<em>T</em> ″) is nonnegative. Therefore, <em>B</em>(<em>T</em> ″) ≤ <em>B</em>(<em>T</em>′) ≤ <em>B</em>(<em>T</em>), and since <em>T</em> is optimal, we have <em>B</em>(<em>T</em>) ≤ <em>B</em>(<em>T</em> ″), which implies <em>B</em>(<em>T</em> ″) = <em>B</em>(<em>T</em>). Thus, <em>T</em> ″ is an optimal tree in which <em>x</em> and <em>y</em> appear as sibling leaves of maximum depth, from which the lemma follows. ▪

<a id="b42"></a>

[Lemma 15.2](clrs-15-3.md#b32) implies that the process of building up an optimal tree by mergers can, without loss of generality, begin with the greedy choice of merging together those two characters of lowest frequency. Why is this a greedy choice? We can view the cost of a single merger as being the sum of the frequencies of the two items being merged. [Exercise 15.3-4](clrs-15-3.md#b65) shows that the total cost of the tree constructed equals the sum of the costs of its mergers. Of all possible mergers at each step, HUFFMAN chooses the one that incurs the least cost.

<a id="b43"></a>

The next lemma shows that the problem of constructing optimal prefix-free codes has the optimal-substructure property.

<a id="b44"></a>

> <strong><em>Lemma 15.3 (Optimal prefix-free codes have the optimal-substructure property)</em></strong>

<a id="b45"></a>

Let <em>C</em> be a given alphabet with frequency <em>c</em>.<em>freq</em> defined for each character <em>c</em> ∈ <em>C</em>. Let <em>x</em> and <em>y</em> be two characters in <em>C</em> with minimum frequency. Let <em>C</em>′ be the alphabet <em>C</em> with the characters <em>x</em> and <em>y</em> removed and a new character <em>z</em> added, so that <em>C</em>′ = (<em>C</em> − {<em>x</em>, <em>y</em>}) ∪ {<em>z</em>}. Define <em>freq</em> for all characters in <em>C</em>′ with the same values as in <em>C</em>, along with <em>z</em>.<em>freq</em> = <em>x</em>.<em>freq</em> + <em>y</em>.<em>freq</em>. Let <em>T</em>′ be any tree representing an optimal prefix-free code for alphabet <em>C</em>′. Then the tree <em>T</em>, obtained from <em>T</em>′ by replacing the leaf node for <em>z</em> with an internal node having <em>x</em> and <em>y</em> as children, represents an optimal prefix-free code for the alphabet <em>C</em>.

<a id="b46"></a>

<strong><em>Proof</em></strong> We first show how to express the cost <em>B</em>(<em>T</em>) of tree <em>T</em> in terms of the cost <em>B</em>(<em>T</em>′) of tree <em>T</em>′, by considering the component costs in equation (15.4). For each character <em>c</em> ∈ <em>C</em> − {<em>x</em>, <em>y</em>}, we have that <em>d</em><sub><em>T</em></sub> (<em>c</em>) = <em>d</em><sub><em>T′</em></sub> (<em>c</em>), and hence <em>c</em>.<em>freq · d</em><sub><em>T</em></sub> (<em>c</em>) = <em>c</em>.<em>freq</em> · <em>d</em><sub><em>T′</em></sub> (<em>c</em>). Since <em>d</em><sub><em>T</em></sub> (<em>x</em>) = <em>d</em><sub><em>T</em></sub>

<a id="b47"></a>

(<em>y</em>) = <em>d</em><sub><em>T′</em></sub> (<em>z</em>) + 1, we have

<a id="b48"></a>

<em>x</em>.<em>freq</em> · <em>d</em><sub><em>T</em></sub> (<em>x</em>) + <em>y</em>.<em>freq</em> · <em>d</em><sub><em>T</em></sub> (<em>y</em>) = (<em>x</em>.<em>freq</em> + <em>y</em>.<em>freq</em>)(<em>d</em><sub><em>T′</em></sub> (<em>z</em>) + 1)<br>= <em>z</em>.<em>freq</em> · <em>d</em><sub><em>T′</em></sub>(<em>z</em>)+ (<em>x</em>.<em>freq</em> + <em>y</em>.<em>freq</em>),

<a id="b49"></a>

from which we conclude that

<a id="b50"></a>

<em>B</em>(<em>T</em>) = <em>B</em>(<em>T</em>′) + <em>x</em>.<em>freq</em> + <em>y</em>.<em>freq</em>

<a id="b51"></a>

or, equivalently,

<a id="b52"></a>

<em>B</em>(<em>T</em>′) = <em>B</em>(<em>T</em>) − <em>x</em>.<em>freq</em> − <em>y</em>.<em>freq</em>.

<a id="b53"></a>

We now prove the lemma by contradiction. Suppose that <em>T</em> does not represent an optimal prefix-free code for <em>C</em>. Then there exists an optimal tree <em>T</em>″ such that <em>B</em>(<em>T</em>″) &lt; <em>B</em>(<em>T</em>). Without loss of generality (by [Lemma 15.2](clrs-15-3.md#b32)), <em>T</em>″ has <em>x</em> and <em>y</em> as siblings. Let <em>T</em><sup>″′</sup> be the tree <em>T</em>″ with the common parent of <em>x</em> and <em>y</em> replaced by a leaf <em>z</em> with frequency <em>z</em>.<em>freq</em> = <em>x</em>.<em>freq</em> + <em>y</em>.<em>freq</em>. Then

<a id="b54"></a>

<em>B</em>(<em>T</em>‴) = <em>B</em>(<em>T</em>″) − <em>x</em>.<em>freq</em> − <em>y</em>.<em>freq</em><br>&lt; <em>B</em>(<em>T</em>) − <em>x</em>.<em>freq</em> − <em>y</em>.<em>freq</em><br>= <em>B</em>(<em>T</em>′),

<a id="b55"></a>

yielding a contradiction to the assumption that <em>T</em>′ represents an optimal prefix-free code for <em>C</em>′. Thus, <em>T</em> must represent an optimal prefix-free code for the alphabet <em>C</em>. ▪

<a id="b56"></a>

> <strong><em>Theorem 15.4</em></strong>

<a id="b57"></a>

Procedure HUFFMAN produces an optimal prefix-free code.

<a id="b58"></a>

<strong><em>Proof</em></strong> Immediate from [Lemmas 15.2](clrs-15-3.md#b32) and [15.3](clrs-15-3.md#b44).

<a id="b59"></a>

### Exercises

<a id="b60"></a>

<strong>15.3-1</strong> Explain why, in the proof of [Lemma 15.2](clrs-15-3.md#b32), if <em>x</em>.<em>freq</em> = <em>b</em>.<em>freq</em>, then we must have <em>a</em>.<em>freq</em> = <em>b</em>.<em>freq</em> = <em>x</em>.<em>freq</em> = <em>y</em>.<em>freq</em>.

[答案](clrs-sup-3-s-15-3-1.md#b0) · [手册](clrs-sup-2-s-15-3-1.md#b0)

<a id="b61"></a>

<strong>15.3-2</strong> Prove that a non-full binary tree cannot correspond to an optimal prefix-free code.

[答案](clrs-sup-3-s-15-3-2.md#b0) · [手册](clrs-sup-2-s-15-3-2.md#b0)

<a id="b62"></a>

<strong>15.3-3</strong> What is an optimal Huffman code for the following set of frequencies, based on the first 8 Fibonacci numbers?

[答案](clrs-sup-3-s-15-3-3.md#b0) · [手册](clrs-sup-2-s-15-3-3.md#b0)

<a id="b63"></a>

`a`:1 `b`:1 `c`:2 `d`:3 `e`:5 `f`:8 `g`:13 `h`:21

<a id="b64"></a>

Can you generalize your answer to find the optimal code when the frequencies are the first <em>n</em> Fibonacci numbers?

<a id="b65"></a>

<strong>15.3-4</strong> Prove that the total cost <em>B</em>(<em>T</em>) of a full binary tree <em>T</em> for a code equals the sum, over all internal nodes, of the combined frequencies of the two children of the node.

[答案](clrs-sup-3-s-15-3-4.md#b0) · [手册](clrs-sup-2-s-15-3-4.md#b0)

<a id="b66"></a>

<strong>15.3-5</strong> Given an optimal prefix-free code on a set <em>C</em> of <em>n</em> characters, you wish to transmit the code itself using as few bits as possible. Show how to represent any optimal prefix-free code on <em>C</em> using only 2<em>n</em> − 1 + <em>n</em> ⌈lg <em>n</em>⌉ bits. (<em>Hint</em>: Use 2<em>n</em> − 1 bits to specify the structure of the tree, as discovered by a walk of the tree.)

[答案](clrs-sup-3-s-15-3-5.md#b0) · [手册](clrs-sup-2-s-15-3-5.md#b0)

<a id="b67"></a>

<strong>15.3-6</strong> Generalize Huffman’s algorithm to ternary codewords (i.e., codewords using the symbols 0, 1, and 2), and prove that it yields optimal ternary codes.

[答案](clrs-sup-3-s-15-3-6.md#b0) · [手册](clrs-sup-2-s-15-3-6.md#b0)

<a id="b68"></a>

<strong>15.3-7</strong> A data file contains a sequence of 8-bit characters such that all 256 characters are about equally common: the maximum character frequency is less than twice the minimum character frequency. Prove that Huffman coding in this case is no more efficient than using an ordinary 8-bit fixed-length code.

[答案](clrs-sup-3-s-15-3-7.md#b0) · [手册](clrs-sup-2-s-15-3-7.md#b0)

<a id="b69"></a>

<strong>15.3-8</strong> Show that no lossless (invertible) compression scheme can guarantee that for every input file, the corresponding output file is shorter. (<em>Hint</em>: Compare the number of possible files with the number of possible encoded files.)

[答案](clrs-sup-3-s-15-3-8.md#b0) · [手册](clrs-sup-2-s-15-3-8.md#b0)
