# 练习 16.1-2 解答

原版第 429 页 · [English](../en/clrs-sup-2-s-16-1-2.md) · [目录](../目录.md)

[原题](clrs-16-1.md#b26)

<a id="b0"></a>

设 n 是 2 的幂，考虑在一个 k = lg n 位计数器上依次执行如下 n 次 `INCREMENT` 和 `DECREMENT` 操作。先执行 n/2 次 `INCREMENT` 操作，使计数器的值为 n/2，此时最左边一位为 1，最右边 k − 1 位均为 0。接着交替执行 n/2 次 `DECREMENT` 和 `INCREMENT` 操作。

<a id="b1"></a>

前 n/2 次 `INCREMENT` 操作的总代价为 Θ(n)。但此后的每次操作都必须翻转全部 k 个位，因此总代价为 Θ(nk)。
