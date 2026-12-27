# 本章注记

原版第 1161–1163 页 · [English](../en/clrs-30-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Van Loan 的著作 [\[442\]](clrs-bibliography-401.md#b41) 对快速傅里叶变换作了出色的论述。Press、Teukolsky、Vetterling 和 Flannery \[365, 366\] 很好地介绍了快速傅里叶变换及其应用。信号处理是 FFT 的一个常见应用领域，Oppenheim 和 Schafer [\[347\]](clrs-bibliography-301.md#b46) 以及 Oppenheim 和 Willsky [\[348\]](clrs-bibliography-301.md#b47) 的教材是该领域优秀的入门读物。Oppenheim 和 Schafer 的书还说明了如何处理 <em>n</em> 并非 2 的整数次幂的情形。

<a id="b1"></a>

傅里叶分析并不限于 1 维数据。在图像处理中，人们广泛使用它来分析二维或更高维的数据。Gonzalez 和 Woods [\[194\]](clrs-bibliography-151.md#b43) 以及 Pratt [\[363\]](clrs-bibliography-351.md#b12) 的著作讨论了多维傅里叶变换及其在图像处理中的应用，Tolimieri、An 和 Lu [\[439\]](clrs-bibliography-401.md#b38) 以及 Van Loan [\[442\]](clrs-bibliography-401.md#b41) 的著作则讨论了多维快速傅里叶变换的数学原理。

<a id="b2"></a>

人们普遍认为 FFT 是 Cooley 和 Tukey [\[101\]](clrs-bibliography-101.md#b0) 在 20 世纪 60 年代发明的。事实上，在那之前 FFT 已经被发现过许多次，只是在现代数字计算机出现之前，人们尚未充分认识到它的重要性。虽然 Press、Teukolsky、Vetterling 和 Flannery 将这一方法的起源归于 Runge 和 König 在 1924 年的工作，但 Heideman、Johnson 和 Burrus 的一篇文章 [\[211\]](clrs-bibliography-201.md#b10) 将 FFT 的历史一直追溯到 C. F. Gauss 在 1805 年的工作。

<a id="b3"></a>

Frigo 和 Johnson [\[161\]](clrs-bibliography-151.md#b10) 开发了一种快速而灵活的 FFT 实现，称为 FFTW（“西方最快的傅里叶变换”）。FFTW 专为需要针对同一问题规模多次计算 DFT 的情形而设计。在实际计算 DFT 之前，FFTW 运行一个“规划器”，通过一系列试运行，确定在宿主机上针对给定问题规模如何分解 FFT 计算最为合适。FFTW 会自适应地高效利用硬件高速缓存，一旦子问题足够小，就用经过优化的直线式代码求解。此外，FFTW 还有一个优点，对于任意问题规模 <em>n</em>，哪怕 <em>n</em> 是一个大素数，所需时间也都是 Θ(<em>n</em> lg <em>n</em>)。

<a id="b4"></a>

虽然标准傅里叶变换假设输入表示时域中等间距的点，但也有其他技术可以对“非等间距”的数据近似计算 FFT。Ware 的文章 [\[449\]](clrs-bibliography-401.md#b48) 对此作了概述。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1137) 从数值稳定性的角度看，插值是出了名的棘手问题。虽然这里介绍的方法在数学上正确，但输入的微小差异或计算中的舍入误差都可能导致结果出现很大差异。

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1143) 许多其他作者对 <em>ω</em><sub><em>n</em></sub> 采用不同的定义，即 <em>ω</em><sub><em>n</em></sub> = <em>e</em><sup>−2<em>πi</em>/<em>n</em></sup>。信号处理应用中往往使用这种定义。无论采用 <em>ω</em><sub><em>n</em></sub> 的哪种定义，背后的数学原理基本相同。

<a id="b7"></a>

> [<sup>3</sup>](../../original/0.pdf#page=1145) 这里的长度 <em>n</em> 实际上是[第 30.1 节](clrs-30-1.md)中所说的 2<em>n</em>，因为给定多项式的次数界在求值之前要加倍。因此，在多项式乘法的情形下，实际使用的是 (2<em>n</em>) 次复单位根。

<a id="b8"></a>

> [<sup>4</sup>](../../original/0.pdf#page=1147) 迭代更新 <em>ω</em> 的缺点是舍入误差可能累积，尤其是在输入规模较大时。人们已经提出了几种限制 FFT 舍入误差大小的技术，但这些技术超出了本书的范围。如果要对相同规模的输入执行多次 FFT，直接预先算出 ω<sub>n</sub><sup>k</sup> 的全部 <em>n</em>/2 个值并制成表格或许是值得的。
