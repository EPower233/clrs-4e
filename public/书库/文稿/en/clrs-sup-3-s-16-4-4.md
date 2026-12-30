# Solution to Exercise 16.4-4

Source pages 245–246 · [中文](../zh/clrs-sup-3-s-16-4-4.md) · [目录](../目录.md)

[Question](clrs-16-4.md#b81)

<a id="b0"></a>

Let’s rewrite the potential function as

<a id="b1"></a>

$$
\Phi(T)=\begin{cases}2\left(T.\mathit{num}-\frac{T.\mathit{size}}{2}\right)&\text{if }\alpha\ge\frac{1}{2},\\2\left(\frac{T.\mathit{size}}{2}-T.\mathit{num}\right)&\text{if }\alpha<\frac{1}{2}.\end{cases}
$$

<a id="b2"></a>

Note that when α ≥ 1/2, that is, when T.num ≥ T.size/2, this potential function is the same as in the book. Therefore, the amortized cost of `TABLE-DELETE` when α<sub>i</sub> ≥ 1/2 is still −1. If α<sub>i −1</sub> = 1/2, then the operation deleted one item, so that α<sub>i</sub> &lt; 1/2. Then, Φ<sub>i −1</sub> = 0 and Φ<sub>i</sub> = 2; since c<sub>i</sub> = 1, we get that ĉ<sub>i</sub> = 1 + 2 − 0 = 3.

<a id="b3"></a>

Now, suppose that α<sub>i −1</sub> = 1/3, so that `TABLE-DELETE` causes the table to contract. Then we have <em>num</em><sub>i −1</sub> = size<sub>i −1</sub>/3, size<sub>i</sub> = (2/3)size<sub>i −1</sub>, and <em>num</em><sub>i</sub> = <em>num</em><sub>i −1</sub> − 1. The actual cost is <em>num</em><sub>i −1</sub>, since one item is deleted, and the remaining <em>num</em><sub>i −1</sub> − 1 items are copied to the new table upon contraction. The potential just before the call of `TABLE-DELETE` is

<a id="b4"></a><a id="b5"></a><a id="b6"></a><a id="b7"></a><a id="b8"></a>

$$
\begin{aligned}\Phi_{i-1}&=2\left(\frac{\mathit{size}_{i-1}}2-\mathit{num}_{i-1}\right)\\&=2\left(\frac{\mathit{size}_{i-1}}2-\frac{\mathit{size}_{i-1}}3\right)\\&=2\left(\frac{\mathit{size}_{i-1}}6\right)\\&=\frac{\mathit{size}_{i-1}}3\\&=\mathit{num}_{i-1}.\end{aligned}
$$

<a id="b9"></a>

After contraction, the table goes from being one item fewer than 1/3 full to one item fewer than 1/2 full. That is, <em>num</em><sub>i</sub> = size<sub>i</sub>/2 − 1, so that the potential afterward is Φ<sub>i</sub> = 2. Therefore, the amortized cost of `TABLE-DELETE` when the table contracts is ĉ<sub>i</sub> = c<sub>i</sub> + Φ<sub>i</sub> − Φ<sub>i −1</sub> = <em>num</em><sub>i −1</sub> + 2 − <em>num</em><sub>i −1</sub> = 2.

<a id="b10"></a>

Therefore, the amortized cost of `TABLE-DELETE` is at most 3 in all cases.
