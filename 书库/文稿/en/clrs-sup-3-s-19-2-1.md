# Solution to Exercise 19.2-1

Source page 264 · [中文](../zh/clrs-sup-3-s-19-2-1.md) · [目录](../目录.md)

[Question](clrs-19-2.md#b18)

<a id="b0"></a>

Assume that a set object has attributes <em>head</em> and <em>tail</em>, pointing to the first and last elements in the list, and <em>size</em>, giving the size of the set, and that an element object has attributes <em>set</em>, pointing to its set object, and <em>next</em>, pointing to the next element in the list.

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
