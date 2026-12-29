# Solution to Exercise 4.5-1

Source page 45 · [中文](../zh/clrs-sup-3-s-4-5-1.md) · [目录](../目录.md)

[Question](clrs-4-5.md#b37)

<a id="b0"></a>

In all parts of this problem, we have a = 2 and b = 4, and thus $n^{\log_{b}a}=n^{\log_{4}2}=$

<a id="b1"></a>

$$
n^{\frac{1}{2}}=\sqrt{n}.
$$

<a id="b2"></a>

<strong><em>a.</em></strong> $T(n)=\Theta(\sqrt{n})$. Here, f(n) = O(n<sup>1/2−ϵ</sup>) for ϵ = 1/2. Case 1 applies, and

<a id="b3"></a>

$$
T(n)=\Theta\left(n^{\frac{1}{2}}\right)=\Theta(\sqrt{n}).
$$

<a id="b4"></a>

<strong><em>b.</em></strong> $T(n)=\Theta(\sqrt{n}\lg n)$. Now $f(n)=\sqrt{n}=\Theta(n^{\log_b a})$. Case 2 applies, with k = 0.

<a id="b5"></a>

<strong><em>c.</em></strong> $T(n)=\Theta(\sqrt{n}\lg^3 n)$. Now $f(n)=\sqrt{n}\lg^2 n=\Theta(n^{\log_b a}\lg^2 n)$. Case 2 applies, with k = 2.

<a id="b6"></a>

<strong><em>d.</em></strong> T(n) = Θ(n). This time, f(n) = n<sup>1</sup>, and so $f(n)=\Omega(n^{\log_{b}a+\epsilon})$ for ϵ = 1/2. In order for case 3 to apply, we have to check the regularity condition: af(n/b) ≤ cf(n) for some constant c &lt; 1. Here, af(n/b) = n/2, and so the regularity condition holds for c = 1/2. Therefore, case 3 applies.

<a id="b7"></a>

<strong><em>e.</em></strong> T(n) = Θ(n<sup>2</sup>). Now, f(n) = n<sup>2</sup>, and so $f(n)=\Omega(n^{\log_{b}a+\epsilon})$ for ϵ = 3/2. In order for case 3 to apply, we again have to check the regularity condition: af(n/b) ≤ cf(n) for some constant c &lt; 1. Here, af(n/b) = n<sup>2</sup>/8, and so the regularity condition holds for c = 1/8. Therefore, case 3 applies.
