# 31.2 Greatest common divisor

原版第 1174–1181 页 · [中文](../zh/clrs-31-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.2 最大公约数](../../references/clrs.pdf#page=561)

<a id="b0"></a>

In this section, we describe Euclid’s algorithm for efficiently computing the greatest common divisor of two integers. When we analyze the running time, we’ll see a surprising connection with the Fibonacci numbers, which yield a worst-case input for Euclid’s algorithm.

<a id="b1"></a>

We restrict ourselves in this section to nonnegative integers. This restriction is justified by equation (31.8), which states that gcd(<em>a</em>, <em>b</em>) = gcd(|<em>a</em>|, |<em>b</em>|).

<a id="b2"></a>

In principle, for positive integers <em>a</em> and <em>b</em>, their prime factorizations suffice to compute gcd(<em>a</em>, <em>b</em>). Indeed, if

<a id="b3"></a>

a = p<sub>1</sub><sup>e<sub>1</sub></sup> p<sub>2</sub><sup>e<sub>2</sub></sup> ⋯ p<sub>r</sub><sup>e<sub>r</sub></sup>,  (31.11)<br>b = p<sub>1</sub><sup>f<sub>1</sub></sup> p<sub>2</sub><sup>f<sub>2</sub></sup> ⋯ p<sub>r</sub><sup>f<sub>r</sub></sup>,  (31.12)

<a id="b4"></a>

with 0 exponents being used to make the set of primes <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>r</em></sub> the same for both <em>a</em> and <em>b</em>, then, as [Exercise 31.2-1](clrs-31-2.md#b53) asks you to show,

<a id="b5"></a>

$$
\gcd(a,b)=p_1^{\min\{e_1,f_1\}}p_2^{\min\{e_2,f_2\}}\cdots p_r^{\min\{e_r,f_r\}}.\tag{31.13}
$$

<a id="b6"></a>

The best algorithms to date for factoring do not run in polynomial time. Thus, this approach to computing greatest common divisors seems unlikely to yield an efficient algorithm.

<a id="b7"></a>

Euclid’s algorithm for computing greatest common divisors relies on the following theorem.

<a id="b8"></a>

> <strong><em>Theorem 31.9 (GCD recursion theorem)</em></strong>

<a id="b9"></a>

For any nonnegative integer <em>a</em> and any positive integer <em>b</em>,

<a id="b10"></a>

gcd(<em>a</em>, <em>b</em>) = gcd(<em>b</em>, <em>a</em> mod <em>b</em>).

<a id="b11"></a>

<strong><em>Proof</em></strong> We will show that gcd(<em>a</em>, <em>b</em>) and gcd(<em>b</em>, <em>a</em> mod <em>b</em>) divide each other. Since they are both nonnegative, equation (31.5) then implies that they must be equal.

<a id="b12"></a>

We first show that gcd(<em>a</em>, <em>b</em>) | gcd(<em>b</em>, <em>a</em> mod <em>b</em>). If we let <em>d</em> = gcd(<em>a</em>, <em>b</em>), then <em>d</em> | <em>a</em> and <em>d</em> | <em>b</em>. By equation (3.11) on page 64, <em>a</em> mod <em>b</em> = <em>a</em> – <em>qb</em>, where <em>q</em> = ⌊<em>a</em>/<em>b</em>⌋. Since <em>a</em> mod <em>b</em> is thus a linear combination of <em>a</em> and <em>b</em>, equation (31.4) implies that <em>d</em> | (<em>a</em> mod <em>b</em>). Therefore, since <em>d</em> | <em>b</em> and <em>d</em> | (<em>a</em> mod <em>b</em>), [Corollary 31.3](clrs-31-1.md#b39) implies that <em>d</em> | gcd(<em>b</em>, <em>a</em> mod <em>b</em>), that is,

<a id="b13"></a>

gcd(a, b) ∣ gcd(b, a mod b).  (31.14)

<a id="b14"></a>

Showing that gcd(<em>b</em>, <em>a</em> mod <em>b</em>) | gcd(<em>a</em>, <em>b</em>) is almost the same. If we now let <em>d</em> = gcd(<em>b</em>, <em>a</em> mod <em>b</em>), then <em>d</em> | <em>b</em> and <em>d</em> | (<em>a</em> mod <em>b</em>). Since <em>a</em> = <em>qb</em> + (<em>a</em> mod <em>b</em>), where <em>q</em> = ⌊<em>a</em>/<em>b</em>⌋, we have that <em>a</em> is a linear combination of <em>b</em> and (<em>a</em> mod <em>b</em>). By equation (31.4), we conclude that <em>d</em> | <em>a</em>. Since <em>d</em> | <em>b</em> and <em>d</em> | <em>a</em>, we have that <em>d</em> | gcd(<em>a</em>, <em>b</em>) by [Corollary 31.3](clrs-31-1.md#b39), so that

<a id="b15"></a>

gcd(b, a mod b) ∣ gcd(a, b).  (31.15)

<a id="b16"></a>

Using equation (31.5) to combine equations (31.14) and (31.15) completes the proof. ▪

<a id="b17"></a>

### Euclid’s algorithm

<a id="b18"></a>

Euclid’s <em>Elements</em> (circa 300 B.C.E.) describes the following gcd algorithm, although its origin might be even earlier. The recursive procedure EUCLID implements Euclid’s algorithm, based directly on [Theorem 31.9](clrs-31-2.md#b8). The inputs <em>a</em> and <em>b</em> are arbitrary nonnegative integers.

<a id="b19"></a>

```
EUCLID(a, b)
1  if b == 0
2      return a
3  else return EUCLID(b, a mod b)
```

<a id="b20"></a>

For example, here is how the procedure computes gcd(30, 21):

<a id="b21"></a>

EUCLID(30, 21) = EUCLID(21, 9)<br>= EUCLID(9, 3)<br>= EUCLID(3, 0)<br>= 3.

<a id="b22"></a>

This computation calls EUCLID recursively three times.

<a id="b23"></a>

The correctness of EUCLID follows from [Theorem 31.9](clrs-31-2.md#b8) and the property that if the algorithm returns <em>a</em> in line 2, then <em>b</em> = 0, so that by equation (31.9), gcd(<em>a</em>, <em>b</em>) = gcd(<em>a</em>, 0) = <em>a</em>. The algorithm cannot recurse indefinitely, since the second argument strictly decreases in each recursive call and is always nonnegative. Therefore, EUCLID always terminates with the correct answer.

<a id="b24"></a>

### The running time of Euclid’s algorithm

<a id="b25"></a>

Let’s analyze the worst-case running time of EUCLID as a function of the size of <em>a</em> and <em>b</em>. The overall running time of EUCLID is proportional to the number of recursive calls it makes. The analysis assumes that <em>a</em> &gt; <em>b</em> ≥ 0, that is, the first argument is greater than the second argument. Why? If <em>b</em> = <em>a</em> &gt; 0, then <em>a</em> mod <em>b</em> = 0 and the procedure terminates after one recursive call. If <em>b</em> &gt; <em>a</em> ≥ 0, then the procedure makes just one more recursive call than when <em>a</em> &gt; <em>b</em>, because in this case EUCLID(<em>a</em>, <em>b</em>) immediately makes the recursive call EUCLID(<em>b</em>, <em>a</em>), and now the first argument is greater than the second.

<a id="b26"></a>

Our analysis relies on the Fibonacci numbers <em>F</em><sub><em>k</em></sub>, defined by the recurrence equation (3.31) on page 69.

<a id="b27"></a>

> <strong><em>Lemma 31.10</em></strong>

<a id="b28"></a>

If <em>a</em> &gt; <em>b</em> ≥ 1 and the call EUCLID(<em>a</em>, <em>b</em>) performs <em>k</em> ≥ 1 recursive calls, then <em>a</em> ≥ <em>F</em><sub><em>k</em>+2</sub> and <em>b</em> ≥ <em>F</em><sub><em>k</em>+1</sub>.

<a id="b29"></a>

<strong><em>Proof</em></strong> The proof proceeds by induction on <em>k</em>. For the base case of the induction, let <em>k</em> = 1. Then, <em>b</em> ≥ 1 = <em>F</em><sub>2</sub>, and since <em>a</em> &gt; <em>b</em>, we must have <em>a</em> ≥ 2 = <em>F</em><sub>3</sub>. Since <em>b</em> &gt; (<em>a</em> mod <em>b</em>), in each recursive call the first argument is strictly larger than the second. The assumption that <em>a</em> &gt; <em>b</em> therefore holds for each recursive call.

<a id="b30"></a>

Assuming inductively that the lemma holds if the procedure makes <em>k</em> – 1 recursive calls, we shall prove that the lemma holds for <em>k</em> recursive calls. Since <em>k</em> &gt; 0, we have <em>b</em> &gt; 0, and EUCLID(<em>a</em>, <em>b</em>) calls EUCLID(<em>b</em>, <em>a</em> mod <em>b</em>) recursively, which in turn makes <em>k</em> – 1 recursive calls. The inductive hypothesis then implies that <em>b</em> ≥ <em>F</em><sub><em>k</em>+1</sub> (thus proving part of the lemma), and <em>a</em> mod <em>b</em> ≥ <em>F</em><sub><em>k</em></sub>. We have

<a id="b31"></a>

<em>b</em> + (<em>a</em> mod <em>b</em>) = <em>b</em> + (<em>a</em> – <em>b</em> ⌊<em>a</em>/<em>b</em>⌋) (by equation (3.11))<br>≤ <em>a</em>,

<a id="b32"></a>

since <em>a</em> &gt; <em>b</em> &gt; 0 implies ⌊<em>a</em>/<em>b</em>⌋ ≥ 1. Thus,

<a id="b33"></a>

<em>a</em> ≥ <em>b</em> + (<em>a</em> mod <em>b</em>) ≥ <em>F</em><sub><em>k</em>+1</sub> + <em>F</em><sub><em>k</em></sub> = <em>F</em><sub><em>k</em>+2</sub>. ▪

<a id="b34"></a>

The following theorem is an immediate corollary of this lemma.

<a id="b35"></a>

> <strong><em>Theorem 31.11 (Lamé’s theorem)</em></strong>

<a id="b36"></a>

For any integer <em>k</em> ≥ 1, if <em>a</em> &gt; <em>b</em> ≥ 1 and <em>b</em> &lt; <em>F</em><sub><em>k</em>+1</sub>, then the call EUCLID(<em>a</em>, <em>b</em>) makes fewer than <em>k</em> recursive calls. ▪

<a id="b37"></a>

To show that the upper bound of [Theorem 31.11](clrs-31-2.md#b35) is the best possible, we’ll show that the call EUCLID(<em>F</em><sub><em>k</em>+1</sub>, <em>F</em><sub><em>k</em></sub>) makes exactly <em>k</em> – 1 recursive calls when <em>k</em> ≥ 2. We use induction on <em>k</em>. For the base case, <em>k</em> = 2, and the call EUCLID(<em>F</em><sub>3</sub>, <em>F</em><sub>2</sub>) makes exactly one recursive call, to EUCLID(1, 0). (We have to start at <em>k</em> = 2, because when <em>k</em> = 1 we do not have <em>F</em><sub>2</sub> &gt; <em>F</em><sub>1</sub>.) For the inductive step, assume that EUCLID(<em>F</em><sub><em>k</em></sub>, <em>F</em><sub><em>k</em>−1</sub>) makes exactly <em>k</em> – 2 recursive calls. For <em>k</em> &gt; 2, we have <em>F</em><sub><em>k</em></sub> &gt; <em>F</em><sub><em>k</em>−1</sub> &gt; 0 and <em>F</em><sub><em>k</em>+1</sub> = <em>F</em><sub><em>k</em></sub> + <em>F</em><sub><em>k</em>−1</sub>, and so by [Exercise 31.1-1](clrs-31-1.md#b74), we have <em>F</em><sub><em>k</em>+1</sub> mod <em>F</em><sub><em>k</em></sub> = <em>F</em><sub><em>k</em>−1</sub>. Because EUCLID(<em>a</em>, <em>b</em>) calls EUCLID(<em>b</em>, <em>a</em> mod <em>b</em>) when <em>b</em> &gt; 0, the call EUCLID(<em>F</em><sub><em>k</em>+1</sub>, <em>F</em><sub><em>k</em></sub>) recurses one time more than the call EUCLID(<em>F</em><sub><em>k</em></sub>, <em>F</em><sub><em>k</em>−1</sub>), or exactly <em>k</em> – 1 times, which meets the upper bound given by [Theorem 31.11](clrs-31-2.md#b35).

<a id="b38"></a>

Since <em>F</em><sub><em>k</em></sub> is approximately ϕ<sup>k</sup>/√5, where <em>ϕ</em> is the golden ratio (1 + √5)/2 defined by equation (3.32) on page 69, the number of recursive calls in EUCLID is <em>O</em>(lg <em>b</em>). (See [Exercise 31.2-5](clrs-31-2.md#b59) for a tighter bound.) Therefore, a call of EUCLID on two <em>β</em>-bit numbers performs <em>O</em>(<em>β</em>) arithmetic operations and <em>O</em>(<em>β</em><sup>3</sup>) bit operations (assuming that multiplication and division of <em>β</em>-bit numbers take <em>O</em>(<em>β</em><sup>2</sup>) bit operations). [Problem 31-2](clrs-31-problems.md#b6) asks you to prove an <em>O</em>(<em>β</em><sup>2</sup>) bound on the number of bit operations.

<a id="b39"></a>

### The extended form of Euclid’s algorithm

<a id="b40"></a>

By rewriting Euclid’s algorithm, we can gain additional useful information. Specifically, let’s extend the algorithm to compute the integer coefficients <em>x</em> and <em>y</em> such that

<a id="b41"></a>

d = gcd(a, b) = ax + by,  (31.16)

<a id="b42"></a>

where either or both of <em>x</em> and <em>y</em> may be zero or negative. These coefficients will prove useful later for computing modular multiplicative inverses. The procedure EXTENDED-EUCLID takes as input a pair of nonnegative integers and returns a triple of the form (<em>d</em>, <em>x</em>, <em>y</em>) that satisfies equation (31.16). As an example, [Figure 31.1](clrs-31-2.md#b47) traces out the call EXTENDED-EUCLID(99, 78).

<a id="b43"></a>

```
EXTENDED-EUCLID(a, b)
1  if b == 0
2      return (a, 1, 0)
3  else (d′, x′, y′) = EXTENDED-EUCLID(b, a mod b)
4      (d, x, y) = (d′, y′, x′ – ⌊a/b⌋ y′)
5      return (d, x, y)
```

<a id="b44"></a>

The EXTENDED-EUCLID procedure is a variation of the EUCLID procedure. Line 1 is equivalent to the test “<em>b</em> == 0” in line 1 of EUCLID. If <em>b</em> = 0, then EXTENDED-EUCLID returns not only <em>d</em> = <em>a</em> in line 2, but also the coefficients <em>x</em> = 1 and <em>y</em> = 0, so that <em>a</em> = <em>ax</em> + <em>by</em>. If <em>b</em> ≠ 0, EXTENDED-EUCLID first computes (<em>d</em>′, <em>x</em>′, <em>y</em>′) such that <em>d</em>′ = gcd(<em>b</em>, <em>a</em> mod <em>b</em>) and

<a id="b45"></a>

d′ = bx′ + (a mod b)y′.  (31.17)

<a id="b46"></a>

As in the EUCLID procedure, we have <em>d</em> = gcd(<em>a</em>, <em>b</em>) = <em>d</em>′ = gcd(<em>b</em>, <em>a</em> mod <em>b</em>). To obtain <em>x</em> and <em>y</em> such that <em>d</em> = <em>ax</em> + <em>by</em>, let’s rewrite equation (31.17), setting <em>d</em> = <em>d</em>′ and using equation (3.11):

<a id="b47"></a>

| a | b | ⌊a/b⌋ | d | x | y |
| --- | --- | --- | --- | --- | --- |
| 99 | 78 | 1 | 3 | −11 | 14 |
| 78 | 21 | 1 | 3 | 3 | −11 |
| 21 | 15 | 1 | 3 | −2 | 3 |
| 15 | 6 | 2 | 3 | 1 | −2 |
| 6 | 3 | 2 | 3 | 0 | 1 |
| 3 | 0 | — | 3 | 1 | 0 |

<a id="b48"></a>

<strong>[Figure 31.1](clrs-31-2.md#b47)</strong> How EXTENDED-EUCLID computes gcd(99, 78). Each line shows one level of the recursion: the values of the inputs <em>a</em> and <em>b</em>, the computed value ⌊<em>a</em>/<em>b</em>⌋, and the values <em>d</em>, <em>x</em>, and <em>y</em> returned. The triple (<em>d</em>, <em>x</em>, <em>y</em>) returned becomes the triple (<em>d</em>′, <em>x</em>′, <em>y</em>′) used at the next higher level of recursion. The call EXTENDED-EUCLID(99, 78) returns (3, –11, 14), so that gcd(99, 78) = 3 = 99 · (–11) + 78 · 14.

<a id="b49"></a>

<em>d</em> = <em>bx</em>′ + (<em>a</em> – <em>b</em> ⌊<em>a</em>/<em>b</em>⌋)<em>y</em>′<br>= <em>ay</em>′ + <em>b</em>(<em>x</em>′ – ⌊<em>a</em>/<em>b</em>⌋ <em>y</em>′).

<a id="b50"></a>

Thus, choosing <em>x</em> = <em>y</em>′ and <em>y</em> = <em>x</em>′ – ⌊<em>a</em>/<em>b</em>⌋ <em>y</em>′ satisfies the equation <em>d</em> = <em>ax</em> + <em>by</em>, thereby proving the correctness of EXTENDED-EUCLID.

<a id="b51"></a>

Since the number of recursive calls made in EUCLID is equal to the number of recursive calls made in EXTENDED-EUCLID, the running times of EUCLID and EXTENDED-EUCLID are the same, to within a constant factor. That is, for <em>a</em> &gt; <em>b</em> &gt; 0, the number of recursive calls is <em>O</em>(lg <em>b</em>).

<a id="b52"></a>

### Exercises

<a id="b53"></a>

<strong>31.2-1</strong> Prove that equations (31.11) and (31.12) imply equation (31.13).

<a id="b54"></a>

<strong>31.2-2</strong> Compute the values (<em>d</em>, <em>x</em>, <em>y</em>) that the call EXTENDED-EUCLID(899, 493) returns.

<a id="b55"></a>

<strong>31.2-3</strong> Prove that for all integers <em>a</em>, <em>k</em>, and <em>n</em>,

<a id="b56"></a>

gcd(a, n) = gcd(a + kn, n).  (31.18)

<a id="b57"></a>

Use equation (31.18) to show that <em>a</em> = 1 (mod <em>n</em>) implies gcd(<em>a</em>, <em>n</em>) = 1.

<a id="b58"></a>

<strong>31.2-4</strong> Rewrite EUCLID in an iterative form that uses only a constant amount of memory (that is, stores only a constant number of integer values).

<a id="b59"></a>

<strong>31.2-5</strong> If <em>a</em> &gt; <em>b</em> ≥ 0, show that the call EUCLID (<em>a</em>, <em>b</em>) makes at most 1 + log<sub><em>ϕ</em></sub> <em>b</em> recursive calls. Improve this bound to 1 + log<sub><em>ϕ</em></sub>(<em>b</em>/gcd(<em>a</em>, <em>b)</em>).

<a id="b60"></a>

<strong>31.2-6</strong> What does EXTENDED-EUCLID(<em>F</em><sub><em>k</em>+1</sub>, <em>F</em><sub><em>k</em></sub>) return? Prove your answer correct.

<a id="b61"></a>

<strong>31.2-7</strong> Define the gcd function for more than two arguments by the recursive equation gcd(<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em></sub>) = gcd(<em>a</em><sub>0</sub>, gcd(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>n</em></sub>)). Show that the gcd function returns the same answer independent of the order in which its arguments are specified. Also show how to find integers <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, …, <em>x</em><sub><em>n</em></sub> such that gcd(<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em></sub>) = <em>a</em><sub>0</sub><em>x</em><sub>0</sub> + <em>a</em><sub>1</sub><em>x</em><sub>1</sub> + ⋯ + <em>a</em><sub><em>n</em></sub><em>x</em><sub><em>n</em></sub>. Show that the number of divisions performed by your algorithm is <em>O</em>(<em>n</em> + lg(max {<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em></sub>})).

<a id="b62"></a>

<strong>31.2-8</strong> The <strong><em>least common multiple</em></strong> 1cm(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>n</em></sub>) of integers <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>n</em></sub> is the smallest nonnegative integer that is a multiple of each <em>a</em><sub><em>i</em></sub>. Show how to compute 1cm(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>n</em></sub>) efficiently using the (two-argument) gcd operation as a subroutine.

<a id="b63"></a>

<strong>31.2-9</strong> Prove that <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>, <em>n</em><sub>3</sub>, and <em>n</em><sub>4</sub> are pairwise relatively prime if and only if

<a id="b64"></a>

gcd(<em>n</em><sub>1</sub><em>n</em><sub>2</sub>, <em>n</em><sub>3</sub><em>n</em><sub>4</sub>) = gcd(<em>n</em><sub>1</sub><em>n</em><sub>3</sub>, <em>n</em><sub>2</sub><em>n</em><sub>4</sub>) = 1.

<a id="b65"></a>

More generally, show that <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>, …, <em>n</em><sub><em>k</em></sub> are pairwise relatively prime if and only if a set of ⌈lg <em>k</em>⌉ pairs of numbers derived from the <em>n</em><sub><em>i</em></sub> are relatively prime.
