# 练习 12.1-3 解答

原版第 280–281 页 · [English](../en/clrs-sup-2-s-12-1-3.md) · [目录](../目录.md)

[原题](clrs-12-1.md#b20)

<a id="b0"></a>

> \[除过程名外，基于栈的解法与[练习 10.3-3](clrs-10-3.md#b20) 的解答相同。\]

<a id="b1"></a>

下面的非递归中序遍历使用的栈可以容纳所需的任意多个结点，因此调用 `PUSH` 时省略了栈大小这一参数。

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

> \[不用栈的解法与[练习 10.3-5](clrs-10-3.md#b22) 的解答类似，但在遍历树时打印的时机不同。\]

<a id="b4"></a>

```
INORDER-TREE-WALK-NONRECURSIVE(T)
  x = T.root
  y = NIL
  while x ≠ NIL
    z = x  // 保存 x，以便下次迭代时赋给 y
    if x.p == y
      // 从父结点来。
      if x.left ≠ NIL
        x = x.left
      else print x.key
        if x.right ≠ NIL
          x = x.right
        else x = x.p
    elseif x.left == y
      print x.key  // 从左孩子来
      if x.right ≠ NIL:
        x = x.right
    else x = x.p  // 从右孩子来
    y = z  // 保存在 z 中的 x 将成为下一次迭代的前一个结点
```
