# Solution to Exercise 19.4-6

Source pages 271–272 · [中文](../zh/clrs-sup-3-s-19-4-6.md) · [目录](../目录.md)

[Question](clrs-19-4.md#b124)

<a id="b0"></a>

Make the following changes:

<a id="b1"></a>

- Change the definition (19.7) of the potential function to

<a id="b2"></a>

$$
\phi_q(x)=\left\{\begin{array}{l} c\,\alpha(n)\cdot x.\mathit{rank}\qquad\qquad\text{if }x\text{ is a root or }x.\mathit{rank}=0,\\ c((\alpha(n)-\mathrm{level}(x))\cdot x.\mathit{rank}-\mathrm{iter}(x))\\ \qquad\qquad\qquad\qquad\qquad\qquad\text{if }x\text{ is not a root and }x.\mathit{rank}\ge1. \end{array}\right.
$$

<a id="b3"></a>

- Change the inequality in [Lemma 19.8](clrs-19-4.md#b71) to 0 ≤ φ<sub>q</sub>(x) ≤ c α(n) ⋅ x.rank. In the proof of the lemma, if x is a root or x.rank = 0, then φ<sub>q</sub>(x) = c α(n) ⋅ x.rank. In the other case, multiply the right-hand side of each displayed equation by c.

<a id="b4"></a>

- Change the inequality in [Corollary 19.9](clrs-19-4.md#b78) to φ<sub>q</sub>(x) &lt; c α(n) ⋅ x.rank.

<a id="b5"></a>

- In the proof of [Lemma 19.10](clrs-19-4.md#b82), change the inequality φ<sub>q</sub>(x) ≤ φ<sub>q −1</sub>(x) − 1, which appears twice, to φ<sub>q</sub>(x) ≤ φ<sub>q −1</sub>(x) − c.

<a id="b6"></a>

- In the proof of [Lemma 19.12](clrs-19-4.md#b91), wherever α(n) appears, change it to cα(n), except for the expression O(α(n)).

<a id="b7"></a>

- In the proof of [Lemma 19.13](clrs-19-4.md#b101):

<a id="b8"></a>

- In the first, third, and fourth paragraphs, where there is mention of a potential decrease of at least 1, change that to a potential decrease of at least c.

<a id="b9"></a>

- In the second paragraph, if x is a root, change its potential to c α(n) ⋅ x.rank.

<a id="b10"></a>

- Change the last sentence of the next-to-last paragraph to read

<a id="b11"></a>

By [Lemma 19.10](clrs-19-4.md#b82), φ<sub>q</sub>(x) ≤ φ<sub>q −1</sub>(x) − c, so that x’s potential decreases by at least c.

<a id="b12"></a>

- Change the last paragraph to read

<a id="b13"></a>

The amortized cost of the `FIND-SET` operation is the actual cost plus the change in potential. The actual cost is O(s), and we have shown that the total potential decreases by at least max {0, c(s − (α(n) + 2))}.

<a id="b14"></a>

The amortized cost, therefore, is at most O(s) − c(s − (α(n) + 2)) = O(s) − cs + O(α(n)) = O(α(n)), since we can scale up the constant c to dominate the constant hidden in O(s).
