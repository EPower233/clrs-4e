# 11.3 Hash functions

Source pages 380–394 · [中文](../zh/clrs-11-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 11.3 散列函数 · 第 161 页

<a id="b0"></a>

For hashing to work well, it needs a good hash function. Along with being efficiently computable, what properties does a good hash function have? How do you design good hash functions?

<a id="b1"></a>

This section first attempts to answer these questions based on two ad hoc approaches for creating hash functions: hashing by division and hashing by multiplication. Although these methods work well for some sets of input keys, they are limited because they try to provide a single fixed hash function that works well on any data—an approach called <strong><em>static hashing</em></strong>.

<a id="b2"></a>

We then see that provably good average-case performance for <em>any</em> data can be obtained by designing a suitable <em>family</em> of hash functions and choosing a hash function at random from this family at runtime, independent of the data to be hashed. The approach we examine is called random hashing. A particular kind of random hashing, universal hashing, works well. As we saw with quicksort in [Chapter 7](clrs-7.md), randomization is a powerful algorithmic design tool.

<a id="b3"></a>

### What makes a good hash function?

<a id="b4"></a>

A good hash function satisfies (approximately) the assumption of independent uniform hashing: each key is equally likely to hash to any of the <em>m</em> slots, independently of where any other keys have hashed to. What does “equally likely” mean here? If the hash function is fixed, any probabilities would have to be based on the probability distribution of the input keys.

<a id="b5"></a>

Unfortunately, you typically have no way to check this condition, unless you happen to know the probability distribution from which the keys are drawn. Moreover, the keys might not be drawn independently.

<a id="b6"></a>

Occasionally you might know the distribution. For example, if you know that the keys are random real numbers <em>k</em> independently and uniformly distributed in the range 0 ≤ <em>k</em> &lt; 1, then the hash function

<a id="b7"></a>

<em>h</em>(<em>k</em>) = ⌊<em>km</em>⌋

<a id="b8"></a>

satisfies the condition of independent uniform hashing.

<a id="b9"></a>

A good static hashing approach derives the hash value in a way that you expect to be independent of any patterns that might exist in the data. For example, the “division method” (discussed in [Section 11.3.1](clrs-11-3.md#b16)) computes the hash value as the remainder when the key is divided by a specified prime number. This method may give good results, if you (somehow) choose a prime number that is unrelated to any patterns in the distribution of keys.

<a id="b10"></a>

Random hashing, described in [Section 11.3.2](clrs-11-3.md#b37), picks the hash function to be used at random from a suitable family of hashing functions. This approach removes any need to know anything about the probability distribution of the input keys, as the randomization necessary for good average-case behavior then comes from the (known) random process used to pick the hash function from the family of hash functions, rather than from the (unknown) process used to create the input keys. We recommend that you use random hashing.

<a id="b11"></a>

### Keys are integers, vectors, or strings

<a id="b12"></a>

In practice, a hash function is designed to handle keys that are one of the following two types:

<a id="b13"></a>

- A short nonnegative integer that fits in a <em>w</em>-bit machine word. Typical values for <em>w</em> would be 32 or 64.

<a id="b14"></a>

- A short vector of nonnegative integers, each of bounded size. For example, each element might be an 8-bit byte, in which case the vector is often called a (byte) string. The vector might be of variable length.

<a id="b15"></a>

To begin, we assume that keys are short nonnegative integers. Handling vector keys is more complicated and discussed in [Sections 11.3.5](clrs-11-3.md#b88) and [11.5.2](clrs-11-5.md#b23).

<a id="b16"></a>

### 11.3.1 Static hashing

<a id="b17"></a>

Static hashing uses a single, fixed hash function. The only randomization available is through the (usually unknown) distribution of input keys. This section discusses two standard approaches for static hashing: the division method and the multiplication method. Although static hashing is no longer recommended, the multiplication method also provides a good foundation for “nonstatic” hashing—better known as random hashing—where the hash function is chosen at random from a suitable family of hash functions.

<a id="b18"></a>

### The division method

<a id="b19"></a>

The <strong><em>division method</em></strong> for creating hash functions maps a key <em>k</em> into one of <em>m</em> slots by taking the remainder of <em>k</em> divided by <em>m</em>. That is, the hash function is

<a id="b20"></a>

<em>h</em>(<em>k</em>) = <em>k</em> mod <em>m</em>.

<a id="b21"></a>

For example, if the hash table has size <em>m</em> = 12 and the key is <em>k</em> = 100, then <em>h</em>(<em>k</em>) = 4. Since it requires only a single division operation, hashing by division is quite fast.

<a id="b22"></a>

The division method may work well when <em>m</em> is a prime not too close to an exact power of 2. There is no guarantee that this method provides good average-case performance, however, and it may complicate applications since it constrains the size of the hash tables to be prime.

<a id="b23"></a>

### The multiplication method

<a id="b24"></a>

The general <strong><em>multiplication method</em></strong> for creating hash functions operates in two steps. First, multiply the key <em>k</em> by a constant <em>A</em> in the range 0 &lt; <em>A</em> &lt; 1 and extract the fractional part of <em>kA</em>. Then, multiply this value by <em>m</em> and take the floor of the result. That is, the hash function is

<a id="b25"></a>

<em>h</em>(<em>k</em>) = ⌊<em>m</em> (<em>kA</em> mod 1)⌋,

<a id="b26"></a>

where “<em>kA</em> mod 1” means the fractional part of <em>kA</em>, that is, <em>kA</em> − ⌊<em>kA</em>⌋. The general multiplication method has the advantage that the value of <em>m</em> is not critical and you can choose it independently of how you choose the multiplicative constant <em>A</em>.

<a id="b27"></a>

![Figure 11.4 The multiply-shift method to compute a hash function. The w-bit representat…](../../assets/clrs/i6463.jpg)

<a id="b28"></a>

<strong>[Figure 11.4](clrs-11-3.md#b27)</strong> The multiply-shift method to compute a hash function. The <em>w</em>-bit representation of the key <em>k</em> is multiplied by the <em>w</em>-bit value <em>a</em> = <em>A</em> · 2<sup><em>w</em></sup>. The <em>ℓ</em> highest-order bits of the lower <em>w</em>-bit half of the product form the desired hash value <em>h</em><sub><em>a</em></sub>(<em>k</em>).

<a id="b29"></a>

### The multiply-shift method

<a id="b30"></a>

In practice, the multiplication method is best in the special case where the number <em>m</em> of hash-table slots is an exact power of 2, so that <em>m</em> = 2<sup><em>ℓ</em></sup> for some integer <em>ℓ</em>, where <em>ℓ</em> ≤ <em>w</em> and <em>w</em> is the number of bits in a machine word. If you choose a fixed <em>w</em>-bit positive integer <em>a</em> = <em>A</em> 2<sup><em>w</em></sup>, where 0 &lt; <em>A</em> &lt; 1 as in the multiplication method so that <em>a</em> is in the range 0 &lt; <em>a</em> &lt; 2<sup><em>w</em></sup>, you can implement the function on most computers as follows. We assume that a key <em>k</em> fits into a single <em>w</em>-bit word.

<a id="b31"></a>

Referring to [Figure 11.4](clrs-11-3.md#b27), first multiply <em>k</em> by the <em>w</em>-bit integer <em>a</em>. The result is a 2<em>w</em>-bit value <em>r</em><sub>1</sub>2<sup><em>w</em></sup> + <em>r</em><sub>0</sub>, where <em>r</em><sub>1</sub> is the high-order <em>w</em>-bit word of the product and <em>r</em><sub>0</sub> is the low-order <em>w</em>-bit word of the product. The desired <em>ℓ</em>-bit hash value consists of the <em>ℓ</em> most significant bits of <em>r</em><sub>0</sub>. (Since <em>r</em><sub>1</sub> is ignored, the hash function can be implemented on a computer that produces only a <em>w</em>-bit product given two <em>w</em>-bit inputs, that is, where the multiplication operation computes modulo 2<sup><em>w</em></sup>.)

<a id="b32"></a>

In other words, you define the hash function <em>h</em> = <em>h</em><sub><em>a</em></sub>, where

<a id="b33"></a>

h<sub>a</sub>(k) = (ka mod 2<sup>w</sup>) ⋙ (w − ℓ)  (11.2)

<a id="b34"></a>

for a fixed nonzero <em>w</em>-bit value <em>a</em>. Since the product <em>ka</em> of two <em>w</em>-bit words occupies 2<em>w</em> bits, taking this product modulo 2<sup><em>w</em></sup> zeroes out the high-order <em>w</em> bits (<em>r</em><sub>1</sub>), leaving only the low-order <em>w</em> bits (<em>r</em><sub>0</sub>). The ⋙ operator performs a logical right shift by <em>w</em> − <em>ℓ</em> bits, shifting zeros into the vacated positions on the left, so that the <em>ℓ</em> most significant bits of <em>r</em><sub>0</sub> move into the <em>ℓ</em> rightmost positions. (It’s the same as dividing by 2<sup><em>w</em>−<em>ℓ</em></sup> and taking the floor of the result.) The resulting value equals the <em>ℓ</em> most significant bits of <em>r</em><sub>0</sub>. The hash function <em>h</em><sub><em>a</em></sub> can be implemented with three machine instructions: multiplication, subtraction, and logical right shift.

<a id="b35"></a>

As an example, suppose that <em>k</em> = 123456, <em>ℓ</em> = 14, <em>m</em> = 2<sup>14</sup> = 16384, and <em>w</em> = 32. Suppose further that we choose <em>a</em> = 2654435769 (following a suggestion of Knuth [\[261\]](clrs-bibliography-251.md#b10)). Then <em>ka</em> = 327706022297664 = (76300 · 2<sup>32</sup>) + 17612864, and so <em>r</em><sub>1</sub> = 76300 and <em>r</em><sub>0</sub> = 17612864. The 14 most significant bits of <em>r</em><sub>0</sub> yield the value <em>h</em><sub><em>a</em></sub>(<em>k</em>) = 67.

<a id="b36"></a>

Even though the multiply-shift method is fast, it doesn’t provide any guarantee of good average-case performance. The universal hashing approach presented in the next section provides such a guarantee. A simple randomized variant of the multiply-shift method works well on the average, when the program begins by picking <em>a</em> as a randomly chosen odd integer.

<a id="b37"></a>

### 11.3.2 Random hashing

<a id="b38"></a>

Suppose that a malicious adversary chooses the keys to be hashed by some fixed hash function. Then the adversary can choose <em>n</em> keys that all hash to the same slot, yielding an average retrieval time of Θ(<em>n</em>). Any static hash function is vulnerable to such terrible worst-case behavior. The only effective way to improve the situation is to choose the hash function <em>randomly</em> in a way that is <em>independent</em> of the keys that are actually going to be stored. This approach is called <strong><em>random hashing</em></strong>. A special case of this approach, called <strong><em>universal hashing</em></strong>, can yield provably good performance on average when collisions are handled by chaining, no matter which keys the adversary chooses.

<a id="b39"></a>

To use random hashing, at the beginning of program execution you select the hash function at random from a suitable family of functions. As in the case of quicksort, randomization guarantees that no single input always evokes worst-case behavior. Because you randomly select the hash function, the algorithm can behave differently on each execution, even for the same set of keys to be hashed, guaranteeing good average-case performance.

<a id="b40"></a>

Let ℋ be a finite family of hash functions that map a given universe <em>U</em> of keys into the range {0, 1, …, <em>m</em> − 1}. Such a family is said to be <strong><em>universal</em></strong> if for each pair of distinct keys <em>k</em><sub>1</sub>, <em>k</em><sub>2</sub> ∈ <em>U</em>, the number of hash functions <em>h</em> ∈ ℋ for which <em>h</em>(<em>k</em><sub>1</sub>) = <em>h</em>(<em>k</em><sub>2</sub>) is at most |ℋ|/<em>m</em>. In other words, with a hash function randomly chosen from ℋ, the chance of a collision between distinct keys <em>k</em><sub>1</sub> and <em>k</em><sub>2</sub> is no more than the chance 1/<em>m</em> of a collision if <em>h</em>(<em>k</em><sub>1</sub>) and <em>h</em>(<em>k</em><sub>2</sub>) were randomly and independently chosen from the set {0, 1, …, <em>m</em> − 1}.

<a id="b41"></a>

Independent uniform hashing is the same as picking a hash function uniformly at random from a family of <em>m</em><sup><em>n</em></sup> hash functions, each member of that family mapping the <em>n</em> keys to the <em>m</em> hash values in a different way.

<a id="b42"></a>

Every independent uniform random family of hash function is universal, but the converse need not be true: consider the case where <em>U</em> = {0, 1, …, <em>m</em> − 1} and the only hash function in the family is the identity function. The probability that two distinct keys collide is zero, even though each key is hashes to a fixed value.

<a id="b43"></a>

The following corollary to [Theorem 11.2](clrs-11-2.md#b37) on page 279 says that universal hashing provides the desired payoff: it becomes impossible for an adversary to pick a sequence of operations that forces the worst-case running time.

<a id="b44"></a>

> <strong><em>Corollary 11.3</em></strong>

<a id="b45"></a>

Using universal hashing and collision resolution by chaining in an initially empty table with <em>m</em> slots, it takes Θ(<em>s</em>) expected time to handle any sequence of <em>s</em> INSERT, SEARCH, and DELETE operations containing <em>n</em> = <em>O</em>(<em>m</em>) INSERT operations.

<a id="b46"></a>

<strong><em>Proof</em></strong> The INSERT and DELETE operations take constant time. Since the number <em>n</em> of insertions is <em>O</em>(<em>m</em>), we have that <em>α</em> = <em>O</em>(1). Furthermore, the expected time for each SEARCH operation is <em>O</em>(1), which can be seen by examining the proof of [Theorem 11.2](clrs-11-2.md#b37). That analysis depends only on collision probabilities, which are 1/<em>m</em> for any pair <em>k</em><sub>1</sub>, <em>k</em><sub>2</sub> of keys by the choice of an independent uniform hash function in that theorem. Using a universal family of hash functions here instead of using independent uniform hashing changes the probability of collision from 1/<em>m</em> to at most 1/<em>m</em>. By linearity of expectation, therefore, the expected time for the entire sequence of <em>s</em> operations is <em>O</em>(<em>s</em>). Since each operation takes Ω(1) time, the Θ(<em>s</em>) bound follows. ▪

<a id="b47"></a>

### 11.3.3 Achievable properties of random hashing

<a id="b48"></a>

There is a rich literature on the properties a family ℋ of hash functions can have, and how they relate to the efficiency of hashing. We summarize a few of the most interesting ones here.

<a id="b49"></a>

Let ℋ be a family of hash functions, each with domain <em>U</em> and range {0, 1, …, <em>m</em> − 1}, and let <em>h</em> be any hash function that is picked uniformly at random from ℋ. The probabilities mentioned are probabilities over the picks of <em>h</em>.

<a id="b50"></a>

- The family ℋ is <strong><em>uniform</em></strong> if for any key <em>k</em> in <em>U</em> and any slot <em>q</em> in the range {0, 1, …, <em>m</em> − 1}, the probability that <em>h</em>(<em>k</em>) = <em>q</em> is 1/<em>m</em>.

<a id="b51"></a>

- The family ℋ is <strong><em>universal</em></strong> if for any distinct keys <em>k</em><sub>1</sub> and <em>k</em><sub>2</sub> in <em>U</em>, the probability that <em>h</em>(<em>k</em><sub>1</sub>) = <em>h</em>(<em>k</em><sub>2</sub>) is at most 1/<em>m</em>.

<a id="b52"></a>

- The family ℋ of hash functions is <strong><em>ϵ</em></strong><strong><em>-universal</em></strong> if for any distinct keys <em>k</em><sub>1</sub> and <em>k</em><sub>2</sub> in <em>U</em>, the probability that <em>h</em>(<em>k</em><sub>1</sub>) = <em>h</em>(<em>k</em><sub>2</sub>) is at most <em>ϵ</em>. Therefore, a universal family of hash functions is also 1/<em>m</em>-universal.[<sup>2</sup>](clrs-11-notes.md#b5)

<a id="b53"></a>

- The family ℋ is <strong><em>d-independent</em></strong> if for any distinct keys <em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, …, <em>k</em><sub><em>d</em></sub> in <em>U</em> and any slots <em>q</em><sub>1</sub>, <em>q</em><sub>2</sub>, …, <em>q</em><sub><em>d</em></sub>, not necessarily distinct, in {0, 1, …, <em>m</em> − 1} the probability that <em>h</em>(<em>k</em><sub><em>i</em></sub>) = <em>q</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, …, <em>d</em> is 1/<em>m</em><sup><em>d</em></sup>.

<a id="b54"></a>

Universal hash-function families are of particular interest, as they are the simplest type supporting provably efficient hash-table operations for any input data set. Many other interesting and desirable properties, such as those noted above, are also possible and allow for efficient specialized hash-table operations.

<a id="b55"></a>

### 11.3.4 Designing a universal family of hash functions

<a id="b56"></a>

This section present two ways to design a universal (or <em>ϵ</em>-universal) family of hash functions: one based on number theory and another based on a randomized variant of the multiply-shift method presented in [Section 11.3.1](clrs-11-3.md#b16). The first method is a bit easier to prove universal, but the second method is newer and faster in practice.

<a id="b57"></a>

### A universal family of hash functions based on number theory

<a id="b58"></a>

We can design a universal family of hash functions using a little number theory. You may wish to refer to [Chapter 31](clrs-31.md) if you are unfamiliar with basic concepts in number theory.

<a id="b59"></a>

Begin by choosing a prime number <em>p</em> large enough so that every possible key <em>k</em> lies in the range 0 to <em>p</em> − 1, inclusive. We assume here that <em>p</em> has a “reasonable” length. (See [Section 11.3.5](clrs-11-3.md#b88) for a discussion of methods for handling long input keys, such as variable-length strings.) Let ℤ<sub><em>p</em></sub> denote the set {0, 1, …, <em>p</em> − 1}, and let ℤ<sub>p</sub><sup>\*</sup> denote the set {1, 2, …, <em>p</em> − 1}. Since <em>p</em> is prime, we can solve equations modulo <em>p</em> with the methods given in [Chapter 31](clrs-31.md). Because the size of the universe of keys is greater than the number of slots in the hash table (otherwise, just use direct addressing), we have <em>p</em> &gt; <em>m</em>.

<a id="b60"></a>

Given any a ∈ ℤ<sub>p</sub><sup>\*</sup> and any <em>b</em> ∈ ℤ<sub><em>p</em></sub>, define the hash function <em>h</em><sub><em>ab</em></sub> as a linear transformation followed by reductions modulo <em>p</em> and then modulo <em>m</em>:

<a id="b61"></a>

h<sub>ab</sub>(k) = ((ak + b) mod p) mod m.  (11.3)

<a id="b62"></a>

For example, with <em>p</em> = 17 and <em>m</em> = 6, we have

<a id="b63"></a>

<em>h</em><sub>3,4</sub>(8) = ((3 · 8 + 4) mod 17) mod 6<br>= (28 mod 17) mod 6<br>= 11 mod 6<br>= 5.

<a id="b64"></a>

Given <em>p</em> and <em>m</em>, the family of all such hash functions is

<a id="b65"></a>

ℋ<sub>pm</sub> = {h<sub>ab</sub> : a ∈ ℤ<sub>p</sub><sup>\*</sup> and b ∈ ℤ<sub>p</sub>}.  (11.4)

<a id="b66"></a>

Each hash function <em>h</em><sub><em>ab</em></sub> maps ℤ<sub><em>p</em></sub> to ℤ<sub><em>m</em></sub>. This family of hash functions has the nice property that the size <em>m</em> of the output range (which is the size of the hash table) is arbitrary—it need not be prime. Since you can choose from among <em>p</em> − 1 values for <em>a</em> and <em>p</em> values for <em>b</em>, the family ℋ<sub><em>pm</em></sub> contains <em>p</em>(<em>p</em> − 1) hash functions.

<a id="b67"></a>

> <strong><em>Theorem 11.4</em></strong>

<a id="b68"></a>

The family ℋ<sub><em>pm</em></sub> of hash functions defined by equations (11.3) and (11.4) is universal.

<a id="b69"></a>

<strong><em>Proof</em></strong> Consider two distinct keys <em>k</em><sub>1</sub> and <em>k</em><sub>2</sub> from ℤ<sub><em>p</em></sub>, so that <em>k</em><sub>1</sub> ≠ <em>k</em><sub>2</sub>. For a given hash function <em>h</em><sub><em>ab</em></sub>, let

<a id="b70"></a>

<em>r</em><sub>1</sub> = (<em>ak</em><sub>1</sub> + <em>b</em>) mod <em>p</em>,

<a id="b71"></a>

<em>r</em><sub>2</sub> = (<em>ak</em><sub>2</sub> + <em>b</em>) mod <em>p</em>.

<a id="b72"></a>

We first note that <em>r</em><sub>1</sub> ≠ <em>r</em><sub>2</sub>. Why? Since we have <em>r</em><sub>1</sub> − <em>r</em><sub>2</sub> = <em>a</em>(<em>k</em><sub>1</sub> − <em>k</em><sub>2</sub>) (mod <em>p</em>), it follows that <em>r</em><sub>1</sub> ≠ <em>r</em><sub>2</sub> because <em>p</em> is prime and both <em>a</em> and (<em>k</em><sub>1</sub> − <em>k</em><sub>2</sub>) are nonzero modulo <em>p</em>. By [Theorem 31.6](clrs-31-1.md#b51) on page 908, their product must also be nonzero modulo <em>p</em>. Therefore, when computing any <em>h</em><sub><em>ab</em></sub> ∈ ℋ<sub><em>pm</em></sub>, distinct inputs <em>k</em><sub>1</sub> and <em>k</em><sub>2</sub> map to distinct values <em>r</em><sub>1</sub> and <em>r</em><sub>2</sub> modulo <em>p</em>, and there are no collisions yet at the “mod <em>p</em> level.” Moreover, each of the possible <em>p</em>(<em>p</em> − 1) choices for the pair (<em>a</em>, <em>b</em>) with <em>a</em> ≠ 0 yields a <em>different</em> resulting pair (<em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>) with <em>r</em><sub>1</sub> ≠ <em>r</em><sub>2</sub>, since we can solve for <em>a</em> and <em>b</em> given <em>r</em><sub>1</sub> and <em>r</em><sub>2</sub>:

<a id="b73"></a>

<em>a</em> = ((<em>r</em> − <em>r</em><sub>2</sub>)((<em>k</em><sub>1</sub> − <em>k</em><sub>2</sub>)<sup>−1</sup> mod <em>p</em>)) mod <em>p</em>,

<a id="b74"></a>

<em>b</em> = (<em>r</em><sub>1</sub> − <em>ak</em><sub>1</sub>) mod <em>p</em>,

<a id="b75"></a>

where ((<em>k</em><sub>1</sub> − <em>k</em><sub>2</sub>)<sup>−1</sup> mod <em>p</em>) denotes the unique multiplicative inverse, modulo <em>p</em>, of <em>k</em><sub>1</sub> − <em>k</em><sub>2</sub>. For each of the <em>p</em> possible values of <em>r</em><sub>1</sub>, there are only <em>p</em> − 1 possible values of <em>r</em><sub>2</sub> that do not equal <em>r</em><sub>1</sub>, making only <em>p</em>(<em>p</em> − 1) possible pairs (<em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>) with <em>r</em><sub>1</sub> ≠ <em>r</em><sub>2</sub>. Therefore, there is a one-to-one correspondence between pairs (<em>a</em>, <em>b</em>) with <em>a</em> ≠ 0 and pairs (<em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>) with <em>r</em><sub>1</sub> ≠ <em>r</em><sub>2</sub>. Thus, for any given pair of distinct inputs <em>k</em><sub>1</sub> and <em>k</em><sub>2</sub>, if we pick (<em>a</em>, <em>b</em>) uniformly at random from ℤ<sub>p</sub><sup>\*</sup> × ℤ<sub>p</sub>, the resulting pair (<em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>) is equally likely to be any pair of distinct values modulo <em>p</em>.

<a id="b76"></a>

Therefore, the probability that distinct keys <em>k</em><sub>1</sub> and <em>k</em><sub>2</sub> collide is equal to the probability that <em>r</em><sub>1</sub> = <em>r</em><sub>2</sub> (mod <em>m</em>) when <em>r</em><sub>1</sub> and <em>r</em><sub>2</sub> are randomly chosen as distinct values modulo <em>p</em>. For a given value of <em>r</em><sub>1</sub>, of the <em>p</em> − 1 possible remaining values for <em>r</em><sub>2</sub>, the number of values <em>r</em><sub>2</sub> such that <em>r</em><sub>2</sub> ≠ <em>r</em><sub>1</sub> and <em>r</em><sub>2</sub> = <em>r</em><sub>1</sub> (mod <em>m</em>) is at most

<a id="b77"></a>

$$
\begin{aligned}\left\lceil\frac pm\right\rceil-1&\le\frac{p+m-1}m-1&&\text{(by inequality (3.7) on page 64)}\\&=\frac{p-1}m\,.\end{aligned}
$$

<a id="b78"></a>

The probability that <em>r</em><sub>2</sub> collides with <em>r</em><sub>1</sub> when reduced modulo <em>m</em> is at most ((<em>p</em> − 1)/<em>m</em>)/(<em>p</em> − 1) = 1/<em>m</em>, since <em>r</em><sub>2</sub> is equally likely to be any of the <em>p</em> − 1 values in <em>Z</em><sub><em>p</em></sub> that are different from <em>r</em><sub>1</sub>, but at most (<em>p</em> − 1)/<em>m</em> of those values are equivalent to <em>r</em><sub>1</sub> modulo <em>m</em>.

<a id="b79"></a>

Therefore, for any pair of distinct values <em>k</em><sub>1</sub>, <em>k</em><sub>2</sub> ∈ ℤ<sub><em>p</em></sub>,

<a id="b80"></a>

Pr{<em>h</em><sub><em>ab</em></sub>(<em>k</em><sub>1</sub>) = <em>h</em><sub><em>ab</em></sub>(<em>k</em><sub>2</sub>)} ≤ 1/<em>m</em>,

<a id="b81"></a>

so that ℋ<sub><em>pm</em></sub> is indeed universal. ▪

<a id="b82"></a>

### A 2/<em>m</em>-universal family of hash functions based on the multiply-shift method

<a id="b83"></a>

We recommend that in practice you use the following hash-function family based on the multiply-shift method. It is exceptionally efficient and (although we omit the proof) provably 2/<em>m</em>-universal. Define ℋ to be the family of multiply-shift hash functions with odd constants <em>a</em>:

<a id="b84"></a>

<math displaystyle="true"><mi>ℋ</mi><mo>=</mo><mo stretchy="false" lspace="0" rspace="0">{</mo><msub><mi>h</mi><mi>a</mi></msub><mo>:</mo></math> <math displaystyle="true"><mi>a</mi></math> is odd, <math displaystyle="true"><mn>1</mn><mo>≤</mo><mi>a</mi><mo>&lt;</mo><mi>m</mi><mo>,</mo></math> and <math displaystyle="true"><msub><mi>h</mi><mi>a</mi></msub></math> is defined by equation <math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>1</mn><mn>1</mn><mo lspace="0" rspace="0">.</mo><mn>2</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">}</mo><mo lspace="0" rspace="0">.</mo></math>(11.5)

<a id="b85"></a>

> <strong><em>Theorem 11.5</em></strong>

<a id="b86"></a>

The family of hash functions ℋ given by equation (11.5) is 2/<em>m</em>-universal. ▪

<a id="b87"></a>

That is, the probability that any two distinct keys collide is at most 2/<em>m</em>. In many practical situations, the speed of computing the hash function more than compensates for the higher upper bound on the probability that two distinct keys collide when compared with a universal hash function.

<a id="b88"></a>

### 11.3.5 Hashing long inputs such as vectors or strings

<a id="b89"></a>

Sometimes hash function inputs are so long that they cannot be easily encoded modulo a reasonably sized prime number <em>p</em> or encoded within a single word of, say, 64 bits. As an example, consider the class of vectors, such as vectors of 8-bit bytes (which is how strings in many programming languages are stored). A vector might have an arbitrary nonnegative length, in which case the length of the input to the hash function may vary from input to input.

<a id="b90"></a>

### Number-theoretic approaches

<a id="b91"></a>

One way to design good hash functions for variable-length inputs is to extend the ideas used in [Section 11.3.4](clrs-11-3.md#b55) to design universal hash functions. [Exercise 11.3-6](clrs-11-3.md#b109) explores one such approach.

<a id="b92"></a>

### Cryptographic hashing

<a id="b93"></a>

Another way to design a good hash function for variable-length inputs is to use a hash function designed for cryptographic applications. <strong><em>Cryptographic hash functions</em></strong> are complex pseudorandom functions, designed for applications requiring properties beyond those needed here, but are robust, widely implemented, and usable as hash functions for hash tables.

<a id="b94"></a>

A cryptographic hash function takes as input an arbitrary byte string and returns a fixed-length output. For example, the NIST standard deterministic cryptographic hash function SHA-256 [\[346\]](clrs-bibliography-301.md#b45) produces a 256-bit (32-byte) output for any input.

<a id="b95"></a>

Some chip manufacturers include instructions in their CPU architectures to provide fast implementations of some cryptographic functions. Of particular interest are instructions that efficiently implement rounds of the Advanced Encryption Standard (AES), the “AES-NI” instructions. These instructions execute in a few tens of nanoseconds, which is generally fast enough for use with hash tables. A message authentication code such as CBC-MAC based on AES and the use of the AES-NI instructions could be a useful and efficient hash function. We don’t pursue the potential use of specialized instruction sets further here.

<a id="b96"></a>

Cryptographic hash functions are useful because they provide a way of implementing an approximate version of a random oracle. As noted earlier, a random oracle is equivalent to an independent uniform hash function family. From a theoretical point of view, a random oracle is an unachievable ideal: a deterministic function that provides a randomly selected output for each input. Because it is deterministic, it provides the same output if queried again for the same input. From a practical point of view, constructions of hash function families based on cryptographic hash functions are sensible substitutes for random oracles.

<a id="b97"></a>

There are many ways to use a cryptographic hash function as a hash function. For example, we could define

<a id="b98"></a>

<em>h</em>(<em>k</em>) = SHA-256(<em>k</em>) mod <em>m</em>.

<a id="b99"></a>

To define a family of such hash functions one may prepend a “salt” string <em>a</em> to the input before hashing it, as in

<a id="b100"></a>

<em>h</em><sub><em>a</em></sub>(<em>k</em>) = SHA-256(<em>a</em> ‖ <em>k</em>) mod <em>m</em>,

<a id="b101"></a>

where <em>a</em> ‖ <em>k</em> denotes the string formed by concatenating the strings <em>a</em> and <em>k</em>. The literature on message authentication codes (MACs) provides additional approaches.

<a id="b102"></a>

Cryptographic approaches to hash-function design are becoming more practical as computers arrange their memories in hierarchies of differing capacities and speeds. [Section 11.5](clrs-11-5.md) discusses one hash-function design based on the RC6 encryption method.

<a id="b103"></a>

### Exercises

<a id="b104"></a>

<strong>11.3-1</strong> You wish to search a linked list of length <em>n</em>, where each element contains a key <em>k</em> along with a hash value <em>h</em>(<em>k</em>). Each key is a long character string. How might you take advantage of the hash values when searching the list for an element with a given key?

[答案](clrs-sup-3-s-11-3-1.md#b0) · [手册](clrs-sup-2-s-11-3-1.md#b0)

<a id="b105"></a>

<strong>11.3-2</strong> You hash a string of <em>r</em> characters into <em>m</em> slots by treating it as a radix-128 number and then using the division method. You can represent the number <em>m</em> as a 32-bit computer word, but the string of <em>r</em> characters, treated as a radix-128 number, takes many words. How can you apply the division method to compute the hash value of the character string without using more than a constant number of words of storage outside the string itself?

[答案](clrs-sup-3-s-11-3-2.md#b0) · [手册](clrs-sup-2-s-11-3-2.md#b0)

<a id="b106"></a>

<strong>11.3-3</strong> Consider a version of the division method in which <em>h</em>(<em>k</em>) = <em>k</em> mod <em>m</em>, where <em>m</em> = 2<sup><em>p</em></sup> − 1 and <em>k</em> is a character string interpreted in radix 2<sup><em>p</em></sup>. Show that if string <em>x</em> can be converted to string <em>y</em> by permuting its characters, then <em>x</em> and <em>y</em> hash to the same value. Give an example of an application in which this property would be undesirable in a hash function.

[答案](clrs-sup-3-s-11-3-3.md#b0) · [手册](clrs-sup-2-s-11-3-3.md#b0)

<a id="b107"></a>

<strong>11.3-4</strong> Consider a hash table of size <em>m</em> = 1000 and a corresponding hash function <em>h</em>(<em>k</em>) = ⌊<em>m</em> (<em>kA</em> mod 1)⌋ for A = (√5 − 1)/2. Compute the locations to which the keys 61, 62, 63, 64, and 65 are mapped.

<a id="b108"></a>

<strong>★ 11.3-5</strong> Show that any <em>ϵ</em>-universal family ℋ of hash functions from a finite set <em>U</em> to a finite set <em>Q</em> has <em>ϵ</em> ≥ 1/|<em>Q</em>| − 1/|<em>U</em>|.

[答案](clrs-sup-3-s-11-3-5.md#b0) · [手册](clrs-sup-2-s-11-3-5.md#b0)

<a id="b109"></a>

<strong>★ 11.3-6</strong> Let <em>U</em> be the set of <em>d</em>-tuples of values drawn from ℤ<sub><em>p</em></sub>, and let <em>Q</em> = ℤ<sub><em>p</em></sub>, where <em>p</em> is prime. Define the hash function <em>h</em><sub><em>b</em></sub> : <em>U</em> → <em>Q</em> for <em>b</em> ∈ ℤ<sub><em>p</em></sub> on an input <em>d</em>-tuple 〈<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>d</em>−1</sub>〉 from <em>U</em> as

<a id="b110"></a>

$$
h_b(\langle a_0,a_1,\ldots,a_{d-1}\rangle)=\left(\sum_{j=0}^{d-1}a_jb^j\right)\bmod p\,,
$$

<a id="b111"></a>

and let ℋ = {<em>h</em><sub><em>b</em></sub> : <em>b</em> ∈ ℤ<sub><em>p</em></sub>}. Argue that ℋ is <em>ϵ</em>-universal for <em>ϵ</em> = (<em>d</em> − 1)/<em>p</em>. (<em>Hint:</em> See [Exercise 31.4-4](clrs-31-4.md#b52).)
