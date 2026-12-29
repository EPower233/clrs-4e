# Solution to Exercise 10.2-4

Source page 132 · [中文](../zh/clrs-sup-3-s-10-2-4.md) · [目录](../目录.md)

[Question](clrs-10-2.md#b34)

<a id="b0"></a>

Represent each set by a circular, doubly linked list with a sentinel. The `UNION` operation just appends S<sub>2</sub> to S<sub>1</sub> and declares the result to be S<sub>1</sub>:

<a id="b1"></a>

```
UNION(S₁, S₂)
  S₂.nil.next.prev = S₁.nil.prev
  S₂.nil.prev.next = S₁.nil
  S₁.nil.prev.next = S₂.nil.next
  S₁.nil.prev. = S₂.nil.prev
  return S₁
```
