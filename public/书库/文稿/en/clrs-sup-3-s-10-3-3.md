# Solution to Exercise 10.3-3

Source page 135 · [中文](../zh/clrs-sup-3-s-10-3-3.md) · [目录](../目录.md)

[Question](clrs-10-3.md#b20)

<a id="b0"></a>

The following nonrecursive traversal is inorder. It uses a stack that can hold as many nodes as necessary, so that the parameter for the stack size is omitted from calls to `PUSH`.

<a id="b1"></a>

```
PRINT-BINARY-TREE-NONRECURSIVE(T)
  S = empty stack
  x = T.root
  while x ≠ NIL
    PUSH(S, x)
    x = x.left
  while not IS-EMPTY(S)
    x = POP(S)
    print x.key
    x = x.right
    while x ≠ NIL
      PUSH(S, x)
      x = x.left
```
