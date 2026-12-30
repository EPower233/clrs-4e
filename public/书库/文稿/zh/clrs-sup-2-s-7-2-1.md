# 练习 7.2-1 解答

原版第 161 页 · [English](../en/clrs-sup-2-s-7-2-1.md) · [目录](../目录.md)

[原题](clrs-7-2.md#b26)

<a id="b0"></a>

为证明 T(n) = O(n<sup>2</sup>)，用 c 表示 Θ(n) 项中隐含的常数。猜测 T(n) ≤ dn<sup>2</sup>，其中 d 为待选取的常数。有

<a id="b1"></a>

$$
\begin{aligned}T(n)&\le T(n-1)+cn\\&\le d(n-1)^{2}+cn\\&=dn^{2}-2dn+d+cn.\end{aligned}
$$

<a id="b2"></a>

若 −2dn + d + cn ≤ 0，则最后这个量小于或等于 dn<sup>2</sup>。这个条件等价于 d ≥ cn/(2n − 1)。最后这个不等式对所有 n ≥ 1 和 d ≥ c 都成立。

<a id="b3"></a>

为证明下界，使用与证明上界时相同的 c，猜测 T(n) ≥ dn<sup>2</sup>，其中 d 是待选取的常数。将上面的 ≤ 换成 ≥，可得当 d ≤ cn/(2n − 1) 时有 T(n) ≥ dn<sup>2</sup>。这个条件对所有 n ≥ 1 和 d ≤ c/2 都成立。

<a id="b4"></a>

因此，T(n) = Θ(n<sup>2</sup>)。
