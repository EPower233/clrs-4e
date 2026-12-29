# 11.5 Practical considerations

Source pages 404–413 · [中文](../zh/clrs-11-5.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-11-6.md#b0) · [Manual](clrs-sup-2-l-11-6.md#b0)

<a id="b0"></a>

Efficient hash table algorithms are not only of theoretical interest, but also of immense practical importance. Constant factors can matter. For this reason, this section discusses two aspects of modern CPUs that are not included in the standard RAM model presented in [Section 2.2](clrs-2-2.md):

<a id="b1"></a>

<strong>Memory hierarchies:</strong> The memory of modern CPUs has a number of levels, from the fast registers, through one or more levels of <strong><em>cache memory</em></strong>, to the main-memory level. Each successive level stores more data than the previous level, but access is slower. As a consequence, a complex computation (such as a complicated hash function) that works entirely within the fast registers can take less time than a single read operation from main memory. Furthermore, cache memory is organized in <strong><em>cache blocks</em></strong> of (say) 64 bytes each, which are always fetched together from main memory. There is a substantial benefit for ensuring that memory usage is local: reusing the same cache block is much more efficient than fetching a different cache block from main memory.

<a id="b2"></a>

The standard RAM model measures efficiency of a hash-table operation by counting the number of hash-table slots probed. In practice, this metric is only a crude approximation to the truth, since once a cache block is in the cache, successive probes to that cache block are much faster than probes that must access main memory.

<a id="b3"></a>

<strong>Advanced instruction sets:</strong> Modern CPUs may have sophisticated instruction sets that implement advanced primitives useful for encryption or other forms of cryptography. These instructions may be useful in the design of exceptionally efficient hash functions.

<a id="b4"></a>

[Section 11.5.1](clrs-11-5.md#b5) discusses linear probing, which becomes the collision-resolution method of choice in the presence of a memory hierarchy. Section 11.5.2 suggests how to construct “advanced” hash functions based on cryptographic primitives, suitable for use on computers with hierarchical memory models.

<a id="b5"></a>

### 11.5.1 Linear probing

<a id="b6"></a>

Linear probing is often disparaged because of its poor performance in the standard RAM model. But linear probing excels for hierarchical memory models, because successive probes are usually to the same cache block of memory.

<a id="b7"></a>

### Deletion with linear probing

<a id="b8"></a>

Another reason why linear probing is often not used in practice is that deletion seems complicated or impossible without using the special DELETED value. Yet we’ll now see that deletion from a hash table based on linear probing is not all that difficult, even without the DELETED marker. The deletion procedure works for linear probing, but not for open-address probing in general, because with linear probing keys all follow the same simple cyclic probing sequence (albeit with different starting points).

<a id="b9"></a>

The deletion procedure relies on an “inverse” function to the linear-probing hash function <em>h</em>(<em>k</em>, <em>i</em>) = (<em>h</em><sub>1</sub>(<em>k</em>) + <em>i</em>) mod <em>m</em>, which maps a key <em>k</em> and a probe number <em>i</em> to a slot number in the hash table. The inverse function <em>g</em> maps a key <em>k</em> and a slot number <em>q</em>, where 0 ≤ <em>q</em> &lt; <em>m</em>, to the probe number that reaches slot <em>q</em>:

<a id="b10"></a>

$$
g(k,\allowbreak  q) = (q - h_{1}(k)) \bmod  m.
$$

<a id="b11"></a>

If <em>h</em>(<em>k</em>, <em>i</em>) = <em>q</em>, then <em>g</em>(<em>k</em>, <em>q</em>) = <em>i</em>, and so <em>h</em>(<em>k</em>, <em>g</em>(<em>k</em>, <em>q</em>)) = <em>q</em>.

<a id="b12"></a>

The procedure [LINEAR-PROBING-HASH-DELETE](clrs-11-5.md#b15) deletes the key stored in position <em>q</em> from hash table <em>T</em>. [Figure 11.6](clrs-11-5.md#b13) shows how it works. The procedure first deletes the key in position <em>q</em> by setting <em>T</em>\[<em>q</em>\] to NIL in line 2. It then searches for a slot <em>q</em>′ (if any) that contains a key that should be moved to the slot <em>q</em> just vacated by key <em>k</em>. Line 9 asks the critical question: does the key <em>k</em>′ in slot <em>q</em>′ need to be moved to the vacated slot <em>q</em> in order to preserve the accessibility of <em>k</em>′? If <em>g</em>(<em>k</em>′, <em>q</em>) &lt; <em>g</em>(<em>k</em>′, <em>q</em>′), then during the insertion of <em>k</em>′ into the table, slot <em>q</em> was examined but found to be already occupied. But now slot <em>q</em>, where a search will look for <em>k</em>′, is empty. In this case, key <em>k</em>′ moves to slot <em>q</em> in line 10, and the search continues, to see whether any later key also needs to be moved to the slot <em>q</em>′ that was just freed up when <em>k</em>′ moved.

<a id="b13"></a>

<table><thead><tr><th></th><th>(a)</th><th>(b)</th></tr></thead><tbody><tr><td>0</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td></tr><tr><td>1</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td></tr><tr><td>2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">82</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">82</td></tr><tr><td>3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">43</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">93</td></tr><tr><td>4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">74</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">74</td></tr><tr><td>5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">93</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">92</td></tr><tr><td>6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">92</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td></tr><tr><td>7</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td></tr><tr><td>8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">18</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">18</td></tr><tr><td>9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">38</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">38</td></tr></tbody></table>

<a id="b14"></a>

<strong>[Figure 11.6](clrs-11-5.md#b13)</strong> Deletion in a hash table that uses linear probing. The hash table has size 10 with <em>h</em><sub>1</sub>(<em>k</em>) = <em>k</em> mod 10. <strong>(a)</strong> The hash table after inserting keys in the order 74, 43, 93, 18, 82, 38, 92. <strong>(b)</strong> The hash table after deleting the key 43 from slot 3. Key 93 moves up to slot 3 to keep it accessible, and then key 92 moves up to slot 5 just vacated by key 93. No other keys need to be moved.

<a id="b15"></a>

```
LINEAR-PROBING-HASH-DELETE(T, q)
 1  while TRUE
 2      T[q] = NIL   // make slot q empty
 3      q′ = q   // starting point for search
 4      repeat
 5          q′ = (q′ + 1) mod m   // next slot number with linear probing
 6          k′ = T[q′]   // next key to try to move
 7          if k′ == NIL
 8              return   // return when an empty slot is found
 9      until g(k′, q) < g(k′, q′)   // was empty slot q probed before q′?
10      T[q] = k′   // move k′ into slot q
11      q = q′   // free up slot q′
```

<a id="b16"></a>

### Analysis of linear probing

<a id="b17"></a>

Linear probing is popular to implement, but it exhibits a phenomenon known as <strong><em>primary clustering</em></strong>. Long runs of occupied slots build up, increasing the average search time. Clusters arise because an empty slot preceded by <em>i</em> full slots gets filled next with probability (<em>i</em> + 1)/<em>m</em>. Long runs of occupied slots tend to get longer, and the average search time increases.

<a id="b18"></a>

In the standard RAM model, primary clustering is a problem, and general double hashing usually performs better than linear probing. By contrast, in a hierarchical memory model, primary clustering is a beneficial property, as elements are often stored together in the same cache block. Searching proceeds through one cache block before advancing to search the next cache block. With linear probing, the running time for a key <em>k</em> of HASH-INSERT, HASH-SEARCH, or LINEAR-PROBING-HASH-DELETE is at most proportional to the distance from <em>h</em><sub>1</sub>(<em>k</em>) to the next empty slot.

<a id="b19"></a>

The following theorem is due to Pagh et al. [\[351\]](clrs-bibliography-351.md#b0). A more recent proof is given by Thorup [\[438\]](clrs-bibliography-401.md#b37). We omit the proof here. The need for 5-independence is by no means obvious; see the cited proofs.

<a id="b20"></a>

> <strong><em>Theorem 11.9</em></strong>

<a id="b21"></a>

If <em>h</em><sub>1</sub> is 5-independent and <em>α</em> ≤ 2/3, then it takes expected constant time to search for, insert, or delete a key in a hash table using linear probing. ▪

<a id="b22"></a>

(Indeed, the expected operation time is <em>O</em>(1/<em>ϵ</em> <sup>2</sup>) for <em>α</em> = 1 − <em>ϵ</em>.)

<a id="b23"></a>

### ★ <strong>11.5.2 Hash functions for hierarchical memory models</strong>

<a id="b24"></a>

This section illustrates an approach for designing efficient hash tables in a modern computer system having a memory hierarchy.

<a id="b25"></a>

Because of the memory hierarchy, linear probing is a good choice for resolving collisions, as probe sequences are sequential and tend to stay within cache blocks. But linear probing is most efficient when the hash function is complex (for example, 5-independent as in [Theorem 11.9](clrs-11-5.md#b20)). Fortunately, having a memory hierarchy means that complex hash functions can be implemented efficiently.

<a id="b26"></a>

As noted in [Section 11.3.5](clrs-11-3.md#b88), one approach is to use a cryptographic hash function such as SHA-256. Such functions are complex and sufficiently random for hash table applications. On machines with specialized instructions, cryptographic functions can be quite efficient.

<a id="b27"></a>

Instead, we present here a simple hash function based only on addition, multiplication, and swapping the halves of a word. This function can be implemented entirely within the fast registers, and on a machine with a memory hierarchy, its latency is small compared with the time taken to access a random slot of the hash table. It is related to the RC6 encryption algorithm and can for practical purposes be considered a “random oracle.”

<a id="b28"></a>

### The wee hash function

<a id="b29"></a>

Let <em>w</em> denote the word size of the machine (e.g., <em>w</em> = 64), assumed to be even, and let <em>a</em> and <em>b</em> be <em>w</em>-bit unsigned (nonnegative) integers such that <em>a</em> is odd. Let swap(<em>x</em>) denote the <em>w</em>-bit result of swapping the two <em>w/</em>2-bit halves of <em>w</em>-bit input <em>x</em>. That is,

<a id="b30"></a>

$$
\operatorname{swap}(x)=\left(x\ggg\frac w2\right)+\left(x\lll\frac w2\right)
$$

<a id="b31"></a>

where “⋙” is “logical right shift” (as in equation (11.2)) and “⋘ is “left shift.” Define

<a id="b32"></a>

<em>f</em><sub><em>a</em></sub>(<em>k</em>) = swap((2<em>k</em><sup>2</sup> + <em>ak</em>) mod 2<sup><em>w</em></sup>).

<a id="b33"></a>

Thus, to compute <em>f</em><sub><em>a</em></sub>(<em>k</em>), evaluate the quadratic function 2<em>k</em><sup>2</sup> + <em>ak</em> modulo 2<sup><em>w</em></sup> and then swap the left and right halves of the result.

<a id="b34"></a>

Let <em>r</em> denote a desired number of “rounds” for the computation of the hash function. We’ll use <em>r</em> = 4, but the hash function is well defined for any nonnegative <em>r</em>. Denote by f<sub>a</sub><sup>(r)</sup>(k) the result of iterating <em>f</em><sub><em>a</em></sub> a total of <em>r</em> times (that is, <em>r</em> rounds) starting with input value <em>k</em>. For any odd <em>a</em> and any <em>r</em> ≥ 0, the function f<sub>a</sub><sup>(r)</sup>, although complicated, is one-to-one (see [Exercise 11.5-1](clrs-11-5.md#b53)). A cryptographer would view f<sub>a</sub><sup>(r)</sup> as a simple block cipher operating on <em>w</em>-bit input blocks, with <em>r</em> rounds and key <em>a</em>.

<a id="b35"></a>

We first define the wee hash function <em>h</em> for short inputs, where by “short” we means “whose length <em>t</em> is at most <em>w</em>-bits,” so that the input fits within one computer word. We would like inputs of different lengths to be hashed differently. The <strong><em>wee hash function</em></strong> <em>h</em><sub><em>a</em>,<em>b</em>,<em>t</em>,<em>r</em></sub>(<em>k</em>) for parameters <em>a</em>, <em>b</em>, and <em>r</em> on <em>t</em>-bit input <em>k</em> is defined as

<a id="b36"></a>

<math displaystyle="true"><msub><mi>h</mi><mrow><mi>a</mi><mo>,</mo><mi>b</mi><mo>,</mo><mi>t</mi><mo>,</mo><mi>r</mi></mrow></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>f</mi><mrow><mi>a</mi><mo>+</mo><mn>2</mn><mi>t</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>r</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo>+</mo><mi>b</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".25em">mod</mo><mi>m</mi><mo lspace="0" rspace="0">.</mo></math>(11.7)

<a id="b37"></a>

That is, the hash value for <em>t</em>-bit input <em>k</em> is obtained by applying f<sub>a+2t</sub><sup>(r)</sup> to <em>k</em> + <em>b</em>, then taking the final result modulo <em>m</em>. Adding the value <em>b</em> provides hash-dependent randomization of the input, in a way that ensures that for variable-length inputs the 0-length input does not have a fixed hash value. Adding the value 2<em>t</em> to <em>a</em> ensures that the hash function acts differently for inputs of different lengths. (We use 2<em>t</em> rather than <em>t</em> to ensure that the key <em>a</em> + 2<em>t</em> is odd if <em>a</em> is odd.) We call this hash function “wee” because it uses a tiny amount of memory—more precisely, it can be implemented efficiently using only the computer’s fast registers. (This hash function does not have a name in the literature; it is a variant we developed for this textbook.)

<a id="b38"></a>

### Speed of the wee hash function

<a id="b39"></a>

It is surprising how much efficiency can be bought with locality. Experiments (unpublished, by the authors) suggest that evaluating the wee hash function takes less time than probing a <em>single</em> randomly chosen slot in a hash table. These experiments were run on a laptop (2019 MacBook Pro) with <em>w</em> = 64 and <em>a</em> = 123. For large hash tables, evaluating the wee hash function was 2 to 10 times faster than performing a single probe of the hash table.

<a id="b40"></a>

### The wee hash function for variable-length inputs

<a id="b41"></a>

Sometimes inputs are long—more than one <em>w</em>-bit word in length—or have variable length, as discussed in [Section 11.3.5](clrs-11-3.md#b88). We can extend the wee hash function, defined above for inputs that are at most single <em>w</em>-bit word in length, to handle long or variable-length inputs. Here is one method for doing so.

<a id="b42"></a>

Suppose that an input <em>k</em> has length <em>t</em> (measured in bits). Break <em>k</em> into a sequence 〈<em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, …, <em>k</em><sub><em>u</em></sub>〉 of <em>w</em>-bit words, where <em>u</em> = ⌈<em>t</em>/<em>w</em>⌉, <em>k</em><sub>1</sub> contains the least-significant <em>w</em> bits of <em>k</em>, and <em>k</em><sub><em>u</em></sub> contains the most significant bits. If <em>t</em> is not a multiple of <em>w</em>, then <em>k</em><sub><em>u</em></sub> contains fewer than <em>w</em> bits, in which case, pad out the unused high-order bits of <em>k</em><sub><em>u</em></sub> with 0-bits. Define the function chop to return a sequence of the <em>w</em>-bit words in <em>k</em>:

<a id="b43"></a>

chop(<em>k</em>) = 〈<em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, …, <em>k</em><sub><em>u</em></sub>〉.

<a id="b44"></a>

The most important property of the chop operation is that it is one-to-one, given <em>t</em>: for any two <em>t</em>-bit keys <em>k</em> and <em>k</em>′, if <em>k</em> ≠ <em>k</em>′ then chop(<em>k</em>) ≠ chop(<em>k</em>′), and <em>k</em> can be derived from chop(<em>k</em>) and <em>t</em>. The chop operation also has the useful property that a single-word input key yields a single-word output sequence: chop(<em>k</em>) = 〈<em>k</em>〉.

<a id="b45"></a>

With the chop function in hand, we specify the wee hash function <em>h</em><sub><em>a</em>,<em>b</em>,<em>t</em>,<em>r</em></sub>(<em>k</em>) for an input <em>k</em> of length <em>t</em> bits as follows:

<a id="b46"></a>

<em>h</em><sub><em>a</em>,<em>b</em>,<em>t</em>,<em>r</em></sub>(<em>k</em>) = WEE(<em>k</em>, <em>a</em>, <em>b</em>, <em>t</em>, <em>r</em>, <em>m</em>),

<a id="b47"></a>

where the procedure [WEE](clrs-11-5.md#b49) iterates through the elements of the <em>w</em>-bit words returned by chop(<em>k</em>), applying f<sub>a</sub><sup>r</sup> to the sum of the current word <em>k</em><sub><em>i</em></sub> and the previously computed hash value so far, finally returning the result obtained modulo <em>m</em>. This definition for variable-length and long (multiple-word) inputs is a consistent extension of the definition in equation (11.7) for short (single-word) inputs. For practical use, we recommend that <em>a</em> be a randomly chosen odd <em>w</em>-bit word, <em>b</em> be a randomly chosen <em>w</em>-bit word, and that <em>r</em> = 4.

<a id="b48"></a>

Note that the wee hash function is really a hash function family, with individual hash functions determined by parameters <em>a</em>, <em>b</em>, <em>t</em>, <em>r</em>, and <em>m</em>. The (approximate) 5-independence of the wee hash function family for variable-length inputs can be argued based on the assumption that the 1-word wee hash function is a random oracle and on the security of the cipher-block-chaining message authentication code (CBC-MAC), as studied by Bellare et al. [\[42\]](clrs-bibliography.md#b41). The case here is actually simpler than that studied in the literature, since if two messages have different lengths <em>t</em> and <em>t</em>′, then their “keys” are different: <em>a</em> + 2<em>t</em> ≠ <em>a</em> + 2<em>t</em>′. We omit the details.

<a id="b49"></a>

```
WEE(k, a, b, t, r, m)
1  u = ⌈t/w⌉
2  〈k₁, k₂, …, k_{u}〉 = chop(k)
3  q = b
4  for i = 1 to u
5      q = f_{a+2t}^{(r)}(k_{i} + q)
6  return q mod m
```

<a id="b50"></a>

This definition of a cryptographically inspired hash-function family is meant to be realistic, yet only illustrative, and many variations and improvements are possible. See the chapter notes for suggestions.

<a id="b51"></a>

In summary, we see that when the memory system is hierarchical, it becomes advantageous to use linear probing (a special case of double hashing), since successive probes tend to stay in the same cache block. Furthermore, hash functions that can be implemented using only the computer’s fast registers are exceptionally efficient, so they can be quite complex and even cryptographically inspired, providing the high degree of independence needed for linear probing to work most efficiently.

<a id="b52"></a>

### Exercises

<a id="b53"></a>

<strong>★ 11.5-1</strong> Complete the argument that for any odd positive integer <em>a</em> and any integer <em>r</em> ≥ 0, the function f<sub>a</sub><sup>(r)</sup> is one-to-one. Use a proof by contradiction and make use of the fact that the function <em>f</em><sub><em>a</em></sub> works modulo 2<sup><em>w</em></sup>.

<a id="b54"></a>

<strong>★ 11.5-2</strong> Argue that a random oracle is 5-independent.

<a id="b55"></a>

<strong>★ 11.5-3</strong> Consider what happens to the value f<sub>a</sub><sup>(r)</sup>(k) as we flip a single bit <em>k</em><sub><em>i</em></sub> of the input value <em>k</em>, for various values of <em>r</em>. Let k = ∑<sub>i=0</sub><sup>w−1</sup> k<sub>i</sub> 2<sup>i</sup> and g<sub>a</sub>(k) = ∑<sub>j=0</sub><sup>w−1</sup> b<sub>j</sub> 2<sup>j</sup> define the bit values <em>k</em><sub><em>i</em></sub> in the input (with <em>k</em><sub>0</sub> the least-significant bit) and the bit values <em>b</em><sub><em>j</em></sub> in <em>g</em><sub><em>a</em></sub>(<em>k</em>) = (2<em>k</em><sup>2</sup> + <em>ak</em>) mod 2<sup><em>w</em></sup> (where <em>g</em><sub><em>a</em></sub>(<em>k</em>) is the value that, when its halves are swapped, becomes <em>f</em><sub><em>a</em></sub>(<em>k</em>)). Suppose that flipping a single bit <em>k</em><sub><em>i</em></sub> of the input <em>k</em> may cause any bit <em>b</em><sub><em>j</em></sub> of <em>g</em><sub><em>a</em></sub>(<em>k</em>) to flip, for <em>j</em> ≥ <em>i</em>. What is the least value of <em>r</em> for which flipping the value of any single bit <em>k</em><sub><em>i</em></sub> may cause <em>any</em> bit of the output f<sub>a</sub><sup>(r)</sup>(k) to flip? Explain.
