# 练习 4.3-1 解答

原版第 83–85 页 · [English](../en/clrs-sup-2-s-4-3-1.md) · [目录](../目录.md)

[原题](clrs-4-3.md#b44)

<a id="b0"></a>

a. 我们猜测，存在某个常数 c &gt; 0，使得 T(n) ≤ cn<sup>2</sup>。有

<a id="b1"></a>

$$
T(n) = T(n - 1) + n
$$

<a id="b2"></a>

$$
\begin{aligned}&\le c(n-1)^{2}+n\\&=cn^{2}-2cn+c+n\\&=cn^{2}+c(1-2n)+n.\end{aligned}
$$

<a id="b3"></a>

若 c(1 − 2n) + n ≤ 0，或等价地，若 c ≥ n/(2n − 1)，则最后这个量小于或等于 cn<sup>2</sup>。对所有 n ≥ 1 和 c ≥ 1，最后这个条件都成立。

<a id="b4"></a>

对于边界条件，令 T(1) = 1，则 T(1) = 1 ≤ c ⋅ 1<sup>2</sup>。因此可以取 n<sub>0</sub> = 1 和 c = 1。

<a id="b5"></a>

b. 我们猜测 T(n) = c lg n，其中 c 是 Θ(1) 项中的常数。有

<a id="b6"></a>

$$
\begin{aligned}T(n)&=T\left(\frac{n}{2}\right)+c\\&=c\lg\left(\frac{n}{2}\right)+c\\&=c\lg n-c+c\\&=c\lg n.\end{aligned}
$$

<a id="b7"></a>

对于边界条件，取 T(2) = c。

<a id="b8"></a>

c. 我们猜测 T(n) = n lg n。有

<a id="b9"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+n\\&=2\left(\left(\frac{n}{2}\right)\lg\left(\frac{n}{2}\right)\right)+n\\&=n\lg\left(\frac{n}{2}\right)+n\\&=n\lg n-n+n\\&=n\lg n.\end{aligned}
$$

<a id="b10"></a>

对于边界条件，取 T(2) = 2。

<a id="b11"></a>

d. 下面将证明，当 c = 20 且 n ≥ 917 时，有 T(n) ≤ cn lg n。（c 与 n<sub>0</sub> 有多种可行的组合，这里只是选取其中一种。）首先注意，对所有 n ≥ 68 都有 n/2 + 17 ≤ 3n/4 &lt; n。于是有

<a id="b12"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}+17\right)+n\\&=2\left(c\left(\frac{n}{2}+17\right)\lg\left(\frac{n}{2}+17\right)\right)+n\\&=cn\lg\left(\frac{n}{2}+17\right)+34c\lg\left(\frac{n}{2}+17\right)+n\end{aligned}
$$

<a id="b13"></a>

$$
<cn\lg\left(\frac{3n}{4}\right)+34c\lg n+n
$$

（因为 n ≥ 68）

<a id="b14"></a>

$$
\begin{aligned}&=cn\lg n-cn\lg\left(\frac{4}{3}\right)+34c\lg n+n\\&=cn\lg n+\left(34c\lg n-n\left(c\lg\left(\frac{4}{3}\right)-1\right)\right)\\&\le cn\lg n\end{aligned}
$$

<a id="b15"></a>

条件是 34c lg n ≤ n(c lg(4/3) − 1)。若选取 c = 20，则该不等式对所有 n ≥ 917 成立。注意，要使某个 n<sub>0</sub> 存在，使得对所有 n ≥ n<sub>0</sub> 都有这个不等式成立，就必须选择 c 使得 c lg(4/3) − 1 &gt; 0，即

<a id="b16"></a>

$$
c>\frac{1}{\lg\!\left(\frac43\right)}\approx3.476.
$$

<a id="b17"></a>

e. 设 c 是 Θ(n) 项中的常数。我们只需证明上界 O(n)，因为下界 Ω(n) 由递归式中的 Θ(n) 项即可直接得出。我们猜测 T(n) ≤ dn，其中 d 是待选取的常数。有

<a id="b18"></a><a id="b19"></a><a id="b20"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{3}\right)+cn\\&\le\frac{2dn}{3}+cn\\&= n\left(\frac{2d}{3} + c\right)\\&\le  dn\end{aligned}
$$

<a id="b21"></a>

条件是 2d/3 + c ≤ d，或等价地，d ≥ 3c。

<a id="b22"></a>

f. 设 c 是 Θ(n) 项中的常数。我们猜测 T(n) = dn<sup>2</sup> − d′n，其中 d 和 d′ 是待选取的常数。下面分别证明上界（O）和下界（Ω）。

<a id="b23"></a>

对于上界，有

<a id="b24"></a>

$$
\begin{aligned}T(n)&\le 4T\left(\frac{n}{2}\right)+cn\\&=4\left(d\left(\frac{n}{2}\right)^2-\frac{d'n}{2}\right)+cn\\&=dn^2-2d'n+cn\\&\le dn^2-d'n\end{aligned}
$$

<a id="b25"></a>

条件是 −2d′n + cn ≤ −d′n，或等价地，d′ ≥ c。对于下界，只需满足 d′ ≤ c。因此，令 d′ = c 对上下界都适用。
