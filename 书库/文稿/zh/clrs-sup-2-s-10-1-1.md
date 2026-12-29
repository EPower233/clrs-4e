# 练习 10.1-1 解答

原版第 230 页 · [English](../en/clrs-sup-2-s-10-1-1.md) · [目录](../目录.md)

[原题](clrs-10-1.md#b37)

<a id="b0"></a>

可以按如下方式构造 (lg m + lg n) 位下标的二进制表示。

<a id="b1"></a>

$$
\langle i_{\mathrm{lgm}-1},\allowbreak  j_{\lg  n-1},\allowbreak  i_{\mathrm{lgm}-2},\allowbreak  \ldots ,\allowbreak  i_{0},\allowbreak  j_{\lg  n-2},\allowbreak  \ldots ,\allowbreak  j_{0}\rangle .
$$

<a id="b2"></a>

按块排列时，最高两位分别对应块所在的行和列。这两位分别取自行号 i 和列号 j 的最高位。每个块内部的相对次序与整个矩阵中的相同，因此其余各位由 i 的低 lg m − 1 位后接 j 的低 lg n − 1 位组成。
