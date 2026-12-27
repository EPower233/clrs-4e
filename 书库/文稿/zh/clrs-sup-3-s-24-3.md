# 思考题 24-3 解答

原版第 367–369 页 · [English](../en/clrs-sup-3-s-24-3.md) · [目录](../目录.md)

<a id="b0"></a>

a. 用反证法。假设存在某个 C<sub>k</sub> ∈ R<sub>i</sub> 使得 C<sub>k</sub> ∉ T。由于 C<sub>k</sub> ∉ T，必有 C<sub>k</sub> ∈ S。另一方面，J<sub>i</sub> ∈ T。因此，边 (C<sub>k</sub>, J<sub>i</sub>) 穿过割 (S, T)。但由构造可知 c(C<sub>k</sub>, J<sub>i</sub>) = ∞，这与 (S, T) 是容量有限的割这一假设矛盾。

<a id="b1"></a>

b. 我们把要承接的项目和要聘请的专家组成的集合定义为一个项目计划。设 P 是一个项目计划。假设 P 有两个属性，属性 P.J 表示承接的项目的集合，P.E 表示聘请的专家的集合。

<a id="b2"></a>

如果一个项目计划聘请了承接的项目所需的全部专家，就称它是可行的。具体来说，设 P 是可行的项目计划。如果 J<sub>i</sub> ∈ P.J，那么对每个 C<sub>k</sub> ∈ R<sub>i</sub>，都有 C<sub>k</sub> ∈ P.E。注意，菲耶里教授决定聘请的专家有可能多于实际所需。

<a id="b3"></a>

我们把所承接项目的总收入减去聘请专家的总费用，定义为项目计划的收益。题目要求找出收益最大的可行项目计划。

<a id="b4"></a>

我们先证明下面的引理，确立流网络 G 中割的容量与可行项目计划的收益之间的关系。

<a id="b5"></a>

#### 引理（最小割最大收益）

<a id="b6"></a>

G 中存在容量为 c(S, T) 的有限容量割 (S, T)，当且仅当存在净收益为 $\left(\sum_{J_i\in J}p_i\right)-c(S,T)$ 的可行项目计划。

<a id="b7"></a>

证明　设 (S, T) 是 G 中容量为 c(S, T) 的有限容量割。我们构造所需的项目计划，以证明引理的一个方向。

<a id="b8"></a>

按如下方式构造项目计划 P。当且仅当 J<sub>i</sub> ∈ T 时，把 J<sub>i</sub> 加入 P.J。当且仅当 C<sub>k</sub> ∈ T 时，把 C<sub>k</sub> 加入 P.E。由 (a) 问可知，P 是可行的项目计划，因为对每个 J<sub>i</sub> ∈ P.J 和每个 C<sub>k</sub> ∈ R<sub>i</sub>，都有 C<sub>k</sub> ∈ P.E。

<a id="b9"></a>

由于割的容量有限，不可能有形如 (C<sub>k</sub>, J<sub>i</sub>) 的边穿过该割，其中 C<sub>k</sub> ∈ S 且 J<sub>i</sub> ∈ T。所有从 S 中的顶点指向 T 中的顶点的边，形式必定为 (s, C<sub>k</sub>) 或 (J<sub>i</sub>, t)。设 E<sub>C</sub> 是穿过该割且形如 (s, C<sub>k</sub>) 的边的集合，E<sub>J</sub> 是穿过该割且形如 (J<sub>i</sub>, t) 的边的集合，于是有

<a id="b10"></a>

$$
c(S,T)=\sum_{(s,C_{k})\in E_{C}}c(s,C_{k})+\sum_{(J_{i},t)\in E_{J}}c(J_{i},t).
$$

<a id="b11"></a>

考虑形如 (s, C<sub>k</sub>) 的边。我们有

<a id="b12"></a>

(s, C<sub>k</sub>) ∈ E<sub>C</sub> 当且仅当 C<sub>k</sub> ∈ T

<a id="b13"></a>

当且仅当 C<sub>k</sub> ∈ P.E.

<a id="b14"></a>

由构造可知 c(s, C<sub>k</sub>) = e<sub>k</sub>。分别在 E<sub>C</sub> 和 P.E 上求和，得到

<a id="b15"></a>

$$
\sum_{(s,C_{k})\in E_{C}}c(s,C_{k})=\sum_{C_{k}\in P.\mathit{E}}e_{k}.
$$

<a id="b16"></a>

同理，考虑形如 (J<sub>i</sub>, t) 的边。我们有

<a id="b17"></a>

(J<sub>i</sub>, t) ∈ E<sub>J</sub> 当且仅当 J<sub>i</sub> ∈ S

<a id="b18"></a>

当且仅当 J<sub>i</sub> ∉ T

<a id="b19"></a>

当且仅当 J<sub>i</sub> ∉ P.J.

<a id="b20"></a>

由构造可知 c(J<sub>i</sub>, t) = p<sub>i</sub>。分别在 E<sub>J</sub> 和 P.J 上求和，得到

<a id="b21"></a>

$$
\sum_{(J_{i},t)\in E_{J}}c(J_{i},t)=\sum_{J_{i}\notin P.\mathit{J}}p_{i}.
$$

<a id="b22"></a>

设 P 的净收益为 v。于是有

<a id="b23"></a>

$$
\begin{aligned}v&=\sum_{J_i\in P.J}p_i-\sum_{C_k\in P.E}e_k\\ &=\left(\sum_{J_i\in J}p_i-\sum_{J_i\notin P.J}p_i\right)-\sum_{C_k\in P.E}e_k\\ &=\sum_{J_i\in J}p_i-\left(\sum_{J_i\notin P.J}p_i+\sum_{C_k\in P.E}e_k\right)\\ &=\sum_{J_i\in J}p_i-\left(\sum_{(J_i,t)\in E_J}c(J_i,t)+\sum_{(s,C_k)\in E_C}c(s,C_k)\right)\\ &=\left(\sum_{J_i\in J}p_i\right)-c(S,T).\end{aligned}
$$

<a id="b24"></a>

现在从一个可行的项目计划构造所需的割，证明引理的另一个方向。

<a id="b25"></a>

按如下方式构造割 (S, T)。对每个 J<sub>i</sub> ∈ P.J，令 J<sub>i</sub> ∈ T。对每个 C<sub>k</sub> ∈ P.E，令 C<sub>k</sub> ∈ T。

<a id="b26"></a>

首先证明割 (S, T) 的容量有限。由于只有形如 (C<sub>k</sub>, J<sub>i</sub>) 的边才有无穷大的容量，我们只需证明不存在满足 C<sub>k</sub> ∈ S 且 J<sub>i</sub> ∈ T 的边 (C<sub>k</sub>, J<sub>i</sub>)。

<a id="b27"></a>

用反证法。假设存在边 (C<sub>k</sub>, J<sub>i</sub>)，使得 C<sub>k</sub> ∈ S 且 J<sub>i</sub> ∈ T。由构造可知，必有 J<sub>i</sub> ∈ P.J 且 C<sub>k</sub> ∉ P.E。但由于存在边 (C<sub>k</sub>, J<sub>i</sub>)，故 C<sub>k</sub> ∈ R<sub>i</sub>。又因 P 是可行的项目计划，可推出 C<sub>k</sub> 必定属于 P.E，矛盾。

<a id="b28"></a>

此后的分析与证明前一个方向时相同。特别地，先前分析中的最后一个等式仍成立，即净收益 v 等于

<a id="b29"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mo>∑</mo><mrow><msub><mi>J</mi><mi>i</mi></msub><mo>∈</mo><mi>J</mi></mrow></msub><msub><mi>p</mi><mi>i</mi></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">−</mo><mi>c</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>S</mi><mo>,</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>.</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo>■</mo></math>

<a id="b30"></a>

因此，求收益最大的项目计划的问题可以归约为求 G 的最小割的问题。设 (S, T) 是一个最小割。由引理可知，最大净收益为

<a id="b31"></a>

$$
\left(\sum_{J_i\in J}p_i\right)-c(S,T).
$$

<a id="b32"></a>

c. 按题述方法构造流网络 G。运行任意一种最大流算法（例如 Edmonds–Karp 算法），求得最小割 (S, T)。按如下方式构造项目计划 P。当且仅当 J<sub>i</sub> ∈ T 时，把 J<sub>i</sub> 加入 P.J。当且仅当 C<sub>k</sub> ∈ T 时，把 C<sub>k</sub> 加入 P.E。

<a id="b33"></a>

首先注意，G 的顶点数为 |V | = m + n + 2，G 的边数为 |E| = r + m + n。构造 G 和从最小割还原项目计划显然都是线性时间操作。因此，本算法的渐近运行时间与求最小割所用算法的渐近运行时间相同。如果使用 Edmonds–Karp 算法求最小割，运行时间为 O(VE<sup>2</sup>)。假设对 i = 1, …, m 都有 |R<sub>i</sub>| ≥ 1，则 r ≥ m，运行时间为 O((r + n)<sup>3</sup>)。
