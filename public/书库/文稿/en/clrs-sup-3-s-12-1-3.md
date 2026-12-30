# Solution to Exercise 12.1-3

Source pages 151–152 · [中文](../zh/clrs-sup-3-s-12-1-3.md) · [目录](../目录.md)

[Question](clrs-12-1.md#b20)

<a id="b0"></a>

> \[Except for the procedure name, the stack-based solution is the same as the solution to [Exercise 10.3-3](clrs-10-3.md#b20).\]

<a id="b1"></a>

The following nonrecursive inorder tree walk uses a stack that can hold as many nodes as necessary, so that the parameter for the stack size is omitted from calls to `PUSH`.

<a id="b2"></a>

```
INORDER-TREE-WALK-NONRECURSIVE(T)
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

<a id="b3"></a>

> \[The non-stack-based solution is similar to the solution to [Exercise 10.3-5](clrs-10-3.md#b22), but it prints at different times in the tree walk.\]

<a id="b4"></a>

```
INORDER-TREE-WALK-NONRECURSIVE(T)
  x = T.root
  y = NIL
  while x ≠ NIL
    z = x  // save x to assign to y for next iteration
    if x.p == y
      // Coming from parent.
      if x.left ≠ NIL
        x = x.left
      else print x.key
        if x.right ≠ NIL
          x = x.right
        else x = x.p
    elseif x.left == y
      print x.key  // coming from left child
      if x.right ≠ NIL:
        x = x.right
    else x = x.p  // coming from right child
    y = z  // x, stored in z, becomes previous node next time
```
