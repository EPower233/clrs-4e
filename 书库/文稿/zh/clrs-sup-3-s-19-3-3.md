# 练习 19.3-3 解答

原版第 267 页 · [English](../en/clrs-sup-3-s-19-3-3.md) · [目录](../目录.md)

[原题](clrs-19-3.md#b24)

<a id="b0"></a>

需要找出一个在 n 个元素上执行的、由 m 次操作组成的序列，使其耗时 Ω(m lg n)。设 n 是 2 的幂。先执行 n 次 `MAKE-SET` 操作，创建单元素集合 {x<sub>1</sub>}, {x<sub>2</sub>}, …, {x<sub>n</sub>}。接着执行下图所示的 n − 1 次 `UNION` 操作，得到一个集合，其对应的树的深度为 lg n。

<a id="b1"></a>

|   |   |
| --- | --- |
| `UNION`(x<sub>1</sub>, x<sub>2</sub>) | 这样的有 n/2 个 |
| `UNION`(x<sub>3</sub>, x<sub>4</sub>) |   |
| `UNION`(x<sub>5</sub>, x<sub>6</sub>) |   |
| ⋮ |   |
| `UNION`(x<sub>n−1</sub>, x<sub>n</sub>) |   |
| `UNION`(x<sub>2</sub>, x<sub>4</sub>) | 这样的有 n/4 个 |
| `UNION`(x<sub>6</sub>, x<sub>8</sub>) |   |
| `UNION`(x<sub>10</sub>, x<sub>12</sub>) |   |
| ⋮ |   |
| `UNION`(x<sub>n−2</sub>, x<sub>n</sub>) |   |
| `UNION`(x<sub>4</sub>, x<sub>8</sub>) | 这样的有 n/8 个 |
| `UNION`(x<sub>12</sub>, x<sub>16</sub>) |   |
| `UNION`(x<sub>20</sub>, x<sub>24</sub>) |   |
| ⋮ |   |
| `UNION`(x<sub>n−4</sub>, x<sub>n</sub>) |   |
| ⋮ |   |
| `UNION`(x<sub>n/2</sub>, x<sub>n</sub>) | 这样的有 1 个 |

<a id="b2"></a>

最后，对树中最深的元素执行 m − 2n + 1 次 `FIND-SET` 操作。每次 `FIND-SET` 操作都需要 Ω(lg n) 时间。令 m ≥ 3n，则序列中有超过 m/3 次 `FIND-SET` 操作，因此总代价为 Ω(m lg n)。
