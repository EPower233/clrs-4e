# Solution to Problem 3-7

Source page 33 · [中文](../zh/clrs-sup-3-s-3-7.md) · [目录](../目录.md)

[Question](clrs-3-problems.md#b49)

<a id="b0"></a>

<strong><em>a.</em></strong> f<sub>0</sub>(n) = n. Since f(n) just subtracts 1, the answer is how many times you subtract 1 from n before reaching 0, which is just n.

<a id="b1"></a>

<strong><em>b.</em></strong> f<sub>1</sub>(lg n) = lg<sup>∗</sup> n. This answer comes directly from the definition of the iterated logarithm function.

<a id="b2"></a>

<strong><em>c.</em></strong> f<sub>1</sub>(n/2) = ⌈lg n⌉. This result is easily shown by induction for n a power of 2. The ceiling function handles values of n between powers of 2.

<a id="b3"></a>

<strong><em>d.</em></strong> f<sub>2</sub>(n/2) = ⌈lg n⌉ − 1. Take the answer for part (c), but halve one fewer time.

<a id="b4"></a>

<strong><em>e.</em></strong> $f_2(\sqrt{n})=\lceil\lg\lg n\rceil$. Define m = lg n, so that n = 2<sup>m</sup>. The problem then becomes determining f<sub>1</sub>((2<sup>m</sup>)<sup>1/2</sup>) = f<sub>1</sub>(2<sup>m/2</sup>). (It’s f<sub>1</sub>(2<sup>m/2</sup>) instead of f<sub>2</sub>(2<sup>m/2</sup>) because n = 2 implies m = 1.) By part (c), the answer is ⌈lg m⌉ = ⌈lg lg n⌉.

<a id="b5"></a>

<strong><em>f.</em></strong> $f_1(\sqrt{n})$ is undefined. No matter how many times you take the square root of n &gt; 1, you will never reach 1.

<a id="b6"></a>

<strong><em>g.</em></strong> ⌈log<sub>3</sub> log<sub>3</sub> n⌉ ≤ f<sub>2</sub>(n<sup>1/3</sup>) ≤ ⌈log<sub>3</sub> log<sub>3</sub> n⌉ + 1. Similar to the solution to part (e), let n = 3<sup>m</sup> and m = log<sub>3</sub> n, so that the problem becomes finding $f_{\log_{3}2}(3^{m/3})$. As in part (c), the number of times you divide by 3 before reaching 1 is ⌈log<sub>3</sub> m⌉ = ⌈log<sub>3</sub> log<sub>3</sub> n⌉. Since log<sub>3</sub> 2 &lt; 1, however, you might need to iterate one more time to reach log<sub>3</sub> 2.
