# Solution to Exercise 32.3-1

Source page 711 · [中文](../zh/clrs-sup-2-s-32-3-1.md) · [目录](../目录.md)

[Question](clrs-32-3.md#b59)

<a id="b0"></a>

Instead of drawing a diagram, here is a table of the state transitions:

<a id="b1"></a>

| state | `a` | `b` | P |
| --- | --- | --- | --- |
| 0 | 1 | 0 | `a` |
| 1 | 2 | 0 | `a` |
| 2 | 2 | 3 | `b` |
| 3 | 4 | 0 | `a` |
| 4 | 2 | 5 | `a` |
| 5 | 1 | 0 |   |

<a id="b2"></a>

On the text string T = `aaababaabaababaab`, it goes through the following sequence:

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
