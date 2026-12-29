# 练习 10.1-7 解答

原版第 131 页 · [English](../en/clrs-sup-3-s-10-1-7.md) · [目录](../目录.md)

[原题](clrs-10-1.md#b43)

<a id="b0"></a>

将两个栈分别记为 S<sub>1</sub> 和 S<sub>2</sub>。

<a id="b1"></a>

要执行 `ENQUEUE`，将新元素压入栈 S<sub>1</sub>。这一操作需要 O(1) 时间。

<a id="b2"></a>

要执行 `DEQUEUE`，从栈 S<sub>2</sub> 弹出栈顶元素。如果请求执行 `DEQUEUE` 时栈 S<sub>2</sub> 为空，先把栈 S<sub>1</sub> 中的所有元素移到栈 S<sub>2</sub> 中，方法是每次从栈 S<sub>1</sub> 弹出一个元素，再将它压入栈 S<sub>2</sub>。转移时栈中元素的顺序被颠倒，因此最早入队的元素现在位于栈顶，可以用 `DEQUEUE` 移除。

<a id="b3"></a>

`DEQUEUE` 在最佳情况下需要 O(1) 时间，在最坏情况下需要 O(n) 时间。每个元素至多从栈 S<sub>1</sub> 移到栈 S<sub>2</sub> 一次，因此分摊到全部操作上，平均每次操作的时间为 O(1)。
