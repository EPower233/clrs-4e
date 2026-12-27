# 本章注记

原版第 1231–1233 页 · [English](../en/clrs-31-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Knuth [\[260\]](clrs-bibliography-251.md#b9) 对求最大公因数的算法和其他基本数论算法都有很好的讨论。Dixon [\[121\]](clrs-bibliography-101.md#b20) 概述了因数分解和素性测试。Bach [\[33\]](clrs-bibliography.md#b32)、Riesel [\[378\]](clrs-bibliography-351.md#b27) 以及 Bach 和 Shallit [\[34\]](clrs-bibliography.md#b33) 都概述了计算数论的基础知识，Shoup [\[411\]](clrs-bibliography-401.md#b10) 则提供了一篇较新的综述。Pomerance [\[362\]](clrs-bibliography-351.md#b11) 主编的会议论文集收录了几篇出色的综述文章。

<a id="b1"></a>

Knuth [\[260\]](clrs-bibliography-251.md#b9) 讨论了欧几里得算法的起源。该算法出现在希腊数学家欧几里得约于公元前 300 年写成的《几何原本》第 7 卷的命题 1 和命题 2 中。欧几里得的描述可能源于欧多克索斯约在公元前 375 年提出的一种算法。欧几里得算法或许有资格被誉为最古老的非平凡算法，唯一能与之争此殊荣的是古埃及人掌握的一种乘法算法。Shallit [\[407\]](clrs-bibliography-401.md#b6) 记述了欧几里得算法的分析史。

<a id="b2"></a>

Knuth 将中国剩余定理（[定理 31.27](clrs-31-5.md#b2)）的一个特例归功于中国数学家孙子。孙子的生活年代很不确定，大约在公元前 200 年到公元 200 年之间。希腊数学家尼科马库斯在公元 100 年左右也给出了同一个特例。秦九韶于 1247 年将其推广。最终，L. Euler 于 1734 年给出了中国剩余定理最一般的表述和证明。

<a id="b3"></a>

这里介绍的随机化素性测试算法由 Miller [\[327\]](clrs-bibliography-301.md#b26) 和 Rabin [\[373\]](clrs-bibliography-351.md#b22) 提出，在不计常数因子的情况下，它是已知最快的随机化素性测试算法。[定理 31.40](clrs-31-8.md#b83) 的证明由 Bach [\[32\]](clrs-bibliography.md#b31) 提出的一种证明稍加修改而来。Monier \[332, 333\] 对 MILLER-RABIN 给出了一个更强结论的证明。多年来，素性测试一直是这样一类问题的经典例子，人们似乎必须借助随机化才能得到高效的（多项式时间的）算法。然而，2002 年 Agrawal、Kayal 和 Saxena [\[4\]](clrs-bibliography.md#b3) 提出的确定性多项式时间素性测试算法令所有人大吃一惊。在此之前，已知最快的确定性素性测试算法由 Cohen 和 Lenstra [\[97\]](clrs-bibliography-51.md#b46) 提出，对于输入 <em>n</em>，运行时间为 (lg <em>n</em>)<sup><em>O</em>(lglglg <em>n</em>)</sup>，只略高于多项式时间。尽管如此，在实际应用中，随机化素性测试算法仍然更高效，通常也是首选。

<a id="b4"></a>

Beauchemin、Brassard、Crépeau、Goutier 和 Pomerance [\[40\]](clrs-bibliography.md#b39) 对寻找大“随机”素数的问题做了精彩的讨论。

<a id="b5"></a>

公钥密码体制的概念由 Diffie 和 Hellman [\[115\]](clrs-bibliography-101.md#b14) 提出。RSA 密码体制由 Rivest、Shamir 和 Adleman [\[380\]](clrs-bibliography-351.md#b29) 于 1977 年提出。此后，密码学领域蓬勃发展。人们对 RSA 密码体制的认识日益深入，现代实现对这里介绍的基本技术做了重大改进。此外，人们还开发出许多证明密码体制安全性的新技术。例如，Goldwasser 和 Micali [\[190\]](clrs-bibliography-151.md#b39) 表明，随机化可以成为设计安全公钥加密方案的有效工具。在签名方案方面，Goldwasser、Micali 和 Rivest [\[191\]](clrs-bibliography-151.md#b40) 提出了一种数字签名方案，可以证明，对于任何能够想到的伪造方式，伪造这种签名都与因数分解一样困难。Katz 和 Lindell [\[253\]](clrs-bibliography-251.md#b2) 对现代密码学作了概述。

<a id="b6"></a>

The best algorithms for factoring large numbers have a running time that grows roughly exponentially with the cube root of the length of the number <em>n</em> to be factored. The general number-field sieve factoring algorithm (as developed by Buhler, Lenstra, and Pomerance [\[77\]](clrs-bibliography-51.md#b26) as an extension of the ideas in the number-field sieve factoring algorithm by Pollard [\[360\]](clrs-bibliography-351.md#b9) and Lenstra et al. [\[295\]](clrs-bibliography-251.md#b44) and refined by Coppersmith [\[102\]](clrs-bibliography-101.md#b1) and others) is perhaps the most efficient such algorithm in general for large inputs. Although it is difficult to give a rigorous analysis of this algorithm, under reasonable assumptions we can derive a running-time estimate of <em>L</em>(1/3, <em>n</em>)<sup>1.902+<em>o</em>(1)</sup>, where L(α, n) = e<sup>(ln n)<sup>α</sup>(ln ln n)<sup>1−α</sup></sup>.

<a id="b7"></a>

The elliptic-curve method due to Lenstra [\[296\]](clrs-bibliography-251.md#b45) may be more effective for some inputs than the number-field sieve method, since it can find a small prime factor <em>p</em> quite quickly. With this method, the time to find <em>p</em> is estimated to be L(1/2, p)<sup>√2+o(1)</sup>.
