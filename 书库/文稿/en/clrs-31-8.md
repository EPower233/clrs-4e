# ★ 31.8 Primality testing

Source pages 1215–1229 · [中文](../zh/clrs-31-8.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 31.8 素数的测试 · 第 579 页

<a id="b0"></a>

This section shows how to find large primes. We begin with a discussion of the density of primes, proceed to examine a plausible, but incomplete, approach to primality testing, and then present an effective randomized primality test due to Miller and Rabin.

<a id="b1"></a>

### The density of prime numbers

<a id="b2"></a>

Many applications, such as cryptography, call for finding large “random” primes. Fortunately, large primes are not too rare, so that it is feasible to test random integers of the appropriate size until you find one that is prime. The <strong><em>prime distribution function</em></strong> <em>π</em>(<em>n</em>) specifies the number of primes that are less than or equal to <em>n</em>. For example, <em>π</em>(10) = 4, since there are 4 prime numbers less than or equal to 10, namely, 2, 3, 5, and 7. The prime number theorem gives a useful approximation to <em>π</em>(<em>n</em>).

<a id="b3"></a>

> <strong><em>Theorem 31.37 (Prime number theorem)</em></strong>

<a id="b4"></a>

$$
\lim_{n\to\infty}\frac{\pi(n)}{\frac{n}{\ln n}}=1.
$$

▪

<a id="b5"></a>

The approximation <em>n</em>/ln <em>n</em> gives reasonably accurate estimates of <em>π</em>(<em>n</em>) even for small <em>n</em>. For example, it is off by less than 6% at <em>n</em> = 10<sup>9</sup>, where <em>π</em>(<em>n</em>) = 50,847,534 and <em>n</em>/ln <em>n</em> ≈ 48,254,942. (To a number theorist, 10<sup>9</sup> is a small number.)

<a id="b6"></a>

The process of randomly selecting an integer <em>n</em> and determining whether it is prime is really just a Bernoulli trial (see [Section C.4](clrs-c-4.md)). By the prime number theorem, the probability of a success—that is, the probability that <em>n</em> is prime—is approximately 1/ln <em>n</em>. The geometric distribution says how many trials must occur to obtain a success, and by equation (C.36) on page 1197, the expected number of trials is approximately ln <em>n</em>. Thus, in order to find a prime that has the same length as <em>n</em> by testing integers chosen randomly near <em>n</em>, the expected number examined would be approximately ln <em>n</em>. For example, the expectation is that finding a 1024-bit prime would require testing approximately ln 2<sup>1024</sup> ≈ 710 randomly chosen 1024-bit numbers for primality. (Of course, to cut this figure in half, choose only odd integers.)

<a id="b7"></a>

The remainder of this section shows how to determine whether a large odd integer <em>n</em> is prime. For notational convenience, we assume that <em>n</em> has the prime factorization

<a id="b8"></a>

$$
n = p_{1}^{e_{1}} p_{2}^{e_{2}} \cdots  p_{r}^{e_{r}},\allowbreak
$$

<a id="b9"></a>

where <em>r</em> ≥ 1, <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>r</em></sub> are the prime factors of <em>n</em>, and <em>e</em><sub>1</sub>, <em>e</em><sub>2</sub>, …, <em>e</em><sub><em>r</em></sub> are positive integers. The integer <em>n</em> is prime if and only if <em>r</em> = 1 and <em>e</em><sub>1</sub> = 1.

<a id="b10"></a>

One simple approach to the problem of testing for primality is <strong><em>trial division</em></strong>: try dividing <em>n</em> by each integer 2, 3, 5, 7, 9, …, ⌊√n⌋, skipping even integers greater than 2. We can conclude that <em>n</em> is prime if and only if none of the trial divisors divides <em>n</em>. Assuming that each trial division takes constant time, the worst-case running time is Θ(√n), which is exponential in the length of <em>n</em>. (Recall that if <em>n</em> is encoded in binary using <em>β</em> bits, then <em>β</em> = ⌈lg(<em>n</em> + 1)⌉, and so √n = Θ(2<sup>β/2</sup>).) Thus, trial division works well only if <em>n</em> is very small or happens to have a small prime factor. When it works, trial division has the advantage that it not only determines whether <em>n</em> is prime or composite, it also determines one of <em>n</em>’s prime factors if <em>n</em> is composite.

<a id="b11"></a>

This section focuses on finding out whether a given number <em>n</em> is prime. If <em>n</em> is composite, we won’t worry about finding its prime factorization. Computing the prime factorization of a number is computationally expensive. You might be surprised that it turns out to be much easier to ascertain whether a given number is prime than it is to determine the prime factorization of the number if it is not prime.

<a id="b12"></a>

### Pseudoprimality testing

<a id="b13"></a>

We’ll start with a method for primality testing that “almost works” and, in fact, is good enough for many practical applications. Later on, we’ll refine this method to remove the small defect. Let ℤ<sub>n</sub><sup>+</sup> denote the nonzero elements of ℤ<sub><em>n</em></sub>:

<a id="b14"></a>

$$
\mathbb{Z} _{n}^{+} = \{ 1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  n - 1\} .
$$

<a id="b15"></a>

If <em>n</em> is prime, then ℤ<sub>n</sub><sup>+</sup> = ℤ<sub>n</sub><sup>\*</sup>.

<a id="b16"></a>

We say that <em>n</em> is a <strong><em>base-a pseudoprime</em></strong> if <em>n</em> is composite and

<a id="b17"></a>

$$
a^{n-1} = 1\quad (\bmod  n).\tag{31.39}
$$

<a id="b18"></a>

Fermat’s theorem ([Theorem 31.31](clrs-31-6.md#b10) on page 932) implies that if <em>n</em> is prime, then <em>n</em> satisfies equation (31.39) for every <em>a</em> in ℤ<sub>n</sub><sup>+</sup>. Thus, if there is any a ∈ ℤ<sub>n</sub><sup>+</sup> such that <em>n</em> does <em>not</em> satisfy equation (31.39), then <em>n</em> is certainly composite. Surprisingly, the converse <em>almost</em> holds, so that this criterion forms an almost perfect test for primality. Instead of trying every value of a ∈ ℤ<sub>n</sub><sup>+</sup>, test to see whether <em>n</em> satisfies equation (31.39) for just <em>a</em> = 2. If not, then declare <em>n</em> to be composite by returning COMPOSITE. Otherwise, return PRIME, guessing that <em>n</em> is prime (when, in fact, all we know is that <em>n</em> is either prime or a base-2 pseudoprime).

<a id="b19"></a>

The procedure PSEUDOPRIME on the next page pretends in this manner to check whether <em>n</em> is prime. It uses the procedure MODULAR-EXPONENTIATION from [Section 31.6](clrs-31-6.md). It assumes that the input <em>n</em> is an odd integer greater than 2. This procedure can make errors, but only of one type. That is, if it says that <em>n</em> is composite, then it is always correct. If it says that <em>n</em> is prime, however, then it makes an error only if <em>n</em> is a base-2 pseudoprime.

<a id="b20"></a>

How often does PSEUDOPRIME err? Surprisingly rarely. There are only 22 values of <em>n</em> less than 10,000 for which it errs, the first four of which are 341, 561, 645,

<a id="b21"></a>

```
PSEUDOPRIME(n)
1  if MODULAR-EXPONENTIATION(2, n – 1, n) ≠ 1 (mod n)
2      return COMPOSITE   // definitely
3  else return PRIME   // we hope!
```

<a id="b22"></a>

and 1105. We won’t prove it, but the probability that this program makes an error on a randomly chosen <em>β</em>-bit number goes to 0 as <em>β</em> approaches ∞. Using more precise estimates due to Pomerance [\[361\]](clrs-bibliography-351.md#b10) of the number of base-2 pseudoprimes of a given size, a randomly chosen 512-bit number that is called prime by PSEUDOPRIME has less than one chance in 10<sup>20</sup> of being a base-2 pseudoprime, and a randomly chosen 1024-bit number that is called prime has less than one chance in 10<sup>41</sup> of being a base-2 pseudoprime. Thus, if you are merely trying to find a large prime for some application, for all practical purposes you almost never go wrong by choosing large numbers at random until one of them causes PSEUDOPRIME to return PRIME. But when the numbers being tested for primality are not randomly chosen, you might need a better approach for testing primality. As we’ll see, a little more cleverness, and some randomization, will yield a primality-testing method that works well on all inputs.

<a id="b23"></a>

Since PSEUDOPRIME checks equation (31.39) for only <em>a</em> = 2, you might think that you could eliminate all the errors by simply checking equation (31.39) for a second base number, say <em>a</em> = 3. Better yet, you could check equation (31.39) for even more values of <em>a</em>. Unfortunately, even checking for several values of <em>a</em> does not eliminate all errors, because there exist composite integers <em>n</em>, known as <strong><em>Carmichael numbers</em></strong>, that satisfy equation (31.39) for <em>all</em> a ∈ ℤ<sub>n</sub><sup>\*</sup>. (The equation does fail when gcd(<em>a</em>, <em>n</em>) &gt; 1—that is, when a ∉ ℤ<sub>n</sub><sup>\*</sup>—but demonstrating that <em>n</em> is composite by finding such an <em>a</em> can be difficult if <em>n</em> has only large prime factors.) The first three Carmichael numbers are 561, 1105, and 1729. Carmichael numbers are extremely rare. For example, only 255 of them are less than 100,000,000. [Exercise 31.8-2](clrs-31-8.md#b99) helps explain why they are so rare.

<a id="b24"></a>

Let’s see how to improve the primality test so that Carmichael numbers won’t fool it.

<a id="b25"></a>

### The Miller-Rabin randomized primality test

<a id="b26"></a>

The Miller-Rabin primality test overcomes the problems of the simple procedure PSEUDOPRIME with two modifications:

<a id="b27"></a>

- It tries several randomly chosen base values <em>a</em> instead of just one base value.

<a id="b28"></a>

- While computing each modular exponentiation, it looks for a nontrivial square root of 1, modulo <em>n</em>, during the final set of squarings. If it finds one, it stops and returns COMPOSITE. [Corollary 31.35](clrs-31-6.md#b33) from [Section 31.6](clrs-31-6.md) justifies detecting composites in this manner.

<a id="b29"></a>

The pseudocode for the Miller-Rabin primality test appears in the procedures MILLER-RABIN and WITNESS. The input <em>n</em> &gt; 2 to MILLER-RABIN is the odd number to be tested for primality, and <em>s</em> is the number of randomly chosen base values from ℤ<sub>n</sub><sup>+</sup> to be tried. The code uses the random-number generator RANDOM described on page 129: RANDOM(2, <em>n</em> – 2) returns a randomly chosen integer <em>a</em> satisfying 2 ≤ <em>a</em> ≤ <em>n</em> – 2. (This range of values avoids having <em>a</em> = ≥1 (mod <em>n</em>).) The call of the auxiliary procedure WITNESS(<em>a</em>, <em>n</em>) returns TRUE if and only if <em>a</em> is a “witness” to the compositeness of <em>n</em>—that is, if it is possible using <em>a</em> to prove (in a manner that we will see) that <em>n</em> is composite. The test WITNESS(<em>a</em>, <em>n</em>) is an extension of, but more effective than, the test in equation (31.39) that formed the basis for PSEUDOPRIME, using <em>a</em> = 2.

<a id="b30"></a>

Let’s first understand how WITNESS works, and then we’ll see how the Miller-Rabin primality test uses it. Let <em>n</em> – 1 = 2<sup><em>t</em></sup><em>u</em> where <em>t</em> ≥ 1 and <em>u</em> is odd. That is, the binary representation of <em>n</em> – 1 is the binary representation of the odd integer <em>u</em> followed by exactly <em>t</em> zeros. Therefore, a<sup>n−1</sup> = (a<sup>u</sup>)<sup>2<sup>t</sup></sup>, so that one way to compute <em>a</em><sup><em>n</em>−1</sup> mod <em>n</em> is to first compute <em>a</em><sup><em>u</em></sup> mod <em>n</em> and then square the result <em>t</em> times successively.

<a id="b31"></a>

```
MILLER-RABIN(n, s)   // n > 2 is odd
1  for j = 1 to s
2      a = RANDOM(2, n – 2)
3      if WITNESS(a, n)
4          return COMPOSITE   // definitely
5  return PRIME   // almost surely
```

<a id="b32"></a>

```
WITNESS(a, n)
1  let t and u be such that t ≥ 1, u is odd, and n – 1 = 2^{t}u
2  x₀ = MODULAR-EXPONENTIATION(a, u, n)
3  for i = 1 to t
4      x_{i} = x_{i−1}² mod n
5      if x_{i} == 1 and x_{i–1} ≠ 1 and x_{i–1} ≠ n – 1
6          return TRUE   // found a nontrivial square root of 1
7  if x_{t} ≠ 1
8      return TRUE   // composite, as in PSEUDOPRIME
9  return FALSE
```

<a id="b33"></a>

This pseudocode for WITNESS computes <em>a</em><sup><em>n</em>–1</sup> mod <em>n</em> by first computing the value <em>x</em><sub>0</sub> = <em>a</em><sup><em>u</em></sup> mod <em>n</em> in line 2 and then repeatedly squaring the result <em>t</em> times in the <strong>for</strong> loop of lines 3–6. By induction on <em>i</em>, the sequence <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, …, <em>x</em><sub><em>t</em></sub> of values computed satisfies the equation x<sub>i</sub> = a<sup>2<sup>i</sup>u</sup> for <em>i</em> = 0, 1, …, <em>t</em>, so that in particular <em>x</em><sub><em>t</em></sub> = <em>a</em><sup><em>n</em>–1</sup> (mod <em>n</em>). After line 4 performs a squaring step, however, the loop will terminate early if lines 5–6 detect that a nontrivial square root of 1 has just been discovered. (We’ll explain these tests shortly.) If so, the procedure stops and returns TRUE. Lines 7–8 return TRUE if the value computed for <em>x</em><sub><em>t</em></sub> = <em>a</em><sup><em>n</em>–1</sup> (mod <em>n</em>) is not equal to 1, just as the PSEUDOPRIME procedure returns COMPOSITE in this case. Line 9 returns FALSE if lines 6 or 8 have not returned TRUE.

<a id="b34"></a>

The following lemma proves the correctness of WITNESS.

<a id="b35"></a>

> <strong><em>Lemma 31.38</em></strong>

<a id="b36"></a>

If WITNESS(<em>a</em>, <em>n</em>) returns TRUE, then a proof that <em>n</em> is composite can be constructed using <em>a</em> as a witness.

<a id="b37"></a>

<strong><em>Proof</em></strong> If WITNESS returns TRUE from line 8, it’s because line 7 determined that <em>x</em><sub><em>t</em></sub> = <em>a</em><sup><em>n</em>–1</sup> mod <em>n</em> ≠ 1. If <em>n</em> is prime, however, Fermat’s theorem ([Theorem 31.31](clrs-31-6.md#b10)) says that <em>a</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>) for all a ∈ ℤ<sub>n</sub><sup>\*</sup>. Since ℤ<sub>n</sub><sup>+</sup> = ℤ<sub>n</sub><sup>\*</sup> if <em>n</em> is prime, Fermat’s theorem also says that <em>a</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>) for all a ∈ ℤ<sub>n</sub><sup>+</sup>. Therefore, <em>n</em> cannot be prime, and the equation <em>a</em><sup><em>n</em>–1</sup> mod <em>n</em> ≠ 1 proves this fact.

<a id="b38"></a>

If WITNESS returns TRUE from line 6, then it has discovered that <em>x</em><sub><em>i</em>–1</sub> is a nontrivial square root of 1, modulo <em>n</em>, since we have that <em>x</em><sub><em>i</em>–1</sub> ≠ ±1 (mod <em>n</em>) yet x<sub>i</sub> = x<sub>i−1</sub><sup>2</sup> = 1. [Corollary 31.35](clrs-31-6.md#b33) on page 934 states that only if <em>n</em> is composite can there exist a nontrivial square root of 1, modulo <em>n</em>, so that demonstrating that <em>x</em><sub><em>i</em>–1</sub> is a nontrivial square root of 1, modulo <em>n</em> proves that <em>n</em> is composite. ▪

<a id="b39"></a>

Thus, if the call WITNESS(<em>a</em>, <em>n</em>) returns TRUE, then <em>n</em> is surely composite, and the witness <em>a</em>, along with the reason that the procedure returns TRUE (did it return from line 6 or from line 8?), provides a proof that <em>n</em> is composite.

<a id="b40"></a>

Let’s explore an alternative view of the behavior of WITNESS as a function of the sequence <em>X</em> = 〈<em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, …, <em>x</em><sub><em>t</em></sub>〉. We’ll find this view useful later on, when we analyze the error rate of the Miller-Rabin primality test. Note that if <em>x</em><sub><em>i</em></sub> = 1 for some 0 ≤ <em>i</em> &lt; <em>t</em>, WITNESS might not compute the rest of the sequence. If it were to do so, however, each value <em>x</em><sub><em>i</em>+1</sub>, <em>x</em><sub><em>i</em>+2</sub>, …, <em>x</em><sub><em>t</em></sub> would be 1, so we can consider these positions in the sequence <em>X</em> as being all 1s. There are four cases: 1. <em>X</em> = 〈…, <em>d</em>〉, where <em>d</em> ≠ 1: the sequence <em>X</em> does not end in 1. Return TRUE in line 8, since <em>a</em> is a witness to the compositeness of <em>n</em> (by Fermat’s Theorem).

<a id="b41"></a>

2\. <em>X</em> = 〈1, 1, …, 1〉: the sequence <em>X</em> is all 1s. Return FALSE, since <em>a</em> is not a witness to the compositeness of <em>n</em>.

<a id="b42"></a>

3\. <em>X</em> = 〈…, –1, 1, …, 1〉: the sequence <em>X</em> ends in 1, and the last non-1 is equal to –1. Return FALSE, since <em>a</em> is not a witness to the compositeness of <em>n</em>.

<a id="b43"></a>

4\. <em>X</em> = 〈…, <em>d</em>, 1, …, 1〉, where <em>d</em> ≠ ±1: the sequence <em>X</em> ends in 1, but the last non-1 is not –1. Return TRUE in line 6: <em>a</em> is a witness to the compositeness of <em>n</em>, since <em>d</em> is a nontrivial square root of 1.

<a id="b44"></a>

Now, let’s examine the Miller-Rabin primality test based on how it uses the WITNESS procedure. As before, assume that <em>n</em> is an odd integer greater than 2.

<a id="b45"></a>

The procedure MILLER-RABIN is a probabilistic search for a proof that <em>n</em> is composite. The main loop (beginning on line 1) picks up to <em>s</em> random values of <em>a</em> from ℤ<sub>n</sub><sup>+</sup>, except for 1 and <em>n</em> – 1 (line 2). If it picks a value of <em>a</em> that is a witness to the compositeness of <em>n</em>, then MILLER-RABIN returns COMPOSITE on line 4. Such a result is always correct, by the correctness of WITNESS. If MILLER-RABIN finds no witness in <em>s</em> trials, then the procedure assumes that it found no witness because no witnesses exist, and therefore it assumes that <em>n</em> is prime. We’ll see that this result is likely to be correct if <em>s</em> is large enough, but there is still a tiny chance that the procedure could be unlucky in its choice of <em>s</em> random values of <em>a</em>, so that even though the procedure failed to find a witness, at least one witness exists.

<a id="b46"></a>

To illustrate the operation of MILLER-RABIN, let <em>n</em> be the Carmichael number 561, so that <em>n</em> – 1 = 560 = 2<sup>4</sup> · 35, <em>t</em> = 4, and <em>u</em> = 35. If the procedure chooses <em>a</em> = 7 as a base, the column for <em>b</em> = 35 in [Figure 31.4](clrs-31-6.md#b41) ([Section 31.6](clrs-31-6.md)) shows that WITNESS computes <em>x</em><sub>0</sub> = <em>a</em><sup>35</sup> = 241 (mod 561). Because of how the MODULAR-EXPONENTIATION procedure operates recursively on its parameter <em>b</em>, the first four columns in [Figure 31.4](clrs-31-6.md#b41) represent the factor 2<sup>4</sup> of 560—the rightmost four zeros in the binary representation of 560—reading these four zeros from right to left in the binary representation. Thus WITNESS computes the sequence <em>X</em> = 〈241, 298, 166, 67, 1〉. Then, in the last squaring step, WITNESS discovers that <em>a</em><sup>280</sup> is a nontrivial square root of 1 since <em>a</em><sup>280</sup> = 67 (mod <em>n</em>) and (<em>a</em><sup>280</sup>)<sup>2</sup> = <em>a</em><sup>560</sup> = 1 (mod <em>n</em>). Therefore, <em>a</em> = 7 is a witness to the compositeness of <em>n</em>, WITNESS(7, <em>n</em>) returns TRUE, and MILLER-RABIN returns COMPOSITE.

<a id="b47"></a>

If <em>n</em> is a <em>β</em>-bit number, MILLER-RABIN requires <em>O</em>(<em>sβ</em>) arithmetic operations and <em>O</em>(<em>sβ</em><sup>3</sup>) bit operations, since it requires asymptotically no more work than <em>s</em> modular exponentiations.

<a id="b48"></a>

### Error rate of the Miller-Rabin primality test

<a id="b49"></a>

If MILLER-RABIN returns PRIME, then there is a very slim chance that it has made an error. Unlike PSEUDOPRIME, however, the chance of error does not depend on <em>n</em>: there are no bad inputs for this procedure. Rather, it depends on the size of <em>s</em> and the “luck of the draw” in choosing base values <em>a</em>. Moreover, since each test is more stringent than a simple check of equation (31.39), we can expect on general principles that the error rate should be small for randomly chosen integers <em>n</em>. The following theorem presents a more precise argument.

<a id="b50"></a>

> <strong><em>Theorem 31.39</em></strong>

<a id="b51"></a>

If <em>n</em> is an odd composite number, then the number of witnesses to the compositeness of <em>n</em> is at least (<em>n</em> – 1)/2.

<a id="b52"></a>

<strong><em>Proof</em></strong> The proof shows that the number of nonwitnesses is at most (<em>n</em> – 1)/2, which implies the theorem.

<a id="b53"></a>

We start by claiming that any nonwitness must be a member of ℤ<sub>n</sub><sup>\*</sup>. Why? Consider any nonwitness <em>a</em>. It must satisfy <em>a</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>) or, equivalently, <em>a</em> · <em>a</em><sup><em>n</em>−2</sup> = 1 (mod <em>n</em>). Thus the equation <em>ax</em> = 1 (mod <em>n</em>) has a solution, namely <em>a</em><sup><em>n</em>−2</sup>. By [Corollary 31.21](clrs-31-4.md#b13) on page 924, gcd(<em>a</em>, <em>n</em>) | 1, which in turn implies that gcd(<em>a</em>, <em>n</em>) = 1. Therefore, <em>a</em> is a member of ℤ<sub>n</sub><sup>\*</sup>, and all nonwitnesses belong to ℤ<sub>n</sub><sup>\*</sup>.

<a id="b54"></a>

To complete the proof, we show that not only are all nonwitnesses contained in ℤ<sub>n</sub><sup>\*</sup>, they are all contained in a proper subgroup <em>B</em> of ℤ<sub>n</sub><sup>\*</sup> (recall that <em>B</em> is a <em>proper</em> subgroup of ℤ<sub>n</sub><sup>\*</sup> when <em>B</em> is subgroup of ℤ<sub>n</sub><sup>\*</sup> but <em>B</em> is not equal to ℤ<sub>n</sub><sup>\*</sup>). By [Corollary 31.16](clrs-31-3.md#b63) on page 921, we then have |B| ≤ |ℤ<sub>n</sub><sup>\*</sup>|/2. Since |ℤ<sub>n</sub><sup>\*</sup>| ≤ n − 1, we obtain |<em>B</em>| ≤ (<em>n</em> – 1)/2. Therefore, if all nonwitnesses are contained in a proper subgroup of ℤ<sub>n</sub><sup>\*</sup>, then the number of nonwitnesses is at most (<em>n</em> – 1)/2, so that the number of witnesses must be at least (<em>n</em> – 1)/2.

<a id="b55"></a>

To find a proper subgroup <em>B</em> of ℤ<sub>n</sub><sup>\*</sup> containing all of the nonwitnesses, we consider two cases.

<a id="b56"></a>

<em>Case 1:</em> There exists an x ∈ ℤ<sub>n</sub><sup>\*</sup> such that

<a id="b57"></a>

$$
x^{n-1} \ne  1 (\bmod  n).
$$

<a id="b58"></a>

In other words, <em>n</em> is not a Carmichael number. Since, as noted earlier, Carmichael numbers are extremely rare, case 1 is the more typical case (e.g., when <em>n</em> has been chosen randomly and is being tested for primality).

<a id="b59"></a>

Let $B=\{b\in\mathbb Z_n^*:b^{n-1}=1$. The set <em>B</em> must be nonempty, since 1 ∈ <em>B</em>. The set <em>B</em> is closed under multiplication modulo <em>n</em>, and so <em>B</em> is a subgroup of ℤ<sub>n</sub><sup>\*</sup> by [Theorem 31.14](clrs-31-3.md#b56). Every nonwitness belongs to <em>B</em>, since a nonwitness <em>a</em> satisfies <em>a</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>). Since x ∈ ℤ<sub>n</sub><sup>\*</sup> − B, we have that <em>B</em> is a proper subgroup of ℤ<sub>n</sub><sup>\*</sup>.

<a id="b60"></a>

<em>Case 2:</em> For all x ∈ ℤ<sub>n</sub><sup>\*</sup>,

<a id="b61"></a>

$$
x^{n-1} = 1\quad (\bmod  n).\tag{31.40}
$$

<a id="b62"></a>

In other words, <em>n</em> is a Carmichael number. This case is extremely rare in practice. Unlike a pseudoprimality test, however, the Miller-Rabin test can efficiently determine that Carmichael numbers are composite, as we’re about to see.

<a id="b63"></a>

In this case, <em>n</em> cannot be a prime power. To see why, suppose to the contrary that <em>n</em> = <em>p</em><sup><em>e</em></sup>, where <em>p</em> is a prime and <em>e</em> &gt; 1. We derive a contradiction as follows. Since we assume that <em>n</em> is odd, <em>p</em> must also be odd. [Theorem 31.32](clrs-31-6.md#b16) on page 933 implies that ℤ<sub>n</sub><sup>\*</sup> is a cyclic group: it contains a generator <em>g</em> such that ord<sub>n</sub>(g) = |ℤ<sub>n</sub><sup>\*</sup>| = ϕ(n) = p<sup>e</sup>(1 − 1/p) = (p − 1)p<sup>e−1</sup>. (The formula for <em>ϕ</em>(<em>n</em>) comes from equation (31.21) on page 920.) By equation (31.40), we have <em>g</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>). Then the discrete logarithm theorem ([Theorem 31.33](clrs-31-6.md#b19) on page 933, taking <em>y</em> = 0) implies that <em>n</em> – 1 = 0 (mod ϕ (<em>n</em>)), or

<a id="b64"></a>

$$
(p - 1)p^{e-1} | p^{e} - 1 .
$$

<a id="b65"></a>

This statement is a contradiction for <em>e</em> &gt; 1, since (<em>p</em> – 1)<em>p</em><sup><em>e</em>−1</sup> is divisible by the prime <em>p</em>, but <em>p</em><sup><em>e</em></sup> – 1 is not. Thus <em>n</em> is not a prime power.

<a id="b66"></a>

Since the odd composite number <em>n</em> is not a prime power, we decompose it into a product <em>n</em><sub>1</sub><em>n</em><sub>2</sub>, where <em>n</em><sub>1</sub> and <em>n</em><sub>2</sub> are odd numbers greater than 1 that are relatively prime to each other. (There may be several ways to decompose <em>n</em>, and it does not matter which one we choose. For example, if n = p<sub>1</sub><sup>e<sub>1</sub></sup> p<sub>2</sub><sup>e<sub>2</sub></sup> ⋯ p<sub>r</sub><sup>e<sub>r</sub></sup>, then we can choose n<sub>1</sub> = p<sub>1</sub><sup>e<sub>1</sub></sup> and n<sub>2</sub> = p<sub>2</sub><sup>e<sub>2</sub></sup> p<sub>3</sub><sup>e<sub>3</sub></sup> ⋯ p<sub>r</sub><sup>e<sub>r</sub></sup>.)

<a id="b67"></a>

Recall that <em>t</em> and <em>u</em> are such that <em>n</em> – 1 = 2<sup><em>t</em></sup><em>u</em>, where <em>t</em> ≥ 1 and <em>u</em> is odd, and that for an input <em>a</em>, the procedure WITNESS computes the sequence

<a id="b68"></a>

$$
X = \langle a^{u},\allowbreak  a^{2u},\allowbreak  a^{2^{2}u},\allowbreak  \ldots ,\allowbreak  a^{2^{t}u}\rangle
$$

<a id="b69"></a>

where all computations are performed modulo <em>n</em>.

<a id="b70"></a>

Let us call a pair (<em>v</em>, <em>j</em>) of integers <strong><em>acceptable</em></strong> if v ∈ ℤ<sub>n</sub><sup>\*</sup>, j ∈ {0, 1, …, t}, and

<a id="b71"></a>

$$
v^{2^{j}u} = -1\quad (\bmod  n).
$$

<a id="b72"></a>

Acceptable pairs certainly exist, since <em>u</em> is odd. Choose <em>v</em> = <em>n</em> – 1 and <em>j</em> = 0, and let <em>u</em> = 2<em>k</em> + 1, so that v<sup>2<sup>j</sup>u</sup> = (n − 1)<sup>u</sup> = (n − 1)<sup>2k+1</sup>. Taking this number modulo <em>n</em> gives (<em>n</em> – 1)<sup>2<em>k</em>+1</sup> = (<em>n</em> – 1)<sup>2<em>k</em></sup> · (<em>n</em> – 1) = (–1)<sup>2<em>k</em></sup> · –1 = −1 (mod <em>n</em>). Thus, (<em>n</em> – 1, 0) is an acceptable pair. Now pick the largest possible <em>j</em> such that there exists an acceptable pair (<em>v</em>, <em>j</em>), and fix <em>v</em> so that (<em>v</em>, <em>j</em>) is an acceptable pair. Let

<a id="b73"></a>

$$
B = \{ x \in  \mathbb{Z} _{n}^{*} : x^{2^{j}u} = ±1\quad (\bmod  n)\} .
$$

<a id="b74"></a>

Since <em>B</em> is closed under multiplication modulo <em>n</em>, it is a subgroup of ℤ<sub>n</sub><sup>\*</sup>. By [Theorem 31.15](clrs-31-3.md#b60) on page 921, therefore, |<em>B</em>| divides |ℤ<sub>n</sub><sup>\*</sup>|. Every nonwitness must be a member of <em>B</em>, since the sequence <em>X</em> produced by a nonwitness must either be all 1s or else contain a –1 no later than the <em>j</em>th position, by the maximality of <em>j</em>. (If (<em>a</em>, <em>j</em>′) is acceptable, where <em>a</em> is a nonwitness, we must have <em>j</em>′ ≤ <em>j</em> by how we chose <em>j</em>.)

<a id="b75"></a>

We now use the existence of <em>v</em> to demonstrate that there exists a w ∈ ℤ<sub>n</sub><sup>\*</sup> − B, and hence that <em>B</em> is a proper subgroup of ℤ<sub>n</sub><sup>\*</sup>. Since v<sup>2<sup>j</sup>u</sup> = −1  (mod n), we also have v<sup>2<sup>j</sup>u</sup> = −1  (mod n<sub>1</sub>) by [Corollary 31.29](clrs-31-5.md#b26) to the Chinese remainder theorem. By [Corollary 31.28](clrs-31-5.md#b22), there exists a <em>w</em> simultaneously satisfying the equations

<a id="b76"></a>

$$
\begin{aligned}w &= v (\bmod  n_{1}),\allowbreak\\w &= 1 (\bmod  n_{2}).\end{aligned}
$$

<a id="b77"></a>

Therefore,

<a id="b78"></a>

$$
\begin{aligned}w^{2^{j}u} &= -1\quad (\bmod  n_{1}),\allowbreak\\w^{2^{j}u} &= 1\quad (\bmod  n_{2}).\end{aligned}
$$

<a id="b79"></a>

[Corollary 31.29](clrs-31-5.md#b26) gives that w<sup>2<sup>j</sup>u</sup> ≠ 1 implies w<sup>2<sup>j</sup>u</sup> ≠ 1 and also that w<sup>2<sup>j</sup>u</sup> ≠ −1 implies w<sup>2<sup>j</sup>u</sup> ≠ −1  (mod n). Hence, we conclude that w<sup>2<sup>j</sup>u</sup> ≠ ±1  (mod n), and so <em>w</em> ∉ <em>B</em>.

<a id="b80"></a>

It remains to show that w ∈ ℤ<sub>n</sub><sup>\*</sup>. We start by working separately modulo <em>n</em><sub>1</sub> and modulo <em>n</em><sub>2</sub>. Working modulo <em>n</em><sub>1</sub>, since v ∈ ℤ<sub>n</sub><sup>\*</sup>, we have that gcd(<em>v</em>, <em>n</em>) = 1. Also, we have gcd(<em>v</em>, <em>n</em><sub>1</sub>) = 1, since if <em>v</em> does not have any common divisors with <em>n</em>, then it certainly does not have any common divisors with <em>n</em><sub>1</sub>. Since <em>w</em> = <em>v</em> (mod <em>n</em><sub>1</sub>), we see that gcd(<em>w</em>, <em>n</em><sub>1</sub>) = 1. Working modulo <em>n</em><sub>2</sub>, we have <em>w</em> = 1 (mod <em>n</em><sub>2</sub>) implies gcd(<em>w</em>, <em>n</em><sub>2</sub>) = 1 by [Exercise 31.2-3](clrs-31-2.md#b55). Since gcd(<em>w</em>, <em>n</em><sub>1</sub>) = 1 and gcd(<em>w</em>, <em>n</em><sub>2</sub>) = 1, [Theorem 31.6](clrs-31-1.md#b51) on page 908 yields gcd(<em>w</em>, <em>n</em><sub>1</sub><em>n</em><sub>2</sub>) = gcd(<em>w</em>, <em>n</em>) = 1. That is, w ∈ ℤ<sub>n</sub><sup>\*</sup>.

<a id="b81"></a>

Therefore, we have w ∈ ℤ<sub>n</sub><sup>\*</sup> − B, and we can conclude in case 2 that <em>B</em>, which includes all nonwitnesses, is a proper subgroup of ℤ<sub>n</sub><sup>\*</sup> and therefore has size at most (<em>n</em> – 1)/2.

<a id="b82"></a>

In either case, the number of witnesses to the compositeness of <em>n</em> is at least (<em>n</em> – 1)/2. ▪

<a id="b83"></a>

> <strong><em>Theorem 31.40</em></strong>

<a id="b84"></a>

For any odd integer <em>n</em> &gt; 2 and positive integer <em>s</em>, the probability that MILLER-RABIN(<em>n</em>, <em>s</em>) errs is at most 2<sup>–<em>s</em></sup>.

<a id="b85"></a>

<strong><em>Proof</em></strong> By [Theorem 31.39](clrs-31-8.md#b50), if <em>n</em> is composite, then each execution of the <strong>for</strong> loop of lines 1–4 of MILLER-RABIN has a probability of at least 1/2 of discovering a witness to the compositeness of <em>n</em>. MILLER-RABIN makes an error only if it is so unlucky as to miss discovering a witness to the compositeness of <em>n</em> on each of the <em>s</em> iterations of the main loop. The probability of such a sequence of misses is at most 2<sup>–<em>s</em></sup>. ▪

<a id="b86"></a>

If <em>n</em> is prime, MILLER-RABIN always reports PRIME, and if <em>n</em> is composite, the chance that MILLER-RABIN reports PRIME is at most 2<sup>−<em>s</em></sup>.

<a id="b87"></a>

When applying MILLER-RABIN to a large randomly chosen integer <em>n</em>, however, we need to consider as well the prior probability that <em>n</em> is prime, in order to correctly interpret MILLER-RABIN’s result. Suppose that we fix a bit length <em>β</em> and choose at random an integer <em>n</em> of length <em>β</em> bits to be tested for primality, so that <em>β</em> ≈ lg <em>n</em> ≈ 1.443 ln <em>n</em>. Let <em>A</em> denote the event that <em>n</em> is prime. By the prime number theorem ([Theorem 31.37](clrs-31-8.md#b3)), the probability that <em>n</em> is prime is approximately

<a id="b88"></a>

$$
\Pr \{ A\} ≈ \frac{1}{\ln n}
$$



$$
≈ \frac{1.443}{\beta} .
$$

<a id="b89"></a>

Now let <em>B</em> denote the event that MILLER-RABIN returns PRIME. We have that Pr{B̅ | A} = 0 (or equivalently, that Pr{<em>B</em> | <em>A</em>} = 1) and Pr{B | A̅} ≤ 2<sup>−s</sup> (or equivalently, that Pr{B̅ | A̅} &gt; 1 − 2<sup>−s</sup>).

<a id="b90"></a>

But what is Pr{<em>A</em> | <em>B</em>}, the probability that <em>n</em> is prime, given that MILLER-RABIN has returned PRIME? By the alternate form of Bayes’s theorem (equation (C.20) on page 1189) and approximating Pr{B | A̅} by 2<sup>−s</sup>, we have

<a id="b91"></a>

$$
\begin{aligned}\Pr\{A\mid B\}&=\frac{\Pr\{A\}\Pr\{B\mid A\}}{\Pr\{A\}\Pr\{B\mid A\}+\Pr\{\overline A\}\Pr\{B\mid\overline A\}}\\&\approx\frac{\left(\frac{1}{\ln n}\right)\cdot1}{\left(\frac{1}{\ln n}\right)\cdot1+\left(1-\frac{1}{\ln n}\right)\cdot2^{-s}}\\&\approx\frac1{1+2^{-s}(\ln n-1)}.\end{aligned}
$$

<a id="b92"></a>

This probability does not exceed 1/2 until <em>s</em> exceeds lg(ln <em>n</em> – 1). Intuitively, that many initial trials are needed just for the confidence derived from failing to find a witness to the compositeness of <em>n</em> to overcome the prior bias in favor of <em>n</em> being composite. For a number with <em>β</em> = 1024 bits, this initial testing requires about

<a id="b93"></a>

$$
\lg (\ln n - 1) ≈ \lg \left(\frac{\beta}{1.443}\right)
$$



$$
≈ 9
$$

<a id="b94"></a>

trials. In any case, choosing <em>s</em> = 50 should suffice for almost any imaginable application.

<a id="b95"></a>

In fact, the situation is much better. If you are trying to find large primes by applying MILLER-RABIN to large randomly chosen odd integers, then choosing a small value of <em>s</em> (say 3) is unlikely to lead to erroneous results, though we won’t prove it here. The reason is that for a randomly chosen odd composite integer <em>n</em>, the expected number of nonwitnesses to the compositeness of <em>n</em> is likely to be considerably smaller than (<em>n</em> – 1)/2.

<a id="b96"></a>

If the integer <em>n</em> is not chosen randomly, however, the best that can be proven is that the number of nonwitnesses is at most (<em>n</em> – 1)/4, using an improved version of [Theorem 31.39](clrs-31-8.md#b50). Furthermore, there do exist integers <em>n</em> for which the number of nonwitnesses is (<em>n</em> – 1)/4.

<a id="b97"></a>

### Exercises

<a id="b98"></a>

<strong>31.8-1</strong> Prove that if an odd integer <em>n</em> &gt; 1 is not a prime or a prime power, then there exists a nontrivial square root of 1, modulo <em>n</em>.

<a id="b99"></a>

<strong>★ 31.8-2</strong> It is possible to strengthen Euler’s theorem ([Theorem 31.30](clrs-31-6.md#b7)) slightly to the form

<a id="b100"></a>

$$
a^{\lambda (n)} = 1\quad (\bmod  n) \mathrm{for} \mathrm{all} a \in  \mathbb{Z} _{n}^{*},\allowbreak
$$

<a id="b101"></a>

where n = p<sub>1</sub><sup>e<sub>1</sub></sup> ⋯ p<sub>r</sub><sup>e<sub>r</sub></sup> and λ(<em>n</em>) is defined by

<a id="b102"></a>

$$
\lambda (n) = \mathrm{lcm}(\phi (p_{1}^{e_{1}}),\allowbreak  \ldots ,\allowbreak  \phi (p_{r}^{e_{r}})).
$$

<a id="b103"></a>

Prove that <em>λ</em>(<em>n</em>) | <em>ϕ</em>(<em>n</em>). A composite number <em>n</em> is a Carmichael number if <em>λ</em>(<em>n</em>) | <em>n</em> – 1. The smallest Carmichael number is 561 = 3 · 11 · 17, for which <em>λ</em>(<em>n</em>) = 1cm(2, 10, 16) = 80, which divides 560. Prove that Carmichael numbers must be both “square-free” (not divisible by the square of any prime) and the product of at least three primes. (For this reason, they are not common.)

<a id="b104"></a>

<strong>31.8-3</strong> Prove that if <em>x</em> is a nontrivial square root of 1, modulo <em>n</em>, then gcd(<em>x</em> − 1, <em>n</em>) and gcd(<em>x</em> + 1, <em>n</em>) are both nontrivial divisors of <em>n</em>.
