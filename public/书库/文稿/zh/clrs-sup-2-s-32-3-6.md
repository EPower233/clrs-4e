# 练习 32.3-6 解答

原版第 713 页 · [English](../en/clrs-sup-2-s-32-3-6.md) · [目录](../目录.md)

[原题](clrs-32-3.md#b64)

<a id="b0"></a>

与[练习 32.1-4](clrs-32-1.md#b13) 的解答一样，将模式 P 分解为 $P_1\diamond P_2\allowbreak\diamond P_3\diamond\ldots\diamond P_k$。在文本中寻找 P<sub>1</sub> 的首次出现。如果找到，就从 P<sub>1</sub> 首次出现的结束位置之后开始寻找 P<sub>2</sub> 的首次出现。如果找到 P<sub>2</sub>，就从 P<sub>2</sub> 首次出现的结束位置之后开始寻找 P<sub>3</sub> 的首次出现，依此类推。

<a id="b1"></a>

用有限自动机实现上述方法时，先创建 k 个有限自动机 M<sub>1</sub>, M<sub>2</sub>, …, M<sub>k</sub>，其中 M<sub>j</sub> 对应子模式 P<sub>j</sub>。设 M<sub>j</sub> 的状态为 $q_{j,0},q_{j,1},\ldots,q_{j,l_{j}}$，其中 l<sub>j</sub> 是 P<sub>j</sub> 的长度。对 j = 1, 2, …, k − 1 和每个字符 a ∈ Σ，添加转移 $\delta(q_{j,l_{j}},a)=\delta(q_{j+1,0},a)$，使得在 M<sub>j</sub> 中匹配到 P<sub>j</sub> 后，自动机就转到 M<sub>j +1</sub> 中的一个状态，即 M<sub>j +1</sub> 读到下一个字符时会进入的状态。只有在最后一个自动机的最后一个状态 $q_{k,l_{k}}$，才算找到了整个模式。
