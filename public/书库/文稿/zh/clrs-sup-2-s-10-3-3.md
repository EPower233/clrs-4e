# 练习 10.3-3 解答

原版第 235 页 · [English](../en/clrs-sup-2-s-10-3-3.md) · [目录](../目录.md)

[原题](clrs-10-3.md#b20)

<a id="b0"></a>

下面是非递归的中序遍历。它使用的栈能容纳所需的任意多个结点，因此调用 `PUSH` 时省略了栈大小这一参数。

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
