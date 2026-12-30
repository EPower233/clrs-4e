# Solution to Exercise 32.3-2

Source page 712 · [中文](../zh/clrs-sup-2-s-32-3-2.md) · [目录](../目录.md)

[Question](clrs-32-3.md#b60)

<a id="b0"></a>

Instead of drawing a diagram, here is a table of the state transitions:

<a id="b1"></a>

| state | `a` | `b` | P |
| --- | --- | --- | --- |
| 0 | 1 | 0 | `a` |
| 1 | 1 | 2 | `b` |
| 2 | 3 | 0 | `a` |
| 3 | 1 | 4 | `b` |
| 4 | 3 | 5 | `b` |
| 5 | 6 | 0 | `a` |
| 6 | 1 | 7 | `b` |
| 7 | 3 | 8 | `b` |
| 8 | 9 | 0 | `a` |
| 9 | 1 | 10 | `b` |
| 10 | 11 | 0 | `a` |
| 11 | 1 | 12 | `b` |
| 12 | 3 | 13 | `b` |
| 13 | 14 | 0 | `a` |
| 14 | 1 | 15 | `b` |
| 15 | 16 | 8 | `a` |
| 16 | 1 | 17 | `b` |
| 17 | 3 | 18 | `b` |
| 18 | 19 | 0 | `a` |
| 19 | 1 | 20 | `b` |
| 20 | 3 | 21 | `b` |
| 21 | 9 | 0 |   |
