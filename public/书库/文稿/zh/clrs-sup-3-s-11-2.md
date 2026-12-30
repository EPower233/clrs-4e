# 思考题 11-2 解答

原版第 147–148 页 · [English](../en/clrs-sup-3-s-11-2.md) · [目录](../目录.md)

[原题](clrs-11-problems.md#b7)

<a id="b0"></a>

a. 将 n 个元素存储在数组中。预处理时，用原址排序算法对数组中的元素排序。插入排序和堆排序都可用于预处理。之后，`SEARCH` 只需做二分查找，最坏情况下需要 O(lg n) 时间。

<a id="b1"></a>

b. 回顾独立均匀置换散列中一次不成功查找的平均时间，它不超过 1/(1 − α)，其中 α = n/m 是散列表的装载因子。要求

<a id="b2"></a>

$$
\frac1{1-\frac{n}{m}}\le c\lg n
$$

<a id="b3"></a>

对某个正常数 c 成立，这等价于

<a id="b4"></a>

$$
m\ge\frac{cn\lg n}{c\lg n-1}.
$$

<a id="b5"></a>

下面给出 m − n 的下界

<a id="b6"></a>

$$
\begin{aligned}m-n&\ge\frac{cn\lg n}{c\lg n-1}-n\\&=\frac{n}{c\lg n-1}\\&=\Omega\left(\frac{n}{\lg n}\right).\end{aligned}
$$
