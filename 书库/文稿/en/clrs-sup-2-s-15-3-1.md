# Solution to Exercise 15.3-1

Source page 406 · [中文](../zh/clrs-sup-2-s-15-3-1.md) · [目录](../目录.md)

[Question](clrs-15-3.md#b60)

<a id="b0"></a>

We are given that x.freq ≤ y.freq are the two lowest frequencies in order, and that a.freq ≤ b.freq. Now,

<a id="b1"></a>

$$
b.\mathrm{freq} = x.\mathrm{freq}
$$

<a id="b2"></a>

$$
⇒ a.\mathrm{freq} \le  x.\mathrm{freq}
$$

<a id="b3"></a>

$$
\Rightarrow a.\mathit{freq}=x.\mathit{freq}
$$

(since x.freq is the lowest frequency),

<a id="b4"></a>

and since y.freq ≤ b.freq,

<a id="b5"></a>

$$
b.\mathrm{freq} = x.\mathrm{freq}
$$

<a id="b6"></a>

$$
⇒ y.\mathrm{freq} \le  x.\mathrm{freq}
$$

<a id="b7"></a>

$$
\Rightarrow y.\mathit{freq}=x.\mathit{freq}
$$

(since x.freq is the lowest frequency).

<a id="b8"></a>

Thus, if we assume that x.freq = b.freq, then we have that each of a.freq, b.freq, and y.freq equals x.freq, and so a.freq = b.freq = x.freq = y.freq.
