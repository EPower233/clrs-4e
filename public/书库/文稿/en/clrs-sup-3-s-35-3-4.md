# Solution to Exercise 35.3-4

Source pages 408–409 · [中文](../zh/clrs-sup-3-s-35-3-4.md) · [目录](../目录.md)

[Question](clrs-35-3.md#b35)

<a id="b0"></a>

Consider each set S added into 𝓒 as incurring 1 unit of cost, and distribute this cost over the elements in S that are newly covered. For an element x, denote its portion of the cost by c<sub>x</sub>. Since every element is eventually covered, we have c<sub>x</sub> &gt; 0 for all elements x when `GREEDY-SET-COVER` terminates. Since each iteration of `GREEDY-SET-COVER` adds one set into 𝓒, we have $|\mathcal{C} |=\sum_{x\in X}c_{x}$. And since every element in X makes it into at least one set in the optimal set cover 𝓒<sup>∗</sup>, we have $\sum_{S\in\mathcal{C}^{\ast}}\sum_{x\in S}c_{x}\ge\sum_{x\in X}c_{x}$.

<a id="b1"></a><a id="b2"></a>

Now consider any set S ∈ 𝓕. Since each element x ∈ S has at most 1 unit of cost, we have $\sum_{x\in S}c_{x}\le |S|$. Since S is any set in 𝓕, we have that $|S|\le\max\{|S|:S\in\mathcal F\}$.

<a id="b3"></a>

Thus, we have

<a id="b4"></a>

$$
\begin{aligned}|\mathscr C|&=\sum_{x\in X}c_x\\&\le\sum_{S\in\mathscr C^*}\sum_{x\in S}c_x\end{aligned}
$$

<a id="b5"></a>

$$
\begin{aligned}&\le\sum_{S\in\mathscr C^*}|S|\\&\le\sum_{S\in\mathscr C^*}\max\{|S|:S\in\mathscr F\}\\&=|\mathscr C^*|\max\{|S|:S\in\mathscr F\}.\end{aligned}
$$
