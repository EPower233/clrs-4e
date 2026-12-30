# 练习 10.2-4 解答

原版第 132 页 · [English](../en/clrs-sup-3-s-10-2-4.md) · [目录](../目录.md)

[原题](clrs-10-2.md#b34)

<a id="b0"></a>

用带哨兵的循环双向链表表示每个集合。`UNION` 操作只需将 S<sub>2</sub> 接到 S<sub>1</sub> 末尾，并将结果记为 S<sub>1</sub>。

<a id="b1"></a>

```
UNION(S₁, S₂)
  S₂.nil.next.prev = S₁.nil.prev
  S₂.nil.prev.next = S₁.nil
  S₁.nil.prev.next = S₂.nil.next
  S₁.nil.prev. = S₂.nil.prev
  return S₁
```
