# 练习 16.4-4 解答

原版第 245–246 页 · [English](../en/clrs-sup-3-s-16-4-4.md) · [目录](../目录.md)

[原题](clrs-16-4.md#b81)

<a id="b0"></a>

将势函数改写为

<a id="b1"></a>

$$
\Phi(T)=\begin{cases}2\left(T.\mathit{num}-\frac{T.\mathit{size}}{2}\right)&\text{若 }\alpha\ge\frac{1}{2},\\2\left(\frac{T.\mathit{size}}{2}-T.\mathit{num}\right)&\text{若 }\alpha<\frac{1}{2}.\end{cases}
$$

<a id="b2"></a>

注意，当 α ≥ 1/2，即 T.num ≥ T.size/2 时，这个势函数与教材中的相同。因此，当 α<sub>i</sub> ≥ 1/2 时，`TABLE-DELETE` 的摊还代价仍为 −1。若 α<sub>i −1</sub> = 1/2，由于该操作删除了一个元素，故 α<sub>i</sub> &lt; 1/2。于是 Φ<sub>i −1</sub> = 0 且 Φ<sub>i</sub> = 2。又因为 c<sub>i</sub> = 1，得到 ĉ<sub>i</sub> = 1 + 2 − 0 = 3。

<a id="b3"></a>

现在假设 α<sub>i −1</sub> = 1/3，因而 `TABLE-DELETE` 使表收缩。则有 num<sub>i −1</sub> = size<sub>i −1</sub>/3、size<sub>i</sub> = (2/3)size<sub>i −1</sub> 且 num<sub>i</sub> = num<sub>i −1</sub> − 1。实际代价为 num<sub>i −1</sub>，因为删除了一个元素，收缩时要把余下的 num<sub>i −1</sub> − 1 个元素复制到新表中。就在调用 `TABLE-DELETE` 之前，势能为

<a id="b4"></a><a id="b5"></a><a id="b6"></a><a id="b7"></a><a id="b8"></a>

$$
\begin{aligned}\Phi_{i-1}&=2\left(\frac{\mathit{size}_{i-1}}2-\mathit{num}_{i-1}\right)\\&=2\left(\frac{\mathit{size}_{i-1}}2-\frac{\mathit{size}_{i-1}}3\right)\\&=2\left(\frac{\mathit{size}_{i-1}}6\right)\\&=\frac{\mathit{size}_{i-1}}3\\&=\mathit{num}_{i-1}.\end{aligned}
$$

<a id="b9"></a>

收缩前，表中的元素数比装满 1/3 所需的数量少一个。收缩后，比装满 1/2 所需的数量少一个。也就是说，num<sub>i</sub> = size<sub>i</sub>/2 − 1，因此收缩后的势能为 Φ<sub>i</sub> = 2。所以，当表收缩时，`TABLE-DELETE` 的摊还代价为 ĉ<sub>i</sub> = c<sub>i</sub> + Φ<sub>i</sub> − Φ<sub>i −1</sub> = num<sub>i −1</sub> + 2 − num<sub>i −1</sub> = 2。

<a id="b10"></a>

因此，在所有情况下，`TABLE-DELETE` 的摊还代价都至多为 3。
