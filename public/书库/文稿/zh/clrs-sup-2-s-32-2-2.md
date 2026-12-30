# 练习 32.2-2 解答

原版第 709 页 · [English](../en/clrs-sup-2-s-32-2-2.md) · [目录](../目录.md)

[原题](clrs-32-2.md#b28)

<a id="b0"></a>

设各模式为 P<sub>1</sub>, P<sub>2</sub>, …, P<sub>k</sub>。

<a id="b1"></a>

首先假设所有模式的长度均为 m。对每个模式 P<sub>j</sub>，计算其数值 p<sub>j</sub>，总共需要 Θ(km) 时间。然后，对 n − m + 1 个偏移量 s 中的每一个，将 t<sub>s</sub> 与各个 p<sub>j</sub> 比较，若相等就将 P<sub>j</sub> 与子串 T\[s + 1: s + m\] 比较。总运行时间变为原来的 k 倍，达到 O((n − m + 1)km)，与分别调用 k 次 `RABIN-KARP-MATCHER` 相同。

<a id="b2"></a>

现在，假设各模式的长度为 l<sub>1</sub>, l<sub>2</sub>, …, l<sub>k</sub>。把原来维护的单个值 t<sub>s</sub> 换成 k 个值 t<sub>s, j</sub>，其中 j = 1, 2, …, k，并将 p<sub>j</sub> 与 t<sub>s, j</sub> 比较。若 r = l<sub>1</sub> + l<sub>2</sub> + ⋯ + l<sub>k</sub> 且 w = min {l<sub>1</sub>, l<sub>2</sub>, …, l<sub>k</sub>}，则运行时间为 O((n − w + 1)(k + r))。（共迭代 n − w + 1 次，每次迭代可能总共要比较 r 个字符，然后对各 t<sub>s, j</sub> 值做 k 次更新。）
