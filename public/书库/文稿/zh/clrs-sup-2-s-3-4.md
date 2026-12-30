# 思考题 3-4 解答

原版第 63–64 页 · [English](../en/clrs-sup-2-s-3-4.md) · [目录](../目录.md)

[原题](clrs-3-problems.md#b16)

<a id="b0"></a>

a. 猜想不成立。例如，令 f(n) = n，g(n) = n<sup>2</sup>。则 f(n) = O(g(n))，但 g(n) 不属于 O(f(n))。

<a id="b1"></a>

b. 猜想不成立。仍令 f(n) = n，g(n) = n<sup>2</sup>。按猜想应有 n + n<sup>2</sup> = Θ(n)，但这并不成立。

<a id="b2"></a>

c. 猜想成立。由于 f(n) = O(g(n))，且对充分大的 n 有 f(n) ≥ 1，存在正常数 c 和 n<sub>0</sub>，使得对所有 n ≥ n<sub>0</sub> 有 1 ≤ f(n) ≤ cg(n)，从而 0 ≤ lg f(n) ≤ lg c + lg g(n)。不失一般性，假设 c &gt; 1/2，于是 lg c &gt; −1。定义常数 d = 1 + lg c &gt; 0。那么有

<a id="b3"></a>

$$
\begin{aligned}\lg f(n)&\le\lg c+\lg g(n)\\&=\left(1+\frac{\lg c}{\lg g(n)}\right)\lg g(n)\end{aligned}
$$

<a id="b4"></a>

$$
\le(1+\lg c)\lg g(n)
$$

（因为 lg g(n) ≥ 1）

<a id="b5"></a>

$$
= d \lg  g(n),\allowbreak
$$

<a id="b6"></a>

因此存在正常数 d 和 n<sub>0</sub>，使得当 n ≥ n<sub>0</sub> 时有 0 ≤ lg f(n) ≤ d lg g(n)。于是 lg f(n) = O(lg g(n))。

<a id="b7"></a>

d. 猜想不成立。例如，令 f(n) = 2n，g(n) = n。则 f(n) = O(g(n))，但 2<sup>f(n)</sup> = 2<sup>2n</sup> 且 2<sup>g(n)</sup> = 2<sup>n</sup>，因此 2<sup>f(n)</sup> 不属于 O(2<sup>g(n)</sup>)。

<a id="b8"></a>

e. 猜想不成立。例如，令 f(n) = 1/n，则 f(n)<sup>2</sup> = 1/n<sup>2</sup>。此时 1/n = O(1/n<sup>2</sup>) 并不成立。

<a id="b9"></a>

f. 由第 62 页的转置对称性可知，猜想成立。

<a id="b10"></a>

g. 猜想不成立。令 f(n) = 2<sup>n</sup>。此时 2<sup>n</sup> 不属于 Θ(2<sup>n/2</sup>)。

<a id="b11"></a>

h. 猜想成立。设 g(n) 是 o(f(n)) 中的任意函数。则存在常数 n<sub>0</sub> &gt; 0，使得对任意正常数 c &gt; 0 和所有 n ≥ n<sub>0</sub>，都有 0 ≤ g(n) &lt; cf(n)。由于 f(n) + g(n) ≥ f(n)，有 f(n) + g(n) = Ω(f(n))。为证明上界，取用于 g(n) 的 n<sub>0</sub>，再任选常数 c &gt; 0。于是有

<a id="b12"></a>

$$
\begin{aligned}0&\le f(n)+g(n)\\&<f(n)+cf(n)\\&=(1+c)f(n)\\&\le c'f(n)\end{aligned}
$$

<a id="b13"></a>

其中常数 c′ = 1 + c。因此，f(n) + g(n) = O(f(n))，从而

<a id="b14"></a>

$$
f(n) + g(n) = \Theta (f(n)) .
$$
