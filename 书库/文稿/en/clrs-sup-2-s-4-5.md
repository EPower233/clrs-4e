# Solution to Problem 4-5

Source pages 99–101 · [中文](../zh/clrs-sup-2-s-4-5.md) · [目录](../目录.md)

[Question](clrs-4-problems.md#b43)

<a id="b0"></a>

<strong><em>a.</em></strong> The identity can be shown by expanding 𝓕(z) and using the definition of the Fibonacci series.

<a id="b1"></a>

$$
z+z\mathcal F(z)+z^2\mathcal F(z)=z+z\left(\sum_{i=0}^\infty F_i z^i\right)+z^2\left(\sum_{i=0}^\infty F_i z^i\right)
$$

<a id="b2"></a>

$$
\begin{aligned}&=z+\sum_{i=0}^\infty F_i z^{i+1}+\sum_{i=0}^\infty F_i z^{i+2}\\&=z+\sum_{i=1}^\infty F_{i-1}z^i+\sum_{i=2}^\infty F_{i-2}z^i\\&=z+F_0 z+\sum_{i=2}^\infty(F_{i-1}+F_{i-2})z^i\\&=F_1 z+F_0 z+\sum_{i=2}^\infty F_i z^i\\&=\mathcal F(z).\end{aligned}
$$

<a id="b3"></a>

<strong><em>b.</em></strong> The equation in part (a) gives z = 𝓕(z) − z𝓕(z) − z<sup>2</sup>𝓕(z) = 𝓕(z)(1 − z − z<sup>2</sup>), so that 𝓕(z) = z/(1 − z − z<sup>2</sup>). For the next step, start by observing that φ +φ̂ = 1 and φφ̂ = −1. Then, we have

<a id="b4"></a>

$$
\begin{aligned}(1-\varphi z)(1-\hat{\varphi}z)&=1-(\varphi+\hat{\varphi})z+\varphi\hat{\varphi}z^{2}\\&=1-z-z^{2}.\end{aligned}
$$

<a id="b5"></a>

Finally, by observing that $\varphi-\hat{\varphi}=\sqrt{5}$ and making a common denominator, we have

<a id="b6"></a>

$$
\begin{aligned}\frac1{\sqrt5}\left(\frac1{1-\phi z}-\frac1{1-\hat\phi z}\right)&=\frac1{\sqrt5}\cdot\frac{(1-\hat\phi z)-(1-\phi z)}{(1-\phi z)(1-\hat\phi z)}\\&=\frac1{\sqrt5}\cdot\frac{\sqrt5 z}{(1-\phi z)(1-\hat\phi z)}\\&=\frac{z}{(1-\phi z)(1-\hat\phi z)}.\end{aligned}
$$

<a id="b7"></a>

<strong><em>c.</em></strong> Using the hint, apply equation (A.7) to produce

<a id="b8"></a>

$$
\begin{aligned}\mathcal F(z)&=\frac1{\sqrt5}\left(\frac1{1-\phi z}-\frac1{1-\hat\phi z}\right)\\&=\frac1{\sqrt5}\left(\sum_{i=0}^\infty(\phi z)^i-\sum_{i=0}^\infty(\hat\phi z)^i\right)\\&=\frac1{\sqrt5}\sum_{i=0}^\infty(\phi^i-\hat\phi^i)z^i.\end{aligned}
$$

<a id="b9"></a>

<strong><em>d.</em></strong> The definition of 𝓕(z) in the problem and part (c) give

<a id="b10"></a>

$$
\sum_{i=0}^\infty  F_i z^i=\frac{1}{\sqrt{5}}\sum_{i=0}^\infty(\varphi^i-\hat{\varphi}^i)z^i.
$$

<a id="b11"></a>

Since these summations are formal power series, we have

<a id="b12"></a>

$$
F_i=\frac1{\sqrt{5}}(\varphi^i-\hat{\varphi}^i)
$$

<a id="b13"></a>

for all i ≥ 0. Equivalently, we have

<a id="b14"></a>

$$
F_i-\frac{1}{\sqrt{5}}\varphi^i=-\frac{1}{\sqrt{5}}\hat{\varphi}^i.
$$

<a id="b15"></a>

Because φ̂ = −0.61803… &lt; 0, the factor φ̂<sup>i</sup> is positive for odd i &gt; 0 and negative for even i &gt; 0, but $\left|\hat{\varphi}\right|^i<1$ for all i &gt; 0. Therefore,

> 校注　原页把奇次幂和偶次幂的符号写反了。由于 φ̂ &lt; 0，其奇次幂为负，偶次幂为正。下文只用到绝对值，舍入结论不变。

<a id="b16"></a>

$$
\left|F_i-\frac{\varphi^i}{\sqrt{5}}\right|=\left|-\frac{\hat{\varphi}^i}{\sqrt{5}}\right|<\frac{1}{\sqrt{5}}<\frac12
$$

<a id="b17"></a>

for all i &gt; 0. Thus, rounding $\varphi^i/\sqrt{5}$ to the nearest integer gives F<sub>i</sub>.

<a id="b18"></a>

<strong><em>e.</em></strong> We start by showing that F<sub>i +2</sub> ≥ φ<sup>i</sup> for i = 0, 1, 2: F<sub>2</sub> = 1 = φ<sup>0</sup>, F<sub>3</sub> = 2 &gt; φ = 1.61803…, and $F_4=3>(3+\sqrt{5})/2=\varphi^2$ because

<a id="b19"></a>

$$
\varphi^2=\frac{3+\sqrt5}{2},\qquad 2<\sqrt5<3.
$$

<a id="b20"></a>

Now we’ll show that F<sub>i +2</sub> &gt; φ<sup>i</sup> for i ≥ 3. By part (d), because $F_i=\varphi^i/\sqrt{5}$, rounded to the nearest integer, we have

<a id="b21"></a>

$$
\begin{aligned}F_{i+2}&\ge\frac{\phi^{i+2}}{\sqrt5}-\frac12\\&=\phi^i\left(\frac{\phi^2}{\sqrt5}-\frac{1}{2\phi^i}\right).\end{aligned}
$$

<a id="b22"></a>

Observe that

<a id="b23"></a>

$$
\frac{\varphi^2}{\sqrt{5}}-\frac{1}{2\varphi^i}\ge\frac{\varphi^2}{\sqrt{5}}-\frac{1}{2\varphi^3}
$$

<a id="b24"></a>

for i ≥ 3. If we can prove that

<a id="b25"></a>

$$
\frac{\varphi^2}{\sqrt{5}}-\frac{1}{2\varphi^3}>1,
$$

<a id="b26"></a>

then for i ≥ 3, we have

<a id="b27"></a>

$$
\begin{aligned}F_{i+2}&\ge\phi^i\left(\frac{\phi^2}{\sqrt5}-\frac{1}{2\phi^i}\right)\\&\ge\phi^i\left(\frac{\phi^2}{\sqrt5}-\frac{1}{2\phi^3}\right)\\&>\phi^i,\end{aligned}
$$

<a id="b28"></a>

as desired. Noting that $\varphi^3=2+\sqrt{5}$, we have

<a id="b29"></a><a id="b30"></a>

$$
\begin{aligned}\frac{\phi^2}{\sqrt5}-\frac1{2\phi^3}&=\frac{3+\sqrt5}{2\sqrt5}-\frac1{2(2+\sqrt5)}\\&=\frac12\left(\frac{3+\sqrt5}{\sqrt5}-\frac1{2+\sqrt5}\right)\\&=\frac12\left(1+\frac3{\sqrt5}-\frac1{2+\sqrt5}\right)\\&=\frac12\left(1+\frac{6+3\sqrt5}{5+2\sqrt5}-\frac{\sqrt5}{5+2\sqrt5}\right)\\&=\frac12\left(1+\frac{6+2\sqrt5}{5+2\sqrt5}\right)\\&>\frac12(1+1)\\&= 1,\allowbreak\end{aligned}
$$

<a id="b31"></a>

which completes the proof.
