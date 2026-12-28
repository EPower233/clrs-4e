# 31.1 Elementary number-theoretic notions

Source pages 1166–1174 · [中文](../zh/clrs-31-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 31.1 基础数论概念 · 第 557 页

<a id="b0"></a>

This section provides a brief review of notions from elementary number theory concerning the set ℤ = {…, –2, –1, 0, 1, 2, …} of integers and the set ℕ = {0, 1, 2, …} of natural numbers.

<a id="b1"></a>

### Divisibility and divisors

<a id="b2"></a>

The notion of one integer being divisible by another is key to the theory of numbers. The notation <em>d</em> | <em>a</em> (read “<em>d</em> <strong><em>divides</em></strong> <em>a</em>”) means that <em>a</em> = <em>kd</em> for some integer <em>k</em>. Every integer divides 0. If <em>a</em> &gt; 0 and <em>d</em> | <em>a</em>, then |<em>d</em>| ≤ |<em>a</em>|. If <em>d</em> | <em>a</em>, then we also say that <em>a</em> is a <strong><em>multiple</em></strong> of <em>d</em>. If <em>d</em> does not divide <em>a</em>, we write <em>d</em> ∤ <em>a</em>.

<a id="b3"></a>

If <em>d</em> | <em>a</em> and <em>d</em> ≥ 0, then <em>d</em> is a <strong><em>divisor</em></strong> of <em>a</em>. Since <em>d</em> | <em>a</em> if and only if –<em>d</em> | <em>a</em>, without loss of generality, we define the divisors of <em>a</em> to be nonnegative, with the understanding that the negative of any divisor of <em>a</em> also divides <em>a</em>. A divisor of a nonzero integer <em>a</em> is at least 1 but not greater than |<em>a</em>|. For example, the divisors of 24 are 1, 2, 3, 4, 6, 8, 12, and 24.

<a id="b4"></a>

Every positive integer <em>a</em> is divisible by the <strong><em>trivial divisors</em></strong> 1 and <em>a</em>. The nontrivial divisors of <em>a</em> are the <strong><em>factors</em></strong> of <em>a</em>. For example, the factors of 20 are 2, 4, 5, and 10.

<a id="b5"></a>

### Prime and composite numbers

<a id="b6"></a>

An integer <em>a</em> &gt; 1 whose only divisors are the trivial divisors 1 and <em>a</em> is a <strong><em>prime number</em></strong> or, more simply, a <strong><em>prime</em></strong>. Primes have many special properties and play a critical role in number theory. The first 20 primes, in order, are

<a id="b7"></a>

2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71.

<a id="b8"></a>

[Exercise 31.1-2](clrs-31-1.md#b75) asks you to prove that there are infinitely many primes. An integer <em>a</em> &gt; 1 that is not prime is a <strong><em>composite number</em></strong> or, more simply, a <strong><em>composite</em></strong>. For example, 39 is composite because 3 | 39. We call the integer 1 a <strong><em>unit</em></strong>, and it is neither prime nor composite. Similarly, the integer 0 and all negative integers are neither prime nor composite.

<a id="b9"></a>

### The division theorem, remainders, and modular equivalence

<a id="b10"></a>

Given an integer <em>n</em>, we can partition the integers into those that are multiples of <em>n</em> and those that are not multiples of <em>n</em>. Much number theory is based upon refining this partition by classifying the integers that are not multiples of <em>n</em> according to their remainders when divided by <em>n</em>. The following theorem provides the basis for this refinement. We omit the proof (but see, for example, Niven and Zuckerman [\[345\]](clrs-bibliography-301.md#b44)).

<a id="b11"></a>

> <strong><em>Theorem 31.1 (Division theorem)</em></strong>

<a id="b12"></a>

For any integer <em>a</em> and any positive integer <em>n</em>, there exist unique integers <em>q</em> and <em>r</em> such that 0 ≤ <em>r</em> &lt; <em>n</em> and <em>a</em> = <em>qn</em> + <em>r</em>. ▪

<a id="b13"></a>

The value <em>q</em> = ⌊<em>a</em>/<em>n</em>⌋ is the <strong><em>quotient</em></strong> of the division. The value <em>r</em> = <em>a</em> mod <em>n</em> is the <strong><em>remainder</em></strong> (or <strong><em>residue</em></strong>) of the division, so that <em>n</em> | <em>a</em> if and only if <em>a</em> mod <em>n</em> = 0.

<a id="b14"></a>

The integers partition into <em>n</em> equivalence classes according to their remainders modulo <em>n</em>. The <strong><em>equivalence class modulo n</em></strong> containing an integer <em>a</em> is

<a id="b15"></a>

$$
[a]_{n} = \{ a + kn : k \in  \mathbb{Z} \} .
$$

<a id="b16"></a>

For example, [\[3\]](clrs-bibliography.md#b2)<sub>7</sub> = {…, –11, –4, 3, 10, 17, …}, and \[–4\]<sub>7</sub> and [\[10\]](clrs-bibliography.md#b9)<sub>7</sub> also denote this set. With the notation defined on page 64, writing <em>a</em> ∈ \[<em>b</em>\]<sub><em>n</em></sub> is the same as writing <em>a</em> = <em>b</em> (mod <em>n</em>). The set of all such equivalence classes is

<a id="b17"></a>

$$
\mathbb{Z} _{n} = \{ [a]_{n} : 0 \le  a \le  n - 1\} .\tag{31.1}
$$

<a id="b18"></a>

When you see the definition

<a id="b19"></a>

$$
\mathbb{Z} _{n} = \{ 0,\allowbreak  1,\allowbreak  \ldots ,\allowbreak  n - 1\} ,\allowbreak \tag{31.2}
$$

<a id="b20"></a>

you should read it as equivalent to equation (31.1) with the understanding that 0 represents \[0\]<sub><em>n</em></sub>, 1 represents [\[1\]](clrs-bibliography.md#b0)<sub><em>n</em></sub>, and so on. Each class is represented by its smallest nonnegative element. You should keep the underlying equivalence classes in mind, however. For example, if we refer to –1 as a member of ℤ<sub><em>n</em></sub>, we are really referring to \[<em>n</em> – 1\]<sub><em>n</em></sub>, since –1 = <em>n</em> – 1 (mod <em>n</em>).

<a id="b21"></a>

### Common divisors and greatest common divisors

<a id="b22"></a>

If <em>d</em> is a divisor of <em>a</em> and <em>d</em> is also a divisor of <em>b</em>, then <em>d</em> is a <strong><em>common divisor</em></strong> of <em>a</em> and <em>b</em>. For example, the divisors of 30 are 1, 2, 3, 5, 6, 10, 15, and 30, and so the common divisors of 24 and 30 are 1, 2, 3, and 6. Any pair of integers has a common divisor of 1.

<a id="b23"></a>

An important property of common divisors is that

<a id="b24"></a>

$$
if d ∣ a \mathrm{and} d ∣ b,\allowbreak  \mathrm{then} d ∣ (a + b) \mathrm{and} d ∣ (a - b).\tag{31.3}
$$

<a id="b25"></a>

More generally, for any integers <em>x</em> and <em>y</em>,

<a id="b26"></a>

$$
if d ∣ a \mathrm{and} d ∣ b,\allowbreak  \mathrm{then} d ∣ (ax + by).\tag{31.4}
$$

<a id="b27"></a>

Also, if <em>a</em> | <em>b</em>, then either |<em>a</em>| ≤ |<em>b</em>| or <em>b</em> = 0, which implies that

<a id="b28"></a>

$$
if a ∣ b \mathrm{and} b ∣ a,\allowbreak  \mathrm{then} a = ±b.\tag{31.5}
$$

<a id="b29"></a>

The <strong><em>greatest common divisor</em></strong> of two integers <em>a</em> and <em>b</em> which are not both 0, denoted by gcd(<em>a</em>, <em>b</em>), is the largest of the common divisors of <em>a</em> and <em>b</em>. For example, gcd(24, 30) = 6, gcd(5, 7) = 1, and gcd(0, 9) = 9. If <em>a</em> and <em>b</em> are both nonzero, then gcd(<em>a</em>, <em>b</em>) is an integer between 1 and min {|<em>a</em>|, |<em>b</em>|}. We define gcd(0, 0) to be 0, so that standard properties of the gcd function (such as equation (31.9) below) hold universally.

<a id="b30"></a>

[Exercise 31.1-9](clrs-31-1.md#b86) asks you to prove the following elementary properties of the gcd function:

<a id="b31"></a>

$$
\gcd (a,\allowbreak  b) = \gcd (b,\allowbreak  a),\allowbreak \tag{31.6}
$$



$$
\gcd (a,\allowbreak  b) = \gcd (-a,\allowbreak  b),\allowbreak \tag{31.7}
$$



$$
\gcd (a,\allowbreak  b) = \gcd (|a|,\allowbreak  |b|),\allowbreak \tag{31.8}
$$



$$
\gcd (a,\allowbreak  0) = |a|,\allowbreak \tag{31.9}
$$



$$
\gcd (a,\allowbreak  ka) = |a|\quad \mathrm{for} \mathrm{any} k \in  \mathbb{Z} .\tag{31.10}
$$

<a id="b32"></a>

The following theorem provides an alternative and useful way to characterize gcd(<em>a</em>, <em>b</em>).

<a id="b33"></a>

> <strong><em>Theorem 31.2</em></strong>

<a id="b34"></a>

If <em>a</em> and <em>b</em> are any integers, not both zero, then gcd(<em>a</em>, <em>b</em>) is the smallest positive element of the set {<em>ax</em> + <em>by</em> : <em>x</em>, <em>y</em> ∈ ℤ} of linear combinations of <em>a</em> and <em>b</em>.

<a id="b35"></a>

<strong><em>Proof</em></strong> Let <em>s</em> be the smallest positive such linear combination of <em>a</em> and <em>b</em>, and let <em>s</em> = <em>ax</em> + <em>by</em> for some <em>x</em>, <em>y</em> ∈ ℤ. Let <em>q</em> = ⌊<em>a</em>/<em>s</em>⌋. Equation (3.11) on page 64 then implies

<a id="b36"></a>

$$
\begin{aligned}a \bmod  s &= a - qs\\&= a - q(ax + by)\\&= a (1 - qx) + b (-qy),\allowbreak\end{aligned}
$$

<a id="b37"></a>

so that <em>a</em> mod <em>s</em> is a linear combination of <em>a</em> and <em>b</em> as well. Because <em>s</em> is the smallest <em>positive</em> such linear combination and 0 ≤ <em>a</em> mod <em>s</em> &lt; <em>s</em> (inequality (3.12) on page 64), <em>a</em> mod <em>s</em> cannot be positive. Hence, <em>a</em> mod <em>s</em> = 0. Therefore, we have that <em>s</em> | <em>a</em> and, by analogous reasoning, <em>s</em> | <em>b</em>. Thus, <em>s</em> is a common divisor of <em>a</em> and <em>b</em>, so that gcd(<em>a</em>, <em>b</em>) ≥ <em>s</em>. By definition, gcd(<em>a</em>, <em>b</em>) divides both <em>a</em> and <em>b</em>, and <em>s</em> is defined as a linear combination of <em>a</em> and <em>b</em>. Equation (31.4) therefore implies that gcd(<em>a</em>, <em>b</em>) | <em>s</em>. But gcd(<em>a</em>, <em>b</em>) | <em>s</em> and <em>s</em> &gt; 0 imply that gcd(<em>a</em>, <em>b</em>) ≤ <em>s</em>. Combining gcd(<em>a</em>, <em>b</em>) ≥ <em>s</em> and gcd(<em>a</em>, <em>b</em>) ≤ <em>s</em> yields gcd(<em>a</em>, <em>b</em>) = <em>s</em>. We conclude that <em>s</em>, the smallest positive linear combination of <em>a</em> and <em>b</em>, is also their greatest common divisor. ▪

<a id="b38"></a>

[Theorem 31.2](clrs-31-1.md#b33) engenders three useful corollaries.

<a id="b39"></a>

> <strong><em>Corollary 31.3</em></strong>

<a id="b40"></a>

For any integers <em>a</em> and <em>b</em>, if <em>d</em> | <em>a</em> and <em>d</em> | <em>b</em>, then <em>d</em> | gcd(<em>a</em>, <em>b</em>).

<a id="b41"></a>

<strong><em>Proof</em></strong> This corollary follows from equation (31.4) and [Theorem 31.2](clrs-31-1.md#b33), because gcd(<em>a</em>, <em>b</em>) is a linear combination of <em>a</em> and <em>b</em>, ▪

<a id="b42"></a>

> <strong><em>Corollary 31.4</em></strong>

<a id="b43"></a>

For all integers <em>a</em> and <em>b</em> and any nonnegative integer <em>n</em>, we have

<a id="b44"></a>

$$
\gcd (an,\allowbreak  bn) = n \gcd (a,\allowbreak  b).
$$

<a id="b45"></a>

<strong><em>Proof</em></strong> If <em>n</em> = 0, the corollary is trivial. If <em>n</em> &gt; 0, then gcd(<em>an</em>, <em>bn</em>) is the smallest positive element of the set {<em>anx</em> + <em>bny</em> : <em>x</em>, <em>y</em> ∈ ℤ}, which in turn is <em>n</em> times the smallest positive element of the set {<em>ax</em> + <em>by</em> : <em>x</em>, <em>y</em> ∈ ℤ}. ▪

<a id="b46"></a>

> <strong><em>Corollary 31.5</em></strong>

<a id="b47"></a>

For all positive integers <em>n</em>, <em>a</em>, and <em>b</em>, if <em>n</em> | <em>ab</em> and gcd(<em>a</em>, <em>n</em>) = 1, then <em>n</em> | <em>b</em>.

<a id="b48"></a>

<strong><em>Proof</em></strong> [Exercise 31.1-5](clrs-31-1.md#b78) asks you to provide the proof. ▪

<a id="b49"></a>

### Relatively prime integers

<a id="b50"></a>

Two integers <em>a</em> and <em>b</em> are <strong><em>relatively prime</em></strong> if their only common divisor is 1, that is, if gcd(<em>a</em>, <em>b</em>) = 1. For example, 8 and 15 are relatively prime, since the divisors of 8 are 1, 2, 4, and 8, and the divisors of 15 are 1, 3, 5, and 15. The following theorem states that if two integers are each relatively prime to an integer <em>p</em>, then their product is relatively prime to <em>p</em>.

<a id="b51"></a>

> <strong><em>Theorem 31.6</em></strong>

<a id="b52"></a>

For any integers <em>a</em>, <em>b</em>, and <em>p</em>, we have gcd(<em>ab</em>, <em>p</em>) = 1 if and only if gcd(<em>a</em>, <em>p</em>) = 1 and gcd(<em>b</em>, <em>p</em>) = 1 both hold.

<a id="b53"></a>

<strong><em>Proof</em></strong> If gcd(<em>a</em>, <em>p</em>) = 1 and gcd(<em>b</em>, <em>p</em>) = 1, then it follows from [Theorem 31.2](clrs-31-1.md#b33) that there exist integers <em>x</em>, <em>y</em>, <em>x</em>′, and <em>y</em>′ such that

<a id="b54"></a>

$$
\begin{aligned}ax + py &= 1,\allowbreak\\bx' + py' &= 1.\end{aligned}
$$

<a id="b55"></a>

Multiplying these equations and rearranging gives

<a id="b56"></a>

<em>ab</em>(<em>xx</em>′) + <em>p</em>(<em>ybx</em>′ + <em>y</em>′<em>ax</em> + <em>pyy</em>′) = 1.

<a id="b57"></a>

Since 1 is thus a positive linear combination of <em>ab</em> and <em>p</em>, it is the smallest positive linear combination. Applying [Theorem 31.2](clrs-31-1.md#b33) implies gcd(<em>ab</em>, <em>p</em>) = 1, completing the proof in this direction.

<a id="b58"></a>

Conversely, if gcd(<em>ab</em>, <em>p</em>) = 1, then [Theorem 31.2](clrs-31-1.md#b33) implies that there exist integers <em>x</em> and <em>y</em> such that

<a id="b59"></a>

<em>abx</em> + <em>py</em> = 1.

<a id="b60"></a>

Writing <em>abx</em> as <em>a</em>(<em>bx</em>) and applying [Theorem 31.2](clrs-31-1.md#b33) again proves that gcd(<em>a</em>, <em>p</em>) = 1. Proving that gcd(<em>b</em>, <em>p</em>) = 1 is similar. ▪

<a id="b61"></a>

Integers <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>, …, <em>n</em><sub><em>k</em></sub> are <strong><em>pairwise relatively prime</em></strong> if gcd(<em>n</em><sub><em>i</em></sub>, <em>n</em><sub><em>j</em></sub>) = 1 for 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>k</em>.

<a id="b62"></a>

### Unique prime factorization

<a id="b63"></a>

An elementary but important fact about divisibility by primes is the following.

<a id="b64"></a>

> <strong><em>Theorem 31.7</em></strong>

<a id="b65"></a>

For all primes <em>p</em> and all integers <em>a</em> and <em>b</em>, if <em>p</em> | <em>ab</em>, then <em>p</em> | <em>a</em> or <em>p</em> | <em>b</em> (or both).

<a id="b66"></a>

<strong><em>Proof</em></strong> Assume for the purpose of contradiction that <em>p</em> | <em>ab</em>, but that <em>p</em> ∤ <em>a</em> and <em>p</em> ∤ <em>b</em>. Because <em>p</em> &gt; 1 and <em>ab</em> = <em>kp</em> for some <em>k</em> ∈ ℤ, equation (31.10) gives that gcd(<em>ab</em>, <em>p</em>) = <em>p</em>. We also have that gcd(<em>a</em>, <em>p</em>) = 1 and gcd(<em>b</em>, <em>p</em>) = 1, since the only divisors of <em>p</em> are 1 and <em>p</em>, and we assumed that <em>p</em> divides neither <em>a</em> nor <em>b</em>. [Theorem 31.6](clrs-31-1.md#b51) then implies that gcd(<em>ab</em>, <em>p</em>) = 1, contradicting gcd(<em>ab</em>, <em>p</em>) = <em>p</em>. This contradiction completes the proof. ▪

<a id="b67"></a>

A consequence of [Theorem 31.7](clrs-31-1.md#b64) is that any composite integer can be uniquely factored into a product of primes. [Exercise 31.1-11](clrs-31-1.md#b89) asks you to provide a proof.

<a id="b68"></a>

> <strong><em>Theorem 31.8 (Unique prime factorization)</em></strong>

<a id="b69"></a>

There is exactly one way to write any composite integer <em>a</em> as a product of the form

<a id="b70"></a>

$$
a = p_{1}^{e_{1}} p_{2}^{e_{2}} \cdots  p_{r}^{e_{r}},\allowbreak
$$

<a id="b71"></a>

where the <em>p</em><sub><em>i</em></sub> are prime, <em>p</em><sub>1</sub> &lt; <em>p</em><sub>2</sub> &lt; … &lt; <em>p</em><sub><em>r</em></sub>, and the <em>e</em><sub><em>i</em></sub> are positive integers. ▪

<a id="b72"></a>

As an example, the unique prime factorization of the number 6000 is 2<sup>4</sup> · 3<sup>1</sup> · 5<sup>3</sup>.

<a id="b73"></a>

### Exercises

<a id="b74"></a>

<strong>31.1-1</strong> Prove that if <em>a</em> &gt; <em>b</em> &gt; 0 and <em>c</em> = <em>a</em> + <em>b</em>, then <em>c</em> mod <em>a</em> = <em>b</em>.

<a id="b75"></a>

<strong>31.1-2</strong> Prove that there are infinitely many primes. (<em>Hint:</em> Show that none of the primes <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>k</em></sub> divide (<em>p</em><sub>1</sub><em>p</em><sub>2</sub> ⋯ <em>p</em><sub><em>k</em></sub>) + 1.)

<a id="b76"></a>

<strong>31.1-3</strong> Prove that if <em>a</em> | <em>b</em> and <em>b</em> | <em>c</em>, then <em>a</em> | <em>c</em>.

<a id="b77"></a>

<strong>31.1-4</strong> Prove that if <em>p</em> is prime and 0 &lt; <em>k</em> &lt; <em>p</em>, then gcd(<em>k</em>, <em>p</em>) = 1.

<a id="b78"></a>

<strong>31.1-5</strong> Prove [Corollary 31.5](clrs-31-1.md#b46).

<a id="b79"></a>

<strong>31.1-6</strong> Prove that if <em>p</em> is prime and 0 &lt; <em>k</em> &lt; <em>p</em>, then $\binom{p}{k}$. Conclude that for all integers <em>a</em> and <em>b</em> and all primes <em>p</em>,

<a id="b80"></a>

$$
(a + b)^{p} = a^{p} + b^{p} (\bmod  p).
$$

<a id="b81"></a>

<strong>31.1-7</strong> Prove that if <em>a</em> and <em>b</em> are any positive integers such that <em>a</em> | <em>b</em>, then

<a id="b82"></a>

$$
(x \bmod  b) \bmod  a = x \bmod  a
$$

<a id="b83"></a>

for any <em>x</em>. Prove, under the same assumptions, that

<a id="b84"></a>

<em>x</em> = <em>y</em> (mod <em>b</em>) implies <em>x</em> = <em>y</em> (mod <em>a</em>) for any integers <em>x</em> and <em>y</em>.

<a id="b85"></a>

<strong>31.1-8</strong> For any integer <em>k</em> &gt; 0, an integer <em>n</em> is a <strong><em>kth power</em></strong> if there exists an integer <em>a</em> such that <em>a</em><sup><em>k</em></sup> = <em>n</em>. Furthermore, <em>n</em> &gt; 1 is a <strong><em>nontrivial power</em></strong> if it is a <em>k</em>th power for some integer <em>k</em> &gt; 1. Show how to determine whether a given <em>β</em>-bit integer <em>n</em> is a nontrivial power in time polynomial in <em>β</em>.

<a id="b86"></a>

<strong>31.1-9</strong> Prove equations (31.6)–(31.10).

<a id="b87"></a>

<strong>31.1-10</strong> Show that the gcd operator is associative. That is, prove that for all integers <em>a</em>, <em>b</em>, and <em>c</em>, we have

<a id="b88"></a>

$$
\gcd (a,\allowbreak  \gcd (b,\allowbreak  c)) = \gcd (\gcd (a,\allowbreak  b),\allowbreak  c).
$$

<a id="b89"></a>

<strong>★ 31.1-11</strong> Prove [Theorem 31.8](clrs-31-1.md#b68).

<a id="b90"></a>

<strong>31.1-12</strong> Give efficient algorithms for the operations of dividing a <em>β</em>-bit integer by a shorter integer and of taking the remainder of a <em>β</em>-bit integer when divided by a shorter integer. Your algorithms should run in Θ(<em>β</em><sup>2</sup>) time.

<a id="b91"></a>

<strong>31.1-13</strong> Give an efficient algorithm to convert a given <em>β</em>-bit (binary) integer to a decimal representation. Argue that if multiplication or division of integers whose length is at most <em>β</em> takes <em>M</em>(<em>β</em>) time, where <em>M</em>(<em>β</em>) = Ω(<em>β</em>), then you can convert binary to decimal in <em>O</em>(<em>M</em>(<em>β</em>) lg <em>β</em>) time. (<em>Hint:</em> Use a divide-and-conquer approach, obtaining the top and bottom halves of the result with separate recursions.)

<a id="b92"></a>

<strong>31.1-14</strong> Professor Marshall sets up <em>n</em> lightbulbs in a row. The lightbulbs all have switches, so that if he presses a bulb, it toggles on if it was off and off if it was on. The lightbulbs all start off. For <em>i</em> = 1, 2, 3, …, <em>n</em>, the professor presses bulb <em>i</em>, 2<em>i</em>, 3<em>i</em>, …. After the last press, which lightbulbs are on? Prove your answer.
