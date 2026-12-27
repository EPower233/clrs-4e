# 练习 10.1-1 解答

原版第 130 页 · [English](../en/clrs-sup-3-s-10-1-1.md) · [目录](../目录.md)

<a id="b0"></a>

可以按如下方式构造 (lg m + lg n) 位下标的二进制表示。

<a id="b1"></a>

⟨i<sub>lgm−1</sub>, j<sub>lg n−1</sub>, i<sub>lgm−2</sub>, …, i<sub>0</sub>, j<sub>lg n−2</sub>, …, j<sub>0</sub>⟩.

<a id="b2"></a>

按块排列时，最高两位分别对应块所在的行和列。这两位分别取自行号 i 和列号 j 的最高位。每个块内部的相对次序与整个矩阵中的相同，因此其余各位由 i 的低 lg m − 1 位后接 j 的低 lg n − 1 位组成。
