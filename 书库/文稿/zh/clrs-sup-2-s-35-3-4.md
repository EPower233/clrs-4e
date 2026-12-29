# 练习 35.3-4 解答

原版第 736–737 页 · [English](../en/clrs-sup-2-s-35-3-4.md) · [目录](../目录.md)

[原题](clrs-35-3.md#b35)

<a id="b0"></a>

每将一个集合 S 加入 𝓒，就记作产生 1 个单位的代价，并将这一代价分摊给 S 中新覆盖的元素。对于元素 x，用 c<sub>x</sub> 表示它分摊到的代价。由于每个元素最终都会被覆盖，当 `GREEDY-SET-COVER` 终止时，对所有元素 x 都有 c<sub>x</sub> &gt; 0。由于 `GREEDY-SET-COVER` 每次迭代都向 𝓒 中加入一个集合，有 $|\mathcal{C} |=\sum_{x\in X}c_{x}$。又由于 X 中的每个元素都属于最优集合覆盖 𝓒<sup>∗</sup> 中的至少一个集合，有 $\sum_{S\in\mathcal{C}^{\ast}}\sum_{x\in S}c_{x}\ge\sum_{x\in X}c_{x}$。

<a id="b1"></a><a id="b2"></a>

现在考虑任意集合 S ∈ 𝓕。由于每个元素 x ∈ S 的代价至多为 1 个单位，有 $\sum_{x\in S}c_{x}\le |S|$。由于 S 是 𝓕 中的任意集合，有 $|S|\le\max\{|S|:S\in\mathcal F\}$。

<a id="b3"></a>

因此，有

<a id="b4"></a>

$$
\begin{aligned}|\mathscr C|&=\sum_{x\in X}c_x\\&\le\sum_{S\in\mathscr C^*}\sum_{x\in S}c_x\end{aligned}
$$

<a id="b5"></a>

$$
\begin{aligned}&\le\sum_{S\in\mathscr C^*}|S|\\&\le\sum_{S\in\mathscr C^*}\max\{|S|:S\in\mathscr F\}\\&=|\mathscr C^*|\max\{|S|:S\in\mathscr F\}.\end{aligned}
$$
