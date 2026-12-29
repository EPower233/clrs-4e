# Rabin-Karp algorithm

Source pages 695–697 · [中文](../zh/clrs-sup-2-l-32-3.md) · [目录](../目录.md)

[Textbook](clrs-32-2.md#b0)

<a id="b0"></a>

Based on two ideas:

<a id="b1"></a>

1\. Represent the pattern P and each length-m substring of T as an integer (that fits in one computer word). Like a hash value, but much simpler. If the integers representing the pattern and the substring of T are equal, we (might) have a match. \[We’ll first see a simple version of Rabin-Karp in which if the integers are equal, then there definitely is a match. Then we’ll see a more realistic version that can have false positives.\]

<a id="b2"></a>

2\. Slide along T, looking in succession at the length-m substrings T\[1: m\], T\[2: m + 1\], T\[3: m + 2\], …, T\[n − m + 1: n\]. Design the integer representation so that as we slide along T, we can update the integer value for shift s + 1 in constant time, given the integer value for shift s.

<a id="b3"></a>

To keep things simple at first, suppose that Σ is the digits 0 to 9. Then view a string of k characters as a k-digit decimal number, so that the string `31415` is represented by 31,415. So a substring of the text matches the pattern if and only if they have the same integer represenation. \[Here, we’re assuming not only that the alphabet is the digits 0 to 9, but also that we can fit the integer representation into a single computer word, or a constant number of words. We’ll see later how to get around both assumptions.\]

<a id="b4"></a>

We need to compute the integer representation p for the pattern P, which won’t change, and the integer representation for each length-m substring of the text T, which will change for each shift. For shift s, denote by t<sub>s</sub> the integer representation for T\[s + 1: s + m\]. If p = t<sub>s</sub>, then pattern P occurs in text T with shift s.

<a id="b5"></a>

If we treat each character as its corresponding integer value, we can compute p and t<sub>0</sub> in Θ(m) time using Horner’s rule:

<a id="b6"></a>

```
COMPUTE-REP(S, m)
  r = 0
  for i = 1 to m
    r = 10 ⋅ r + S[i]
  return r
```

<a id="b7"></a>

p = `COMPUTE-REP`(P, m) t<sub>0</sub> = `COMPUTE-REP`(T, m)

<a id="b8"></a>

Given t<sub>s</sub>, compute t<sub>s +1</sub> by subtracting out the value contributed by T\[s + 1\], multiplying what’s left by 10, and adding in the value contributed by T \[s + m + 1\]. In t<sub>s</sub>, T \[s + 1\] contributes T\[s + 1\] ⋅ 10<sup>m−1</sup>. In t<sub>s +1</sub>, T\[s + m + 1\] contributes just itself. Therefore,

<a id="b9"></a>

$$
t_{s +1} = 10 \cdot  (t_{s} - T[s + 1] \cdot  10^{m-1}) + T[s + m + 1],\allowbreak
$$

<a id="b10"></a>

which takes Θ(1) time.

<a id="b11"></a>

<strong><em>Example:</em></strong> Suppose that T begins with `314159` and m = 5. Then t<sub>0</sub> = 31,415 and

<a id="b12"></a>

$$
\begin{aligned}t_{1}&=10\cdot(t_{0}-T[1]\cdot10^{4})+T[6]\\&=10\cdot(\text{31,415}-3\cdot\text{10,000})+9\end{aligned}
$$

<a id="b13"></a>

$$
=14{,}159.
$$

<a id="b14"></a>

So—assuming that the characters are the digits 0 to 9 and the integer representation of a length-m string can fit in a word—the preprocessing time is Θ(m) (to compute the integer representation of the pattern and the first m text characters), and the matching time is Θ(n − m + 1) (the number of shifts).

<a id="b15"></a>

What if the alphabet has a wider range? What if m is large? Either of these conditions could cause the integer representation of length-m string to exceed the capacity of a computer word.

<a id="b16"></a>

If the alphabet has size d, then map each character to a unique integer in the set {0, 1, …, d − 1} and replace 10 in the previous equations by d. If the integer representation doesn’t fit in a computer word, then do something like hashing: take everything modulo q, for some large q such that dq just fits within one word.

<a id="b17"></a>

```
COMPUTE-REP-MOD-Q(S, m, d, q)
  r = 0
  for i = 1 to m
    r = (d ⋅ r + S[i]) mod q
  return r
```

<a id="b18"></a>

p = `COMPUTE-REP-MOD-Q`(P, m, d, q) t<sub>0</sub> = `COMPUTE-REP-MOD-Q`(T, m, d, q)

<a id="b19"></a>

Then

<a id="b20"></a>

$$
t_{s +1} = (d \cdot  (t_{s} - T[s + 1] \cdot  h) + T[s + m + 1]) \bmod  q,\allowbreak
$$

<a id="b21"></a>

where h = d<sup>m−1</sup> mod q.

<a id="b22"></a>

<strong><em>Problem:</em></strong> Could get a <strong><em>spurious hit</em></strong> (a false positive): p = t<sub>s</sub> but P\[1: m\] ≠ T\[s + 1: s + m\]. Why? Because the integer representations of two different numbers could have the same value when taken modulo q.

<a id="b23"></a>

Solution: When p = t<sub>s</sub>, have to check to see whether P\[1: m\] = T\[s + 1: s + m\].

<a id="b24"></a>

```
RABIN-KARP(T, P, n, m, d, q)
  h = d^{m−1} mod q
  p = 0
  t₀ = 0
  p = COMPUTE-REP-MOD-Q(P, m, d, q) // preprocessing
  t₀ = COMPUTE-REP-MOD-Q(T, m, d, q)  // preprocessing
  for s = 0 to n − m  // matching—try all possible shifts
    if p == t_{s}  // a hit?
      if P[1 : m] == T[s + 1 : s + m] // valid shift?
        print “Pattern occurs with shift” s
    if s < n − m
      t_{s+1}=\left(d(t_s-T[s+1]h)+T[s+m+1]\right)\bmod q
```

<a id="b25"></a>

Takes O(m) time whenever p = t<sub>s</sub>. (Using O instead of Θ because we might not need to look at all m characters to discover a mismatch.) Because we could have p = t<sub>s</sub> for all shift amounts, worst-case matching time is Θ((n − m + 1)m): no better than the naive method. (Using Θ instead of O because we might have to check all m characters each time.)

<a id="b26"></a>

If v valid shifts, matching time is O((n − m + 1) + vm) = O(n + m), plus time for processing spurious hits. But expect that in realistic cases, spurious hits are rare. Think of reducing values modulo q as like a random mapping from Σ<sup>∗</sup> to {0, 1, …, q − 1}. Expected number of spurious hits is then O(n/q) because probability that a random t<sub>s</sub> is equivalent to p, modulo q, is about 1/q. Then the expected matching time for `RABIN-KARP` is O(m) + O(m(v + n/q)). If v = O(1) and q ≥ m, this works out to O(n), since m ≤ n.
