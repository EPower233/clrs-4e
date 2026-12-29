# 练习 32.3-1 解答

原版第 400 页 · [English](../en/clrs-sup-3-s-32-3-1.md) · [目录](../目录.md)

[原题](clrs-32-3.md#b59)

<a id="b0"></a>

这里用下表代替状态转移图，列出各个状态转移。

<a id="b1"></a>

| 状态 | `a` | `b` | P |
| --- | --- | --- | --- |
| 0 | 1 | 0 | `a` |
| 1 | 2 | 0 | `a` |
| 2 | 2 | 3 | `b` |
| 3 | 4 | 0 | `a` |
| 4 | 2 | 5 | `a` |
| 5 | 1 | 0 |   |

<a id="b2"></a>

在文本串 T = `aaababaabaababaab` 上，它依次经过以下状态。

<a id="b3"></a>

```
state 0
state 1
state 2
state 2
state 3
state 4
state 5, prints “Pattern occurs with shift 1”
state 1
state 2
state 3
state 4
state 2
state 3
state 4
state 5, prints “Pattern occurs with shift 9”
state 1
state 2
state 3
```
