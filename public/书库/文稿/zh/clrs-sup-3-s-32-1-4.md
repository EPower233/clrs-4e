# 练习 32.1-4 解答

原版第 398 页 · [English](../en/clrs-sup-3-s-32-1-4.md) · [目录](../目录.md)

[原题](clrs-32-1.md#b13)

<a id="b0"></a>

将模式 P 分解为 $P_1\diamond P_2\allowbreak\diamond P_3\diamond\ldots\diamond P_k$。在文本中寻找 P<sub>1</sub> 的首次出现。如果找到，就从 P<sub>1</sub> 首次出现的结束位置之后开始寻找 P<sub>2</sub> 的首次出现。如果找到 P<sub>2</sub>，就从 P<sub>2</sub> 首次出现的结束位置之后开始寻找 P<sub>3</sub> 的首次出现，依此类推。

<a id="b1"></a>

用 l<sub>j</sub> 表示子模式 P<sub>j</sub> 的长度，于是 l<sub>1</sub> + l<sub>2</sub> + ⋯ + l<sub>k</sub> = m。运行时间为

<a id="b2"></a>

$$
O\left(\sum_{j=1}^k(n-m+1)l_j\right)=O((n-m+1)m),
$$

<a id="b3"></a>

与没有间隙字符时相同。
