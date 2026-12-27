# 31.3 Modular arithmetic

原版第 1181–1190 页 · [中文](../zh/clrs-31-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.3 模运算](../../references/clrs.pdf#page=564)

<a id="b0"></a>

Informally, you can think of modular arithmetic as arithmetic as usual over the integers, except that when working modulo <em>n</em>, then every result <em>x</em> is replaced by the element of {0, 1, …, <em>n</em> – 1} that is equivalent to <em>x</em>, modulo <em>n</em> (so that <em>x</em> is replaced by <em>x</em> mod <em>n</em>). This informal model suffices if you stick to the operations of addition, subtraction, and multiplication. A more formal model for modular arithmetic, which follows, is best described within the framework of group theory.

<a id="b1"></a>

### Finite groups

<a id="b2"></a>

A <strong><em>group</em></strong> (<em>S</em>, ⊕) is a set <em>S</em> together with a binary operation ⊕ defined on <em>S</em> for which the following properties hold:

<a id="b3"></a>

1\. <strong>Closure:</strong> For all <em>a</em>, <em>b</em> ∈ <em>S</em>, we have <em>a</em> ⊕ <em>b</em> ∈ <em>S</em>.

<a id="b4"></a>

2\. <strong>Identity:</strong> There exists an element <em>e</em> ∈ <em>S</em>, called the <strong><em>identity</em></strong> of the group, such that <em>e</em> ⊕ <em>a</em> = <em>a</em> ⊕ <em>e</em> = <em>a</em> for all <em>a</em> ∈ <em>S</em>.

<a id="b5"></a>

3\. <strong>Associativity:</strong> For all <em>a</em>, <em>b</em>, <em>c</em> ∈ <em>S</em>, we have (<em>a</em> ⊕ <em>b</em>) ⊕ <em>c</em> = <em>a</em> ⊕ (<em>b</em> ⊕ <em>c</em>).

<a id="b6"></a>

4\. <strong>Inverses:</strong> For each <em>a</em> ∈ <em>S</em>, there exists a unique element <em>b</em> ∈ <em>S</em>, called the <strong><em>inverse</em></strong> of <em>a</em>, such that <em>a</em> ⊕ <em>b</em> = <em>b</em> ⊕ <em>a</em> = <em>e</em>.

<a id="b7"></a>

As an example, consider the familiar group (ℤ, +) of the integers ℤ under the operation of addition: 0 is the identity, and the inverse of <em>a</em> is –<em>a</em>. An <strong><em>abelian group</em></strong> (<em>S</em>, ⊕) satisfies the <strong><em>commutative law</em></strong> <em>a</em> ⊕ <em>b</em> = <em>b</em> ⊕ <em>a</em> for all <em>a</em>, <em>b</em> ∈ <em>S</em>. The <strong><em>size</em></strong> of group (<em>S</em>, ⊕) is |<em>S</em>|, and if |<em>S</em>| &lt; ∞, then (<em>S</em>, ⊕) is a <strong><em>finite group</em></strong>.

<a id="b8"></a>

### The groups defined by modular addition and multiplication

<a id="b9"></a>

We can form two finite abelian groups by using addition and multiplication modulo <em>n</em>, where <em>n</em> is a positive integer. These groups are based on the equivalence classes of the integers modulo <em>n</em>, defined in [Section 31.1](clrs-31-1.md).

<a id="b10"></a>

To define a group on ℤ<sub><em>n</em></sub>, we need suitable binary operations, which we obtain by redefining the ordinary operations of addition and multiplication. We can define addition and multiplication operations for ℤ<sub><em>n</em></sub>, because the equivalence class of two integers uniquely determines the equivalence class of their sum or product. That is, if <em>a</em> = <em>a</em>′ (mod <em>n</em>) and <em>b</em> = <em>b</em>′ (mod <em>n</em>), then

<a id="b11"></a>

<em>a</em> + <em>b</em> = <em>a</em>′ + <em>b</em>′ (mod <em>n</em>),<br><em>ab</em> = <em>a</em>′<em>b</em>′ (mod <em>n</em>).

<a id="b12"></a>

Thus, we define addition and multiplication modulo <em>n</em>, denoted +<sub><em>n</em></sub> and ·<sub><em>n</em></sub>, by

<a id="b13"></a>

\[a\]<sub>n</sub> +<sub>n</sub> \[b\]<sub>n</sub> = \[a + b\]<sub>n</sub>,  (31.19)<br>\[a\]<sub>n</sub> ·<sub>n</sub> \[b\]<sub>n</sub> = \[ab\]<sub>n</sub>.

<a id="b14"></a>

(We can define subtraction similarly on ℤ<sub><em>n</em></sub> by \[<em>a</em>\]<sub><em>n</em></sub> –<sub><em>n</em></sub> \[<em>b</em>\]<sub><em>n</em></sub> = \[<em>a</em> – <em>b</em>\]<sub><em>n</em></sub>, but division is more complicated, as we’ll see.) These facts justify the common and convenient practice of using the smallest nonnegative element of each equivalence class as its representative when performing computations in ℤ<sub><em>n</em></sub>. We add, subtract, and multiply as usual on the representatives, but we replace each result <em>x</em> by the representative of its class, that is, by <em>x</em> mod <em>n</em>.

<a id="b15"></a>

(a)

| +<sub>6</sub> | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 2 | 3 | 4 | 5 |
| 1 | 1 | 2 | 3 | 4 | 5 | 0 |
| 2 | 2 | 3 | 4 | 5 | 0 | 1 |
| 3 | 3 | 4 | 5 | 0 | 1 | 2 |
| 4 | 4 | 5 | 0 | 1 | 2 | 3 |
| 5 | 5 | 0 | 1 | 2 | 3 | 4 |



(b)

| ⋅<sub>15</sub> | 1 | 2 | 4 | 7 | 8 | 11 | 13 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2 | 4 | 7 | 8 | 11 | 13 | 14 |
| 2 | 2 | 4 | 8 | 14 | 1 | 7 | 11 | 13 |
| 4 | 4 | 8 | 1 | 13 | 2 | 14 | 7 | 11 |
| 7 | 7 | 14 | 13 | 4 | 11 | 2 | 1 | 8 |
| 8 | 8 | 1 | 2 | 11 | 4 | 13 | 14 | 7 |
| 11 | 11 | 7 | 14 | 2 | 13 | 1 | 8 | 4 |
| 13 | 13 | 11 | 7 | 1 | 14 | 8 | 4 | 2 |
| 14 | 14 | 13 | 11 | 8 | 7 | 4 | 2 | 1 |

<a id="b16"></a>

<strong>[Figure 31.2](clrs-31-3.md#b15)</strong> Two finite groups. Equivalence classes are denoted by their representative elements. <strong>(a)</strong> The group (ℤ<sub>6</sub>, +<sub>6</sub>). <strong>(b)</strong> The group (ℤ<sub>15</sub><sup>\*</sup>, ·<sub>15</sub>).

<a id="b17"></a>

Using this definition of addition modulo <em>n</em>, we define the <strong><em>additive group modulo n</em></strong> as (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>). The size of the additive group modulo <em>n</em> is | ℤ<sub><em>n</em></sub>| = <em>n</em>. [Figure 31.2](clrs-31-3.md#b15)(a) gives the operation table for the group (ℤ<sub>6</sub>, +<sub>6</sub>).

<a id="b18"></a>

> <strong><em>Theorem 31.12</em></strong>

<a id="b19"></a>

The system (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) is a finite abelian group.

<a id="b20"></a>

<strong><em>Proof</em></strong> Equation (31.19) shows that (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) is closed. Associativity and commutativity of +<sub><em>n</em></sub> follow from the associativity and commutativity of +:

<a id="b21"></a>

(\[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>b</em>\]<sub><em>n</em></sub>) +<sub><em>n</em></sub> \[<em>c</em>\]<sub><em>n</em></sub> = \[<em>a</em> + <em>b</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>c</em>\]<sub><em>n</em></sub><br>= \[(<em>a</em> + <em>b</em>) + <em>c</em>\]<sub><em>n</em></sub><br>= \[<em>a</em> + (<em>b</em> + <em>c</em>)\]<sub><em>n</em></sub><br>= \[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>b</em> + <em>c</em>\]<sub><em>n</em></sub><br>= \[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> (\[<em>b</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>c</em>\]<sub><em>n</em></sub>),

<a id="b22"></a>

\[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>b</em>\]<sub><em>n</em></sub> = \[<em>a</em> + <em>b</em>\]<sub><em>n</em></sub><br>= \[<em>b</em> + <em>a</em>\]<sub><em>n</em></sub><br>= \[<em>b</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>a</em>\]<sub><em>n</em></sub>.

<a id="b23"></a>

The identity element of (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) is 0 (that is, \[0\]<sub><em>n</em></sub>). The (additive) inverse of an element <em>a</em> (that is, of \[<em>a</em>\]<sub><em>n</em></sub>) is the element –<em>a</em> (that is, \[–<em>a</em>\]<sub><em>n</em></sub> or \[<em>n</em> – <em>a</em>\]<sub><em>n</em></sub>), since \[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[–<em>a</em>\]<sub><em>n</em></sub> = \[<em>a</em> – <em>a</em>\]<sub><em>n</em></sub> = \[0\]<sub><em>n</em></sub>. ▪

<a id="b24"></a>

Using the definition of multiplication modulo <em>n</em>, we define the <strong><em>multiplicative group modulo n</em></strong> as (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>). The elements of this group are the set ℤ<sub>n</sub><sup>\*</sup> of elements in ℤ<sub><em>n</em></sub> that are relatively prime to <em>n</em>, so that each one has a unique inverse, modulo <em>n</em>:

<a id="b25"></a>

ℤ<sub>n</sub><sup>\*</sup> = {\[a\]<sub>n</sub> ∈ ℤ<sub>n</sub> : gcd(a, n) = 1}.

<a id="b26"></a>

To see that ℤ<sub>n</sub><sup>\*</sup> is well defined, note that for 0 ≤ <em>a</em> &lt; <em>n</em>, we have <em>a</em> = (<em>a</em> + <em>kn</em>) (mod <em>n</em>) for all integers <em>k</em>. By [Exercise 31.2-3](clrs-31-2.md#b55), therefore, gcd(<em>a</em>, <em>n</em>) = 1 implies gcd(<em>a</em> + <em>kn</em>, <em>n</em>) = 1 for all integers <em>k</em>. Since \[<em>a</em>\]<sub><em>n</em></sub> = {<em>a</em> + <em>kn</em> : <em>k</em> ∈ ℤ}, the set ℤ<sub>n</sub><sup>\*</sup> is well defined. An example of such a group is

<a id="b27"></a>

ℤ<sub>15</sub><sup>\*</sup> = {1, 2, 4, 7, 8, 11, 13, 14},

<a id="b28"></a>

where the group operation is multiplication modulo 15. (We have denoted an element \[<em>a</em>\]<sub>15</sub> as <em>a</em>, and thus, for example, we denote [\[7\]](clrs-bibliography.md#b6)<sub>15</sub> as 7.) [Figure 31.2](clrs-31-3.md#b15)(b) shows the group (ℤ<sub>15</sub><sup>\*</sup>, ·<sub>15</sub>). For example, 8 · 11 = 13 (mod 15), working in ℤ<sub>15</sub><sup>\*</sup>. The identity for this group is 1.

<a id="b29"></a>

> <strong><em>Theorem 31.13</em></strong>

<a id="b30"></a>

The system (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>) is a finite abelian group.

<a id="b31"></a>

<strong><em>Proof</em></strong> [Theorem 31.6](clrs-31-1.md#b51) implies that (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>) is closed. Associativity and commutativity can be proved for ·<sub><em>n</em></sub> as they were for +<sub><em>n</em></sub> in the proof of [Theorem 31.12](clrs-31-3.md#b18). The identity element is [\[1\]](clrs-bibliography.md#b0)<sub><em>n</em></sub>. To show the existence of inverses, let <em>a</em> be an element of ℤ<sub>n</sub><sup>\*</sup> and let (<em>d</em>, <em>x</em>, <em>y</em>) be returned by EXTENDED-EUCLID(<em>a</em>, <em>n</em>). Then we have <em>d</em> = 1, since a ∈ ℤ<sub>n</sub><sup>\*</sup>, and

<a id="b32"></a>

ax + ny = 1,  (31.20)

<a id="b33"></a>

or equivalently, <em>ax</em> = 1 (mod <em>n</em>).

<a id="b34"></a>

Thus \[<em>x</em>\]<sub><em>n</em></sub> is a multiplicative inverse of \[<em>a</em>\]<sub><em>n</em></sub>, modulo <em>n</em>. Furthermore, we claim that \[x\]<sub>n</sub> ∈ ℤ<sub>n</sub><sup>\*</sup>. To see why, equation (31.20) demonstrates that the smallest positive linear combination of <em>x</em> and <em>n</em> must be 1. Therefore, [Theorem 31.2](clrs-31-1.md#b33) implies that gcd(<em>x</em>, <em>n</em>) = 1. We defer the proof that inverses are uniquely defined until [Corollary 31.26](clrs-31-4.md#b42) in [Section 31.4](clrs-31-4.md). ▪

<a id="b35"></a>

As an example of computing multiplicative inverses, suppose that <em>a</em> = 5 and <em>n</em> = 11. Then EXTENDED-EUCLID(<em>a</em>, <em>n</em>) returns (<em>d</em>, <em>x</em>, <em>y</em>) = (1, –2, 1), so that 1 = 5 · (–2) + 11 · 1. Thus, \[–2\]<sub>11</sub> (i.e., [\[9\]](clrs-bibliography.md#b8)<sub>11</sub>) is the multiplicative inverse of [\[5\]](clrs-bibliography.md#b4)<sub>11</sub>.

<a id="b36"></a>

When working with the groups (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) and (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>) in the remainder of this chapter, we follow the convenient practice of denoting equivalence classes by their representative elements and denoting the operations +<sub><em>n</em></sub> and ·<sub><em>n</em></sub> by the usual arithmetic notations + and · (or juxtaposition, so that <em>ab</em> = <em>a</em> · <em>b</em>) respectively. Furthermore, equivalences modulo <em>n</em> may also be interpreted as equations in ℤ<sub><em>n</em></sub>. For example, the following two statements are equivalent:

<a id="b37"></a>

<em>ax</em> = <em>b</em> (mod <em>n</em>)

<a id="b38"></a>

and

<a id="b39"></a>

\[<em>a</em>\]<sub><em>n</em></sub> ·<sub><em>n</em></sub> \[<em>x</em>\]<sub><em>n</em></sub> = \[<em>b</em>\]<sub><em>n</em></sub>.

<a id="b40"></a>

As a further convenience, we sometimes refer to a group (<em>S</em>, ⊕) merely as <em>S</em> when the operation ⊕ is understood from context. We may thus refer to the groups (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) and (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>) as just ℤ<sub><em>n</em></sub> and ℤ<sub>n</sub><sup>\*</sup>, respectively.

<a id="b41"></a>

We denote the (multiplicative) inverse of an element <em>a</em> by (<em>a</em><sup>−1</sup> mod <em>n</em>). Division in ℤ<sub>n</sub><sup>\*</sup> is defined by the equation <em>a</em>/<em>b</em> = <em>ab</em><sup>−1</sup> (mod <em>n</em>). For example, in ℤ<sub>15</sub><sup>\*</sup> we have that 7<sup>−1</sup> = 13 (mod 15), since 7 · 13 = 91 = 1 (mod 15), so that 2/7 = 2 · 13 = 11 (mod 15).

<a id="b42"></a>

The size of ℤ<sub>n</sub><sup>\*</sup> is denoted <em>ϕ</em>(<em>n</em>). This function, known as <strong><em>Euler’s phi function</em></strong>, satisfies the equation

<a id="b43"></a>

$$
\phi(n)=n\prod_{p\text{ prime such that }p\mid n}\left(1-\frac1p\right),\tag{31.21}
$$

<a id="b44"></a>

so that <em>p</em> runs over all the primes dividing <em>n</em> (including <em>n</em> itself, if <em>n</em> is prime). We won’t prove this formula here. Intuitively, begin with a list of the <em>n</em> remainders {0, 1, …, <em>n</em> – 1} and then, for each prime <em>p</em> that divides <em>n</em>, cross out every multiple of <em>p</em> in the list. For example, since the prime divisors of 45 are 3 and 5,

<a id="b45"></a>

$$
\begin{aligned}\phi(45)&=45\left(1-\frac13\right)\left(1-\frac15\right)\\&=45\left(\frac23\right)\left(\frac45\right)\\&=24.\end{aligned}
$$

<a id="b46"></a>

If <em>p</em> is prime, then ℤ<sub>p</sub><sup>\*</sup> = {1, 2, …, p − 1}, and

<a id="b47"></a>

$$
\begin{aligned}\phi(p)&=p\left(1-\frac1p\right)\\&=p-1.\end{aligned}\tag{31.22}
$$

<a id="b48"></a>

If <em>n</em> is composite, then <em>ϕ</em>(<em>n</em>) &lt; <em>n</em> – 1, although it can be shown that

<a id="b49"></a>

$$
\phi(n)>\frac{n}{e^\gamma\ln\ln n+3/\ln\ln n}\tag{31.23}
$$

<a id="b50"></a>

for <em>n</em> ≥ 3, where <em>γ</em> = 0.5772156649 … is <strong><em>Euler’s constant</em></strong>. A somewhat simpler (but looser) lower bound for <em>n</em> &gt; 5 is

<a id="b51"></a>

$$
\phi(n)>\frac{n}{6\ln\ln n}.\tag{31.24}
$$

<a id="b52"></a>

The lower bound (31.23) is essentially the best possible, since

<a id="b53"></a>

$$
\liminf_{n\to\infty}\frac{\phi(n)}{n/\ln\ln n}=e^{-\gamma}.\tag{31.25}
$$

<a id="b54"></a>

### Subgroups

<a id="b55"></a>

If (<em>S</em>, ⊕) is a group, <em>S</em>′ ⊆ <em>S</em>, and (<em>S</em>′, ⊕) is also a group, then (<em>S</em>′, ⊕) is a <strong><em>subgroup</em></strong> of (<em>S</em>, ⊕). For example, the even integers form a subgroup of the integers under the operation of addition. The following theorem, whose proof we leave as [Exercise 31.3-3](clrs-31-3.md#b92), provides a useful tool for recognizing subgroups.

<a id="b56"></a>

> <strong><em>Theorem 31.14 (A nonempty closed subset of a finite group is a subgroup)</em></strong>

<a id="b57"></a>

If (<em>S</em>, ⊕) is a finite group and <em>S</em>′ is any nonempty subset of <em>S</em> such that <em>a</em> ⊕ <em>b</em> ∈ <em>S</em>′ for all <em>a</em>, <em>b</em> ∈ <em>S</em>′, then (<em>S</em>′, ⊕) is a subgroup of (<em>S</em>, ⊕). ▪

<a id="b58"></a>

For example, the set {0, 2, 4, 6} forms a subgroup of ℤ<sub>8</sub>, since it is nonempty and closed under the operation + (that is, it is closed under +<sub>8</sub>).

<a id="b59"></a>

The following theorem, whose proof is omitted, provides an extremely useful constraint on the size of a subgroup.

<a id="b60"></a>

> <strong><em>Theorem 31.15 (Lagrange’s theorem)</em></strong>

<a id="b61"></a>

If (<em>S</em>, ⊕) is a finite group and (<em>S</em>′, ⊕) is a subgroup of (<em>S</em>, ⊕), then |<em>S</em>′| is a divisor of |<em>S</em>|. ▪

<a id="b62"></a>

A subgroup <em>S</em>′ of a group <em>S</em> is a <strong><em>proper</em></strong> subgroup if <em>S</em>′ ≠ <em>S</em>. We’ll use the following corollary in the analysis in [Section 31.8](clrs-31-8.md) of the Miller-Rabin primality test procedure.

<a id="b63"></a>

> <strong><em>Corollary 31.16</em></strong>

<a id="b64"></a>

If <em>S</em>′ is a proper subgroup of a finite group <em>S</em>, then |<em>S</em>′| ≤ |<em>S</em>|/2. ▪

<a id="b65"></a>

### Subgroups generated by an element

<a id="b66"></a>

[Theorem 31.14](clrs-31-3.md#b56) affords us a straightforward way to produce a subgroup of a finite group (<em>S</em>, ⊕): choose an element <em>a</em> and take all elements that can be generated from <em>a</em> using the group operation. Specifically, define <em>a</em><sup>(<em>k</em>)</sup> for <em>k</em> ≥ 1 by

<a id="b67"></a>

$$
a^{(k)}=\bigoplus_{i=1}^k a=\underbrace{a\oplus a\oplus\cdots\oplus a}_{k}.
$$

<a id="b68"></a>

For example, taking <em>a</em> = 2 in the group ℤ<sub>6</sub> yields the sequence

<a id="b69"></a>

<em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, <em>a</em><sup>(3)</sup>, … = 2, 4, 0, 2, 4, 0, 2, 4, 0, ….

<a id="b70"></a>

We have <em>a</em><sup>(<em>k</em>)</sup> = <em>ka</em> mod <em>n</em> in the group ℤ<sub><em>n</em></sub>, and <em>a</em><sup>(<em>k</em>)</sup> = <em>a</em><sup><em>k</em></sup> mod <em>n</em> in the group ℤ<sub>n</sub><sup>\*</sup>. We define the <strong><em>subgroup generated by a</em></strong>, denoted 〈<em>a</em>〉 or (〈<em>a</em>〉, ⊕), by

<a id="b71"></a>

〈<em>a</em>〉 = {<em>a</em><sup>(<em>k</em>)</sup> : <em>k</em> ≥ 1}.

<a id="b72"></a>

We say that <em>a</em> <strong><em>generates</em></strong> the subgroup 〈<em>a</em>〉 or that <em>a</em> is a <strong><em>generator</em></strong> of 〈<em>a</em>〉. Since <em>S</em> is finite, 〈<em>a</em>〉 is a finite subset of <em>S</em>, possibly including all of <em>S</em>. Since the associativity of ⊕ implies

<a id="b73"></a>

<em>a</em><sup>(<em>i</em>)</sup> ⊕ <em>a</em><sup>(<em>j</em>)</sup> = <em>a</em><sup>(<em>i</em>+<em>j</em>)</sup>,

<a id="b74"></a>

〈<em>a</em>〉 is closed and therefore, by Theorem 31.14, 〈<em>a</em>〉 is a subgroup of <em>S</em>. For example, in ℤ<sub>6</sub>, we have

<a id="b75"></a>

〈0〉 = {0},<br>〈1〉 = {0, 1, 2, 3, 4, 5},<br>〈2〉 = {0, 2, 4}.

<a id="b76"></a>

Similarly, in ℤ<sub>7</sub><sup>\*</sup>, we have

<a id="b77"></a>

〈1〉 = {1},<br>〈2〉 = {1, 2, 4},<br>〈3〉 = {1, 2, 3, 4, 5, 6}.

<a id="b78"></a>

The <strong><em>order</em></strong> of <em>a</em> (in the group <em>S</em>), denoted ord(<em>a</em>), is defined as the smallest positive integer <em>t</em> such that <em>a</em><sup>(<em>t</em>)</sup> = <em>e</em>. (Recall that <em>e</em> ∈ <em>S</em> is the group identity.)

<a id="b79"></a>

> <strong><em>Theorem 31.17</em></strong>

<a id="b80"></a>

For any finite group (<em>S</em>, ⊕) and any <em>a</em> ∈ <em>S</em>, the order of <em>a</em> is equal to the size of the subgroup it generates, or ord(<em>a</em>) = |〈<em>a</em>〉|.

<a id="b81"></a>

<strong><em>Proof</em></strong> Let <em>t</em> = ord(<em>a</em>). Since <em>a</em><sup>(<em>t</em>)</sup> = <em>e</em> and <em>a</em><sup>(<em>t</em>+<em>k</em>)</sup> = <em>a</em><sup>(<em>t</em>)</sup> ⊕ <em>a</em><sup>(<em>k</em>)</sup> = <em>a</em><sup>(<em>k</em>)</sup> for <em>k</em> ≥ 1, if <em>i</em> &gt; <em>t</em>, then <em>a</em><sup>(<em>i</em>)</sup> = <em>a</em><sup>(<em>j</em>)</sup> for some <em>j</em> &lt; <em>i</em>. Therefore, as we generate elements by <em>a</em>, we see no new elements after <em>a</em><sup>(<em>t</em>)</sup>. Thus, 〈<em>a</em>〉 = {<em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, …, <em>a</em><sup>(<em>t</em>)</sup>}, and so |〈<em>a</em>〉| ≤ <em>t</em>. To show that |〈<em>a</em>〉| ≥ <em>t</em>, we show that each element of the sequence <em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, …, <em>a</em><sup>(<em>t</em>)</sup> is distinct. Suppose for the purpose of contradiction that <em>a</em><sup>(<em>i</em>)</sup> = <em>a</em><sup>(<em>j</em>)</sup> for some <em>i</em> and <em>j</em> satisfying 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>t</em>. Then, <em>a</em><sup>(<em>i</em>+<em>k</em>)</sup> = <em>a</em><sup>(<em>j</em>+<em>k</em>)</sup> for <em>k</em> ≥ 0. But this equation implies that <em>a</em><sup>(<em>i</em>+(<em>t</em>–<em>j</em>))</sup> = <em>a</em><sup>(<em>j</em>+(<em>t</em>–<em>j</em>))</sup> = <em>e</em>, a contradiction, since <em>i</em> + (<em>t</em> – <em>j</em>) &lt; <em>t</em> but <em>t</em> is the least positive value such that <em>a</em><sup>(<em>t</em>)</sup> = <em>e</em>. Therefore, each element of the sequence <em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, …, <em>a</em><sup>(<em>t</em>)</sup> is distinct, and |〈<em>a</em>〉| ≥ <em>t</em>. We conclude that ord(<em>a</em>) = |〈<em>a</em>〉|. ▪

<a id="b82"></a>

> <strong><em>Corollary 31.18</em></strong>

<a id="b83"></a>

The sequence <em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, … is periodic with period <em>t</em> = ord(<em>a</em>), that is, <em>a</em><sup>(<em>i</em>)</sup> = <em>a</em><sup>(<em>j</em>)</sup> if and only if <em>i</em> = <em>j</em> (mod <em>t</em>). ▪

<a id="b84"></a>

Consistent with the above corollary, we define <em>a</em><sup>(0)</sup> as <em>e</em> and <em>a</em><sup>(<em>i</em>)</sup> as <em>a</em><sup>(<em>i</em> mod <em>t</em>)</sup>, where <em>t</em> = ord(<em>a</em>), for all integers <em>i</em>.

<a id="b85"></a>

> <strong><em>Corollary 31.19</em></strong>

<a id="b86"></a>

If (<em>S</em>, ⊕) is a finite group with identity <em>e</em>, then for all <em>a</em> ∈ <em>S</em>,

<a id="b87"></a>

<em>a</em><sup>(|<em>S</em>|)</sup> = <em>e</em>.

<a id="b88"></a>

<strong><em>Proof</em></strong> Lagrange’s theorem ([Theorem 31.15](clrs-31-3.md#b60)) implies that ord(<em>a</em>) | |<em>S</em>|, and so |<em>S</em>| = 0 (mod <em>t</em>), where <em>t</em> = ord(<em>a</em>). Therefore, <em>a</em><sup>(|<em>S</em>|)</sup> = <em>a</em><sup>(0)</sup> = <em>e</em>. ▪

<a id="b89"></a>

### Exercises

<a id="b90"></a>

<strong>31.3-1</strong> Draw the group operation tables for the groups (ℤ<sub>4</sub>, +<sub>4</sub>) and (ℤ<sub>5</sub><sup>\*</sup>, ·<sub>5</sub>). Show that these groups are isomorphic by exhibiting a one-to-one correspondence <em>f</em> between ℤ<sub>4</sub> and ℤ<sub>5</sub><sup>\*</sup> such that <em>a</em>+<em>b</em> = <em>c</em> (mod 4) if and only if <em>f</em>(<em>a</em>)·<em>f</em>(<em>b</em>) = <em>f</em>(<em>c</em>) (mod 5).

<a id="b91"></a>

<strong>31.3-2</strong> List all subgroups of ℤ<sub>9</sub> and of ℤ<sub>13</sub><sup>\*</sup>.

<a id="b92"></a>

<strong>31.3-3</strong> Prove [Theorem 31.14](clrs-31-3.md#b56).

<a id="b93"></a>

<strong>31.3-4</strong> Show that if <em>p</em> is prime and <em>e</em> is a positive integer, then

<a id="b94"></a>

<em>ϕ</em>(<em>p</em><sup><em>e</em></sup>) = <em>p</em><sup><em>e</em>–1</sup>(<em>p</em> – 1).

<a id="b95"></a>

<strong>31.3-5</strong> Show that for any integer <em>n</em> &gt; 1 and for any a ∈ ℤ<sub>n</sub><sup>\*</sup>, the function f<sub>a</sub> : ℤ<sub>n</sub><sup>\*</sup> → ℤ<sub>n</sub><sup>\*</sup> defined by <em>f</em><sub><em>a</em></sub>(<em>x</em>) = <em>ax</em> mod <em>n</em> is a permutation of ℤ<sub>n</sub><sup>\*</sup>.
