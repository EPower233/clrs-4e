# 思考题 4-5 解答

原版第 99–101 页 · [English](../en/clrs-sup-2-s-4-5.md) · [目录](../目录.md)

[原题](clrs-4-problems.md#b43)

<a id="b0"></a>

a. 展开 𝓕(z) 并利用斐波那契数列的定义，就能证明该恒等式。

<a id="b1"></a>

$$
z+z\mathcal F(z)+z^2\mathcal F(z)=z+z\left(\sum_{i=0}^\infty F_i z^i\right)+z^2\left(\sum_{i=0}^\infty F_i z^i\right)
$$

<a id="b2"></a>

$$
\begin{aligned}&=z+\sum_{i=0}^\infty F_i z^{i+1}+\sum_{i=0}^\infty F_i z^{i+2}\\&=z+\sum_{i=1}^\infty F_{i-1}z^i+\sum_{i=2}^\infty F_{i-2}z^i\\&=z+F_0 z+\sum_{i=2}^\infty(F_{i-1}+F_{i-2})z^i\\&=F_1 z+F_0 z+\sum_{i=2}^\infty F_i z^i\\&=\mathcal F(z).\end{aligned}
$$

<a id="b3"></a>

b. 由 (a) 中的方程得 z = 𝓕(z) − z𝓕(z) − z<sup>2</sup>𝓕(z) = 𝓕(z)(1 − z − z<sup>2</sup>)，因此 𝓕(z) = z/(1 − z − z<sup>2</sup>)。为进行下一步，先注意到 φ +φ̂ = 1 且 φφ̂ = −1。于是有

<a id="b4"></a>

$$
\begin{aligned}(1-\varphi z)(1-\hat{\varphi}z)&=1-(\varphi+\hat{\varphi})z+\varphi\hat{\varphi}z^{2}\\&=1-z-z^{2}.\end{aligned}
$$

<a id="b5"></a>

最后，注意到 $\varphi-\hat{\varphi}=\sqrt{5}$，通分后得到

<a id="b6"></a>

$$
\begin{aligned}\frac1{\sqrt5}\left(\frac1{1-\phi z}-\frac1{1-\hat\phi z}\right)&=\frac1{\sqrt5}\cdot\frac{(1-\hat\phi z)-(1-\phi z)}{(1-\phi z)(1-\hat\phi z)}\\&=\frac1{\sqrt5}\cdot\frac{\sqrt5 z}{(1-\phi z)(1-\hat\phi z)}\\&=\frac{z}{(1-\phi z)(1-\hat\phi z)}.\end{aligned}
$$

<a id="b7"></a>

c. 根据提示，应用式 (A.7) 得

<a id="b8"></a>

$$
\begin{aligned}\mathcal F(z)&=\frac1{\sqrt5}\left(\frac1{1-\phi z}-\frac1{1-\hat\phi z}\right)\\&=\frac1{\sqrt5}\left(\sum_{i=0}^\infty(\phi z)^i-\sum_{i=0}^\infty(\hat\phi z)^i\right)\\&=\frac1{\sqrt5}\sum_{i=0}^\infty(\phi^i-\hat\phi^i)z^i.\end{aligned}
$$

<a id="b9"></a>

d. 由题目中 𝓕(z) 的定义和第 (c) 问的结果可得

<a id="b10"></a>

$$
\sum_{i=0}^\infty  F_i z^i=\frac{1}{\sqrt{5}}\sum_{i=0}^\infty(\varphi^i-\hat{\varphi}^i)z^i.
$$

<a id="b11"></a>

由于这些求和式是形式幂级数，有

<a id="b12"></a>

$$
F_i=\frac1{\sqrt{5}}(\varphi^i-\hat{\varphi}^i)
$$

<a id="b13"></a>

对所有 i ≥ 0 都成立。等价地，有

<a id="b14"></a>

$$
F_i-\frac{1}{\sqrt{5}}\varphi^i=-\frac{1}{\sqrt{5}}\hat{\varphi}^i.
$$

<a id="b15"></a>

由于 φ̂ = −0.61803… &lt; 0，因子 φ̂<sup>i</sup> 在 i &gt; 0 为奇数时为正，在 i &gt; 0 为偶数时为负，但对所有 i &gt; 0 都有 $\left|\hat{\varphi}\right|^i<1$。因此，

> 校注　原页把奇次幂和偶次幂的符号写反了。由于 φ̂ &lt; 0，其奇次幂为负，偶次幂为正。下文只用到绝对值，舍入结论不变。

<a id="b16"></a>

$$
\left|F_i-\frac{\varphi^i}{\sqrt{5}}\right|=\left|-\frac{\hat{\varphi}^i}{\sqrt{5}}\right|<\frac{1}{\sqrt{5}}<\frac12
$$

<a id="b17"></a>

对所有 i &gt; 0 都成立。于是，将 $\varphi^i/\sqrt{5}$ 舍入到最接近的整数就得到 F<sub>i</sub>。

<a id="b18"></a>

e. 先证明对 i = 0, 1, 2 有 F<sub>i +2</sub> ≥ φ<sup>i</sup>：F<sub>2</sub> = 1 = φ<sup>0</sup>，F<sub>3</sub> = 2 &gt; φ = 1.61803…，且 $F_4=3>(3+\sqrt{5})/2=\varphi^2$，这是因为

<a id="b19"></a>

$$
\varphi^2=\frac{3+\sqrt5}{2},\qquad 2<\sqrt5<3.
$$

<a id="b20"></a>

现在证明对 i ≥ 3 有 F<sub>i +2</sub> &gt; φ<sup>i</sup>。根据第 (d) 问，由于 $F_i=\varphi^i/\sqrt{5}$ 要舍入到最接近的整数，有

<a id="b21"></a>

$$
\begin{aligned}F_{i+2}&\ge\frac{\phi^{i+2}}{\sqrt5}-\frac12\\&=\phi^i\left(\frac{\phi^2}{\sqrt5}-\frac{1}{2\phi^i}\right).\end{aligned}
$$

<a id="b22"></a>

注意到

<a id="b23"></a>

$$
\frac{\varphi^2}{\sqrt{5}}-\frac{1}{2\varphi^i}\ge\frac{\varphi^2}{\sqrt{5}}-\frac{1}{2\varphi^3}
$$

<a id="b24"></a>

对 i ≥ 3 成立。如果能证明

<a id="b25"></a>

$$
\frac{\varphi^2}{\sqrt{5}}-\frac{1}{2\varphi^3}>1,
$$

<a id="b26"></a>

那么对 i ≥ 3 就有

<a id="b27"></a>

$$
\begin{aligned}F_{i+2}&\ge\phi^i\left(\frac{\phi^2}{\sqrt5}-\frac{1}{2\phi^i}\right)\\&\ge\phi^i\left(\frac{\phi^2}{\sqrt5}-\frac{1}{2\phi^3}\right)\\&>\phi^i,\end{aligned}
$$

<a id="b28"></a>

这正是所要的结果。注意到 $\varphi^3=2+\sqrt{5}$，有

<a id="b29"></a><a id="b30"></a>

$$
\begin{aligned}\frac{\phi^2}{\sqrt5}-\frac1{2\phi^3}&=\frac{3+\sqrt5}{2\sqrt5}-\frac1{2(2+\sqrt5)}\\&=\frac12\left(\frac{3+\sqrt5}{\sqrt5}-\frac1{2+\sqrt5}\right)\\&=\frac12\left(1+\frac3{\sqrt5}-\frac1{2+\sqrt5}\right)\\&=\frac12\left(1+\frac{6+3\sqrt5}{5+2\sqrt5}-\frac{\sqrt5}{5+2\sqrt5}\right)\\&=\frac12\left(1+\frac{6+2\sqrt5}{5+2\sqrt5}\right)\\&>\frac12(1+1)\\&= 1,\allowbreak\end{aligned}
$$

<a id="b31"></a>

证明完毕。
