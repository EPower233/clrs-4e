# 练习 3.2-3 解答

原版第 57 页 · [English](../en/clrs-sup-2-s-3-2-3.md) · [目录](../目录.md)

[原题](clrs-3-2.md#b93)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

2<sup>n+1</sup> = O(2<sup>n</sup>)，但 2<sup>2n</sup> ≠ O(2<sup>n</sup>)。

<a id="b2"></a>

要证明 2<sup>n+1</sup> = O(2<sup>n</sup>)，必须找到常数 c, n<sub>0</sub> &gt; 0，使得

<a id="b3"></a>

0 ≤ 2<sup>n+1</sup> ≤ c ⋅ 2<sup>n</sup>，适用于所有 n ≥ n<sub>0</sub>.

<a id="b4"></a>

由于对所有 n 都有 2<sup>n+1</sup> = 2 ⋅ 2<sup>n</sup>，因此取 c = 2 和 n<sub>0</sub> = 1 即可满足定义。

<a id="b5"></a>

为了证明 $2^{2n}\ne O(2^{n})$，假设存在常数 c, n<sub>0</sub> &gt; 0，使得

<a id="b6"></a>

0 ≤ 2<sup>2n</sup> ≤ c ⋅ 2<sup>n</sup>，适用于所有 n ≥ n<sub>0</sub>.

<a id="b7"></a>

于是有 2<sup>2n</sup> = 2<sup>n</sup> ⋅ 2<sup>n</sup> ≤ c ⋅ 2<sup>n</sup> ⇒ 2<sup>n</sup> ≤ c。但是，没有哪个常数能大于所有的 2<sup>n</sup>，所以这一假设导致矛盾。
