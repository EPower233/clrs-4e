# Chapter notes

原版第 1161–1163 页 · [中文](../zh/clrs-30-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Van Loan’s book [\[442\]](clrs-bibliography-401.md#b41) provides an outstanding treatment of the fast Fourier transform. Press, Teukolsky, Vetterling, and Flannery \[365, 366\] offer a good description of the fast Fourier transform and its applications. For an excellent introduction to signal processing, a popular FFT application area, see the texts by Oppenheim and Schafer [\[347\]](clrs-bibliography-301.md#b46) and Oppenheim and Willsky [\[348\]](clrs-bibliography-301.md#b47). The Oppenheim and Schafer book also shows how to handle cases in which <em>n</em> is not an exact power of 2.

<a id="b1"></a>

Fourier analysis is not limited to 1-dimensional data. It is widely used in image processing to analyze data in two or more dimensions. The books by Gonzalez and Woods [\[194\]](clrs-bibliography-151.md#b43) and Pratt [\[363\]](clrs-bibliography-351.md#b12) discuss multidimensional Fourier transforms and their use in image processing, and books by Tolimieri, An, and Lu [\[439\]](clrs-bibliography-401.md#b38) and Van Loan [\[442\]](clrs-bibliography-401.md#b41) discuss the mathematics of multidimensional fast Fourier transforms.

<a id="b2"></a>

Cooley and Tukey [\[101\]](clrs-bibliography-101.md#b0) are widely credited with devising the FFT in the 1960s. The FFT had in fact been discovered many times previously, but its importance was not fully realized before the advent of modern digital computers. Although Press, Teukolsky, Vetterling, and Flannery attribute the origins of the method to Runge and König in 1924, an article by Heideman, Johnson, and Burrus [\[211\]](clrs-bibliography-201.md#b10) traces the history of the FFT as far back as C. F. Gauss in 1805.

<a id="b3"></a>

Frigo and Johnson [\[161\]](clrs-bibliography-151.md#b10) developed a fast and flexible implementation of the FFT, called FFTW (“fastest Fourier transform in the West”). FFTW is designed for situations requiring multiple DFT computations on the same problem size. Before actually computing the DFTs, FFTW executes a “planner,” which, by a series of trial runs, determines how best to decompose the FFT computation for the given problem size on the host machine. FFTW adapts to use the hardware cache efficiently, and once subproblems are small enough, FFTW solves them with optimized, straight-line code. Moreover, FFTW has the advantage of taking Θ(<em>n</em> lg <em>n</em>) time for any problem size <em>n</em>, even when <em>n</em> is a large prime.

<a id="b4"></a>

Although the standard Fourier transform assumes that the input represents points that are uniformly spaced in the time domain, other techniques can approximate the FFT on “nonequispaced” data. The article by Ware [\[449\]](clrs-bibliography-401.md#b48) provides an overview.

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1137) Interpolation is a notoriously tricky problem from the point of view of numerical stability. Although the approaches described here are mathematically correct, small differences in the inputs or round-off errors during computation can cause large differences in the result.

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1143) Many other authors define <em>ω</em><sub><em>n</em></sub> differently: <em>ω</em><sub><em>n</em></sub> = <em>e</em><sup>−2<em>πi</em>/<em>n</em></sup>. This alternative definition tends to be used for signal-processing applications. The underlying mathematics is substantially the same with either definition of <em>ω</em><sub><em>n</em></sub>.

<a id="b7"></a>

> [<sup>3</sup>](../../original/0.pdf#page=1145) The length <em>n</em> is actually what [Section 30.1](clrs-30-1.md) referred to as 2<em>n</em>, since the degree-bound of the given polynomials doubles prior to evaluation. In the context of polynomial multiplication, therefore, we are actually working with complex (2<em>n</em>)th roots of unity.

<a id="b8"></a>

> [<sup>4</sup>](../../original/0.pdf#page=1147) The downside of iteratively updating <em>ω</em> is that round-off errors can accumulate, especially for larger input sizes. Several techniques to limit the magnitude of FFT round-off errors have been proposed, but are beyond the scope of this book. If several FFTs are going to be run on inputs of the same size, then it might be worthwhile to directly precompute a table of all <em>n</em>/2 values of ω<sub>n</sub><sup>k</sup>.
