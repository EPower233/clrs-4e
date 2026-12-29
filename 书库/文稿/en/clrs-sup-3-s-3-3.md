# Solution to Problem 3-3

Source pages 30–32 · [中文](../zh/clrs-sup-3-s-3-3.md) · [目录](../目录.md)

[Question](clrs-3-problems.md#b12)

<a id="b0"></a>

<strong><em>a.</em></strong> Here is the ordering, where functions on the same line are in the same equivalence class, and those higher on the page are Ω of those below them:

<a id="b1"></a>

|   |   |
| --- | --- |
| $2^{2^{n+1}}$ |   |
| $2^{2^{n}}$ |   |
| (n + 1)! |   |
| n! | see justification 7 |
| e<sup>n</sup> | see justification 1 |
| n ⋅ 2<sup>n</sup> |   |
| 2<sup>n</sup> |   |
| (3/2)<sup>n</sup> |   |
| (lg n)<sup>lg n</sup> = n<sup>lg lg n</sup> | see identity 1 |
| (lg n)! | see justifications 2, 8 |
| n<sup>3</sup> |   |
| n<sup>2</sup> = 4<sup>lg n</sup> | see identity 2 |
| n lg n and lg(n!) | see justification 6 |
| n = 2<sup>lg n</sup> | see identity 3 |
| $(\sqrt{2})^{\lg n}(=\sqrt{n})$ | see identity 6, justification 3 |
| $2^{\sqrt{2\lg n}}$ | see identity 5, justification 4 |
| lg<sup>2</sup> n |   |
| ln n |   |
| $\sqrt{\lg n}$ |   |
| ln ln n | see justification 5 |
| $2^{\lg^{\ast}n}$ |   |
| lg<sup>∗</sup> n and lg<sup>∗</sup>(lg n) | see identity 7 |
| lg(lg<sup>∗</sup> n) |   |
| n<sup>1/lg n</sup>(= 2) and 1 | see identity 4 |

<a id="b2"></a>

Much of the ranking is based on the following properties:

<a id="b3"></a>

- Exponential functions grow faster than polynomial functions, which grow faster than polylogarithmic functions.

<a id="b4"></a>

- The base of a logarithm doesn’t matter asymptotically, but the base of an exponential and the degree of a polynomial do matter.

<a id="b5"></a>

We have the following <em>identities</em>:

<a id="b6"></a>

1\. (lg n)<sup>lg n</sup> = n<sup>lg lg n</sup> because $a^{\log_{b}c}=c^{\log_{b}a}$.

<a id="b7"></a>

2\. 4<sup>lg n</sup> = n<sup>2</sup> because $a^{\log_{b}c}=c^{\log_{b}a}$.

<a id="b8"></a>

3\. 2<sup>lg n</sup> = n.

<a id="b9"></a>

4\. 2 = n<sup>1/lg n</sup> by raising identity 3 to the power 1/ lg n.

<a id="b10"></a>

5\. $2^{\sqrt{2\lg n}}=n^{\sqrt{2/\lg n}}$ by raising identity 4 to the power $\sqrt{2\lg n}$.

<a id="b11"></a>

6\. $\left(\sqrt{2}\right)^{\lg n}=\sqrt{n}$ because $\left(\sqrt{2}\right)^{\lg n}=2^{(1/2)\lg n}=2^{\lg\sqrt{n}}=\sqrt{n}$.

<a id="b12"></a>

7\. lg<sup>∗</sup>(lg n) = (lg<sup>∗</sup> n) − 1.

<a id="b13"></a>

The following <em>justifications</em> explain some of the rankings:

<a id="b14"></a>

1\. e<sup>n</sup> = 2<sup>n</sup>(e/2)<sup>n</sup> = ω(n2<sup>n</sup>), since (e/2)<sup>n</sup> = ω(n).

<a id="b15"></a>

2\. (lg n)! = ω(n<sup>3</sup>) by taking logs: lg(lg n)! = Θ(lg n lg lg n) by Stirling’s approximation, lg(n<sup>3</sup>) = 3 lg n. lg lg n = ω(3).

<a id="b16"></a>

3\. $(\sqrt{2})^{\lg n}=\omega\left(2^{\sqrt{2\lg n}}\right)$ by taking logs: $\lg(\sqrt{2})^{\lg n}=(1/2)\lg n$, $\lg2^{\sqrt{2\lg n}}=$

<a id="b17"></a>

$$
\sqrt{2\lg n}.\quad\left(\frac{1}{2}\right)\lg n=\omega(\sqrt{2\lg n}).
$$

<a id="b18"></a>

4\. $2^{\sqrt{2\lg n}}=\omega(\lg^2 n)$ by taking logs: $\lg2^{\sqrt{2\lg n}}=\sqrt{2\lg n}$, lg lg<sup>2</sup> n = 2 lg lg n.

<a id="b19"></a>

$$
\sqrt{2\lg n}=\omega(2\lg\lg n) .
$$

<a id="b20"></a>

5\. ln $\ln n=\omega(2^{\lg^{\ast}n})$ by taking logs: $\lg2^{\lg^{\ast}n}=\lg^{\ast}n$. lg ln ln n = ω(lg<sup>∗</sup> n).

<a id="b21"></a>

6\. lg(n!) = Θ(n lg n) (equation (3.28)).

<a id="b22"></a>

7\. n! = Θ(n<sup>n+1/2</sup>e <sup>−n</sup>) by dropping constants and low-order terms in equation (3.25).

<a id="b23"></a>

8\. $(\lg n)!=\Theta\bigl((\lg n)^{\lg n+1/2}\allowbreak e^{-\lg n}\bigr)$ by substituting lg n for n in the previous justification. $(\lg n)!=\Theta\bigl((\lg n)^{\lg n+1/2}\allowbreak n^{-\lg e}\bigr)$ because $a^{\log_{b}c}=c^{\log_{b}a}$.

<a id="b24"></a>

<strong><em>b.</em></strong> The following f(n) is nonnegative, and for all functions g<sub>i</sub>(n) in part (a), f(n) is neither O(g<sub>i</sub>(n)) nor Ω(g<sub>i</sub>(n)).

<a id="b25"></a>

$$
f(n)=\begin{cases}2^{2^{n+2}}&\text{if }n\text{ is even},\\0&\text{if }n\text{ is odd}.\end{cases}
$$
