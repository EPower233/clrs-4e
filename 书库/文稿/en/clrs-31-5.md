# 31.5 The Chinese remainder theorem

原版第 1196–1201 页 · [中文](../zh/clrs-31-5.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.5 中国余数定理](../../references/clrs.pdf#page=570)

<a id="b0"></a>

Around 100 C.E., the Chinese mathematician Sun-Tsŭ solved the problem of finding those integers <em>x</em> that leave remainders 2, 3, and 2 when divided by 3, 5, and 7 respectively. One such solution is <em>x</em> = 23, and all solutions are of the form 23+105<em>k</em> for arbitrary integers <em>k</em>. The “Chinese remainder theorem” provides a correspondence between a system of equations modulo a set of pairwise relatively prime moduli (for example, 3, 5, and 7) and an equation modulo their product (for example, 105).

<a id="b1"></a>

The Chinese remainder theorem has two major applications. Let the integer <em>n</em> be factored as <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>k</em></sub>, where the factors <em>n</em><sub><em>i</em></sub> are pairwise relatively prime. First, the Chinese remainder theorem is a descriptive “structure theorem” that describes the structure of ℤ<sub><em>n</em></sub> as identical to that of the Cartesian product ℤ<sub>n<sub>1</sub></sub> × ℤ<sub>n<sub>2</sub></sub> × ⋯ × ℤ<sub>n<sub>k</sub></sub> with componentwise addition and multiplication modulo <em>n</em><sub><em>i</em></sub> in the <em>i</em>th component. Second, this description helps in designing efficient algorithms, since working in each of the systems ℤ<sub>n<sub>i</sub></sub> can be more efficient (in terms of bit operations) than working modulo <em>n</em>.

<a id="b2"></a>

> <strong><em>Theorem 31.27 (Chinese remainder theorem)</em></strong>

<a id="b3"></a>

Let <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>k</em></sub>, where the <em>n</em><sub><em>i</em></sub> are pairwise relatively prime. Consider the correspondence

<a id="b4"></a>

a ↔ (a<sub>1</sub>, a<sub>2</sub>, …, a<sub>k</sub>),  (31.27)

<a id="b5"></a>

where a ∈ ℤ<sub>n</sub>, a<sub>i</sub> ∈ ℤ<sub>n<sub>i</sub></sub>, and

<a id="b6"></a>

<em>a</em><sub><em>i</em></sub> = <em>a</em> mod <em>n</em><sub><em>i</em></sub>

<a id="b7"></a>

for <em>i</em> = 1, 2, …, <em>k</em>. Then, mapping (31.27) is a one-to-one mapping (bijection) between ℤ<sub><em>n</em></sub> and the Cartesian product ℤ<sub>n<sub>1</sub></sub> × ℤ<sub>n<sub>2</sub></sub> × ⋯ × ℤ<sub>n<sub>k</sub></sub>. Operations performed on the elements of ℤ<sub><em>n</em></sub> can be equivalently performed on the corresponding <em>k</em>-tuples by performing the operations independently in each coordinate position in the appropriate system. That is, if

<a id="b8"></a>

<em>a</em>↔(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>k</em></sub>), <em>b</em>↔(<em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, …, <em>b</em><sub><em>k</em></sub>),

<a id="b9"></a>

then

<a id="b10"></a>

(a + b) mod n ↔ ((a<sub>1</sub> + b<sub>1</sub>) mod n<sub>1</sub>, …, (a<sub>k</sub> + b<sub>k</sub>) mod n<sub>k</sub>),  (31.28)<br>(a − b) mod n ↔ ((a<sub>1</sub> − b<sub>1</sub>) mod n<sub>1</sub>, …, (a<sub>k</sub> − b<sub>k</sub>) mod n<sub>k</sub>),  (31.29)<br>(ab) mod n ↔ (a<sub>1</sub>b<sub>1</sub> mod n<sub>1</sub>, …, a<sub>k</sub>b<sub>k</sub> mod n<sub>k</sub>).  (31.30)

<a id="b11"></a>

<strong><em>Proof</em></strong> Let’s see how to translate between the two representations. Going from <em>a</em> to (<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>k</em></sub>) requires only <em>k</em> “mod” operations. The reverse—computing <em>a</em> from inputs (<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>k</em></sub>)—is only slightly more complicated.

<a id="b12"></a>

We begin by defining <em>m</em><sub><em>i</em></sub> = <em>n</em>/<em>n</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, …, <em>k</em>. Thus, <em>m</em><sub><em>i</em></sub> is the product of all of the <em>n</em><sub><em>j</em></sub>’s other than <em>n</em><sub><em>i</em></sub>: <em>m</em><sub><em>i</em></sub> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>i</em>−1</sub><em>n</em><sub><em>i</em>+1</sub> ⋯ <em>n</em><sub><em>k</em></sub>. We next define

<a id="b13"></a>

c<sub>i</sub> = m<sub>i</sub>(m<sub>i</sub><sup>−1</sup> mod n<sub>i</sub>)  (31.31)

<a id="b14"></a>

for <em>i</em> = 1, 2, …, <em>k</em>. Equation (31.31) is well defined: since <em>m</em><sub><em>i</em></sub> and <em>n</em><sub><em>i</em></sub> are relatively prime (by [Theorem 31.6](clrs-31-1.md#b51)), [Corollary 31.26](clrs-31-4.md#b42) guarantees that m<sub>i</sub><sup>−1</sup> mod <em>n</em><sub><em>i</em></sub> exists. Here is how to compute <em>a</em> as a function of the <em>a</em><sub><em>i</em></sub> and <em>c</em><sub><em>i</em></sub>:

<a id="b15"></a>

a = (a<sub>1</sub>c<sub>1</sub> + a<sub>2</sub>c<sub>2</sub> + ⋯ + a<sub>k</sub>c<sub>k</sub>) (mod n).  (31.32)

<a id="b16"></a>

We now show that equation (31.32) ensures that <em>a</em> = <em>a</em><sub><em>i</em></sub> (mod <em>n</em><sub><em>i</em></sub>) for <em>i</em> = 1, 2, …, <em>k</em>. If <em>j</em> ≠ <em>i</em>, then <em>m</em><sub><em>j</em></sub> = 0 (mod <em>n</em><sub><em>i</em></sub>), which implies that <em>c</em><sub><em>j</em></sub> = <em>m</em><sub><em>j</em></sub> = 0 (mod <em>n</em><sub><em>i</em></sub>). Note also that <em>c</em><sub><em>i</em></sub> = 1 (mod <em>n</em><sub><em>i</em></sub>), from equation (31.31). We thus have the appealing and useful correspondence

<a id="b17"></a>

<em>c</em><sub><em>i</em></sub> ↔ (0, 0, …, 0, 1, 0, …, 0),

<a id="b18"></a>

a vector that has 0s everywhere except in the <em>i</em>th coordinate, where it has a 1. The <em>c</em><sub><em>i</em></sub> thus form a “basis” for the representation, in a certain sense. For each <em>i</em>, therefore, we have

<a id="b19"></a>

a = a<sub>i</sub>c<sub>i</sub> (mod n<sub>i</sub>)<br>= a<sub>i</sub>m<sub>i</sub>(m<sub>i</sub><sup>−1</sup> mod n<sub>i</sub>) (mod n<sub>i</sub>)<br>= a<sub>i</sub> (mod n<sub>i</sub>),

<a id="b20"></a>

which is what we wished to show: our method of computing <em>a</em> from the <em>a</em><sub><em>i</em></sub>’s produces a result <em>a</em> that satisfies the constraints <em>a</em> = <em>a</em><sub><em>i</em></sub> (mod <em>n</em><sub><em>i</em></sub>) for <em>i</em> = 1, 2, …, <em>k</em>. The correspondence is one-to-one, since we can transform in both directions. Finally, equations (31.28)–(31.30) follow directly from [Exercise 31.1-7](clrs-31-1.md#b81), since <em>x</em> mod <em>n</em><sub><em>i</em></sub> = (<em>x</em> mod <em>n</em>) mod <em>n</em><sub><em>i</em></sub> for any <em>x</em> and <em>i</em> = 1, 2, …, <em>k</em>. ▪

<a id="b21"></a>

We’ll use the following corollaries later in this chapter.

<a id="b22"></a>

> <strong><em>Corollary 31.28</em></strong>

<a id="b23"></a>

If <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>, …, <em>n</em><sub><em>k</em></sub> are pairwise relatively prime and <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>k</em></sub>, then for any integers <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>k</em></sub>, the set of simultaneous equations

<a id="b24"></a>

<em>x</em> = <em>a</em><sub><em>i</em></sub> (mod <em>n</em><sub><em>i</em></sub>),

<a id="b25"></a>

for <em>i</em> = 1, 2, …, <em>k</em>, has a unique solution modulo <em>n</em> for the unknown <em>x</em>. ▪

<a id="b26"></a>

> <strong><em>Corollary 31.29</em></strong>

<a id="b27"></a>

If <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>, …, <em>n</em><sub><em>k</em></sub> are pairwise relatively prime and <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>k</em></sub>, then for all integers <em>x</em> and <em>a</em>, <em>x</em> = <em>a</em> (mod <em>n</em><sub><em>i</em></sub>)

<a id="b28"></a>

for <em>i</em> = 1, 2, …, <em>k</em> if and only if

<a id="b29"></a>

<em>x</em> = <em>a</em> (mod <em>n</em>). ▪

<a id="b30"></a>

As an example of the application of the Chinese remainder theorem, suppose that you are given the two equations

<a id="b31"></a>

<em>a</em> = 2 (mod 5),<br><em>a</em> = 3 (mod 13),

<a id="b32"></a>

so that <em>a</em><sub>1</sub> = 2, <em>n</em><sub>1</sub> = <em>m</em><sub>2</sub> = 5, <em>a</em><sub>2</sub> = 3, and <em>n</em><sub>2</sub> = <em>m</em><sub>1</sub> = 13, and you wish to compute <em>a</em> mod 65, since <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> = 65. Because 13<sup>−1</sup> = 2 (mod 5) and 5<sup>−1</sup> = 8 (mod 13), you compute

<a id="b33"></a>

<em>c</em><sub>1</sub> = 13 · (2 mod 5) = 26,<br><em>c</em><sub>2</sub> = 5 · (8 mod 13) = 40,

<a id="b34"></a>

and

<a id="b35"></a>

<em>a</em> = 2 · 26 + 3 · 40 (mod 65)<br>= 52 + 120 (mod 65)<br>= 42 (mod 65).

<a id="b36"></a>

|   | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 40 | 15 | 55 | 30 | 5 | 45 | 20 | 60 | 35 | 10 | 50 | 25 |
| 1 | 26 | 1 | 41 | 16 | 56 | 31 | 6 | 46 | 21 | 61 | 36 | 11 | 51 |
| 2 | 52 | 27 | 2 | 42 | 17 | 57 | 32 | 7 | 47 | 22 | 62 | 37 | 12 |
| 3 | 13 | 53 | 28 | 3 | 43 | 18 | 58 | 33 | 8 | 48 | 23 | 63 | 38 |
| 4 | 39 | 14 | 54 | 29 | 4 | 44 | 19 | 59 | 34 | 9 | 49 | 24 | 64 |

<a id="b37"></a>

<strong>[Figure 31.3](clrs-31-5.md#b36)</strong> An illustration of the Chinese remainder theorem for <em>n</em><sub>1</sub> = 5 and <em>n</em><sub>2</sub> = 13. For this example, <em>c</em><sub>1</sub> = 26 and <em>c</em><sub>2</sub> = 40. In row <em>i</em>, column <em>j</em> is shown the value of <em>a</em>, modulo 65, such that <em>a</em> mod 5 = <em>i</em> and <em>a</em> mod 13 = <em>j</em>. Note that row 0, column 0 contains a 0. Similarly, row 4, column 12 contains a 64 (equivalent to −1). Since <em>c</em><sub>1</sub> = 26, moving down a row increases <em>a</em> by 26. Similarly, <em>c</em><sub>2</sub> = 40 means that moving right by a column increases <em>a</em> by 40. Increasing <em>a</em> by 1 corresponds to moving diagonally downward and to the right, wrapping around from the bottom to the top and from the right to the left.

<a id="b38"></a>

See [Figure 31.3](clrs-31-5.md#b36) for an illustration of the Chinese remainder theorem, modulo 65.

<a id="b39"></a>

Thus, you can work modulo <em>n</em> by working modulo <em>n</em> directly or by working in the transformed representation using separate modulo <em>n</em><sub><em>i</em></sub> computations, as convenient. The computations are entirely equivalent.

<a id="b40"></a>

### Exercises

<a id="b41"></a>

<strong>31.5-1</strong> Find all solutions to the equations <em>x</em> = 4 (mod 5) and <em>x</em> = 5 (mod 11).

<a id="b42"></a>

<strong>31.5-2</strong> Find all integers <em>x</em> that leave remainders 1, 2, and 3 when divided by 9, 8, and 7, respectively.

<a id="b43"></a>

<strong>31.5-3</strong> Argue that, under the definitions of [Theorem 31.27](clrs-31-5.md#b2), if gcd(<em>a</em>, <em>n</em>) = 1, then

<a id="b44"></a>

(a<sup>−1</sup> mod n) ↔ ((a<sub>1</sub><sup>−1</sup> mod n<sub>1</sub>), (a<sub>2</sub><sup>−1</sup> mod n<sub>2</sub>), …, (a<sub>k</sub><sup>−1</sup> mod n<sub>k</sub>)).

<a id="b45"></a>

<strong>31.5-4</strong> Under the definitions of [Theorem 31.27](clrs-31-5.md#b2), prove that for any polynomial <em>f</em>, the number of roots of the equation <em>f</em>(<em>x</em>) = 0 (mod <em>n</em>) equals the product of the number of roots of each of the equations <em>f</em>(<em>x</em>) = 0 (mod <em>n</em><sub>1</sub>), <em>f</em>(<em>x</em>) = 0 (mod <em>n</em><sub>2</sub>), …, <em>f</em>(<em>x</em>) = 0 (mod <em>n</em><sub><em>k</em></sub>).
