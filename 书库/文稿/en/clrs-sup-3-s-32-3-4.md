# Solution to Exercise 32.3-4

Source page 401 · [中文](../zh/clrs-sup-3-s-32-3-4.md) · [目录](../目录.md)

[Question](clrs-32-3.md#b62)

<a id="b0"></a>

Since σ(x) = max {k: P\[: k\] ⊐ x}, let’s denote by z the longest prefix of P that is a suffix of x. Then x = wz for some string w, possibly empty. Since x is a suffix of y, write y as tx = twz for some string t, also possibly empty. Then, z is a suffix of y, so that σ(y) is at least the length of z, which equals σ(x). Hence, we have that σ(y) ≥ σ(x).
