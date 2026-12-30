# 思考题 8-1 解答

原版第 104–106 页 · [English](../en/clrs-sup-3-s-8-1.md) · [目录](../目录.md)

[原题](clrs-8-problems.md#b0)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

a. 比较算法 A 要能正确排序，任意两个不同的输入排列就不能到达决策树中的同一个叶结点。因此，T<sub>A</sub> 中至少有 n! 个可达的叶结点，每个可能的输入排列对应一个。由于 A 是确定性算法，每次给定同一个排列作为输入时，它都必须到达同一个叶结点，所以至多有 n! 个可达的叶结点（每个排列对应一个）。因此，恰有 n! 个可达的叶结点，每个输入排列对应一个。

<a id="b2"></a>

到达这 n! 个叶结点中每一个的概率都是 1/n!，因为 n! 种可能的排列中，每一种作为输入的概率都是 1/n!。其余叶结点的概率均为 0，因为任何输入都不会到达它们。

<a id="b3"></a>

只通往概率为 0 的叶结点的路径不会影响排序的运行时间。因此，在本题余下的部分中，不失一般性，可以假设树中没有这种路径。也就是说，可以假设 T<sub>A</sub> 仅由标有 1/n! 的 n! 个叶结点及其祖先组成。

<a id="b4"></a>

b. 如果 k &gt; 1，则 T 的根不是叶结点。T 的所有叶结点必定分属于 LT 和 RT。由于 LT 或 RT 中深度为 h 的每个叶结点在 T 中的深度均为 h + 1，因此 D(T) 必定是 D(LT)、D(RT) 和叶结点总数 k 三者之和。为了证明最后这一断言，令 d<sub>T</sub>(x) = 树 T 中结点 x 的深度，则

<a id="b5"></a>

$$
\begin{aligned}D(T)&=\sum_{x\in\mathrm{leaves}(T)}d_T(x)\\ &=\sum_{x\in\mathrm{leaves}(LT)}d_T(x)+\sum_{x\in\mathrm{leaves}(RT)}d_T(x)\\ &=\sum_{x\in\mathrm{leaves}(LT)}(d_{LT}(x)+1)+\sum_{x\in\mathrm{leaves}(RT)}(d_{RT}(x)+1)\\ &=\sum_{x\in\mathrm{leaves}(LT)}d_{LT}(x)+\sum_{x\in\mathrm{leaves}(RT)}d_{RT}(x)+\sum_{x\in\mathrm{leaves}(T)}1\\ &=D(LT)+D(RT)+k.\end{aligned}
$$

<a id="b6"></a>

c. 为了证明 d(k) = min {d(i) + d(k − i) + k: 1 ≤ i ≤ k − 1}，我们将分别证明 d(k) ≤ min {d(i) + d(k − i) + k: 1 ≤ i ≤ k − 1} 和

<a id="b7"></a>

$$
d(k) \ge  \min  \{ d(i) + d(k - i) + k: 1 \le  i \le  k - 1\} .
$$

<a id="b8"></a>

- 要证明 d(k) ≤ min {d(i) + d(k − i) + k: 1 ≤ i ≤ k − 1}，先证明对于 i = 1, 2, …, k −1 都有 d(k) ≤ d(i)+d(k −i)+k。由[练习 B.5-4](clrs-b-5.md#b49) 可知，对于从 1 到 k − 1 的每个 i，都存在有 i 个叶结点的严格二叉树。因此，可以构造有 i 个叶结点的决策树 LT 和有 k − i 个叶结点的决策树 RT，使得 D(LT) = d(i) 且 D(RT) = d(k − i)。构造 T，使 LT 和 RT 分别为 T 的根的左、右子树。于是

<a id="b9"></a>

$$
d(k)
$$

<a id="b10"></a>

$$
\le D(T)
$$

（根据 d 为 D(T) 的最小值这一定义）

<a id="b11"></a>

$$
=D(LT)+D(RT)+k
$$

（由 (b)）

<a id="b12"></a>

$$
=d(i)+d(k-i)+k
$$

（由 LT 和 RT 的选取方式）。

<a id="b13"></a>

- 要证明 d(k) ≥ min {d(i) + d(k − i) + k: 1 ≤ i ≤ k − 1}，先证明对于 {1, 2, …, k − 1} 中的某个 i，有 d(k) ≥ d(i) + d(k − i) + k。取有 k 个叶结点且满足 D(T) = d(k) 的树 T，令 LT 和 RT 分别为 T 的左、右子树，令 i 为 LT 的叶结点数。则 RT 的叶结点数为 k − i，且

<a id="b14"></a>

$$
d(k)
$$

<a id="b15"></a>

$$
=D(T)
$$

（由 T 的选取方式）

<a id="b16"></a>

$$
=D(LT)+D(RT)+k
$$

（由 (b)）

<a id="b17"></a>

$$
\ge d(i)+d(k-i)+k
$$

（根据 d 为 D(T) 的最小值这一定义）。

<a id="b18"></a>

i 和 k − i 都不能为 0（因而 1 ≤ i ≤ k − 1），因为若其中一个为 0，则 LT 或 RT 将包含 T 的全部 k 个叶结点。这样 T 的根就只有一个孩子，从而 T 不是一棵严格二叉树，因而也不是一棵决策树。

<a id="b19"></a>

d. 令 f<sub>k</sub>(i) = i lg i + (k − i) lg(k − i)。要找出使 f<sub>k</sub> 取得最小值的 i，只需求出使 f<sub>k</sub> 对 i 的导数为 0 的 i。

<a id="b20"></a>

$$
\begin{aligned}f'_k(i)&=\frac{d}{di}\left(\frac{i\ln i+(k-i)\ln(k-i)}{\ln 2}\right)\\&=\frac{\ln i+1-\ln(k-i)-1}{\ln 2}\\&=\frac{\ln i-\ln(k-i)}{\ln 2}\end{aligned}
$$

<a id="b21"></a>

在 i = k/2 处等于 0。为验证这一点确实取得极小值而非极大值，检查 f<sub>k</sub> 在 i = k/2 处的二阶导数是否为正。

<a id="b22"></a>

$$
\begin{aligned}f_k''(i)&=\frac d{di}\left(\frac{\ln i-\ln(k-i)}{\ln 2}\right)\\ &=\frac1{\ln 2}\left(\frac1i+\frac1{k-i}\right).\\[4pt] f_k''\left(\frac{k}{2}\right)&=\frac1{\ln 2}\left(\frac2k+\frac2k\right)\\ &=\frac1{\ln 2}\cdot\frac4k\end{aligned}
$$

<a id="b23"></a>

$$
>0
$$

（因为 k &gt; 1）.

<a id="b24"></a>

现在用代入法证明 d(k) = Ω(kb lg k)。归纳基础成立，因为对任意常数 c 都有 d(1) ≥ 0 = c ⋅ 1 ⋅ lg 1。对于归纳步骤，假设当 1 ≤ i ≤ k − 1 时有 d(i) ≥ ci lg i，其中 c 是待定常数。

<a id="b25"></a>

$$
\begin{aligned}d(k)&=\min\{d(i)+d(k-i)+k:1\le i\le k-1\}\\ &\ge\min\{c(i\lg i+(k-i)\lg(k-i))+k:1\le i\le k-1\}\\ &=c\left(\frac k2\lg\frac k2+\left(k-\frac k2\right)\lg\left(k-\frac k2\right)\right)+k\\ &=ck\lg\left(\frac k2\right)+k\\ &=c(k\lg k-k)+k\end{aligned}
$$

<a id="b26"></a>

$$
\begin{aligned}&=ck\lg k+(k-ck)\\&\ge ck\lg k\quad\text{若 }c\le1,\end{aligned}
$$

<a id="b27"></a>

因而 d(k) = Ω(k lg k)。

<a id="b28"></a>

e. 利用 (d) 的结果以及 T<sub>A</sub>（按 (a) 的解答修改后）有 n! 个叶结点这一事实，可以得出

<a id="b29"></a>

$$
D(T_{A}) \ge  d(n!) = \Omega (n! \lg (n!)).
$$

<a id="b30"></a>

D(T<sub>A</sub>) 是对所有输入排列进行排序时在决策树中所经过的路径长度之和，而路径长度与运行时间成正比。由于 n! 个排列出现的概率相同，均为 1/n!，因此对 n 个随机元素（一个输入排列）排序的期望时间等于对所有排列排序的总时间除以 n!。

<a id="b31"></a>

$$
\frac{\Omega(n!\lg(n!))}{n!}=\Omega(\lg(n!))=\Omega(n\lg n).
$$

<a id="b32"></a>

f. 我们将说明如何修改一棵随机化决策树（算法），得到一棵确定性决策树（算法），使其在平均比较次数方面至少与原来的随机化决策树一样好。

<a id="b33"></a>

对于每个随机化结点，选取子树最小的那个孩子（即从该孩子到叶结点的路径上平均比较次数最少的子树）。删除该随机化结点的所有其他孩子，再将该结点本身移除，使选中的孩子接替它的位置。

<a id="b34"></a>

与修改后的树对应的确定性算法仍然正确，因为原随机化算法无论从每个随机化结点选择哪条路径都能正确运行。

<a id="b35"></a>

修改后算法的平均比较次数不超过原随机化树的平均比较次数，因为每次舍弃的都是平均比较次数较多的子树。具体来说，每次移除一个随机化结点后，整体平均值都小于或等于原值，理由如下。

<a id="b36"></a>

- 到达修改后子树的输入排列集合与原来相同，但处理这些输入的平均时间不超过原来的平均时间，并且

<a id="b37"></a>

- 树的其余部分没有改动。

<a id="b38"></a>

因此，随机化算法平均所需的时间至少与相应的确定性算法一样多。（我们已证明，确定性比较排序在平均情况下的运行时间为 Ω(n lg n)，所以随机化比较排序的期望运行时间也是 Ω(n lg n)。）
