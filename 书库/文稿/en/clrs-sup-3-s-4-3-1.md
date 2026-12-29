# Solution to Exercise 4.3-1

Source pages 37–39 · [中文](../zh/clrs-sup-3-s-4-3-1.md) · [目录](../目录.md)

[Question](clrs-4-3.md#b44)

<a id="b0"></a>

<strong><em>a.</em></strong> We guess that T(n) ≤ cn<sup>2</sup> for some constant c &gt; 0. We have

<a id="b1"></a>

$$
T(n) = T(n - 1) + n
$$

<a id="b2"></a>

$$
\begin{aligned}&\le c(n-1)^{2}+n\\&=cn^{2}-2cn+c+n\\&=cn^{2}+c(1-2n)+n.\end{aligned}
$$

<a id="b3"></a>

This last quantity is less than or equal to cn<sup>2</sup> if c(1 − 2n) + n ≤ 0 or, equivalently, c ≥ n/(2n − 1). This last condition holds for all n ≥ 1 and c ≥ 1.

<a id="b4"></a>

For the boundary condition, we set T(1) = 1, and so T(1) = 1 ≤ c ⋅ 1<sup>2</sup>. Thus, we can choose n<sub>0</sub> = 1 and c = 1.

<a id="b5"></a>

<strong><em>b.</em></strong> We guess that T(n) = c lg n, where c is the constant in the Θ(1) term. We have

<a id="b6"></a>

$$
\begin{aligned}T(n)&=T\left(\frac{n}{2}\right)+c\\&=c\lg\left(\frac{n}{2}\right)+c\\&=c\lg n-c+c\\&=c\lg n.\end{aligned}
$$

<a id="b7"></a>

For the boundary condition, choose T(2) = c.

<a id="b8"></a>

<strong><em>c.</em></strong> We guess that T(n) = n lg n. We have

<a id="b9"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+n\\&=2\left(\left(\frac{n}{2}\right)\lg\left(\frac{n}{2}\right)\right)+n\\&=n\lg\left(\frac{n}{2}\right)+n\\&=n\lg n-n+n\\&=n\lg n.\end{aligned}
$$

<a id="b10"></a>

For the boundary condition, choose T(2) = 2.

<a id="b11"></a>

<strong><em>d.</em></strong> We will show that T(n) ≤ cn lg n for c = 20 and n ≥ 917. (Different combinations of c and n<sub>0</sub> work. We just happen to choose this combination.) First, observe that n/2 + 17 ≤ 3n/4 &lt; n for all n ≥ 68. We have

<a id="b12"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}+17\right)+n\\&=2\left(c\left(\frac{n}{2}+17\right)\lg\left(\frac{n}{2}+17\right)\right)+n\\&=cn\lg\left(\frac{n}{2}+17\right)+34c\lg\left(\frac{n}{2}+17\right)+n\end{aligned}
$$

<a id="b13"></a>

$$
<cn\lg\left(\frac{3n}{4}\right)+34c\lg n+n
$$

(because n ≥ 68)

<a id="b14"></a>

$$
\begin{aligned}&=cn\lg n-cn\lg\left(\frac{4}{3}\right)+34c\lg n+n\\&=cn\lg n+\left(34c\lg n-n\left(c\lg\left(\frac{4}{3}\right)-1\right)\right)\\&\le cn\lg n\end{aligned}
$$

<a id="b15"></a>

if 34c lg n ≤ n(c lg(4/3) − 1). If we choose c = 20, then this inequality holds for all n ≥ 917. Notice that for there to be an n<sub>0</sub> such that the inequality holds for all n ≥ n<sub>0</sub>, we must choose c such that c lg(4/3) − 1 &gt; 0, or

<a id="b16"></a>

$$
c>\frac{1}{\lg\!\left(\frac43\right)}\approx3.476.
$$

<a id="b17"></a>

<strong><em>e.</em></strong> Let c be the constant in the Θ(n) term. We need to show only the upper bound of O(n), since the lower bound of Ω(n) follows immediately from the Θ(n) term in the recurrence. We guess that T(n) ≤ dn, where d is a constant that we will choose. We have

<a id="b18"></a><a id="b19"></a><a id="b20"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{3}\right)+cn\\&\le\frac{2dn}{3}+cn\\&= n\left(\frac{2d}{3} + c\right)\\&\le  dn\end{aligned}
$$

<a id="b21"></a>

if 2d/3 + c ≤ d or, equivalently, d ≥ 3c.

<a id="b22"></a>

<strong><em>f.</em></strong> Let c be the constant in the Θ(n) term. We guess that T(n) = dn<sup>2</sup> − d′n for constants d and d′ that we will choose. We will show the upper (O) and lower (Ω) bounds separately.

<a id="b23"></a>

For the upper bound, we have

<a id="b24"></a>

$$
\begin{aligned}T(n)&\le 4T\left(\frac{n}{2}\right)+cn\\&=4\left(d\left(\frac{n}{2}\right)^2-\frac{d'n}{2}\right)+cn\\&=dn^2-2d'n+cn\\&\le dn^2-d'n\end{aligned}
$$

<a id="b25"></a>

if −2d′n + cn ≤ −d′n or, equivalently, d′ ≥ c. For the lower bound, we just need d′ ≤ c. Thus, setting d′ = c works for both the upper and lower bounds.
