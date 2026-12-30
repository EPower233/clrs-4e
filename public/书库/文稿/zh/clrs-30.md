# 30 多项式与快速傅里叶变换

原版第 1132–1134 页 · [English](../en/clrs-30.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-30-1.md#b0) · [手册](clrs-sup-2-l-30-1.md#b0)

参校 · 中文第 3 版 · 第30章 多项式与快速傅里叶变换 · 第 541 页

<a id="b0"></a>

用直接方法将两个 <em>n</em> 次多项式相加需要 Θ(<em>n</em>) 时间，而用直接方法将它们相乘则需要 Θ(<em>n</em><sup>2</sup>) 时间。本章将说明如何利用快速傅里叶变换（简称 FFT）将多项式乘法的时间降至 Θ(<em>n</em> lg <em>n</em>)。

<a id="b1"></a>

傅里叶变换最常见的用途是信号处理，FFT 自然也是如此。信号在时域中给出，是一个将时间映射到振幅的函数。傅里叶分析将信号表示为不同频率、具有相位偏移的正弦波的加权和。各频率对应的权重和相位在频域中刻画了这个信号。FFT 在日常生活中的应用很多，例如对数字视频和音频信息（包括 MP3 文件）进行编码所用的压缩技术。许多优秀著作深入探讨了内容丰富的信号处理领域，本章注记列出了其中几本。

<a id="b2"></a>

### 多项式

<a id="b3"></a>

在代数域 <em>F</em> 上，关于变量 <em>x</em> 的多项式用形式和来表示函数 <em>A</em>(<em>x</em>)

<a id="b4"></a>

$$
A(x)=\sum_{j=0}^{n-1}a_j x^j.
$$

<a id="b5"></a>

数值 <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>，…，<em>a</em><sub><em>n</em>−1</sub> 是多项式的系数。系数和 <em>x</em> 都取自域 <em>F</em>，通常为复数集 ℂ。若多项式 <em>A</em>(<em>x</em>) 的最高次非零系数为 <em>a</em><sub><em>k</em></sub>，则该多项式的次数为 <em>k</em>，此时记作 degree(<em>A</em>) = <em>k</em>。严格大于多项式次数的任何整数都是该多项式的一个次数界。因此，次数界为 <em>n</em> 的多项式的次数可以是 0 到 <em>n</em> − 1 之间的任意整数，包括两个端点。

<a id="b6"></a>

多种运算都可以推广到多项式。对于多项式加法，如果 <em>A</em>(<em>x</em>) 和 <em>B</em>(<em>x</em>) 都是次数界为 <em>n</em> 的多项式，那么它们的和是一个次数界同样为 <em>n</em> 的多项式 <em>C</em>(<em>x</em>)，且对基础域中的所有 <em>x</em> 都有 <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>)+<em>B</em>(<em>x</em>)。也就是说，若

<a id="b7"></a>

$$
A(x)=\sum_{j=0}^{n-1}a_j x^j\quad\text{和}\quad B(x)=\sum_{j=0}^{n-1}b_j x^j,
$$

<a id="b8"></a>

则

<a id="b9"></a>

$$
C(x)=\sum_{j=0}^{n-1}c_j x^j,
$$

<a id="b10"></a>

其中对 <em>j</em> = 0, 1，…，<em>n</em> − 1，有 <em>c</em><sub><em>j</em></sub> = <em>a</em><sub><em>j</em></sub> + <em>b</em><sub><em>j</em></sub>。例如，给定多项式 <em>A</em>(<em>x</em>) = 6<em>x</em><sup>3</sup> + 7<em>x</em><sup>2</sup> − 10<em>x</em> + 9 和 <em>B</em>(<em>x</em>) = −2<em>x</em><sup>3</sup> + 4<em>x</em> − 5，它们的和为 <em>C</em>(<em>x</em>) = 4<em>x</em><sup>3</sup> + 7<em>x</em><sup>2</sup> − 6<em>x</em> + 4。

<a id="b11"></a>

对于多项式乘法，如果 <em>A</em>(<em>x</em>) 和 <em>B</em>(<em>x</em>) 都是次数界为 <em>n</em> 的多项式，那么它们的乘积 <em>C</em>(<em>x</em>) 是一个次数界为 2<em>n</em> − 1 的多项式，且对基础域中的所有 <em>x</em> 都有 <em>C</em>(<em>x</em>) = <em>A</em>(<em>x</em>)<em>B</em>(<em>x</em>)。你以前大概做过多项式乘法，即将 <em>A</em>(<em>x</em>) 中的每一项分别与 <em>B</em>(<em>x</em>) 中的每一项相乘，再合并同次幂的项。例如，可以按如下方式将 <em>A</em>(<em>x</em>) = 6<em>x</em><sup>3</sup> + 7<em>x</em><sup>2</sup> − 10<em>x</em> + 9 和 <em>B</em>(<em>x</em>) = −2<em>x</em><sup>3</sup> + 4<em>x</em> − 5 相乘

<a id="b12"></a>

$$
\begin{array}{rrrrrrrl}&&&6x^3&+7x^2&-10x&+9\\&&&-2x^3&&+4x&-5\\\hline&&&-30x^3&-35x^2&+50x&-45&\text{(将 }A(x)\text{ 乘以 }{-5})\\&&24x^4&+28x^3&-40x^2&+36x&&\text{(将 }A(x)\text{ 乘以 }4x)\\-12x^6&-14x^5&+20x^4&-18x^3&&&&\text{(将 }A(x)\text{ 乘以 }{-2x^3})\\\hline-12x^6&-14x^5&+44x^4&-20x^3&-75x^2&+86x&-45\end{array}
$$

<a id="b13"></a>

乘积 <em>C</em>(<em>x</em>) 的另一种表达方式是

<a id="b14"></a>

$$
C(x)=\sum_{j=0}^{2n-2}c_j x^j,\tag{30.1}
$$

<a id="b15"></a>

其中

<a id="b16"></a>

$$
c_j=\sum_{k=0}^j a_k b_{j-k},\tag{30.2}
$$

<a id="b17"></a>

（根据次数的定义，对所有 <em>k</em> &gt; degree(<em>A</em>) 都有 <em>a</em><sub><em>k</em></sub> = 0，对所有 <em>k</em> &gt; degree(<em>B</em>) 都有 <em>b</em><sub><em>k</em></sub> = 0。）若多项式 <em>A</em> 的次数界为 <em>n</em><sub>a</sub>，多项式 <em>B</em> 的次数界为 <em>n</em><sub><em>b</em></sub>，则 <em>C</em> 必定是次数界为 <em>n</em><sub>a</sub> + <em>n</em><sub><em>b</em></sub> − 1 的多项式，因为 degree(<em>C</em>) = degree(<em>A</em>) + degree(<em>B</em>)。由于次数界为 <em>k</em> 的多项式也是次数界为 <em>k</em> + 1 的多项式，我们通常采用稍简单的说法，即乘积多项式 <em>C</em> 的次数界为 <em>n</em><sub>a</sub> + <em>n</em><sub><em>b</em></sub>。

<a id="b18"></a>

### 本章提纲

<a id="b19"></a>

[第 30.1 节](clrs-30-1.md)介绍多项式的两种表示法，即系数表示和点值表示。用直接方法（式 (30.1) 和式 (30.2)）将两个 <em>n</em> 次多项式相乘，若采用系数表示，需要 Θ(<em>n</em><sup>2</sup>) 时间，若采用点值表示，则只需 Θ(<em>n</em>) 时间。通过在两种表示之间转换，可以将多项式乘法的时间降至仅 Θ(<em>n</em> lg <em>n</em>)。要理解这种方法为什么可行，首先必须了解[第 30.2 节](clrs-30-2.md)介绍的复单位根。随后，[第 30.2 节](clrs-30-2.md)将使用 FFT 及其逆变换来完成这些转换。由于 FFT 在信号处理中使用得非常频繁，人们常把它实现为硬件电路，[第 30.3 节](clrs-30-3.md)将展示这类电路的结构。

<a id="b20"></a>

本章要用到复数，在本章中符号 <em>i</em> 专指 √(−1)。
