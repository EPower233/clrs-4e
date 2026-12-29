# 练习 4.5-1 解答

原版第 91 页 · [English](../en/clrs-sup-2-s-4-5-1.md) · [目录](../目录.md)

[原题](clrs-4-5.md#b37)

<a id="b0"></a>

本题每一小题都有 a = 2 且 b = 4，因而 $n^{\log_{b}a}=n^{\log_{4}2}=$

<a id="b1"></a>

$$
n^{\frac{1}{2}}=\sqrt{n}.
$$

<a id="b2"></a>

a. $T(n)=\Theta(\sqrt{n})$。这里，取 ϵ = 1/2 就有 f(n) = O(n<sup>1/2−ϵ</sup>)。适用情况 1，得到

<a id="b3"></a>

$$
T(n)=\Theta\left(n^{\frac{1}{2}}\right)=\Theta(\sqrt{n}).
$$

<a id="b4"></a>

b. $T(n)=\Theta(\sqrt{n}\lg n)$。此时 $f(n)=\sqrt{n}=\Theta(n^{\log_b a})$。适用情况 2，其中 k = 0。

<a id="b5"></a>

c. $T(n)=\Theta(\sqrt{n}\lg^3 n)$。此时 $f(n)=\sqrt{n}\lg^2 n=\Theta(n^{\log_b a}\lg^2 n)$。适用情况 2，其中 k = 2。

<a id="b6"></a>

d. T(n) = Θ(n)。此时 f(n) = n<sup>1</sup>，因此取 ϵ = 1/2 就有 $f(n)=\Omega(n^{\log_{b}a+\epsilon})$。要应用情况 3，必须检查正则条件，即对某个常数 c &lt; 1 有 af(n/b) ≤ cf(n)。这里，af(n/b) = n/2，因此取 c = 1/2 就满足正则条件。所以情况 3 适用。

<a id="b7"></a>

e. T(n) = Θ(n<sup>2</sup>)。此时 f(n) = n<sup>2</sup>，因此取 ϵ = 3/2 就有 $f(n)=\Omega(n^{\log_{b}a+\epsilon})$。要应用情况 3，仍须检查正则条件，即对某个常数 c &lt; 1 有 af(n/b) ≤ cf(n)。这里，af(n/b) = n<sup>2</sup>/8，因此取 c = 1/8 就满足正则条件。所以情况 3 适用。
