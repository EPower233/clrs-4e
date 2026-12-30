# Solution to Exercise 10.1-5

Source pages 230–231 · [中文](../zh/clrs-sup-2-s-10-1-5.md) · [目录](../目录.md)

[Question](clrs-10-1.md#b41)

<a id="b0"></a>

```
ENQUEUE(Q, x)
  if Q.head == Q.tail + 1 or (Q.head == 1 and Q.tail == Q.size)
    error “overflow”
  else Q[Q.tail] = x
    if Q.tail == Q.size
      Q.tail = 1
    else Q.tail = Q.tail + 1
```

<a id="b1"></a>

```
DEQUEUE(Q)
  if Q.head == Q.tail
    error “underflow”
  else x = Q[Q.head]
    if Q.head == Q.size
      Q.head = 1
    else Q.head = Q.head + 1
    return x
```
