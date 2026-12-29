# Solution to Exercise 14.3-1

Source pages 351–352 · [中文](../zh/clrs-sup-2-s-14-3-1.md) · [目录](../目录.md)

[Question](clrs-14-3.md#b63)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Running `RECURSIVE-MATRIX-CHAIN` is asymptotically more efficient than enumerating all the ways of parenthesizing the product and computing the number of multiplications for each.

<a id="b2"></a>

Consider the treatment of subproblems by the two approaches.

<a id="b3"></a>

- For each possible place to split the matrix chain, the enumeration approach finds all ways to parenthesize the left half, finds all ways to parenthesize the right half, and looks at all possible combinations of the left half with the right half. The amount of work to look at each combination of left- and right-half subproblem results is thus the product of the number of ways to do the left half and the number of ways to do the right half.

<a id="b4"></a>

- For each possible place to split the matrix chain, `RECURSIVE-MATRIX-CHAIN` finds the best way to parenthesize the left half, finds the best way to parenthesize the right half, and combines just those two results. Thus the amount of work to combine the left- and right-half subproblem results is O(1).

<a id="b5"></a>

[Section 14.2](clrs-14-2.md) argued that the running time for enumeration is Ω(4<sup>n</sup>/n<sup>3/2</sup>). We will show that the running time for `RECURSIVE-MATRIX-CHAIN` is O(n3<sup>n−1</sup>).

<a id="b6"></a>

To get an upper bound on the running time of `RECURSIVE-MATRIX-CHAIN`, we’ll use the same approach used in [Section 14.2](clrs-14-2.md) to get a lower bound: derive a recurrence of the form T(n) ≤ … and solve it by substitution. For the lower-bound recurrence, the book assumed that the execution of lines 1–2 and 6–7 each take at least unit time. For the upper-bound recurrence, we’ll assume those pairs of lines each take at most constant time c. Thus, we have the recurrence

<a id="b7"></a>

$$
T(n)\le\begin{cases}c&\text{if }n=1,\\c+\displaystyle\sum_{k=1}^{n-1}(T(k)+T(n-k)+c)&\text{if }n\ge2.\end{cases}
$$

<a id="b8"></a>

This is just like the book’s ≥ recurrence except that it has c instead of 1, and so we can be rewrite it as

<a id="b9"></a>

$$
T(n)\le2\sum^{n-1}_{i=1}T(i)+cn.
$$

<a id="b10"></a>

We will prove that T(n) = O(n3<sup>n−1</sup>) using the substitution method. (Note: Any upper bound on T(n) that is o(4<sup>n</sup>/n<sup>3/2</sup>) will suffice. You might prefer to prove one that is easier to think up, such as T(n) = O(3.5<sup>n</sup>).) Specifically, we will show that T(n) ≤ cn3<sup>n−1</sup> for all n ≥ 1. The basis is easy, since T(1) ≤ c = c ⋅ 1 ⋅ 3<sup>1−1</sup>. Inductively, for n ≥ 2 we have

<a id="b11"></a>

$$
\begin{aligned}T(n)&\le2\sum_{i=1}^{n-1}T(i)+cn\\ &\le2\sum_{i=1}^{n-1}ci\,3^{i-1}+cn\\ &=c\cdot\left(2\sum_{i=1}^{n-1}i\,3^{i-1}+n\right)\\ &=c\cdot\left(2\cdot\left(\frac{n3^{n-1}}{3-1}+\frac{1-3^n}{(3-1)^2}\right)+n\right)\qquad\text{(see below)}\\ &=cn3^{n-1}+c\cdot\left(\frac{1-3^n}2+n\right)\\ &=cn3^{n-1}+\frac c2(2n+1-3^n)\end{aligned}
$$

<a id="b12"></a>

$$
\le cn3^{n-1}\qquad\text{for all }c>0,\ n\ge1.
$$

<a id="b13"></a>

Running `RECURSIVE-MATRIX-CHAIN` takes O(n3<sup>n−1</sup>) time, and enumerating all parenthesizations takes Ω(4<sup>n</sup>/n<sup>3/2</sup>) time, and so `RECURSIVE-MATRIX-CHAIN` is more efficient than enumeration.

<a id="b14"></a>

Note: The above substitution uses the following fact:

<a id="b15"></a>

$$
\sum_{i=1}^{n-1}ix^{i-1}=\frac{nx^{n-1}}{x-1}+\frac{1-x^n}{(x-1)^2}.
$$

<a id="b16"></a>

This equation can be derived from equation (A.6) by taking the derivative. Let

<a id="b17"></a>

$$
f(x)=\sum_{i=1}^{n-1}x^i=\frac{x^n-1}{x-1}-1.
$$

<a id="b18"></a>

Then

<a id="b19"></a>

$$
\sum_{i=1}^{n-1}ix^{i-1}=f'(x)=\frac{nx^{n-1}}{x-1}+\frac{1-x^n}{(x-1)^2}.
$$
