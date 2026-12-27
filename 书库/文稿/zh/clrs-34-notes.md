# 本章注记

原版第 1420–1422 页 · [English](../en/clrs-34-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Garey 和 Johnson 的著作 [\[176\]](clrs-bibliography-151.md#b25) 是一本出色的 NP 完全性指南，详细探讨了相关理论，并列出了截至 1979 年已知的许多 NP 完全问题。[定理 34.13](clrs-34-5.md#b44) 的证明改编自该书，[第 34.5 节](clrs-34-5.md)开头列举的 NP 完全问题涉及的领域也取自该书目录。1981 年至 1992 年间，Johnson 在《Journal of Algorithms》上撰写了 23 篇系列专栏文章，报道 NP 完全性研究的新进展。Fortnow 的著作 [\[152\]](clrs-bibliography-151.md#b1) 介绍了 NP 完全性的历史及其社会影响。Hopcroft、Motwani 和 Ullman [\[225\]](clrs-bibliography-201.md#b24)，Lewis 和 Papadimitriou [\[299\]](clrs-bibliography-251.md#b48)，Papadimitriou [\[352\]](clrs-bibliography-351.md#b1) 以及 Sipser [\[413\]](clrs-bibliography-401.md#b12) 都在复杂性理论的框架下对 NP 完全性做了很好的论述。Aho、Hopcroft 和 Ullman [\[5\]](clrs-bibliography.md#b4)，Dasgupta、Papadimitriou 和 Vazirani [\[107\]](clrs-bibliography-101.md#b6)，Johnsonbaugh 和 Schaefer [\[239\]](clrs-bibliography-201.md#b38) 以及 Kleinberg 和 Tardos [\[257\]](clrs-bibliography-251.md#b6) 的著作也介绍了 NP 完全性和若干归约。Hromkovič 的著作 [\[229\]](clrs-bibliography-201.md#b28) 研究了求解困难问题的多种方法。

<a id="b1"></a>

Cobham [\[96\]](clrs-bibliography-51.md#b45) 于 1964 年提出了 P 类，Edmonds [\[130\]](clrs-bibliography-101.md#b29) 于 1965 年独立提出了这一概念。Edmonds 还提出了 NP 类，并猜想 P ≠ NP。Cook [\[100\]](clrs-bibliography-51.md#b49) 于 1971 年提出了 NP 完全性的概念，并首次证明了公式可满足性问题和 3-CNF 可满足性问题是 NP 完全的。Levin [\[297\]](clrs-bibliography-251.md#b46) 独立发现了这个概念，并证明了一个铺砌问题的 NP 完全性。Karp [\[248\]](clrs-bibliography-201.md#b47) 于 1972 年引入了归约方法，展示了 NP 完全问题的多样性。团问题、顶点覆盖问题和哈密顿环问题的 NP 完全性证明都最早见于 Karp 的论文。此后，众多研究者已经证明了数千个问题是 NP 完全的。

<a id="b2"></a>

复杂性理论方面的研究加深了我们对计算近似解的复杂性的认识。这些研究利用“概率可检验证明”给出了 NP 的新定义。这个新定义意味着，对于团问题、顶点覆盖问题、满足三角不等式的旅行商问题以及许多其他问题，计算好的近似解（见[第 35 章](clrs-35.md)）是 NP 难的，因此并不比计算最优解容易。关于这一领域的介绍，可参阅 Arora 的学位论文 [\[21\]](clrs-bibliography.md#b20)、Hochbaum [\[221\]](clrs-bibliography-201.md#b20) 书中由 Arora 和 Lund 撰写的一章、Arora 的综述文章 [\[22\]](clrs-bibliography.md#b21)、Mayr、Prömel 和 Steger 主编的书 [\[319\]](clrs-bibliography-301.md#b18)、Johnson 的综述文章 [\[237\]](clrs-bibliography-201.md#b36)，以及 Arora 和 Barak 的教材 [\[24\]](clrs-bibliography.md#b23) 中的相关章节。

<a id="b3"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1343) 对停机问题和其他不可解问题，已有证明表明，不存在能对每个输入最终都给出正确答案的算法。一个试图求解不可解问题的过程，可能总能给出答案，但有时答案不正确，也可能给出的答案全都正确，但对某些输入永远给不出答案。

<a id="b4"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1351) 关于图灵机模型的详尽论述，见 Hopcroft 和 Ullman \[[228](../../original/0.pdf#page=1585)\]、Lewis 和 Papadimitriou \[[299](../../original/0.pdf#page=1589)\] 或 Sipser \[[413](../../original/0.pdf#page=1595)\] 的著作。

<a id="b5"></a>

> [<sup>3</sup>](../../original/0.pdf#page=1352) <em>e</em> 的陪域不一定要由二进制串组成。只要有限字母表中至少有两个符号，其上的任意串集都可以。

<a id="b6"></a>

> [<sup>4</sup>](../../original/0.pdf#page=1352) 假设算法的输出与输入分开存放。由于产生输出的每一位都至少需要一个时间步，而算法总共需要 <em>O</em>(<em>T</em> (<em>n</em>)) 个时间步，因此输出的规模为 <em>O</em>(<em>T</em> (<em>n</em>))。

<a id="b7"></a>

> [<sup>5</sup>](../../original/0.pdf#page=1353) 记号 {0, 1}<sup>\*</sup> 表示由集合 {0, 1} 中的符号构成的所有串的集合。

<a id="b8"></a>

> [<sup>6</sup>](../../original/0.pdf#page=1354) 严格地说，我们还要求函数 <em>f</em><sub>12</sub> 和 <em>f</em><sub>21</sub> “把非实例映射到非实例”。编码 <em>e</em> 的非实例是指这样的串 <em>x</em> ∈ {0, 1}<sup>\*</sup>，不存在实例 <em>i</em> 使得 <em>e</em>(<em>i</em>) = <em>x</em>。我们要求对编码 <em>e</em><sub>1</sub> 的每个非实例 <em>x</em>，都有 <em>f</em><sub>12</sub>(<em>x</em>) = <em>y</em>，其中 <em>y</em> 是 <em>e</em><sub>2</sub> 的某个非实例。还要求对 <em>e</em><sub>2</sub> 的每个非实例 <em>x</em>′，都有 <em>f</em><sub>21</sub>(<em>x</em>′) = <em>y</em>′，其中 <em>y</em>′ 是 <em>e</em><sub>1</sub> 的某个非实例。

<a id="b9"></a>

> [<sup>7</sup>](../../original/0.pdf#page=1358) 更多关于复杂性类的内容，见 Hartmanis 和 Stearns 的开创性论文 \[[210](../../original/0.pdf#page=1584)\]。

<a id="b10"></a>

> [<sup>8</sup>](../../original/0.pdf#page=1360) Hamilton \[[206](../../original/0.pdf#page=1584)，第 624 页\] 在 1856 年 10 月 17 日写给友人 John T. Graves 的信中说：“我发现有些年轻人在尝试 Icosion 提供的一种新数学游戏时，玩得十分开心。一人先在任意 5 个相连的点上各插一枚针……另一人则设法依次再插上 15 枚针，绕成一圈，遍及其余各点，最后一枚针要紧挨对手最先插下的那枚针。按照这封信中的理论，这总是可以做到的。”

<a id="b11"></a>

> [<sup>9</sup>](../../original/0.pdf#page=1363) “NP”是“非确定性多项式时间”的缩写。最初对 NP 类的研究是在非确定性的背景下进行的，本书采用了稍简单些但与之等价的验证概念。Hopcroft 和 Ullman \[[228](../../original/0.pdf#page=1585)\] 从非确定性计算模型的角度对 NP 完全性做了很好的介绍。

<a id="b12"></a>

> [<sup>10</sup>](../../original/0.pdf#page=1374) 另一方面，若电路 <em>C</em> 的规模为 Θ(2<sup><em>k</em></sup>)，那么运行时间为 <em>O</em>(2<sup><em>k</em></sup>) 的算法，其运行时间就是电路规模的多项式。即使 P ≠ NP，这种情况也不与该问题的 NP 完全性矛盾。某个特殊情形存在多项式时间算法，并不意味着存在一个适用于所有情形的多项式时间算法。

<a id="b13"></a>

> [<sup>11</sup>](../../original/0.pdf#page=1402) 严格地说，环定义为顶点序列而非边序列（见[第 B.4 节](clrs-b-4.md)）。为表述清楚起见，这里稍微放宽记号的用法，用边来定义哈密顿环。

<a id="b14"></a>

> [<sup>12</sup>](../../original/0.pdf#page=1409) 事实上，任何基数 <em>b</em> ≥ 7 都可以。本小节开头的实例就是把[图 34.19](clrs-34-5.md#b103) 中的集合 <em>S</em> 和目标值 <em>t</em> 按七进制解读，并将 <em>S</em> 按顺序列出后得到的。
