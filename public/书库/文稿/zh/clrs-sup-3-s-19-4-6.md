# 练习 19.4-6 解答

原版第 271–272 页 · [English](../en/clrs-sup-3-s-19-4-6.md) · [目录](../目录.md)

[原题](clrs-19-4.md#b124)

<a id="b0"></a>

做如下修改：

<a id="b1"></a>

- 将势函数的定义（19.7）改为

<a id="b2"></a>

$$
\phi_q(x)=\left\{\begin{array}{l} c\,\alpha(n)\cdot x.\mathit{rank}\qquad\qquad\text{若 }x\text{ 是根或 }x.\mathit{rank}=0,\\ c((\alpha(n)-\mathrm{level}(x))\cdot x.\mathit{rank}-\mathrm{iter}(x))\\ \qquad\qquad\qquad\qquad\qquad\qquad\text{若 }x\text{ 不是根且 }x.\mathit{rank}\ge1. \end{array}\right.
$$

<a id="b3"></a>

- 将[引理 19.8](clrs-19-4.md#b71) 中的不等式改为 0 ≤ φ<sub>q</sub>(x) ≤ c α(n) ⋅ x.rank。在该引理的证明中，若 x 是根或 x.rank = 0，则 φ<sub>q</sub>(x) = c α(n) ⋅ x.rank。在另一种情况下，将每个单列等式的右边乘以 c。

<a id="b4"></a>

- 将[推论 19.9](clrs-19-4.md#b78) 中的不等式改为 φ<sub>q</sub>(x) &lt; c α(n) ⋅ x.rank。

<a id="b5"></a>

- 在[引理 19.10](clrs-19-4.md#b82) 的证明中，将出现两次的不等式 φ<sub>q</sub>(x) ≤ φ<sub>q −1</sub>(x) − 1 均改为 φ<sub>q</sub>(x) ≤ φ<sub>q −1</sub>(x) − c。

<a id="b6"></a>

- 在[引理 19.12](clrs-19-4.md#b91) 的证明中，除表达式 O(α(n)) 外，将所有出现的 α(n) 改为 cα(n)。

<a id="b7"></a>

- 对[引理 19.13](clrs-19-4.md#b101) 的证明做如下修改。

<a id="b8"></a>

- 在第一、第三和第四段中，将所有提及势能至少减少 1 的地方改为势能至少减少 c。

<a id="b9"></a>

- 在第二段中，若 x 为根，将它的势能改为 c α(n) ⋅ x.rank。

<a id="b10"></a>

- 将倒数第二段的最后一句改为

<a id="b11"></a>

由[引理 19.10](clrs-19-4.md#b82)，φ<sub>q</sub>(x) ≤ φ<sub>q −1</sub>(x) − c，因此 x 的势能至少减少 c。

<a id="b12"></a>

- 将最后一段改为

<a id="b13"></a>

`FIND-SET` 操作的摊还代价等于实际代价加上势能的变化量。实际代价为 O(s)，并且我们已经证明总势能至少减少 max {0, c(s − (α(n) + 2))}。

<a id="b14"></a>

因此，摊还代价至多为 O(s) − c(s − (α(n) + 2)) = O(s) − cs + O(α(n)) = O(α(n))，因为可以把常数 c 取得足够大，使它超过 O(s) 中隐藏的常数。
