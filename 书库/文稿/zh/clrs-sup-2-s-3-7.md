# 思考题 3-7 解答

原版第 64 页 · [English](../en/clrs-sup-2-s-3-7.md) · [目录](../目录.md)

[原题](clrs-3-problems.md#b49)

<a id="b0"></a>

a. f<sub>0</sub>(n) = n。由于 f(n) 只是减去 1，答案就是从 n 开始反复减 1，直到达到 0 所需的次数，即 n。

<a id="b1"></a>

b. f<sub>1</sub>(lg n) = lg<sup>∗</sup> n。这个答案可以直接从迭代对数函数的定义得出。

<a id="b2"></a>

c. f<sub>1</sub>(n/2) = ⌈lg n⌉。当 n 是 2 的幂时，用归纳法很容易证明这一结果。向上取整函数则处理 n 介于 2 的相邻两个幂之间的情形。

<a id="b3"></a>

d. f<sub>2</sub>(n/2) = ⌈lg n⌉ − 1。在第 (c) 问的答案基础上，少做一次减半操作即可。

<a id="b4"></a>

e. $f_2(\sqrt{n})=\lceil\lg\lg n\rceil$。定义 m = lg n，则 n = 2<sup>m</sup>。问题就转化为求 f<sub>1</sub>((2<sup>m</sup>)<sup>1/2</sup>) = f<sub>1</sub>(2<sup>m/2</sup>)。（这里求的是 f<sub>1</sub>(2<sup>m/2</sup>) 而非 f<sub>2</sub>(2<sup>m/2</sup>)，因为 n = 2 意味着 m = 1。）根据第 (c) 问，答案是 ⌈lg m⌉ = ⌈lg lg n⌉。

<a id="b5"></a>

f. $f_1(\sqrt{n})$ 无定义。对于 n &gt; 1，无论反复开多少次平方根，都不会达到 1。

<a id="b6"></a>

g. ⌈log<sub>3</sub> log<sub>3</sub> n⌉ ≤ f<sub>2</sub>(n<sup>1/3</sup>) ≤ ⌈log<sub>3</sub> log<sub>3</sub> n⌉ + 1。与第 (e) 问的解法类似，令 n = 3<sup>m</sup>，m = log<sub>3</sub> n，这样问题就转化为求 $f_{\log_{3}2}(3^{m/3})$。与第 (c) 问一样，反复除以 3 直至降到 1 所需的次数为 ⌈log<sub>3</sub> m⌉ = ⌈log<sub>3</sub> log<sub>3</sub> n⌉。但由于 log<sub>3</sub> 2 &lt; 1，可能还要多迭代一次才能降到 log<sub>3</sub> 2。
