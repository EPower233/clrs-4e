# B.3 Functions

Source pages 1494–1497 · [中文](../zh/clrs-b-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · B.3 函数 · 第 697 页

<a id="b0"></a>

Given two sets <em>A</em> and <em>B</em>, a <strong><em>function</em></strong> <em>f</em> is a binary relation on <em>A</em> and <em>B</em> such that for all <em>a</em> ∈ <em>A</em>, there exists precisely one <em>b</em> ∈ <em>B</em> such that (<em>a</em>, <em>b</em>) ∈ <em>f</em>. The set <em>A</em> is called the <strong><em>domain</em></strong> of <em>f</em>, and the set <em>B</em> is called the <strong><em>codomain</em></strong> of <em>f</em>. We sometimes write <em>f</em> : <em>A</em> → <em>B</em>, and if (<em>a</em>, <em>b</em>) ∈ <em>f</em>, we write <em>b</em> = <em>f</em> (<em>a</em>), since the choice of <em>a</em> uniquely determines <em>b</em>.

<a id="b1"></a>

Intuitively, the function <em>f</em> assigns an element of <em>B</em> to each element of <em>A</em>. No element of <em>A</em> is assigned two different elements of <em>B</em>, but the same element of <em>B</em> can be assigned to two different elements of <em>A</em>. For example, the binary relation

<a id="b2"></a>

$$
f=\{(a,b):a,b\in\mathbb N\ \text{and}\ b=a\bmod 2\}
$$

<a id="b3"></a>

is a function <em>f</em> : → {0, 1}, since for each natural number <em>a</em>, there is exactly one value <em>b</em> in {0, 1} such that <em>b</em> = <em>a</em> mod 2. For this example, 0 = <em>f</em> (0), 1 = <em>f</em> (1), 0 = <em>f</em> (2), 1 = <em>f</em> (3), etc. In contrast, the binary relation

<a id="b4"></a>

<em>g</em> = {(<em>a</em>, <em>b</em>) : <em>a, b</em> ∈ ℕ and <em>a</em> + <em>b</em> is even}

<a id="b5"></a>

is not a function, since (1, 3) and (1, 5) are both in <em>g</em>, and thus for the choice <em>a</em> = 1, there is not precisely one <em>b</em> such that (<em>a</em>, <em>b</em>) ∈ <em>g</em>.

<a id="b6"></a>

Given a function <em>f</em> : <em>A</em> → <em>B</em>, if <em>b</em> = <em>f</em> (<em>a</em>), we say that <em>a</em> is the <strong><em>argument</em></strong> of <em>f</em> and that <em>b</em> is the <strong><em>value</em></strong> of <em>f</em> at <em>a</em>. We can define a function by stating its value for every element of its domain.

<a id="b7"></a>

For example, we might define <em>f</em>(<em>n</em>) = 2<em>n</em> for <em>n</em> ∈ ℕ, which means <em>f</em> = {(<em>n</em>, 2<em>n</em>) : <em>n</em> ∈ ℕ}. Two functions <em>f</em> and <em>g</em> are <strong><em>equal</em></strong> if they have the same domain and codomain and if <em>f</em> (<em>a</em>) = <em>g</em>(<em>a</em>) for all <em>a</em> in the domain.

<a id="b8"></a>

A <strong><em>finite sequence</em></strong> of length <em>n</em> is a function <em>f</em> whose domain is the set of <em>n</em> integers {0, 1, … , <em>n</em> − 1}. We often denote a finite sequence by listing its values in angle brackets: 〈<em>f</em> (0), <em>f</em> (1), … , <em>f</em> (<em>n</em>−1)〉. An <strong><em>infinite sequence</em></strong> is a function whose domain is the set ℕ of natural numbers. For example, the Fibonacci sequence, defined by recurrence (3.31), is the infinite sequence 〈0, 1, 1, 2, 3, 5, 8, 13, 21,…〉.

<a id="b9"></a>

When the domain of a function <em>f</em> is a Cartesian product, we often omit the extra parentheses surrounding the argument of <em>f</em>. For example, if we have a function <em>f</em> : <em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> × … <em>A</em><sub><em>n</em></sub> → <em>B</em>, we write <em>b</em> = <em>f</em> (<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … <em>a</em><sub><em>n</em></sub>) instead of writing <em>b</em> = <em>f</em> ((<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … <em>a</em><sub><em>n</em></sub>)). We also call each <em>a</em><sub><em>i</em></sub> an <strong><em>argument</em></strong> to the function <em>f</em>, though technically <em>f</em> has just a single argument, which is the <em>n</em>-tuple (<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … <em>a</em><sub><em>n</em></sub>).

<a id="b10"></a>

If <em>f</em> : <em>A</em> → <em>B</em> is a function and <em>b</em> = <em>f</em> (<em>a</em>), then we sometimes say that <em>b</em> is the <strong><em>image</em></strong> of <em>a</em> under <em>f</em>. The image of a set <em>A</em>′ ⊆ <em>A</em> under <em>f</em> is defined by

<a id="b11"></a>

<em>f</em> (<em>A</em>′) = {<em>b</em> ∈ <em>B</em> : <em>b</em> = <em>f</em> (<em>a</em>) for some <em>a</em> ∈ <em>A</em>′}.

<a id="b12"></a>

The <strong><em>range</em></strong> of <em>f</em> is the image of its domain, that is, <em>f</em> (<em>A</em>). For example, the range of the function <em>f</em> : ℕ → ℕ defined by <em>f</em> (<em>n</em>) = 2<em>n</em> is <em>f</em>(ℕ) = {<em>m</em> : <em>m</em> = 2<em>n</em> for some <em>n</em> ∈ ℕ}, in other words, the set of nonnegative even integers.

<a id="b13"></a>

A function is a <strong><em>surjection</em></strong> if its range is its codomain. For example, the function <em>f</em> (<em>n</em>) = ⌊<em>n</em>/2⌋ is a surjective function from ℕ to ℕ, since every element in ℕ appears as the value of <em>f</em> for some argument. In contrast, the function <em>f</em> (<em>n</em>) = 2<em>n</em> is not a surjective function from ℕ to ℕ, since no argument to <em>f</em> can produce any odd natural number as a value. The function <em>f</em> (<em>n</em>) = 2<em>n</em> is, however, a surjective function from the natural numbers to the even numbers. A surjection <em>f</em> : <em>A</em> → <em>B</em> is sometimes described as mapping <em>A</em> <strong><em>onto</em></strong> <em>B</em>. When we say that <em>f</em> is onto, we mean that it is surjective.

<a id="b14"></a>

A function <em>f</em> : <em>A</em> → <em>B</em> is an <strong><em>injection</em></strong> if distinct arguments to <em>f</em> produce distinct values, that is, if <em>a</em> ≠ <em>a</em>′ implies <em>f</em> (<em>a</em>) ≠ <em>f</em> (<em>a</em>′). For example, the function <em>f</em> (<em>n</em>) = 2<em>n</em> is an injective function from ℕ to ℕ, since each even number <em>b</em> is the image under <em>f</em> of at most one element of the domain, namely <em>b</em>/2. The function <em>f</em> (<em>n</em>) = ⌊<em>n</em>/2⌋ is not injective, since the value 1 is produced by two arguments: <em>f</em> (2) = 1 and <em>f</em> (3) = 1. An injection is sometimes called a <strong><em>one-to-one</em></strong> function.

<a id="b15"></a>

A function <em>f</em> : <em>A</em> → <em>B</em> is a <strong><em>bijection</em></strong> if it is injective and surjective. For example, the function <em>f</em> (<em>n</em>) = (−1)<sup><em>n</em></sup>⌈<em>n</em>/2⌉ is a bijection from ℕ to ℤ:

<a id="b16"></a>

$$
0→ 0,\allowbreak  1→ -1,\allowbreak  2→ 1,\allowbreak  3→ -2,\allowbreak  4→ 2,\allowbreak  ⋮
$$

<a id="b17"></a>

The function is injective, since no element of ℤ is the image of more than one element of ℕ. It is surjective, since every element of ℤ appears as the image of some element of ℕ. Hence, the function is bijective. A bijection is sometimes called a <strong><em>one-to-one correspondence</em></strong>, since it pairs elements in the domain and codomain. A bijection from a set <em>A</em> to itself is sometimes called a <strong><em>permutation</em></strong>.

<a id="b18"></a>

When a function <em>f</em> is bijective, we define its <strong><em>inverse</em></strong> <em>f</em><sup>−1</sup> as

<a id="b19"></a>

<em>f</em> <sup>−1</sup>(<em>b</em>) = <em>a</em> if and only if <em>f</em> (<em>a</em>) = <em>b</em>.

<a id="b20"></a>

For example, the inverse of the function <em>f</em> (<em>n</em>) = (−1)<sup><em>n</em></sup>⌈<em>n</em>/2⌉ is

<a id="b21"></a>

$$
f^{-1}(m)=\begin{cases}2m&\text{if }m\ge0,\\-2m-1&\text{if }m<0.\end{cases}
$$

<a id="b22"></a>

### Exercises

<a id="b23"></a>

<strong>B.3-1</strong> Let <em>A</em> and <em>B</em> be finite sets, and let <em>f</em> : <em>A</em> → <em>B</em> be a function. Show the following:

<a id="b24"></a>

<strong><em>a.</em></strong> If <em>f</em> is injective, then |<em>A</em>| ≤ |<em>B</em>|.

<a id="b25"></a>

<strong><em>b.</em></strong> If <em>f</em> is surjective, then |<em>A</em>| ≥ |<em>B</em>|.

<a id="b26"></a>

<strong>B.3-2</strong> Is the function <em>f</em> (<em>x</em>) = <em>x</em> + 1 bijective when the domain and the codomain are the set ℕ? Is it bijective when the domain and the codomain are the set ℤ?

<a id="b27"></a>

<strong>B.3-3</strong> Give a natural definition for the inverse of a binary relation such that if a relation is in fact a bijective function, its relational inverse is its functional inverse.

<a id="b28"></a>

<strong>★ B.3-4</strong> Give a bijection from ℤ to ℤ × ℤ.
