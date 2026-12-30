# Hash functions

Source pages 246–251 · [中文](../zh/clrs-sup-2-l-11-4.md) · [目录](../目录.md)

[Textbook](clrs-11-3.md#b0)

<a id="b0"></a>

We discuss hash-function properties and several ways to design hash functions.

<a id="b1"></a>

### What makes a good hash function?

<a id="b2"></a>

- Ideally, the hash function satisfies the assumption of independent uniform hashing: each key is equally likely to hash to any of the m slots, independent of any other key.

<a id="b3"></a>

- In practice, it’s not possible to satisfy this assumption, since you don’t know in advance the probability distribution that keys are drawn from, and the keys may not be drawn independently.

<a id="b4"></a>

- If you know the distribution of keys, you can take advantage of it.

<a id="b5"></a>

<strong><em>Example:</em></strong> If keys are random real numbers independently and uniformly distributed in the half-open interval \[0, 1), then can use h(k) = ⌊km⌋.

<a id="b6"></a>

- We’ll see “static hashing,” which uses a single fixed hash function. And “random hashing,” which chooses a hash function at random from a family of hash functions. With random hashing, don’t need to know the probability distribution of the keys. Instead, the randomization is in the choice of hash function. We recommend random hashing.

<a id="b7"></a>

### Keys are integers, vectors, or strings

<a id="b8"></a>

In practice, hash functions assume that the keys are either

<a id="b9"></a>

- A short nonnegative integer that fits in a machine word (typically 32 or 64 bits), or

<a id="b10"></a>

- A short vector of nonnegative integers, each of bounded size, e.g., a string of bytes.

<a id="b11"></a>

For now, assume that keys are short nonnegative integers. We’ll look at keys as vectors later.

<a id="b12"></a>

### Static hashing

<a id="b13"></a>

A single, fixed hash function. Randomization comes only from the hoped-for distribution of the keys.

<a id="b14"></a>

### Division method

<a id="b15"></a>

$$
h(k) = k \bmod  m.
$$

<a id="b16"></a>

<strong><em>Example:</em></strong> m = 20 and k = 91 ⇒ h(k) = 11.

<a id="b17"></a>

<strong><em>Advantage:</em></strong> Fast, since requires just one division operation.

<a id="b18"></a>

<strong><em>Good choice for</em></strong> m<strong><em>:</em></strong> A prime not too close to an exact power of 2.

<a id="b19"></a>

### Multiplication method

<a id="b20"></a>

1\. Choose constant A in the range 0 &lt; A &lt; 1.

<a id="b21"></a>

2\. Multiply key k by A.

<a id="b22"></a>

3\. Extract the fractional part of kA.

<a id="b23"></a>

4\. Multiply the fractional part by m.

<a id="b24"></a>

5\. Take the floor of the result.

<a id="b25"></a>

Put another way, h(k) = ⌊m(kA mod 1)⌋, where kA mod 1 = kA − ⌊kA⌋ = fractional part of kA.

<a id="b26"></a>

<strong><em>Disadvantage:</em></strong> Slower than division method.

<a id="b27"></a>

<strong><em>Advantage:</em></strong> Value of m is not critical. Can choose it independently of A.

<a id="b28"></a>

### Multiply-shift method

<a id="b29"></a>

A special case of the multiplication method.

<a id="b30"></a>

- Let the word size of the machine be w bits.

<a id="b31"></a>

- Set m = 2<sup>ℓ</sup> for some integer ℓ ≤ w.

<a id="b32"></a>

- Assume that the key k fits into a single word. (k takes w bits.)

<a id="b33"></a>

- Choose a fixed w-bit positive integer a = A 2<sup>w</sup> in the range 0 &lt; a &lt; 2<sup>w</sup>.

<a id="b34"></a>

![Diagram from Hash functions](../../assets/supfig/c034.svg)

<a id="b35"></a>

- Multiply k by a.

<a id="b36"></a>

- Multiplying two w-bit words ⇒ the result is 2w bits, r<sub>1</sub>2<sup>w</sup> + r<sub>0</sub>, where r<sub>1</sub> is the high-order w-bit word of the product and r<sub>0</sub> is the low-order w-bit word of the product.

<a id="b37"></a>

- Hash value is h<sub>a</sub>(k) = ℓ most significant bits of r<sub>0</sub>. Since ℓ ≤ w, don’t need the r<sub>1</sub> part of the product. Need only r<sub>0</sub>.

<a id="b38"></a>

- Define the operator ⋙ as logical right shift, so that x ⋙ b shifts x right by b bits, filling in the vacated positions on the left with zeros. Then h<sub>a</sub>(k) = (ka mod 2<sup>w</sup>) ⋙(w − ℓ). Here, ka mod 2<sup>w</sup> zeroes out r<sub>1</sub> (the high-order w bits of ka = kA 2<sup>w</sup>), and shifting right by w − ℓ bits moves the ℓ most significant bits of r<sub>0</sub> into the ℓ rightmost positions (same as dividing by 2<sup>w −ℓ</sup> and taking the floor of the result).

<a id="b39"></a>

- Need only three machine instructions to compute h<sub>a</sub>(k): multiply, subtract, logical right shift.

<a id="b40"></a><a id="b41"></a>

- <strong><em>Example:</em></strong> k = 123456, ℓ = 14, m = 2<sup>14</sup> = 16384, w = 32. Choose a = 2654435759. Then $ka=327706022297664\allowbreak{}=(76300\cdot 2^{32})+17612864\Rightarrow r_1=76300$ and r<sub>0</sub> = 17612864. The 14 most significant bits of r<sub>0</sub> give $h_{a}(k) = 67$.

<a id="b42"></a>

Multiply-shift is fast, but doesn’t guarantee good average-case performance. Can get good average-case performance by picking a as a randomly chosen odd integer.

<a id="b43"></a>

### Random hashing

<a id="b44"></a>

Suppose that a malicious adversary, who gets to choose the keys to be hashed, has seen your hashing program and knows the hash function in advance. Then they could choose keys that all hash to the same slot, giving worst-case behavior. Any static hash function is vulnerable to this type of attack.

<a id="b45"></a>

One way to defeat the adversary is to choose a hash function randomly independent of the keys. We describe a special case, <strong><em>universal hashing</em></strong>, which can yield provably good performance average when collisions are resolved by chaining, no matter the keys.

<a id="b46"></a>

Consider a finite collection 𝓗 of hash functions that map a universe U of keys into the range {0, 1, …, m − 1}. 𝓗 is <strong><em>universal</em></strong> if for each pair of keys k<sub>1</sub>, k<sub>2</sub> ∈ U, the number of hash functions h ∈ 𝓗 for which h(k<sub>1</sub>) = h(k<sub>2</sub>) is ≤ |𝓗| /m.

<a id="b47"></a>

In other words, 𝓗 is universal if, with a hash function h chosen randomly from 𝓗, the probability of a collision between two different keys is no more than the 1/m chance of just choosing two slots randomly and independently.

<a id="b48"></a>

Corollary to the previous theorem on average-case time for a successful search with chaining:

<a id="b49"></a>

#### Corollary

<a id="b50"></a>

Using chaining and universal hashing and starting with an initially empty table with m slots, the expected time is Θ(s) to handle any sequence of s `INSERT`, `SEARCH`, or `DELETE` operations with n = O(m) `INSERT` operations.

<a id="b51"></a>

<strong><em>Proof</em></strong> `INSERT` and `DELETE` take constant time (recall: `DELETE` has a pointer to the element to delete, so no search required as part of `DELETE`).

<a id="b52"></a>

n = O(m) ⇒ α = O(1). Expected time for each `SEARCH` is O(1), because the proof of the theorem depended only on the collision probabilities, which rely on the independent uniform hashing assumption. A universal hash function fulfills this assumption. Since each search has expected time O(1), linearity of expectation gives that the expected time for any sequence of s operations is O(s).

<a id="b53"></a>

Each operation takes Ω(1) time ⇒ entire sequence takes Ω(s) time ⇒ Θ(s). ∎

<a id="b54"></a>

### Achievable properties of random hashing

<a id="b55"></a>

Families of hash functions may exhibit any of several properties. Consider a family 𝓗 of hash functions over domain U and with range {0, 1, …, m − 1}, keys in U, slot numbers in {0, 1, …, m − 1}, and a hash function h picked randomly from 𝓗. The following properties may pertain to 𝓗:

<a id="b56"></a>

<strong>Uniform:</strong> The probability over picks of h that h(k) = q is 1/m.

<a id="b57"></a>

<strong>Universal:</strong> For any distinct keys k<sub>1</sub>, k<sub>2</sub>, the probability that h(k<sub>1</sub>) = h(k<sub>2</sub>) is at most 1/m.

<a id="b58"></a>

ϵ<strong>-universal:</strong> For any distinct keys k<sub>1</sub>, k<sub>2</sub> the probability that h(k<sub>1</sub>) = h(k<sub>2</sub>) is at most ϵ (so that universal means 1/m-universal).

<a id="b59"></a>

d<strong>-independent:</strong> For any distinct keys k<sub>1</sub>, k<sub>2</sub>, …, k<sub>d</sub> and any slots q<sub>1</sub>, q<sub>2</sub>, …, q<sub>d</sub>, not necessarily distinct, the probability that h(k<sub>i</sub>) = q<sub>i</sub> is 1/m<sup>d</sup>.

<a id="b60"></a>

### Designing a universal family of hash functions

<a id="b61"></a>

> \[The book covers two methods. One is based on number theory and, given number-theoretic properties, is more easily proved universal. The other is a randomized variant of the multiply-shift method and is faster in practice.\]

<a id="b62"></a>

### Based on number theory

<a id="b63"></a>

- Choose a prime number p large enough so that every possible key is in the set {0, 1, …, p − 1}. Assume that p &gt; m (otherwise, just use direct addressing). m need not be prime.

<a id="b64"></a>

- Denote ℤ<sub>p</sub> = {0, 1, …, p − 1}, ℤ<sup>∗</sup><sub>p</sub> = {1, 2, …, p − 1}.

<a id="b65"></a>

- Given any a ∈ ℤ<sup>∗</sup><sub>p</sub> and any b ∈ ℤ<sub>p</sub>, define

<a id="b66"></a>

$$
h_{ab}(k) = ((ak + b) \bmod  p) \bmod  m.
$$

<a id="b67"></a>

<strong><em>Example:</em></strong> p = 17, m = 6, a = 3, b = 4 ⇒

<a id="b68"></a><a id="b69"></a>

$$
\begin{aligned}h_{3,4}(8)&=((3\cdot8+4)\bmod17)\bmod6\\&=(28\bmod17)\bmod6\\&=11\bmod6\\&= 5.\end{aligned}
$$

<a id="b70"></a>

- • Given p and m, the family of hash functions is

<a id="b71"></a>

$$
\mathcal{H}_{pm}=\left\{h_{ab}:a\in\mathbb{Z}_p^\ast\text{ and }b\in\mathbb{Z}_p\right\}.
$$

<a id="b72"></a>

Each maps ℤ<sub>p</sub> to ℤ<sub>m</sub>.

<a id="b73"></a>

- This family of hash functions contains p(p − 1) functions, one for each combination of a and b.

<a id="b74"></a>

#### Theorem

<a id="b75"></a>

The family 𝓗<sub>pm</sub> of hash functions defined above is universal.

<a id="b76"></a><a id="b77"></a>

<strong><em>Proof</em></strong> Let k<sub>1</sub>, k<sub>2</sub> ∈ ℤ<sub>p</sub>, k<sub>1</sub> ≠ k<sub>2</sub>. For hash function h<sub>ab</sub>, let r<sub>1</sub> = (ak<sub>1</sub> + b) mod p, $r_{2} = (ak_{2} + b) \bmod  p$.

<a id="b78"></a>

Must have r<sub>1</sub> ≠ r<sub>2</sub>. That’s because r<sub>1</sub> − r<sub>2</sub> = a(k<sub>1</sub> − k<sub>2</sub>)(mod p), p is prime, both a and (k<sub>1</sub> − k<sub>2</sub>) are nonzero modulo p ⇒ a(k<sub>1</sub> − k<sub>2</sub>) ≠ 0(mod p). Therefore, distinct k<sub>1</sub>, k<sub>2</sub> map to different values r<sub>1</sub>, r<sub>2</sub> modulo p. (No collisions yet at the “mod p level.”)

<a id="b79"></a>

Each of the p(p − 1) choices for a, b (a ≠ 0) yields a different pair r<sub>1</sub> ≠ r<sub>2</sub>. That is because can solve for a, b given r<sub>1</sub>, r<sub>2</sub>:

<a id="b80"></a>

$$
\begin{aligned}a&=\left((r_1-r_2)((k_1-k_2)^{-1}\bmod p)\right)\bmod p,\\b&=(r_1-ak_1)\bmod p.\end{aligned}
$$

<a id="b81"></a>

((k<sub>1</sub> − k<sub>2</sub>)<sup>−1</sup> mod p) is the unique multiplicative inverse, modulo p, of k<sub>1</sub> − k<sub>2</sub>.

<a id="b82"></a>

Each of the p possible values of r<sub>1</sub> has only p − 1 possible values of r<sub>2</sub> that differ from r<sub>1</sub> ⇒ only p(p − 1) possible pairs r<sub>1</sub>, r<sub>2</sub> with r<sub>1</sub> ≠ r<sub>2</sub> ⇒ 1-1 correspondence between pairs a, b with a ≠ 0 and pairs r<sub>1</sub>, r<sub>2</sub> with r<sub>1</sub> ≠ r<sub>2</sub> ⇒ if a, b are picked uniformly at random from ℤ<sup>∗</sup><sub>p</sub> × ℤ<sub>p</sub> and k<sub>1</sub> ≠ k<sub>2</sub>, then r<sub>1</sub>, r<sub>2</sub> are equally likely to be any pair of distinct values modulo p.

<a id="b83"></a>

The probability that k<sub>1</sub> ≠ k<sub>2</sub> collide equals the probability that r<sub>1</sub> = r<sub>2</sub>(mod m) when r<sub>1</sub>, r<sub>2</sub> are randomly chosen as distinct values modulo p. For a given value of r<sub>1</sub>, of the p − 1 possible values of r<sub>2</sub>, the number for which r<sub>2</sub> ≠ r<sub>1</sub> and r<sub>2</sub> = r<sub>1</sub> (mod m) is at most

<a id="b84"></a>

$$
\begin{aligned}\left\lceil\frac pm\right\rceil-1&\le\frac{p+m-1}{m}-1\quad\text{(inequality (3.7))}\\&=\frac{p-1}{m}.\end{aligned}
$$

<a id="b85"></a>

r<sub>2</sub> is one of these p − 1 possible values ⇒ the probability that r<sub>2</sub> collides with r<sub>1</sub> when computed modulo m is ≤ ((p − 1)/m)/(p − 1) = 1/m. Therefore, for k<sub>1</sub>, k<sub>2</sub> ∈ ℤ<sub>p</sub> with k<sub>1</sub> ≠ k<sub>2</sub>, Pr {h<sub>ab</sub>(k<sub>1</sub>) = h<sub>ab</sub>(k<sub>2</sub>)} ≤ 1/m, and 𝓗<sub>pm</sub> is universal. ∎

<a id="b86"></a>

### Based on multiply-shift

<a id="b87"></a>

A hash function family that is 2/m-universal and very efficient in practice:

<a id="b88"></a>

𝓗 = {h<sub>a</sub>: a is odd, 1 ≤ a &lt; m, and h<sub>a</sub>(k) = (ka mod 2<sup>w</sup>) ⋙(w − ℓ)}.

<a id="b89"></a>

> \[Proof omitted from the book and these notes.\]

<a id="b90"></a>

Although this family has a higher probability of collision than the number-theory based family, the speed of computing the hash function based on multiply-shift is usually worth the extra collisions.

<a id="b91"></a>

### Long inputs such as vectors or strings

<a id="b92"></a>

> \[The book does not get particularly specific on how to handle long key values.\]

<a id="b93"></a>

It is possible to extend the universal family of hash functions based on number theory to handle long key values. Another way is with cryptographic hash functions, which take as input an arbitrary byte string and return a fixed-length output. Can then take that output modulo m as the hash function value.
