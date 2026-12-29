# 练习 19.2-1 解答

原版第 264 页 · [English](../en/clrs-sup-3-s-19-2-1.md) · [目录](../目录.md)

[原题](clrs-19-2.md#b18)

<a id="b0"></a>

假设集合对象具有属性 head 和 tail，分别指向表中的第一个元素和最后一个元素，还有属性 size，给出集合大小。元素对象具有属性 set，指向所属的集合对象，还有属性 next，指向表中的下一个元素。

<a id="b1"></a>

```
MAKE-SET(x)
  create a set object S and an element object that x points to
  x.set = S
  x.next = NIL
  S.head = x
  S.tail = x
  S.size = 1
```

<a id="b2"></a>

```
FIND-SET(x)
  return x.set.head
```

<a id="b3"></a>

```
UNION(x, y)
  S_{x} = x.set
  S_{y} = y.set
  if S_{y}.size > S_{x}.size
    exchange S_{x} with S_{y}
  z = S_{y}.head
  while z ≠ NIL
    z.set = S_{x}
    z = z.next
  S_{x}.tail.next = S_{y}.head
  S_{x}.tail = S_{y}.tail
  S_{x}.size = S_{x}.size + S_{y}.size
```
