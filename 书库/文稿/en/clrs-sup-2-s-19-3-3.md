# Solution to Exercise 19.3-3

Source page 475 · [中文](../zh/clrs-sup-2-s-19-3-3.md) · [目录](../目录.md)

[Question](clrs-19-3.md#b24)

<a id="b0"></a>

You need to find a sequence of m operations on n elements that takes Ω(m lg n) time. Let n be a power of 2. Start with n `MAKE-SET` operations to create singleton sets {x<sub>1</sub>}, {x<sub>2</sub>}, …, {x<sub>n</sub>}. Next, perform the n − 1 `UNION` operations shown below to create a single set whose tree has depth lg n.

<a id="b1"></a>

|   |   |
| --- | --- |
| `UNION`(x<sub>1</sub>, x<sub>2</sub>) | n/2 of these |
| `UNION`(x<sub>3</sub>, x<sub>4</sub>) |   |
| `UNION`(x<sub>5</sub>, x<sub>6</sub>) |   |
| ⋮ |   |
| `UNION`(x<sub>n−1</sub>, x<sub>n</sub>) |   |
| `UNION`(x<sub>2</sub>, x<sub>4</sub>) | n/4 of these |
| `UNION`(x<sub>6</sub>, x<sub>8</sub>) |   |
| `UNION`(x<sub>10</sub>, x<sub>12</sub>) |   |
| ⋮ |   |
| `UNION`(x<sub>n−2</sub>, x<sub>n</sub>) |   |
| `UNION`(x<sub>4</sub>, x<sub>8</sub>) | n/8 of these |
| `UNION`(x<sub>12</sub>, x<sub>16</sub>) |   |
| `UNION`(x<sub>20</sub>, x<sub>24</sub>) |   |
| ⋮ |   |
| `UNION`(x<sub>n−4</sub>, x<sub>n</sub>) |   |
| ⋮ |   |
| `UNION`(x<sub>n/2</sub>, x<sub>n</sub>) | 1 of these |

<a id="b2"></a>

Finally, perform m − 2n + 1 `FIND-SET` operations on the deepest element in the tree. Each of these `FIND-SET` operations takes Ω(lg n) time. Letting m ≥ 3n, the sequence contains more than m/3 `FIND-SET` operations, so that the total cost is Ω(m lg n).
