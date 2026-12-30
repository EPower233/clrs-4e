# Huffman codes

Source pages 390–394 · [中文](../zh/clrs-sup-2-l-15-4.md) · [目录](../目录.md)

[Textbook](clrs-15-3.md#b0)

<a id="b0"></a>

<strong><em>Goal:</em></strong> Compress a data file made up of characters. You know how often each character appears in the file—its <strong><em>frequency</em></strong>. Each character is represented by some bit sequence: a <strong><em>codeword</em></strong>. Use as few bits as possible to represent the file.

<a id="b1"></a>

<strong><em>Fixed-length code:</em></strong> All codewords have the same number of bits. For n ≥ 2 characters, need ⌈lg n⌉ bits.

<a id="b2"></a>

<strong><em>Variable-length code:</em></strong> Represent different characters with differing numbers of bits. In particular, give frequently occurring characters shorter codewords and infrequently occurring characters longer codewords.

<a id="b3"></a>

<strong><em>Example:</em></strong> For a data file of 100,000 characters:

<a id="b4"></a>

|   | `a` | `b` | `c` | `d` | `e` | `f` |
| --- | --- | --- | --- | --- | --- | --- |
| Frequency (in thousands) | 45 | 13 | 12 | 16 | 9 | 5 |
| Fixed-length codeword | 000 | 001 | 010 | 011 | 100 | 101 |
| Variable-length codeword | 0 | 101 | 100 | 111 | 1101 | 1100 |

<a id="b5"></a>

For a fixed-length code, need 3 bits per character. For 100,000 characters, need 300,000 bits. For this variable-length code, need

<a id="b6"></a>

$$
\begin{array}{rrcrl}&45{,}000\cdot1&=&45{,}000&\\+&13{,}000\cdot3&=&39{,}000&\\+&12{,}000\cdot3&=&36{,}000&\\+&16{,}000\cdot3&=&48{,}000&\\+&9{,}000\cdot4&=&36{,}000&\\+&5{,}000\cdot4&=&20{,}000&\\\hline&&=&224{,}000&\text{bits}\end{array}
$$

<a id="b7"></a>

### Prefix-free codes

<a id="b8"></a>

No codeword is also a prefix of any other codeword. \[Called “prefix codes” in earlier editions of the book. Changed to “prefix-free codes” in the fourth edition because each codeword is free of prefixes of other codes.\] A prefix-free code can always achieve the optimal compression.

<a id="b9"></a>

<strong><em>Encoding:</em></strong> Just concatenate codewords for each character in the file. <strong><em>Example:</em></strong> To encode `face`: 1100 ⋅ 0 ⋅ 100 ⋅ 1101 = 110001001101, where ⋅ is concatenation.

<a id="b10"></a>

<strong><em>Decoding:</em></strong> Since no codeword is a prefix of any other codeword, just process bits until you get a match. Then discard the bits and go from the rest of the compressed file. <strong><em>Example:</em></strong> If encoding is 100011001101, get a match on 100 = `c`. That leaves 011001101. Get a match on 0 = `a`. That leaves 11001101. Get a match on 1100 = `f`. That leaves 1101. Get a match on 1101 = `e`. So the encoded file represents `cafe`.

<a id="b11"></a>

#### Binary tree representation

<a id="b12"></a>

Use a binary tree whose leaves are the characters. The codeword for a character is given by the simple path from the root down to that character’s leaf, where going left is 0 and going right is 1.

<a id="b13"></a>

![Diagram from Huffman codes](../../assets/supfig/c070.svg)

<a id="b14"></a>

Here, each leaf has its character and frequency (in thousands). Each internal node holds the sum of the frequencies of the leaves in its subtree.

<a id="b15"></a>

An optimal code is always given by a full binary tree: each internal node has 2 children ⇒ if C is the alphabet for the characters, then the tree has |C | leaves and |C | − 1 internal nodes.

<a id="b16"></a>

#### How to compute the number of bits to encode a file for alphabet C given tree T:

<a id="b17"></a>

For each character c ∈ C, denote its frequency by c.freq. Denote the depth of c in T by d<sub>T</sub>(c), which equals the length of c’s codeword. Then the number of bits to encode the file, the <strong><em>cost</em></strong> of T, is

<a id="b18"></a>

$$
B(T)=\sum_{c\in C}c.\mathit{freq}\cdot d_{T}(c).
$$

<a id="b19"></a>

### Constructing a Huffman code

<a id="b20"></a>

> \[Named after David Huffman.\] The algorithm builds tree T bottom-up. It repeatedly selects two nodes with the lowest frequency and makes them children of a new node whose frequency is the sum of the two nodes’ frequencies. It uses a min-priority queue Q keyed on the <em>freq</em> attribute, which all nodes have.

<a id="b21"></a>

```
HUFFMAN(C)
  n = |C |
  Q = C
  for i = 1 to n − 1
    allocate a new node z
    x = EXTRACT-MIN(Q)
    y = EXTRACT-MIN(Q)
    z.left = x
    z.right = y
    z.freq = x.freq + y.freq
    INSERT(Q, z)
  return EXTRACT-MIN(Q)  // the root of the tree is the only node left
```

<a id="b22"></a>

<strong><em>Example:</em></strong> Using the frequencies from before:

<a id="b23"></a>

![Diagram from Huffman codes](../../assets/supfig/c071.svg)

<a id="b24"></a>

<strong><em>Running time:</em></strong> Let n = |C |. The running time depends on how the min-priority queue Q is implemented. If with a binary min-heap, can initialize Q in O(n) time. The <strong>for</strong> loop runs n − 1 times, and each `INSERT` and `EXTRACT-MIN` call takes O(lg n) time ⇒ O(n lg n) time in all.

<a id="b25"></a>

### Correctness

<a id="b26"></a>

Show the greedy-choice and optimal-substructure properties.

<a id="b27"></a>

#### Lemma (Greedy-choice property)

<a id="b28"></a>

For alphabet C, let x and y be the two characters with the lowest frequencies. Then there exists an optimal prefix-free code for C where the codewords for x and y have the same length and differ only in the last bit.

<a id="b29"></a>

<strong><em>Proof</em></strong> Given a tree T for some optimal prefix-free code, modify it so that x and y are sibling leaves of maximum depth. Then the codewords for x and y will have the same length and differ in the last bit.

<a id="b30"></a>

Let a, b be two characters that are sibling leaves of maximum depth in T. Assume wlog that a.freq ≤ b.freq and x.freq ≤ y.freq. Must have x.freq ≤ a.freq and y.freq ≤ b.freq.

<a id="b31"></a>

Could have x.freq = a.freq or y.freq = b.freq. If x.freq = b.freq, then a.freq = b.freq = x.freq = y.freq ([Exercise 15.3-1](clrs-15-3.md#b60)), and the lemma is trivially true. So assume that x.freq ≠ b.freq ⇒ x ≠ b.

<a id="b32"></a>

In T: exchange a and x, producing T′. In T′: exchange b and y, producing T′′. In T′′, x and y are sibling leaves of maximum depth.

<a id="b33"></a>

![Diagram from Huffman codes](../../assets/supfig/c072.svg)

<a id="b34"></a>

#### Claim

<a id="b35"></a>

$$
B(T^\prime)\le B(T).
$$

(Exchanging a and x does not increase the cost.)

<a id="b36"></a>

#### Proof of claim

<a id="b37"></a><a id="b38"></a><a id="b39"></a><a id="b40"></a><a id="b41"></a>

$$
\begin{aligned}&B(T)-B(T^{\prime})\\&=\sum_{c\in C}c.\mathit{freq}\cdot d_{T}(c)-\sum_{c\in C}c.\mathit{freq}\cdot d_{T^{\prime}}(c)\\&= x.\mathrm{freq} \cdot  d_{T}(x) + a.\mathrm{freq} \cdot  d_{T}(a) - x.\mathrm{freq} \cdot  d_{T}'(x) - a.\mathrm{freq} \cdot  d_{T}'(a)\\&= x.\mathrm{freq} \cdot  d_{T}(x) + a.\mathrm{freq} \cdot  d_{T}(a) - x.\mathrm{freq} \cdot  d_{T}(a) - a.\mathrm{freq} \cdot  d_{T}(x)\\&= (a.\mathrm{freq} - x.\mathrm{freq})(d_{T}(a) - d_{T}(x))\\&\ge  0.\end{aligned}
$$

<a id="b42"></a>

The last line follows because x.freq ≤ a.freq and a is a maximum-depth leaf ⇒ d<sub>T</sub>(a) ≥ d<sub>T</sub>(x). (claim) ∎

<a id="b43"></a>

Similarly, B(T′′) ≤ B(T′) because exchanging y and b doesn’t increase the cost. Therefore, B(T′′) ≤ B(T′) ≤ B(T). T is optimal ⇒ B(T) ≤ B(T′′) ⇒ B(T′′) = B(T) ⇒ T′′ is optimal, and x and y are sibling leaves of maximum depth. ∎

<a id="b44"></a>

The lemma shows that to build up an optimal tree, can begin with the greedy choice of merging the two characters with lowest frequency. Greedy because the cost of a merger is the sum of the frequencies of its children and the cost of a tree equals the sum of the costs of its mergers ([Exercise 15.3-4](clrs-15-3.md#b65)).

<a id="b45"></a>

#### Lemma (Optimal-substructure property)

<a id="b46"></a>

For alphabet C, let x, y be the two characters with minimum frequency. Let C′ = (C − {x, y}) ∪ z for a new character z with z.freq = x.freq + y.freq. Let T′ be a tree representing an optimal prefix-free code for C′, and T be T′ with the leaf for z replaced by an internal node with children x and y. Then T represents an optimal prefix-free code for C.

<a id="b47"></a>

<strong><em>Proof</em></strong> c ∈ C − {x, y} ⇒ d<sub>T</sub>(c) = d<sub>T</sub>′(c) ⇒ c.freq ⋅ d<sub>T</sub>(c) = c.freq ⋅ d<sub>T</sub>′(c).

<a id="b48"></a>

$$
d_{T}(x) = d_{T}(y) = d_{T}'(z) + 1 ⇒
$$

<a id="b49"></a><a id="b50"></a>

$$
\begin{aligned}x.\mathrm{freq} \cdot  d_{T}(x) + y.\mathrm{freq} \cdot  d_{T}(y) &= (x.\mathrm{freq} + y.\mathrm{freq})(d_{T}'(z) + 1)\\&= z.\mathrm{freq} \cdot  d_{T}'(z) + (x.\mathrm{freq} + y.\mathrm{freq}),\allowbreak\end{aligned}
$$

<a id="b51"></a>

so that B(T) = B(T′) + x.freq + y.freq, which is equivalent to B(T′) = B(T) − x.freq − y.freq.

<a id="b52"></a>

Now suppose T doesn’t represent an optimal prefix-free code for C. Then B(T′′) &lt; B(T) for some optimal tree T′′. By the previous lemma, without loss of generality, T′′ has x and y as siblings. Replace the common parent of x and y by a leaf z with z.freq = x.freq + y.freq and call the resulting tree T′′′. Then,

<a id="b53"></a><a id="b54"></a><a id="b55"></a>

$$
\begin{aligned}B(T''') &= B(T'') - x.\mathrm{freq} - y.\mathrm{freq}\\&< B(T) - x.\mathrm{freq} - y.\mathrm{freq}\\&= B(T'),\allowbreak\end{aligned}
$$

<a id="b56"></a>

so that T′ was not optimal, a contradiction. ∎

<a id="b57"></a>

#### Theorem

<a id="b58"></a>

`HUFFMAN` produces an optimal prefix-free code.

<a id="b59"></a>

<strong><em>Proof</em></strong> The greedy-choice and optimal-substructure properties both apply. ∎
