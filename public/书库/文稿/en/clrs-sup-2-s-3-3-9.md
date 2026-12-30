# Solution to Exercise 3.3-9

Source page 60 · [中文](../zh/clrs-sup-2-s-3-3-9.md) · [目录](../目录.md)

[Question](clrs-3-3.md#b118)

<a id="b0"></a>

If k lg k = Θ(n), then the symmetry property on page 61 implies that n = Θ(k lg k). Taking the natural logarithm of both sides gives lg n = Θ(lg(k lg k)) = Θ(lg k + lg lg k) = Θ(lg k) (dropping the low-order term lg lg k). Thus, we have

<a id="b1"></a>

$$
\frac{n}{\lg n}=\frac{\Theta(k\lg k)}{\Theta(\lg k)}=\Theta\left(\frac{k\lg k}{\lg k}\right)=\Theta(k).
$$

<a id="b2"></a>

Applying the symmetry property again gives k = Θ(n/ lg n).
