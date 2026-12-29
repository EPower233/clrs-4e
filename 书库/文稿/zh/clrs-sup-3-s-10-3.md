# 思考题 10-3 解答

原版第 137–139 页 · [English](../en/clrs-sup-3-s-10-3.md) · [目录](../目录.md)

[原题](clrs-10-problems.md#b8)

<a id="b0"></a>

a. 根据题意，`COMPACT-LIST-SEARCH` 显然正确。为了说明两个算法返回相同的结果，下面证明 `COMPACT-LIST-SEARCH`′ 是正确的。

<a id="b1"></a>

`COMPACT-LIST-SEARCH`′ 从链表的头部开始。在第 2–7 行，过程尝试向前跳到一个随机选取的位置，共尝试 t 次。若跳转有帮助，即 key\[j\] 大于 key\[i\] 且不大于 k，过程就跳到位置 j。若跳转没有帮助，循环就继续下一次迭代。因此，向前跳转绝不会出错。过程剩下的部分，即从第 8 行直到结尾，是查找有序链表的普通算法。

<a id="b2"></a>

由于两个算法都能正确查找，因此必定返回相同的结果。

<a id="b3"></a>

假设 `COMPACT-LIST-SEARCH` 第 2–8 行的 <strong>while</strong> 循环迭代了 r 次。需要证明 `COMPACT-LIST-SEARCH`′ 中 <strong>for</strong> 循环和 <strong>while</strong> 循环的迭代总次数至少为 r。

<a id="b4"></a>

先考虑 `COMPACT-LIST-SEARCH`′ 中的参数 t 大于或等于 r 的情况。

<a id="b5"></a>

若 `COMPACT-LIST-SEARCH` 恰好选中了一个使 key\[j\] = k 成立的 j，则这一定发生在第 r 次迭代中。由于两个算法使用相同的随机数序列，`COMPACT-LIST-SEARCH`′ 第 2–7 行的 <strong>for</strong> 循环必定迭代 r 次后才返回一个值。

<a id="b6"></a>

若 `COMPACT-LIST-SEARCH` 中的 <strong>while</strong> 循环迭代 r 次后终止而未返回任何值，则由于 r ≤ t，`COMPACT-LIST-SEARCH`′ 第 2–7 行的 <strong>for</strong> 循环仍然至少运行 r 次。

<a id="b7"></a>

现在考虑 t &lt; r 的情况。

<a id="b8"></a>

若 `COMPACT-LIST-SEARCH` 在第 r 次迭代中选中了使 key\[j\] = k 成立的 j，则 `COMPACT-LIST-SEARCH`′ 第 2–7 行的 <strong>for</strong> 循环会运行 t 次而不返回任何值，因为它没有生成 `COMPACT-LIST-SEARCH` 所得到的 j 的那个随机值。设 î 是 `COMPACT-LIST-SEARCH` 的 <strong>while</strong> 循环第 t 次迭代时 i 的值。`COMPACT-LIST-SEARCH`′ 的 <strong>for</strong> 循环结束时，其中的 i 位于链表中的位置 î 或者更靠近表头的位置。

<a id="b9"></a>

在这种情况下，`COMPACT-LIST-SEARCH`′ 接着执行第 8 行，在线性扫描链表的过程中查找满足 key\[i\] ≥ k 的 i，直到找到为止。`COMPACT-LIST-SEARCH` 的 <strong>while</strong> 循环中第 8 行沿链表逐个位置前进。第 t 次迭代之后，`COMPACT-LIST-SEARCH` 还剩 r − t 次迭代。因此，到其 <strong>while</strong> 循环的第 r 次迭代时，`COMPACT-LIST-SEARCH` 在链表中至少已前进到位置 î + r − t。

<a id="b10"></a><a id="b11"></a>

因此，`COMPACT-LIST-SEARCH`′ 至少要检查链表中接下来的 r − t 个位置，所以第 8–9 行的 <strong>while</strong> 循环至少迭代 r − t 次。于是，<strong>for</strong> 循环和 <strong>while</strong> 循环的迭代总次数至少为 $t + (r - t) = r$。

<a id="b12"></a>

若 `COMPACT-LIST-SEARCH` 中的 <strong>while</strong> 循环迭代 r 次后终止而未返回任何值，则循环终止的原因一定是 i = `NIL` 或 key\[i\] &lt; k 不成立。

<a id="b13"></a>

由于两个算法使用相同的随机数序列，`COMPACT-LIST-SEARCH`′ 中的 <strong>for</strong> 循环迭代 t 次后，尚未找到使 key\[i\] = k 成立的值。与前面一样，`COMPACT-LIST-SEARCH`′ 第 8–9 行的 <strong>while</strong> 循环至少迭代 r − t 次，直到 i = `NIL` 或 key\[i\] ≥ k，因此总共至少迭代 r 次。

<a id="b14"></a>

b. 第 2–7 行的 <strong>for</strong> 循环迭代 t 次，每次迭代的代价为 O(1)。第 8–9 行的 <strong>while</strong> 循环运行 X<sub>t</sub> 次，每次迭代的代价也为 O(1)，因此其期望运行时间为 O( E \[X<sub>t</sub>\])。其余代码行的运行时间均为 O(1)。所以期望运行时间为 O(t + E \[X<sub>t</sub>\])。

<a id="b15"></a>

c. 由式 (C.28)，

<a id="b16"></a>

$$
\mathrm{E}[X_{t}]=\sum^{\infty}_{r=1}\Pr\{X_{t}\ge r\}.
$$

<a id="b17"></a>

由于所选位置都在链表的 n 个位置之内，距离大于 n 的概率为 0，所以

<a id="b18"></a>

$$
\mathrm{E}[X_{t}]=\sum^{\infty}_{r=1}\Pr\{X_{t}\ge r\}=\sum^{n}_{r=1}\Pr\{X_{t}\ge r\}.
$$

<a id="b19"></a>

现在需要求 Pr {X<sub>t</sub> ≥ r}。

<a id="b20"></a>

设 Y<sub>i</sub> 表示第 i 次随机选中的位置与键 k 的位置相距至少 r 个位置这一事件。随机选中的位置与键 k 的位置相距 0 到 r − 1 个位置的概率为 r/n。因此，Y<sub>i</sub> 的概率为 1 − r/n。

<a id="b21"></a>

要使 X<sub>t</sub> 距键 k 的位置至少为 r，随机选中的全部 t 个位置与键 k 的位置的距离都必须至少为 r。因此，Pr {X<sub>t</sub> ≥ r} = Pr {Y<sub>1</sub> ∩ ⋯ ∩ Y<sub>t</sub>}。由于各事件 Y<sub>i</sub> 相互独立，$\Pr\{Y_{1}\cap\cdots\cap Y_{t}\}=\prod^{t}_{i=1}\Pr\{Y_{i}\}$，即 (1 − r/n)<sup>t</sup>。

<a id="b22"></a>

因此，

<a id="b23"></a>

$$
\mathrm{E}[X_{t}]=\sum^{n}_{r=1}\Pr\{X_{t}\ge r\}=\sum^{n}_{r=1}\left(1-\frac{r}{n}\right)^{t}.
$$

<a id="b24"></a>

d. 由不等式 (A.18)，

<a id="b25"></a>

$$
\sum_{r=0}^{n-1}r^t\le\int_0^n r^t\,dr=\frac{n^{t+1}}{t+1}.
$$

<a id="b26"></a>

e. 有

<a id="b27"></a>

$$
\begin{aligned}\mathrm{E}[X_t]&\le\sum_{r=1}^n\left(1-\frac{r}{n}\right)^t\quad\text{（由第 (c) 问）}\\&=\sum_{r=1}^n\frac{(n-r)^t}{n^t}\end{aligned}
$$

<a id="b28"></a>

$$
\begin{aligned}&=\frac{1}{n^t}\sum_{s=0}^{n-1}s^t&&\text{（由式 (A.13)）}\\&\le\frac{1}{n^t}\left(\frac{n^{t+1}}{t+1}\right)&&\text{（由第 (d) 问）}\\&=\frac{n}{t+1}.\end{aligned}
$$

<a id="b29"></a>

f. 由 (b) 可知，`COMPACT-LIST-SEARCH`′ 的期望运行时间为 O(t + E \[X<sub>t</sub>\])。因此有

<a id="b30"></a>

$$
t+\mathrm E[X_t]\le t+\frac{n}{t+1}=O\left(t+\frac{n}{t}\right).
$$

<a id="b31"></a>

g. 对于 t 的任意取值，`COMPACT-LIST-SEARCH` 的期望运行时间都不超过 `COMPACT-LIST-SEARCH`′ 的期望运行时间。选取 $t=\sqrt{n}$，则 `COMPACT-LIST-SEARCH`′ 的期望运行时间为

<a id="b32"></a>

$$
O\left(\sqrt{n}+\frac{n}{\sqrt{n}}\right)=O(\sqrt{n}).
$$

<a id="b33"></a>

h. 假设存在相等的键。若 `COMPACT-LIST-SEARCH` 的第 3 行碰巧选中下标 j，使得 key\[i\] = key\[j\] 且 j 在链表中的位置比 i 靠后，则过程不会在第 5 行更新 i，效率就会降低。将第 4 行的判断条件 key\[i\] &lt; key\[j\] 改为 key\[i\] ≤ key\[j\] 可以解决这一问题。但是这样一来，若第 3 行选中下标 j，使得 key\[i\] = key\[j\] 且 j 在链表中的位置比 i 靠前，过程就会沿链表倒退。因此，必须假设所有键都互不相同。
