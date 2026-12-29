# 练习 15.2-6 解答

原版第 225–226 页 · [English](../en/clrs-sup-3-s-15-2-6.md) · [目录](../目录.md)

[原题](clrs-15-2.md#b39)

<a id="b0"></a>

使用线性时间中位数算法算出各个比值 v<sub>i</sub>/w<sub>i</sub> 的中位数 m。接着，将物品划分为三个集合 G = {i: v<sub>i</sub>/w<sub>i</sub> &gt; m}、E = {i: v<sub>i</sub>/w<sub>i</sub> = m} 和 L = {i: v<sub>i</sub>/w<sub>i</sub> &lt; m}，这一步需要线性时间。计算 $W_{G}=\sum_{i\in G}w_{i}$ 和 $W_{E}=\sum_{i\in E}w_{i}$，它们分别是集合 G 和 E 中物品的总重量。

<a id="b1"></a>

- 若 W<sub>G</sub> &gt; W，则暂不选取集合 G 中的任何物品，对物品集合 G 和背包容量 W 递归求解。

<a id="b2"></a>

- 否则，若 W<sub>G</sub> + W<sub>E</sub> ≥ W，则取走集合 G 中的所有物品，并在剩余容量 W − W<sub>G</sub> 允许的范围内尽量多取集合 E 中的物品。

<a id="b3"></a>

- 否则，W<sub>G</sub> + W<sub>E</sub> &lt; W。在这种情况下，取走集合 G 和 E 中的全部物品，然后对物品集合 L 和背包容量 W − W<sub>G</sub> − W<sub>E</sub> 递归求解。

<a id="b4"></a>

为分析这个算法，注意除去可能发起的下一次递归调用所用的时间，每次递归调用本身只需线性时间。若有下一次递归调用，也只有一次，且问题规模至多为原来的一半。因此，运行时间由递归式 T(n) ≤ T(n/2) + Θ(n) 给出，其解为 T(n) = O(n)。
